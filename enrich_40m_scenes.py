import json
import re

PATH = "data/questions_ise_40m.js"

# Split Hindi sentences safely to attach crisp context snippets to each of the 4 objects
def build_obj_details(speech: str, objects: list) -> list:
    sents = [s.strip() for s in re.split(r"[।.!?]+", speech) if len(s.strip()) > 10]
    details = []
    n_objs = max(1, len(objects))
    for i, obj in enumerate(objects):
        # Pick the most relevant sentence proportionally if exact slice falls short
        idx = min(len(sents) - 1, int((i / n_objs) * len(sents))) if sents else 0
        txt = sents[idx] if sents else obj
        if len(txt) > 95:
            txt = txt[:92].rstrip() + "..."
        details.append(txt)
    return details


# Rich domain pop-out triggers matched in real time against spoken Hindi words!
VOICE_TRIGGER_BANK = [
    (["हेलमेट", "पी पी ई", "चश्मा", "जूते", "ग्लव्स"], "🪖", "PPE SHIELD"),
    (["गियर", "बेल्ट", "पुली", "गार्ड", "निप पॉइंट"], "⚙️", "MACHINE GUARD"),
    (["भोपाल", "चौरासी", "मिथाइल", "यूनियन"], "☣️", "BHOPAL 1984"),
    (["इकतालीस बी", "पॉलिसी", "संविधान", "हस्ताक्षर"], "📜", "POLICY SEC 41B"),
    (["चालीस बी", "सेफ्टी ऑफिसर", "एक हजार"], "🦺", "SEC 40B OFFICER"),
    (["इकतालीस जी", "सेफ्टी कमेटी", "पचास"], "🤝", "50:50 COMMITTEE"),
    (["बजट", "कैपेक्स", "ओपेक्स", "निवेश", "आइसबर्ग"], "💰", "SAFETY ROI 1:5"),
    (["इंडक्शन", "टूलबॉक्स", "ट्रेनिंग", "रिफ्रेशर", "मॉक ड्रिल"], "🎓", "TRAINING & DRILL"),
    (["ब्रैडले", "बिहेवियर", "बी बी एस", "आदत"], "📈", "BRADLEY CURVE"),
    (["लाल", "पीला", "हरा", "नीला", "पोस्टर", "चार मार्च"], "🎨", "ISO COLOR CODE"),
    (["नियर-मिस", "बाल-बाल", "रेंच", "इनाम"], "⚠️", "NEAR-MISS ALERT"),
    (["अड़तालीस", "फॉर्म अठारह", "फॉर्म इक्कीस", "अठासी"], "📄", "STATUTORY FORM"),
    (["पिरामिड", "उनतीस", "छह सौ", "फ्रैंक बर्ड"], "🔺", "SAFETY PYRAMID"),
    (["फ्रीक्वेंसी", "सीवियरिटी", "छह हजार", "ए एफ आर"], "🧮", "IS 3786 METRIC"),
    (["डॉमिनो", "ताश", "तीसरा", "स्विस चीज"], "🧱", "DOMINO / SWISS"),
    (["फाइव वाइज", "फिशबोन", "रूट कॉज", "सुपरवाइजर"], "🔍", "RCA / 5-WHYS"),
    (["वेल्डिंग", "आर्क", "शेड", "एल ई वी", "पैंतीस"], "⚡", "ARC WELD SAFE"),
    (["ऑक्सीजन", "एसिटिलीन", "फ्लैशबैक", "तेल", "साबुन"], "🧪", "GAS CUTTING"),
    (["नायोश", "तेईस", "घुटनों", "कमर", "फोर्कलिफ्ट", "क्रेन"], "🚜", "NIOSH & CRANE"),
    (["मिलीएम्पियर", "अर्थिंग", "आर सी सी बी", "ई एल सी बी"], "🔌", "30mA RCCB TRIP"),
    (["लोटो", "ताला", "टैग", "चाबी", "स्टोर्ड"], "🔒", "6-STEP LOTO"),
    (["एल डी फिफ्टी", "टी एल वी", "सिलिकोसिस", "बाइसिनोसिस", "बेंजीन"], "🫁", "TOXICOLOGY / TLV"),
    (["एलिमिनेशन", "सब्स्टीट्यूशन", "इंजीनियरिंग"], "🔻", "CONTROL PYRAMID"),
    (["फायर", "आग", "टेट्राहेड्रॉन", "स्टार्वेशन", "स्मदरिंग", "कूलिंग"], "🔥", "FIRE SCIENCE"),
    (["पास", "पुश", "पिन", "नोजल", "फोम", "सी ओ टू"], "🧯", "PASS EXTINGUISH"),
    (["एल ई एल", "यू ई एल", "एल पी जी", "ब्लेव", "फ्लेमप्रूफ"], "💥", "LEL–UEL / BLEVE"),
    (["फैक्ट्रीज एक्ट", "चौदह दशमलव दो", "चैप्टर", "बानवे", "इंस्पेक्टर"], "⚖️", "FACTORIES ACT"),
    (["ओहसास", "पैंतालीस हजार एक", "पी डी सी ए", "ऑडिट"], "🔄", "ISO 45001 PDCA"),
]


def extract_triggers(speech: str) -> list:
    low = speech.lower()
    found = []
    for kws, icon, tag in VOICE_TRIGGER_BANK:
        if any(kw in low for kw in kws):
            found.append([kws[0], icon, tag, kws])
    return found[:8]


def main():
    raw = open(PATH, encoding="utf-8").read()
    data = json.loads(raw.split("window.EXAM_ISE_40M = ", 1)[1].rstrip(";\n "))
    code_map = {
        "ise_u1_40": "UNIT 1 • 38M",
        "ise_u2_40": "UNIT 2 • 35M",
        "ise_u3_40": "UNIT 3 • 37M",
        "ise_u4_40": "UNIT 4 • 38M",
        "ise_u5_40": "UNIT 5 • 40M",
    }
    total_segs = 0
    for q in data:
        if q["id"] in code_map:
            q["code"] = code_map[q["id"]]
        for seg in q["segments"]:
            seg["objDetails"] = build_obj_details(seg["speech"], seg["objects"])
            seg["triggers"] = extract_triggers(seg["speech"])
            total_segs += 1
    with open(PATH, "w", encoding="utf-8") as f:
        f.write("window.EXAM_ISE_40M = ")
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print(f"Enriched {len(data)} masterclasses ({total_segs} scenes) with objDetails & live voice triggers!")


if __name__ == "__main__":
    main()
