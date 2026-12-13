import asyncio
import json
import os
import subprocess
import tempfile
import wave
import edge_tts
import imageio_ffmpeg

from data_builder.part1_q1 import QUESTIONS_PART1
from data_builder.part2_unit1_2 import QUESTIONS_PART2
from data_builder.part3_unit3_4 import QUESTIONS_PART3

VOICE = "hi-IN-MadhurNeural"
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
AUDIO_DIR = os.path.join(os.path.dirname(__file__), "audio")
DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
TMP_DIR = os.path.join(os.path.dirname(__file__), "_tmp_audio")

os.makedirs(AUDIO_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)
os.makedirs(TMP_DIR, exist_ok=True)


def get_wav_duration_and_convert(mp3_path: str, wav_path: str) -> float:
    """Convert MP3 to 24kHz mono PCM WAV via ffmpeg and return exact duration in seconds."""
    subprocess.run(
        [FFMPEG, "-y", "-i", mp3_path, "-ac", "1", "-ar", "24000", "-sample_fmt", "s16", wav_path],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )
    with wave.open(wav_path, "rb") as wf:
        frames = wf.getnframes()
        rate = wf.getframerate()
        return frames / float(rate)


def make_silence_wav(wav_path: str, duration_sec: float = 0.30, rate: int = 24000):
    n_frames = int(round(duration_sec * rate))
    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(rate)
        wf.writeframes(b"\x00\x00" * n_frames)


async def synth_segment(sem: asyncio.Semaphore, qid: str, seg_idx: int, text: str):
    mp3_path = os.path.join(TMP_DIR, f"{qid}_seg{seg_idx}.mp3")
    wav_path = os.path.join(TMP_DIR, f"{qid}_seg{seg_idx}.wav")
    sub_path = os.path.join(TMP_DIR, f"{qid}_seg{seg_idx}.json")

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
                with open(sub_path, "w", encoding="utf-8") as sf:
                    json.dump(subtitles, sf, ensure_ascii=False)
                print(f"  + {qid}_seg{seg_idx} ({dur:.1f}s)", flush=True)
                return seg_idx, wav_path, dur, subtitles
            except Exception as exc:
                if attempt == 3:
                    raise
                print(f"Retry {qid}_seg{seg_idx} ({attempt+1}/4): {exc}", flush=True)
                await asyncio.sleep(1.0)


async def main():
    all_questions = QUESTIONS_PART1 + QUESTIONS_PART2 + QUESTIONS_PART3
    silence_wav = os.path.join(TMP_DIR, "silence_300ms.wav")
    gap_sec = 0.30
    make_silence_wav(silence_wav, gap_sec)

    sem = asyncio.Semaphore(6)
    tasks = []
    for q in all_questions:
        for idx, seg in enumerate(q["segments"]):
            tasks.append((q["id"], idx, synth_segment(sem, q["id"], idx, seg["speech"])))

    print(f"Synthesizing {len(tasks)} Hindi audio segments across {len(all_questions)} questions...")
    coros = [t[2] for t in tasks]
    results_flat = await asyncio.gather(*coros)

    # Map results back to (qid, seg_idx)
    res_map = {}
    for (qid, idx, _), res in zip(tasks, results_flat):
        res_map[(qid, idx)] = res

    final_questions = []
    for q in all_questions:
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
                "index": idx,
                "title": seg["title"],
                "speech": seg["speech"],
                "start": round(seg_start, 3),
                "end": round(seg_end, 3),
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

        # Merge WAVs cleanly into final MP3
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
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            check=True,
        )

        q_out = {
            "id": qid,
            "code": q["code"],
            "unit": q["unit"],
            "marks": q["marks"],
            "title": q["title"],
            "title_hi": q["title_hi"],
            "components": q["components"],
            "audioUrl": f"audio/{qid}.mp3",
            "totalDuration": round(cursor, 3),
            "segments": segments_out,
            "subtitles": subtitles_out,
            "answer_html": q["answer_html"].strip(),
        }
        final_questions.append(q_out)
        print(f"  [OK] {qid}: {cursor:.2f}s ({num_segs} chapters, {len(subtitles_out)} captions)")

    js_path = os.path.join(DATA_DIR, "questions.js")
    with open(js_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated by generate_audio_and_data.py — MDU BCA-302 Dec 2025\n")
        f.write("window.EXAM_QUESTIONS = ")
        json.dump(final_questions, f, ensure_ascii=False, indent=2)
        f.write(";\n")

    print(f"\nDone! Generated {len(final_questions)} MP3s and wrote {js_path}")


if __name__ == "__main__":
    asyncio.run(main())
