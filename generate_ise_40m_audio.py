import asyncio
import json
import os
import subprocess
import wave
import edge_tts
import imageio_ffmpeg

from data_builder.ise40_u1 import ISE40_UNIT1
from data_builder.ise40_u2 import ISE40_UNIT2
from data_builder.ise40_u3 import ISE40_UNIT3
from data_builder.ise40_u4 import ISE40_UNIT4
from data_builder.ise40_u5 import ISE40_UNIT5
from data_builder.ise40_extra import EXTRA_U1, EXTRA_U2, EXTRA_U3, EXTRA_U4, EXTRA_U5

ALL_U1 = ISE40_UNIT1 + EXTRA_U1
ALL_U2 = ISE40_UNIT2 + EXTRA_U2
ALL_U3 = ISE40_UNIT3 + EXTRA_U3
ALL_U4 = ISE40_UNIT4 + EXTRA_U4
ALL_U5 = ISE40_UNIT5 + EXTRA_U5

VOICE = "hi-IN-MadhurNeural"
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
ROOT = os.path.dirname(os.path.abspath(__file__))
AUDIO_DIR = os.path.join(ROOT, "audio")
DATA_DIR = os.path.join(ROOT, "data")
TMP_DIR = os.path.join(ROOT, "_tmp_audio_ise40")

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
    # 64k mono MP3 gives clean studio Hindi narration while keeping 40-min files ~19 MB each (<50 MB GitHub limit)
    subprocess.run(
        [FFMPEG, "-y", "-i", concat_wav, "-codec:a", "libmp3lame", "-b:a", "64k", out_mp3],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )
    if os.path.exists(concat_wav):
        os.remove(concat_wav)


async def synth_scene(sem: asyncio.Semaphore, global_idx: int, sc: dict):
    key = sc["sceneKey"]
    mp3_path = os.path.join(TMP_DIR, f"{key}.mp3")
    wav_path = os.path.join(TMP_DIR, f"{key}.wav")
    meta_path = os.path.join(TMP_DIR, f"{key}.json")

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
        for attempt in range(5):
            try:
                subtitles = await asyncio.wait_for(_do_tts(), timeout=45.0)
                dur = get_wav_duration_and_convert(mp3_path, wav_path)
                if not subtitles:
                    subtitles = [{"start": 0.0, "end": dur, "text": sc["speech"]}]
                with open(meta_path, "w", encoding="utf-8") as mf:
                    json.dump({"dur": dur, "subtitles": subtitles}, mf, ensure_ascii=False)
                print(f"  + [{global_idx+1:03d}/185] {key} ({dur:.1f}s)", flush=True)
                return key, wav_path, dur, subtitles
            except Exception as exc:
                if attempt == 4:
                    raise
                print(f"Retry {key} ({attempt+1}/5): {exc}", flush=True)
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
            "viz": sc["viz"],
            "badge": sc["badge"],
            "accent": sc["accent"],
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
            if obj not in seen_comp and len(components) < 16:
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
    size_mb = os.path.getsize(out_mp3) / (1024 * 1024)
    print(f"BUILT audio/{uid}.mp3 -> {total_dur/60:.2f} min ({total_dur:.1f}s, {len(segments_out)} scenes, {size_mb:.1f} MB)", flush=True)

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
        ("ise_u1_40", "UNIT 1 • 40M", "Unit 1", "15",
         "Unit 1 Mega Masterclass (~40 Min): Safety Evolution, Policy (Sec 41B), Org (Sec 40B), Committee (41G) & ROI Budget",
         "यूनिट 1 (~40 मिनट महा-क्लास): सुरक्षा इतिहास, पॉलिसी, संगठन, सेफ्टी कमेटी, बजट, केस स्टडी व MCQs",
         ALL_U1,
         "<h3>Unit 1 (~40 Min Deep Dive) — Complete Revision Notes</h3><ul>"
         "<li><b>4 Eras:</b> Fatalistic (1800s Luck) → Mechanical Guarding (1881/1948 Laws) → Scientific (Heinrich 1931: 88/10/2) → Modern Proactive <b>PtD (Prevention through Design)</b>.</li>"
         "<li><b>Bhopal 1984 (MIC Leak):</b> Triggered <i>M.C. Mehta</i> Absolute Liability & <b>1987 Amendment Ch IV-A (Sec 41A–41H)</b>.</li>"
         "<li><b>Safety Policy (Sec 41B):</b> MD/Occupier signed — 1. Statement of Intent, 2. Organization, 3. Arrangements + MSDS + On-site Emergency Plan.</li>"
         "<li><b>Safety Org & Committee:</b> Line Accountability vs Staff Officer Advisory (<b>Sec 40B</b> ≥1000 workers) + <b>Sec 41G</b> 50:50 Joint Committee.</li>"
         "<li><b>Safety Budget:</b> CapEx (Light curtains, Hydrants, LEV) + OpEx (PPE, Drills, Medical) → 1:4 to 1:10 ROI.</li></ul>"),

        ("ise_u2_40", "UNIT 2 • 40M", "Unit 2", "15",
         "Unit 2 Mega Masterclass (~40 Min): Training, BBS & Bradley Curve, ISO Colors, 4 March, Incentives & Campaigns",
         "यूनिट 2 (~40 मिनट महा-क्लास): ट्रेनिंग, ड्यूपॉन्ट ब्रैडले कर्व, पोस्टर, 4 मार्च, प्रोएक्टिव इनाम व अभियान",
         ALL_U2,
         "<h3>Unit 2 (~40 Min Deep Dive) — Complete Revision Notes</h3><ul>"
         "<li><b>5 Training Stages:</b> TNA → Day-1 Induction (90-day risk) → OJT (Tell-Show-Do-Check) → Daily 5-Min Toolbox Talk (TBT) → Refresher, VR & Mock Drills (Kirkpatrick 4-Level Eval).</li>"
         "<li><b>BBS & DuPont Bradley Curve:</b> 1. Reactive → 2. Dependent → 3. Independent → 4. Interdependent (Peer Zero-Harm Culture); ABC psychological model.</li>"
         "<li><b>ISO/OSHA Visual Colors:</b> 🔴 Red Circle (Prohibition/Fire), 🟡 Yellow Triangle (Warning), 🟢 Green Square (First-Aid/Exit), 🔵 Blue Circle (Mandatory PPE).</li>"
         "<li><b>4 March National Safety Day:</b> NSC India (1966), Safe Man-Hours Scoreboard, Saved-PPE Display, Safety Pledge & Campaigns.</li>"
         "<li><b>Incentives Trap:</b> Avoid 'Zero-Injury' bonus (causes hiding!); reward Leading Metrics (Near-Miss reports, Kaizen & LOTO audits).</li></ul>"),

        ("ise_u3_40", "UNIT 3 • 40M", "Unit 3", "20",
         "Unit 3 Mega Masterclass (~40 Min): Accidents, Sec 88 Forms 18/18A/21, 4 E's, Ratios, AFR/SR, Dominos, RCA & Iceberg Cost",
         "यूनिट 3 (~40 मिनट महा-क्लास): दुर्घटना, फॉर्म 18/21, पिरामिड, AFR/SR न्यूमेरिकल, डॉमिनो, 5-Whys व आइसबर्ग लागत",
         ALL_U3,
         "<h3>Unit 3 (~40 Min Deep Dive) — Formulas, Forms & Theories</h3><ul>"
         "<li><b>Statutory Reporting:</b> Death or disablement <b>≥ 48 hours</b> = Reportable (<b>Sec 88, Form 18</b>); Dangerous Occurrence w/o injury = <b>Form 18A</b>; Annual Return = <b>Form 21</b>.</li>"
         "<li><b>4 E's & Ratios:</b> Engineering, Education, Enforcement, Encouragement; Unsafe Act (88%), Condition (10%), Unavoidable (2%); Heinrich <b>1:29:300</b> | Frank Bird <b>1:10:30:600</b>.</li>"
         "<li><b>IS 3786 Metrics:</b> <b>AFR</b> = (LTI × 10⁶)/Man-Hrs | <b>SR</b> = (Man-Days Lost × 10⁶)/Man-Hrs (Death = <b>6,000</b> mandays lost!).</li>"
         "<li><b>Heinrich 5 Dominos + Investigation:</b> Remove Domino #3 to save #4 & #5; Fact-Finding Golden Window (5-Whys + 4M Fishbone + CAPA); Supervisor as Heinrich's 'Key Man'.</li>"
         "<li><b>Iceberg Cost:</b> 10–20% Insured Direct Cost vs <b>80–90% Hidden Indirect Cost (4x–50x)</b>.</li></ul>"),

        ("ise_u4_40", "UNIT 4 • 40M", "Unit 4", "25",
         "Unit 4 Mega Masterclass (~40 Min): Machine Guards, Welding, Gas Cutting, NIOSH, Forklift, LOTO, Toxicity & Lung Diseases",
         "यूनिट 4 (~40 मिनट महा-क्लास): 4 मशीन गार्ड, वेल्डिंग, गैस कटिंग, NIOSH 23kg, फोर्कलिफ्ट, LOTO व फेफड़ों के रोग",
         ALL_U4,
         "<h3>Unit 4 (~40 Min Deep Dive) — Engineering & Health Controls</h3><ul>"
         "<li><b>Machine Guards (Sec 21):</b> Fixed, Interlocked, Adjustable, Self-Adjusting + Optical Light Curtains & Two-Hand Controls; In-running Nip Points.</li>"
         "<li><b>Welding & Gas Cutting:</b> Shade 10–12 Helmet, LEV Hood, 35-Ft Rule + Fire Watch; Black O₂ (<b>ZERO Oil/Grease!</b>) + Maroon C₂H₂ (≤15 PSI) + Flashback Arrestor + Soap test.</li>"
         "<li><b>Material Handling:</b> Revised NIOSH RWL (LC = <b>23 kg</b>, LI > 1.0 hazard); Forklift 3-point Stability Triangle (4–6\" low); Crane SWL, Outriggers & ≥10-ft HV wire gap.</li>"
         "<li><b>Electrical & LOTO:</b> Body Current (15mA Freeze, 50–100mA Fatal); Double Earthing + <b>30mA RCCB (30ms)</b>; OSHA 6-Step LOTO (1 Worker = 1 Lock = 1 Key).</li>"
         "<li><b>Toxicology & Lungs:</b> LD50/LC50 (lower = deadlier), TLV-TWA(8h)/STEL(15m)/Ceiling/IDLH; Silicosis, Asbestosis, Byssinosis (Monday Fever), Coal Pneumoconiosis, Metal Fume Fever (ZnO), Benzene; 5-Level Control Pyramid.</li></ul>"),

        ("ise_u5_40", "UNIT 5 • 40M", "Unit 5", "25",
         "Unit 5 Mega Masterclass (~40 Min): Fire Tetrahedron, IS 2190, PASS, LEL/UEL LPG, Factories Act 1948 & ISO 45001 PDCA",
         "यूनिट 5 (~40 मिनट महा-क्लास): फायर टेट्राहेड्रॉन, IS 2190, PASS, LEL/UEL, फैक्ट्रीज एक्ट 1948 व ISO 45001 PDCA",
         ALL_U5,
         "<h3>Unit 5 (~40 Min Deep Dive) — Fire, Indian Law & ISO Standards</h3><ul>"
         "<li><b>Fire Chemistry & Extinguishment:</b> Fire Tetrahedron (Fuel+O₂+Heat+Chain Reaction) → Starvation, Smothering, Cooling, Chain Break; Classes A/B/C/D/Elec & <b>IS 2190</b> Bands (3-yr Water/Foam/DCP, 5-yr CO₂ test) + PASS method.</li>"
         "<li><b>Flammability & LPG/PG Safety:</b> LPG <b>LEL 1.8% – UEL 9.5%</b> (1.5x heavier → Floor detectors @ 20% LEL + Auto ESD @ 40% LEL + Ex-d fittings).</li>"
         "<li><b>Factories Act 1948:</b> Sec 2m (≥10 w/ power or ≥20 w/o), Sec 7A Occupier Duty, Ch III Health (Sec 11–20, <b>14.2 m³</b>), Ch IV Safety (Sec 21–41 + Bhopal 1987 Ch IV-A <b>Sec 41A–41H</b> Right to Warn), Ch V Welfare (Sec 42–50), Sec 88 & Sec 92 Penalties.</li>"
         "<li><b>OHSAS 18001/18002 → ISO 45001:2018:</b> 10-clause Annex SL, Top Leadership, Worker Consultation, HIRA (Likelihood × Severity) & <b>PDCA Flywheel</b>.</li></ul>"),
    ]

    all_120 = []
    for u in units:
        all_120.extend(u[6])

    silence_wav = os.path.join(TMP_DIR, "silence_280ms.wav")
    gap_sec = 0.28
    make_silence_wav(silence_wav, gap_sec)

    sem = asyncio.Semaphore(12)
    print(f"Synthesizing {len(all_120)} deep Hindi scenes across 5 x ~40-min Masterclasses (cached skipped automatically)...", flush=True)
    results = await asyncio.gather(*[synth_scene(sem, idx, sc) for idx, sc in enumerate(all_120)])
    res_map = {key: (key, wp, dur, subs) for key, wp, dur, subs in results}

    output_list = []
    for uid, code, ulabel, marks, title, title_hi, scenes_spec, html in units:
        rec = build_unit_record(uid, code, ulabel, marks, title, title_hi, scenes_spec, res_map, silence_wav, gap_sec, html)
        output_list.append(rec)

    out_js = os.path.join(DATA_DIR, "questions_ise_40m.js")
    with open(out_js, "w", encoding="utf-8") as f:
        f.write("window.EXAM_ISE_40M = ")
        json.dump(output_list, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    tot_min = sum(q["totalDuration"] for q in output_list) / 60.0
    print(f"Wrote {out_js} ({len(output_list)} x ~40-min deep unit masterclasses; total = {tot_min:.2f} min)", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
