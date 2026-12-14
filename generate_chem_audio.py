import asyncio
import json
import os
import shutil
import subprocess
import wave
import edge_tts
import imageio_ffmpeg

from data_builder.chem_dec2025 import CHEM_DEC2025
from data_builder.chem_may2024 import CHEM_MAY2024
from data_builder.chem_bsc102 import CHEM_BSC102

VOICE = "hi-IN-MadhurNeural"
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
ROOT = os.path.dirname(__file__)
AUDIO_DIR = os.path.join(ROOT, "audio")
DATA_DIR = os.path.join(ROOT, "data")
TMP_DIR = os.path.join(ROOT, "_tmp_audio_chem")

os.makedirs(AUDIO_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)
os.makedirs(TMP_DIR, exist_ok=True)


def get_wav_duration_and_convert(mp3_path: str, wav_path: str) -> float:
    subprocess.run(
        [FFMPEG, "-y", "-i", mp3_path, "-ac", "1", "-ar", "24000", "-sample_fmt", "s16", wav_path],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )
    with wave.open(wav_path, "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


def make_silence_wav(wav_path: str, duration_sec: float = 0.25, rate: int = 24000):
    n_frames = int(round(duration_sec * rate))
    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(rate)
        wf.writeframes(b"\x00\x00" * n_frames)


async def synth_segment(sem: asyncio.Semaphore, qid: str, seg_idx: int, text: str):
    mp3_path = os.path.join(TMP_DIR, f"{qid}_seg{seg_idx}.mp3")
    wav_path = os.path.join(TMP_DIR, f"{qid}_seg{seg_idx}.wav")

    async def _do_tts():
        comm = edge_tts.Communicate(text, VOICE, boundary="SentenceBoundary")
        subtitles = []
        with open(mp3_path, "wb") as f:
            async for chunk in comm.stream():
                if chunk["type"] == "audio":
                    f.write(chunk["data"])
                elif chunk["type"] == "SentenceBoundary":
                    start_s = chunk["offset"] / 10_000_000.0
                    dur_s = chunk["duration"] / 10_000_000.0
                    subtitles.append({
                        "start": start_s,
                        "end": start_s + dur_s,
                        "text": chunk["text"],
                    })
        if not os.path.exists(mp3_path) or os.path.getsize(mp3_path) < 1000:
            raise RuntimeError("Empty MP3 produced")
        return subtitles

    async with sem:
        for attempt in range(4):
            try:
                subtitles = await asyncio.wait_for(_do_tts(), timeout=25.0)
                dur = get_wav_duration_and_convert(mp3_path, wav_path)
                print(f"  + {qid}_seg{seg_idx} ({dur:.1f}s)", flush=True)
                return seg_idx, wav_path, dur, subtitles
            except Exception as exc:
                if attempt == 3:
                    raise
                print(f"Retry {qid}_seg{seg_idx} ({attempt+1}/4): {exc}", flush=True)
                await asyncio.sleep(1.0)


async def main():
    papers = [
        ("EXAM_CHEM_DEC2025", CHEM_DEC2025),
        ("EXAM_CHEM_MAY2024", CHEM_MAY2024),
        ("EXAM_CHEM_BSC102", CHEM_BSC102),
    ]
    all_questions = [q for _, lst in papers for q in lst]
    silence_wav = os.path.join(TMP_DIR, "silence_250ms.wav")
    gap_sec = 0.25
    make_silence_wav(silence_wav, gap_sec)

    sem = asyncio.Semaphore(8)
    tasks = []
    for q in all_questions:
        for idx, seg in enumerate(q["segments"]):
            tasks.append((q["id"], idx, synth_segment(sem, q["id"], idx, seg["speech"])))

    print(f"Synthesizing {len(tasks)} Hindi segments across {len(all_questions)} Chemistry questions...", flush=True)
    results_flat = await asyncio.gather(*[t[2] for t in tasks])

    res_map = {}
    for (qid, idx, _), res in zip(tasks, results_flat):
        res_map[(qid, idx)] = res

    def build_list(q_list):
        out = []
        for q in q_list:
            qid = q["id"]
            concat_wav_list = []
            segments_out = []
            subtitles_out = []
            cursor = 0.0
            num_segs = len(q["segments"])
            for idx, seg in enumerate(q["segments"]):
                _, wav_path, dur, seg_subs = res_map[(qid, idx)]
                seg_start = cursor
                seg_end = cursor + dur
                segments_out.append({
                    "index": idx, "title": seg["title"], "speech": seg["speech"],
                    "start": round(seg_start, 3), "end": round(seg_end, 3),
                })
                for sub in seg_subs:
                    subtitles_out.append({
                        "start": round(seg_start + sub["start"], 3),
                        "end": round(min(seg_end, seg_start + sub["end"] + 0.15), 3),
                        "text": sub["text"],
                    })
                concat_wav_list.append(wav_path)
                cursor = seg_end
                if idx < num_segs - 1:
                    concat_wav_list.append(silence_wav)
                    cursor += gap_sec

            merged_wav = os.path.join(TMP_DIR, f"{qid}_merged.wav")
            with wave.open(merged_wav, "wb") as out_wf:
                out_wf.setnchannels(1)
                out_wf.setsampwidth(2)
                out_wf.setframerate(24000)
                for wpath in concat_wav_list:
                    with wave.open(wpath, "rb") as in_wf:
                        out_wf.writeframes(in_wf.readframes(in_wf.getnframes()))

            final_mp3 = os.path.join(AUDIO_DIR, f"{qid}.mp3")
            subprocess.run(
                [FFMPEG, "-y", "-i", merged_wav, "-codec:a", "libmp3lame", "-b:a", "96k", final_mp3],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
            )
            out.append({
                "id": qid, "scene": q["scene"], "code": q["code"], "unit": q["unit"],
                "marks": q["marks"], "title": q["title"], "title_hi": q["title_hi"],
                "components": q["components"], "audioUrl": f"audio/{qid}.mp3",
                "totalDuration": round(cursor, 3), "segments": segments_out,
                "subtitles": subtitles_out, "answer_html": q["answer_html"].strip(),
            })
        return out

    js_path = os.path.join(DATA_DIR, "questions_chem.js")
    with open(js_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated by generate_chem_audio.py — B.Tech Chemistry (3 Papers)\n")
        for var_name, q_list in papers:
            built = build_list(q_list)
            f.write(f"window.{var_name} = ")
            json.dump(built, f, ensure_ascii=False, indent=2)
            f.write(";\n")
            print(f"  [OK] {var_name}: {len(built)} questions", flush=True)

    shutil.rmtree(TMP_DIR, ignore_errors=True)
    print(f"\nDone! Wrote {js_path}", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
