import asyncio
import json
import os
import subprocess
import wave
import edge_tts
import imageio_ffmpeg

from data_builder.ise30_u1 import UNIT1_SCENES
from data_builder.ise30_u2 import UNIT2_SCENES
from data_builder.ise30_u3 import UNIT3_SCENES
from data_builder.ise30_u4 import UNIT4_SCENES
from data_builder.ise30_u5 import UNIT5_SCENES

VOICE = "hi-IN-MadhurNeural"
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
ROOT = os.path.dirname(os.path.abspath(__file__))
AUDIO_DIR = os.path.join(ROOT, "audio")
DATA_DIR = os.path.join(ROOT, "data")
TMP_DIR = os.path.join(ROOT, "_tmp_audio_ise30")

os.makedirs(AUDIO_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)
os.makedirs(TMP_DIR, exist_ok=True)


def get_wav_duration_and_convert(mp3_path: str, wav_path: str) -> float:
    subprocess.run(
        [FFMPEG, "-y", "-i", mp3_path, "-ac", "1", "-ar", "24000", "-sample_fmt", "s16", wav_path],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )
    with wave.open(wav_path, "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


def make_silence_wav(wav_path: str, duration_sec: float = 0.28, rate: int = 24000):
    n_frames = int(round(duration_sec * rate))
    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(rate)
        wf.writeframes(b"\x00\x00" * n_frames)


def concat_wavs_to_mp3(wav_list: list, out_mp3: str):
    concat_wav = out_mp3 + ".tmp.wav"
    with wave.open(concat_wav, "wb") as out_wf:
        params_set = False
        for wp in wav_list:
            with wave.open(wp, "rb") as in_wf:
                if not params_set:
                    out_wf.setparams(in_wf.getparams())
                    params_set = True
                out_wf.writeframes(in_wf.readframes(in_wf.getnframes()))
    subprocess.run(
        [FFMPEG, "-y", "-i", concat_wav, "-codec:a", "libmp3lame", "-b:a", "96k", out_mp3],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )
    if os.path.exists(concat_wav):
        os.remove(concat_wav)


async def synth_scene(sem: asyncio.Semaphore, global_idx: int, sc: dict):
    key = sc["sceneKey"]
    mp3_path = os.path.join(TMP_DIR, f"{global_idx:02d}_{key}.mp3")
    wav_path = os.path.join(TMP_DIR, f"{global_idx:02d}_{key}.wav")
    meta_path = os.path.join(TMP_DIR, f"{global_idx:02d}_{key}.json")

    if os.path.exists(wav_path) and os.path.exists(meta_path):
        with open(meta_path, "r", encoding="utf-8") as mf:
            meta = json.load(mf)
        return key, wav_path, meta["dur"], meta["subtitles"]

    async def _do_tts():
        comm = edge_tts.Communicate(sc["speech"], VOICE, boundary="SentenceBoundary")
        subtitles = []
        with open(mp3_path, "wb") as f:
            async for chunk in comm.stream():
                if chunk["type"] == "audio":
                    f.write(chunk["data"])
                elif chunk["type"] == "SentenceBoundary":
                    start_s = chunk["offset"] / 10_000_000.0
                    dur_s = chunk["duration"] / 10_000_000.0
                    subtitles.append({"start": start_s, "end": start_s + dur_s, "text": chunk["text"]})
        if not os.path.exists(mp3_path) or os.path.getsize(mp3_path) < 1000:
            raise RuntimeError("Empty MP3 produced")
        return subtitles

    async with sem:
        for attempt in range(4):
            try:
                subtitles = await asyncio.wait_for(_do_tts(), timeout=35.0)
                dur = get_wav_duration_and_convert(mp3_path, wav_path)
                if not subtitles:
                    subtitles = [{"start": 0.0, "end": dur, "text": sc["speech"]}]
                with open(meta_path, "w", encoding="utf-8") as mf:
                    json.dump({"dur": dur, "subtitles": subtitles}, mf, ensure_ascii=False)
                print(f"  + [{global_idx+1:02d}/40] {key} ({dur:.1f}s)", flush=True)
                return key, wav_path, dur, subtitles
            except Exception as exc:
                if attempt == 3:
                    raise
                print(f"Retry {key} ({attempt+1}/4): {exc}", flush=True)
                await asyncio.sleep(1.5)


def build_unit_record(uid: str, code: str, unit_label: str, marks: str, title: str, title_hi: str,
                      scenes_spec: list, res_map: dict, silence_wav: str, gap_sec: float, summary_html: str):
    concat_wavs = []
    segments_out = []
    subtitles_out = []
    components = []
    seen_comp = set()
    cursor = 0.0

    for idx, sc in enumerate(scenes_spec):
        _, wav_path, dur, seg_subs = res_map[sc["sceneKey"]]
        seg_start = round(cursor, 3)
        seg_end = round(cursor + dur, 3)
        segments_out.append({
            "index": idx,
            "title": sc["title"],
            "sceneKey": sc["sceneKey"],
            "objects": sc["objects"],
            "speech": sc["speech"],
            "start": seg_start,
            "end": seg_end,
        })
        for sub in seg_subs:
            subtitles_out.append({
                "start": round(cursor + sub["start"], 3),
                "end": round(cursor + sub["end"], 3),
                "text": sub["text"],
            })
        for obj in sc["objects"]:
            if obj not in seen_comp and len(components) < 12:
                seen_comp.add(obj)
                components.append(obj)
        concat_wavs.append(wav_path)
        cursor += dur
        if idx < len(scenes_spec) - 1:
            concat_wavs.append(silence_wav)
            cursor += gap_sec

    out_mp3 = os.path.join(AUDIO_DIR, f"{uid}.mp3")
    concat_wavs_to_mp3(concat_wavs, out_mp3)
    total_dur = round(cursor, 3)
    print(f"BUILT audio/{uid}.mp3 -> {total_dur/60:.2f} min ({total_dur:.1f}s, {len(segments_out)} scenes)", flush=True)

    return {
        "id": uid,
        "scene": uid,
        "code": code,
        "unit": unit_label,
        "marks": marks,
        "title": title,
        "title_hi": title_hi,
        "components": components,
        "audioUrl": f"audio/{uid}.mp3",
        "totalDuration": total_dur,
        "segments": segments_out,
        "subtitles": subtitles_out,
        "answer_html": summary_html,
    }


async def main():
    units = [
        ("ise_m1", "UNIT 1", "Unit 1", "15",
         "Unit 1 Deep Masterclass: Safety Evolution, Policy, Organization, Committee & Budgeting",
         "यूनिट 1 मास्टरक्लास: आधुनिक सुरक्षा, सेफ्टी पॉलिसी, संगठन, कमेटी और बजट",
         UNIT1_SCENES,
         "<h3>Unit 1 — Key Exam Points (OEL-709)</h3><ul>"
         "<li><b>Evolution:</b> Fatalistic Era → Guarding Era → Modern Proactive <b>Prevention through Design (PtD)</b>.</li>"
         "<li><b>Safety Policy (Sec 41B):</b> Signed by Occupier/MD — Statement of Intent, Organization, Arrangements.</li>"
         "<li><b>Safety Organization:</b> Line (Accountable Execution) vs Staff (Safety Officer Advisory); <b>Sec 40B</b> for 1000+ workers.</li>"
         "<li><b>Safety Committee (Sec 41G):</b> Equal 50:50 Management + Worker reps (added 1987 post-Bhopal Ch IV-A).</li>"
         "<li><b>Budgeting:</b> CapEx (Interlocks/LEV) + OpEx (PPE/Training); 1₹ Safety saves 4₹–6₹ Indirect Accident Cost.</li></ul>"),

        ("ise_m2", "UNIT 2", "Unit 2", "15",
         "Unit 2 Deep Masterclass: Training, Awareness, Awards, Posters, Pledge, Incentives & Campaigns",
         "यूनिट 2 मास्टरक्लास: सेफ्टी ट्रेनिंग, जागरूकता, पोस्टर, प्रतिज्ञा, इनाम व अभियान",
         UNIT2_SCENES,
         "<h3>Unit 2 — Key Exam Points (OEL-709)</h3><ul>"
         "<li><b>Safety Training:</b> Induction (Day 1), On-the-Job (OJT), Refresher (Yearly), Toolbox Talk (Daily 5–10 min), Mock Drills (Quarterly).</li>"
         "<li><b>Awareness & BBS:</b> Changing unsafe habits; PPE & near-miss culture.</li>"
         "<li><b>ISO/OSHA Posters & Colors:</b> 🔴 Red (Danger/Fire), 🟡 Yellow (Warning), 🟢 Green (First-Aid/Exit), 🔵 Blue (Mandatory PPE).</li>"
         "<li><b>Celebrations & Pledge:</b> <b>4 March — National Safety Day</b> (NSC 1966), Safe Man-Hours Scoreboard, Safety Pledge.</li>"
         "<li><b>Proactive Incentives:</b> Reward near-miss reporting & zero-violation audits (not zero-injury hiding!).</li></ul>"),

        ("ise_m3", "UNIT 3", "Unit 3", "20",
         "Unit 3 Deep Masterclass: Accidents, Reportable Sec 88, 4 E's, Ratios, Dominos, Investigation & Cost",
         "यूनिट 3 मास्टरक्लास: दुर्घटना, धारा 88, 4 E सिद्धांत, डॉमिनो, जांच व आइसबर्ग लागत",
         UNIT3_SCENES,
         "<h3>Unit 3 — Formulas & Laws (OEL-709)</h3><ul>"
         "<li><b>Reportable Accident (Sec 88):</b> Death or disablement <b>≥ 48 hours</b> → Form 18 to Factory Inspector. Dangerous Occurrence → Form 18A.</li>"
         "<li><b>Causes & Ratios:</b> Unsafe Act (88%) vs Unsafe Condition (10%) vs Unavoidable (2%). Heinrich <b>1 : 29 : 300</b> | Frank Bird <b>1 : 10 : 30 : 600</b>.</li>"
         "<li><b>AFR:</b> (Disabling Injuries × 10⁶) / Total Man-Hours | <b>SR:</b> (Man-Days Lost × 10⁶) / Total Man-Hours.</li>"
         "<li><b>Heinrich 5 Dominos:</b> 1 Ancestry → 2 Fault → <b>3 Unsafe Act/Condition (Remove!)</b> → 4 Accident → 5 Injury.</li>"
         "<li><b>Investigation & Iceberg Cost:</b> Fact-Finding (5-Whys, Fishbone, Form 21); Direct (10–20%) vs Indirect Hidden Cost (80–90%).</li></ul>"),

        ("ise_m4", "UNIT 4", "Unit 4", "25",
         "Unit 4 Deep Masterclass: Machine Guards, Welding, Gas Cutting, Handling, LOTO & Toxicology",
         "यूनिट 4 मास्टरक्लास: मशीन गार्ड, वेल्डिंग, गैस कटिंग, फोर्कलिफ्ट, LOTO व रसायन सुरक्षा",
         UNIT4_SCENES,
         "<h3>Unit 4 — Technical Standards (OEL-709)</h3><ul>"
         "<li><b>Machine Guards (Sec 21):</b> Fixed, Interlocked, Adjustable, Self-Adjusting + Two-Hand Control & Light Curtains.</li>"
         "<li><b>Welding & Gas Cutting:</b> Shade 10–12 helmet, LEV exhaust, 35-ft fire watch; O₂ (Black, ZERO oil/grease!) + C₂H₂ (Maroon, ≤15 PSI) + Flashback Arrestor.</li>"
         "<li><b>Handling & Electricity:</b> NIOSH 23 kg knee-bend lift; Forklift 4–6\" low; Crane SWL & 10-ft wire gap; Earthing + <b>30mA RCCB</b> + <b>6-Step LOTO</b>.</li>"
         "<li><b>Toxicology & Lung Diseases:</b> LD50/LC50, TLV-TWA (8h) / STEL (15m) / Ceiling; Silicosis, Asbestosis, Byssinosis, Pneumoconiosis, Metal Fume Fever; 5-Level Control Pyramid.</li></ul>"),

        ("ise_m5", "UNIT 5", "Unit 5", "25",
         "Unit 5 Deep Masterclass: Fire Triangle, Classes A-D, PASS, LEL/UEL, Factories Act 1948 & ISO 45001",
         "यूनिट 5 मास्टरक्लास: फायर ट्रायंगल, आग की श्रेणी, PASS, LEL/UEL, फैक्ट्री एक्ट 1948 व ISO 45001",
         UNIT5_SCENES,
         "<h3>Unit 5 — Fire, Law & Standards (OEL-709)</h3><ul>"
         "<li><b>Fire Tetrahedron:</b> Fuel + O₂ + Heat + Chain Reaction → Starvation, Smothering, Cooling, Chain Inhibition.</li>"
         "<li><b>Classes & PASS:</b> A (Water), B (Foam/CO₂), C (DCP Gas), D (TEC), Elec (CO₂); Pull → Aim low → Squeeze → Sweep.</li>"
         "<li><b>Flammability & PG Safety:</b> LPG <b>LEL 1.8% – UEL 9.5%</b> (heavier than air → floor detectors @ 20% LEL + Ex-proof + ESD valve).</li>"
         "<li><b>Factories Act 1948:</b> ≥10 w/ power or ≥20 w/o; Ch III Health (Sec 11–20, 14.2m³), Ch IV Safety (Sec 21–41H, 40B, 41G), Ch V Welfare, Sec 88 & Sec 92.</li>"
         "<li><b>OHSAS 18001/18002 → ISO 45001 (2018):</b> Continuous improvement via <b>PDCA Cycle (Plan–Do–Check–Act)</b>.</li></ul>"),
    ]

    all_40 = []
    for u in units:
        all_40.extend(u[6])

    silence_wav = os.path.join(TMP_DIR, "silence_280ms.wav")
    gap_sec = 0.28
    make_silence_wav(silence_wav, gap_sec)

    sem = asyncio.Semaphore(8)
    print(f"Synthesizing {len(all_40)} Hindi segments for 30-Min OEL-709 Masterclass...", flush=True)
    results = await asyncio.gather(*[synth_scene(sem, idx, sc) for idx, sc in enumerate(all_40)])
    res_map = {key: (key, wp, dur, subs) for key, wp, dur, subs in results}

    output_list = []

    # Build the 1 continuous ~30-Min Full Course Masterclass first (playlist #1)
    full_summary = (
        "<h3>OEL-709 Complete ~30-Min Syllabus Masterclass (Units 1–5)</h3>"
        "<p>Every topic from the OEL-709 Industrial Safety Engineering syllabus covered in 40 real-time animated micro-scenes:</p>"
        "<ul>"
        "<li><b>Unit 1 (Scenes 1–7):</b> Safety Evolution, PtD, Policy (Sec 41B), Organization (Sec 40B), Committee (Sec 41G), Budgeting.</li>"
        "<li><b>Unit 2 (Scenes 8–14):</b> Training, BBS Awareness, ISO Posters, Awards, 4 March Safety Day, Pledge, Proactive Incentives, Campaigns.</li>"
        "<li><b>Unit 3 (Scenes 15–23):</b> Near-Miss, Reportable (≥48h Sec 88 / Form 18), 4 E's, 88%/10% Ratios, AFR/SR, 5 Dominos, 5-Whys, Form 21, Iceberg Cost.</li>"
        "<li><b>Unit 4 (Scenes 24–32):</b> Nip Points, 4 Guards, Arc Welding, Oxy-Acetylene, NIOSH 23kg Lift, Forklift/Crane, 30mA RCCB, LOTO, TLV & Lung Diseases.</li>"
        "<li><b>Unit 5 (Scenes 33–40):</b> Fire Tetrahedron, Classes A–D, PASS, LEL/UEL (1.8%–9.5%), Factories Act 1948, OHSAS 18000 → ISO 45001 PDCA.</li>"
        "</ul>"
    )
    full_rec = build_unit_record(
        "ise_full30",
        "FULL 40M",
        "Units 1–5",
        "100",
        "Complete OEL-709 30-Min Masterclass: All 5 Units (40 Live-Synced Animations)",
        "संपूर्ण OEL-709 30-मिनट मास्टरक्लास: सभी 5 यूनिट्स एक साथ (40 रियल-टाइम एनीमेशन)",
        all_40,
        res_map,
        silence_wav,
        gap_sec,
        full_summary,
    )
    output_list.append(full_rec)

    # Also build the 5 individual Unit Masterclasses so user can jump straight to any unit
    for uid, code, ulabel, marks, title, title_hi, scenes_spec, html in units:
        rec = build_unit_record(uid, code, ulabel, marks, title, title_hi, scenes_spec, res_map, silence_wav, gap_sec, html)
        output_list.append(rec)

    out_js = os.path.join(DATA_DIR, "questions_ise_30m.js")
    with open(out_js, "w", encoding="utf-8") as f:
        f.write("window.EXAM_ISE_30M = ")
        json.dump(output_list, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print(f"Wrote {out_js} ({len(output_list)} masterclass tracks; full30 = {full_rec['totalDuration']/60:.2f} min)", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
