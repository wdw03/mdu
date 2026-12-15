// OEL-709 30-Minute Masterclass — Real-Time Voice-Synced Animation Engine + Units 1, 2 & 3 (23 Micro-Scenes)
(function () {
  window.VIDEO_SCENES = window.VIDEO_SCENES || {};
  const R3D = window.R3D;

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1);

  // Extract meaningful Hindi/English keywords from an object label like "⚖️ Section 41B Law"
  function objKeywords(label) {
    const clean = String(label || "")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .toLowerCase();
    const map = {
      "fatalistic": ["किस्मत", "फैटलिस्टिक", "अठारह", "भगवान"],
      "exposed": ["गियर", "खुले", "पट्टों", "कवर"],
      "compensation": ["मुआवजा", "घायल", "मजदूर"],
      "industrial": ["औद्योगिक", "क्रांति", "इंजीनियरों"],
      "design": ["डिजाइन", "पी टी डी", "प्रिवेंशन", "प्रोएक्टिव"],
      "airbag": ["एयरबैग", "ब्रेक", "सीटबेल्ट", "कार"],
      "stop": ["स्टॉप", "सेंसर", "बटन", "एर्गोनॉमिक"],
      "zero": ["जीरो", "एक्सीडेंट", "लक्ष्य", "सुरक्षित"],
      "policy": ["पॉलिसी", "संविधान", "घोषणापत्र"],
      "occupier": ["मैनेजिंग", "डायरेक्टर", "ऑक्युपायर", "हस्ताक्षर"],
      "41b": ["इकतालीस बी", "धारा", "कानूनी"],
      "pillars": ["इंटेंट", "ऑर्गनाइजेशन", "अरेंजमेंट्स", "तीन हिस्से"],
      "line": ["लाइन", "प्रोडक्शन", "फोरमैन"],
      "staff": ["स्टाफ", "ऑफिसर", "सलाहकार"],
      "40b": ["चालीस बी", "एक हजार", "फुल-टाइम"],
      "41g": ["इकतालीस जी", "पचास", "भोपाल", "सत्तासी"],
      "budget": ["बजट", "पूंजी", "कैपेक्स", "ऑपेक्स"],
      "roi": ["निवेश", "गुना", "आइसबर्ग", "मुनाफा"],
      "induction": ["इंडक्शन", "पहले दिन", "आग"],
      "ojt": ["ऑन-द-जॉब", "प्रैक्टिकल"],
      "toolbox": ["टूलबॉक्स", "टॉक", "मॉक ड्रिल", "रिफ्रेशर"],
      "bbs": ["बिहेवियर", "आदत", "हेलमेट"],
      "red": ["लाल", "खतरा", "निषेध"],
      "yellow": ["पीला", "सावधान", "फिसलन"],
      "green": ["हरा", "फर्स्ट-एड", "एग्जिट"],
      "blue": ["नीला", "अनिवार्य", "चश्मा"],
      "march": ["चार मार्च", "नेशनल सेफ्टी", "दिन"],
      "pledge": ["प्रतिज्ञा", "शपथ", "प्लेज"],
      "incentive": ["इनाम", "नियर-मिस", "प्रोएक्टिव"],
      "near-miss": ["नियर-मिस", "बाल-बाल", "रेंच"],
      "reportable": ["रिपोर्टेबल", "अड़तालीस घंटे", "मृत्यु"],
      "form": ["फॉर्म", "अठारह", "इक्कीस", "रजिस्टर"],
      "engineering": ["इंजीनियरिंग", "गार्ड", "इंटरलॉक"],
      "education": ["एजुकेशन", "सिखाना", "ट्रेनिंग"],
      "enforcement": ["एनफोर्समेंट", "नियम", "सख्ती"],
      "encouragement": ["एनकरेजमेंट", "इनाम", "इवेलुएशन"],
      "88%": ["अट्ठासी", "अनसेफ एक्ट", "गलती"],
      "10%": ["दस प्रतिशत", "अनसेफ कंडीशन", "तेल", "फर्श"],
      "pyramid": ["पिरामिड", "उनतीस", "तीन सौ", "फ्रैंक बर्ड"],
      "afr": ["फ्रीक्वेंसी", "ए एफ आर", "दस लाख"],
      "sr": ["सीवियरिटी", "एस आर", "मैन-डेज"],
      "domino": ["डॉमिनो", "ताश", "एंसेस्ट्री", "फॉल्ट"],
      "5-whys": ["फाइव वाइज", "फिशबोन", "बेयरिंग"],
      "supervisor": ["सुपरवाइजर", "फ्रंटलाइन", "शिफ्ट"],
      "iceberg": ["आइसबर्ग", "बर्फ", "डायरेक्ट", "इनडायरेक्ट"],
      "nip": ["निप पॉइंट", "शाफ्ट", "पुली", "बेल्ट"],
      "fixed": ["फिक्स्ड", "बोल्ट", "मेटल"],
      "interlock": ["इंटरलॉक्ड", "सेंसर", "सी एन सी"],
      "adjustable": ["एडजस्टेबल", "बैंड सॉ", "ड्रिल"],
      "self-adjusting": ["सेल्फ-एडजस्टेबल", "सर्कुलर", "स्प्रिंग"],
      "welding": ["वेल्डिंग", "आर्क", "शेड", "कॉर्निया"],
      "lev": ["धुएं", "एल ई वी", "एग्जॉस्ट"],
      "35-ft": ["पैंतीस", "फायर वॉच", "चिंगारी"],
      "o2": ["ऑक्सीजन", "एसिटिलीन", "मैरून", "काला"],
      "flashback": ["फ्लैशबैक", "नॉन-रिटर्न", "पी एस आई"],
      "oil": ["तेल", "ग्रीस", "साबुन"],
      "knees": ["घुटनों", "कमर", "ट्विस्ट"],
      "23": ["तेईस किलोग्राम", "नायोश"],
      "forklift": ["फोर्कलिफ्ट", "ट्रायंगल", "चार से छह", "हॉर्न"],
      "crane": ["क्रेन", "एस डब्ल्यू एल", "आउट्रिगर्स", "स्लिंग"],
      "50ma": ["मिलीएम्पियर", "झनझनाहट", "धड़कन"],
      "earthing": ["अर्थिंग", "अर्थ पिट", "जमीन"],
      "rccb": ["आर सी सी बी", "ई एल सी बी", "मिलीसेकंड"],
      "loto": ["लोटो", "ताला", "टैग", "चाबी", "स्टोर्ड"],
      "ld50": ["एल डी फिफ्टी", "टी एल वी", "टॉक्सिसिटी"],
      "silicosis": ["सिलिकोसिस", "एस्बेस्टोसिस", "बाइसिनोसिस", "न्यूमोकोनियोसिस"],
      "benzene": ["बेंजीन", "मेटल फ्यूम", "सॉल्वेंट"],
      "triangle": ["त्रिकोण", "फ्यूल", "ऑक्सीजन", "हीट"],
      "starvation": ["स्टार्वेशन", "स्मदरिंग", "कूलिंग"],
      "class a": ["क्लास ए", "लकड़ी", "कागज"],
      "class b": ["क्लास बी", "पेट्रोल", "फोम"],
      "class c": ["क्लास सी", "एल पी जी", "पाउडर"],
      "class d": ["क्लास डी", "धातुओं", "इलेक्ट्रिकल"],
      "pull": ["पास", "पुल", "पिन"],
      "aim": ["एम", "नोजल", "बेस"],
      "squeeze": ["स्क्वीज", "स्वीप", "हवा"],
      "lel": ["एल ई एल", "यू ई एल", "विस्फोटक", "डेढ़"],
      "14.2": ["चौदह", "क्यूबिक", "वेंटिलेशन", "चैप्टर थ्री"],
      "48": ["फैक्ट्रीज एक्ट", "टू एम", "सात ए"],
      "ohsas": ["ओहसास", "अठारह हजार", "पैंतालीस"],
      "pdca": ["पी डी सी ए", "प्लान", "चेक", "एक्ट"],
    };
    const out = [];
    for (const w of clean.split(/\s+/)) {
      if (w.length >= 3) out.push(w);
      if (map[w]) out.push(...map[w]);
    }
    for (const [k, vals] of Object.entries(map)) {
      if (clean.includes(k)) out.push(...vals);
    }
    return out;
  }

  function computeActiveObjIdx(seg, segP, sub, tAudio) {
    const objs = (seg && seg.objects) || [];
    if (!objs.length) return 0;
    const spoken = (sub && sub.text ? sub.text : "").toLowerCase();
    if (spoken) {
      let bestIdx = -1;
      let bestScore = 0;
      for (let i = 0; i < objs.length; i++) {
        const kws = objKeywords(objs[i]);
        let score = 0;
        for (const kw of kws) {
          if (kw.length >= 2 && spoken.includes(kw)) score += 1;
        }
        if (score > bestScore) {
          bestScore = score;
          bestIdx = i;
        }
      }
      if (bestIdx >= 0) return bestIdx;
    }
    return clamp(Math.floor(segP * objs.length), 0, objs.length - 1);
  }

  function card(ctx, x, y, w, h, title, lines, col, glow) {
    ctx.save();
    if (glow) {
      ctx.shadowColor = col;
      ctx.shadowBlur = 18;
    }
    ctx.fillStyle = glow ? "rgba(15,23,42,0.95)" : "rgba(15,23,42,0.86)";
    ctx.strokeStyle = col || "#38bdf8";
    ctx.lineWidth = glow ? 2.6 : 1.6;
    R3D.roundRect(ctx, x, y, w, h, 12);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.fillStyle = col || "#38bdf8";
    ctx.font = "bold 16px Segoe UI, sans-serif";
    ctx.fillText(title, x + 14, y + 25, w - 28);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "14px Segoe UI, sans-serif";
    (lines || []).forEach((ln, i) => {
      ctx.fillText(ln, x + 14, y + 48 + i * 20, w - 28);
    });
    ctx.restore();
  }

  function drawWorker(ctx, x, y, scale, pose, helmetCol, suitCol) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const tilt = pose === "bendBad" ? 0.55 : pose === "fall" ? 1.25 : 0;
    const knee = pose === "squat" ? 14 : 0;

    // Legs
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-8, -32 + knee);
    ctx.lineTo(-10 - knee * 0.4, -15 + knee * 0.5);
    ctx.lineTo(-10, 0);
    ctx.moveTo(8, -32 + knee);
    ctx.lineTo(10 + knee * 0.4, -15 + knee * 0.5);
    ctx.lineTo(10, 0);
    ctx.stroke();

    // Boots
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(-16, -5, 13, 6);
    ctx.fillRect(4, -5, 13, 6);

    // Torso & head tilted around hips
    ctx.save();
    ctx.translate(0, -32 + knee);
    ctx.rotate(tilt);
    ctx.fillStyle = suitCol || "#0284c7";
    R3D.roundRect(ctx, -13, -36, 26, 38, 7);
    ctx.fill();
    // High-vis vest strips
    ctx.fillStyle = "#fde047";
    ctx.fillRect(-9, -34, 4, 34);
    ctx.fillRect(5, -34, 4, 34);

    // Arms
    ctx.strokeStyle = "#f1c27d";
    ctx.lineWidth = 6;
    ctx.beginPath();
    if (pose === "raise") {
      ctx.moveTo(-12, -30); ctx.lineTo(-24, -52);
      ctx.moveTo(12, -30); ctx.lineTo(24, -52);
    } else if (pose === "lift" || pose === "squat" || pose === "bendBad") {
      ctx.moveTo(-11, -28); ctx.lineTo(-22, -6);
      ctx.moveTo(11, -28); ctx.lineTo(22, -6);
    } else {
      ctx.moveTo(-12, -28); ctx.lineTo(-20, -4);
      ctx.moveTo(12, -28); ctx.lineTo(20, -4);
    }
    ctx.stroke();

    // Head + Hardhat
    ctx.fillStyle = "#f1c27d";
    ctx.beginPath();
    ctx.arc(0, -48, 10, 0, Math.PI * 2);
    ctx.fill();
    if (helmetCol !== "none") {
      ctx.fillStyle = helmetCol || "#facc15";
      ctx.beginPath();
      ctx.arc(0, -51, 12, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(-14, -52, 28, 4);
    }
    ctx.restore();
    ctx.restore();
  }

  function drawFlame(ctx, x, y, size, t, hue) {
    ctx.save();
    ctx.translate(x, y);
    const sway = Math.sin(t * 9 + x) * 0.09;
    const h = size * (0.92 + 0.14 * Math.sin(t * 11));
    ctx.rotate(sway);
    ctx.fillStyle = hue || "#f97316";
    ctx.beginPath();
    ctx.moveTo(0, -h);
    ctx.bezierCurveTo(size * 0.6, -h * 0.4, size * 0.5, 0, 0, 0);
    ctx.bezierCurveTo(-size * 0.5, 0, -size * 0.6, -h * 0.4, 0, -h);
    ctx.fill();

    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.62);
    ctx.bezierCurveTo(size * 0.28, -h * 0.25, size * 0.24, -2, 0, -2);
    ctx.bezierCurveTo(-size * 0.24, -2, -size * 0.28, -h * 0.25, 0, -h * 0.62);
    ctx.fill();
    ctx.restore();
  }

  // Draws top live spoken-word spotlight strip AND bottom-of-stage Live Object Tray synced to voice!
  function beginStage(ctx, t, segP, lab, accentCol, tagText) {
    t = Math.max(0, t);
    const seg = lab && lab.seg ? lab.seg : { title: tagText, objects: [] };
    const sub = lab && lab.sub ? lab.sub : null;
    const tAudio = lab && typeof lab.tAudio === "number" ? lab.tAudio : t;
    const activeObj = computeActiveObjIdx(seg, segP, sub, tAudio);

    // 1. Live Spoken Keyword / Voice Strip (y: 52..90)
    ctx.save();
    ctx.fillStyle = "rgba(8,14,28,0.88)";
    ctx.strokeStyle = accentCol || "#38bdf8";
    ctx.lineWidth = 1.5;
    R3D.roundRect(ctx, 28, 50, 1224, 38, 10);
    ctx.fill();
    ctx.stroke();

    // Animated equalizer bars showing live speech
    for (let b = 0; b < 5; b++) {
      const bh = 6 + Math.abs(Math.sin(t * 10 + b * 1.1)) * 16;
      ctx.fillStyle = accentCol || "#38bdf8";
      ctx.fillRect(42 + b * 6, 69 - bh / 2, 4, bh);
    }

    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 12px Segoe UI, sans-serif";
    ctx.fillText("LIVE VOICE SYNC", 80, 73);

    // Render spoken words or topic title with live active-word highlight
    const rawLine = (sub && sub.text) ? sub.text : (seg.title || tagText || "");
    const words = rawLine.trim().split(/\s+/).slice(0, 14);
    let subP = segP;
    if (sub && sub.end > sub.start) {
      subP = clamp((tAudio - sub.start) / (sub.end - sub.start), 0, 1);
    }
    const activeWord = clamp(Math.floor(subP * words.length), 0, Math.max(0, words.length - 1));
    let wx = 198;
    ctx.font = "bold 14px Segoe UI, sans-serif";
    for (let i = 0; i < words.length && wx < 1195; i++) {
      const w = words[i];
      const ww = ctx.measureText(w).width;
      if (wx + ww > 1200) break;
      const isActive = i === activeWord;
      const isSpoken = i < activeWord;
      if (isActive) {
        ctx.fillStyle = accentCol || "#38bdf8";
        R3D.roundRect(ctx, wx - 4, 56, ww + 8, 24, 6);
        ctx.fill();
        ctx.fillStyle = "#080f1e";
      } else {
        ctx.fillStyle = isSpoken ? "#f8fafc" : "#64748b";
      }
      ctx.fillText(w, wx, 73);
      wx += ww + 8;
    }
    ctx.restore();

    // 2. Bottom-of-Stage Synchronized Object Spotlight Tray (y: 526..608)
    const objs = seg.objects || [];
    if (objs.length) {
      const trayY = 526;
      const gap = 14;
      const count = objs.length;
      const cardW = (1224 - gap * (count - 1)) / count;
      for (let i = 0; i < count; i++) {
        const cx = 28 + i * (cardW + gap);
        const appearAt = i * 0.22;
        const popped = segP >= appearAt * 0.85 || i <= activeObj;
        const isHot = i === activeObj;
        const pulse = isHot ? 1 + 0.025 * Math.sin(t * 9) : 1;

        ctx.save();
        ctx.translate(cx + cardW / 2, trayY + 38);
        ctx.scale(pulse, pulse);
        if (isHot) {
          ctx.shadowColor = accentCol || "#38bdf8";
          ctx.shadowBlur = 18;
        }
        ctx.fillStyle = isHot ? "rgba(15,35,62,0.96)" : popped ? "rgba(15,23,42,0.86)" : "rgba(15,23,42,0.45)";
        ctx.strokeStyle = isHot ? (accentCol || "#38bdf8") : popped ? "rgba(148,163,184,0.4)" : "rgba(100,116,139,0.2)";
        ctx.lineWidth = isHot ? 2.5 : 1.3;
        R3D.roundRect(ctx, -cardW / 2, -38, cardW, 76, 12);
        ctx.fill();
        ctx.stroke();

        // Status tag
        ctx.fillStyle = isHot ? (accentCol || "#38bdf8") : popped ? "#94a3b8" : "#475569";
        ctx.font = "bold 11px Segoe UI, sans-serif";
        ctx.fillText(isHot ? "▶ SPOKEN OBJECT NOW" : popped ? "✓ COVERED OBJECT" : "UPCOMING OBJECT", -cardW / 2 + 12, -16);

        // Object text
        ctx.fillStyle = isHot ? "#ffffff" : popped ? "#e2e8f0" : "#64748b";
        ctx.font = "bold 16px Segoe UI, sans-serif";
        ctx.fillText(objs[i], -cardW / 2 + 12, 14, cardW - 24);
        ctx.restore();
      }
    }
    return { activeObj, subP, seg };
  }

  function drawStageTitle(ctx, title, sub, col) {
    ctx.save();
    ctx.fillStyle = col || "#38bdf8";
    ctx.font = "bold 22px Segoe UI, sans-serif";
    ctx.fillText(title, 34, 120, 1210);
    if (sub) {
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "15px Segoe UI, sans-serif";
      ctx.fillText(sub, 34, 144, 1210);
    }
    ctx.restore();
  }

  window.ISE30_HUD = { clamp, lerp, card, drawWorker, drawFlame, beginStage, drawStageTitle };

  // =========================================================================
  // UNIT 1 SCENES (7)
  // =========================================================================
  window.VIDEO_SCENES.m_u1_intro = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#f59e0b", "Unit 1.1 Evolution");
    drawStageTitle(ctx, "Unit 1.1: Evolution of Safety — Fatalistic Era (1800–1900) → Engineering Era", "Purane jamane me hadson ko kismat mana jata tha, machine khuli chalti thi", "#fbbf24");

    // Old Unsafe Factory with exposed spinning gears & slipping hazard
    card(ctx, 40, 165, 570, 340, "🏭 1800s Fatalistic Era ('Kismat ka Dosh')", [
      "• Exposed Gears & Belts — zero machine guard",
      "• Oil spills & poor factory lighting",
      "• Reactive Compensation only after worker injury",
    ], "#ef4444", activeObj <= 2);

    // Animated exposed spinning gears
    const mesh = R3D.makeGear3DMesh(10, 44, 30, 16, "#ef4444");
    R3D.renderMesh3D(ctx, mesh, 230, 385, 1.35, t * 2.2, 0.25, 0.1, 200);
    const mesh2 = R3D.makeGear3DMesh(8, 36, 22, 14, "#f97316");
    R3D.renderMesh3D(ctx, mesh2, 340, 385, 1.35, -t * 2.75, -0.2, 0.1, 200);
    drawWorker(ctx, 470, 470, 1.25, activeObj === 2 ? "fall" : "idle", "none", "#64748b");
    if (activeObj >= 2) {
      card(ctx, 645, 165, 595, 340, "📜 Industrial Revolution Turning Point", [
        "• Thousands of factory injuries pushed safety engineering",
        "• Realization: Every accident has scientific root causes",
        "• Shift from Reactive Compensation → Proactive Prevention",
        "• H.W. Heinrich (1931): 88% unsafe act + 10% condition",
      ], "#38bdf8", activeObj === 3);
      R3D.drawArrow(ctx, 560, 330, 640, 330, "#fbbf24", 3);
    }
  };

  window.VIDEO_SCENES.m_u1_ptd = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#22c55e", "Unit 1.2 PtD");
    drawStageTitle(ctx, "Unit 1.2: Modern Proactive Safety — Prevention through Design (PtD)", "Machine aur factory design karte samay hi safety fit kar dena", "#4ade80");

    card(ctx, 40, 165, 380, 340, "📐 Blueprint Design-In Safety", [
      "• Built-in Safety Interlocks & Sensors",
      "• Emergency Stop Button at arm's reach",
      "• Acoustic enclosures & ergonomic layout",
    ], "#22c55e", activeObj === 0 || activeObj === 2);
    // Animated E-Stop & Guard Box
    ctx.save();
    ctx.fillStyle = "#fde047";
    R3D.roundRect(ctx, 130, 305, 190, 140, 14);
    ctx.fill();
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.arc(225, 375, 42 + Math.sin(t * 5) * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px Segoe UI";
    ctx.fillText("E-STOP", 196, 381);
    ctx.restore();

    card(ctx, 450, 165, 380, 340, "🚗 Modern Car Airbag & ABS Analogy", [
      "• Like Seatbelts & Airbags built into cars",
      "• ABS prevents skids BEFORE a crash happens",
      "• Same in factory: Guard before hand enters!",
    ], "#38bdf8", activeObj === 1);
    const car = R3D.makeCar3DMesh("#38bdf8");
    R3D.renderMesh3D(ctx, car, 640, 390, 2.3, t * 0.7, 0.25, 0, 260);

    card(ctx, 860, 165, 380, 340, "🛡️ Zero-Accident Safety Culture", [
      "• Goal: Every worker returns home safe",
      "• 80–90% accidents preventable via design",
      "• Safety = Core Value, not just checklist",
    ], "#a78bfa", activeObj === 3);
    drawWorker(ctx, 1050, 470, 1.35, "raise", "#22c55e", "#0284c7");
  };

  window.VIDEO_SCENES.m_u1_policy = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 1.3 Safety Policy");
    drawStageTitle(ctx, "Unit 1.3: Safety Policy — Company ka Likhit Suraksha Samvidhan (Sec 41B)", "Occupier/MD ke signature ke saath gate aur har department me lagaya jata hai", "#38bdf8");

    // Policy document center-left
    ctx.save();
    ctx.fillStyle = "#f8fafc";
    R3D.roundRect(ctx, 60, 170, 370, 330, 12);
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 20px Segoe UI";
    ctx.fillText("SAFETY POLICY (SEC 41B)", 92, 210);
    ctx.fillStyle = "#334155";
    ctx.font = "14px Segoe UI";
    ctx.fillText("1. Statement of Intent (Zero Harm)", 92, 250);
    ctx.fillText("2. Organization (Roles & Duties)", 92, 285);
    ctx.fillText("3. Arrangements (PPE, Training, Audit)", 92, 320);
    ctx.strokeStyle = activeObj === 1 ? "#ef4444" : "#2563eb";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(100, 445);
    ctx.bezierCurveTo(150, 405, 190, 465, 255, 425);
    ctx.stroke();
    ctx.fillStyle = "#dc2626";
    ctx.font = "bold 14px Segoe UI";
    ctx.fillText("✍️ MD / Occupier Signature", 92, 478);
    ctx.restore();

    const pillars = [
      ["1️⃣ Statement of Intent", "Safety above Production & Profit", "#22c55e", activeObj === 0 || activeObj === 3],
      ["2️⃣ Organization Setup", "Clear chain from MD to Floor Supervisor", "#fbbf24", activeObj === 3],
      ["3️⃣ Safety Arrangements", "Machine Guards, PPE, Medical & Sec 41B Law", "#38bdf8", activeObj === 2 || activeObj === 3],
    ];
    pillars.forEach((p, idx) => {
      card(ctx, 475, 170 + idx * 112, 760, 100, p[0], [p[1]], p[2], p[3]);
    });
  };

  window.VIDEO_SCENES.m_u1_org = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#a78bfa", "Unit 1.4 Organization");
    drawStageTitle(ctx, "Unit 1.4: Safety Organization — Line Authority vs Staff Advisory (Sec 40B)", "Line executes work on floor; Safety Officer advises & audits without conflict", "#c084fc");

    card(ctx, 450, 165, 380, 82, "🏛️ MD / Plant Head (Top)", ["Approves Safety Policy & Budget"], "#a78bfa", activeObj === 0);
    R3D.drawArrow(ctx, 560, 247, 310, 295, "#38bdf8", 3);
    R3D.drawArrow(ctx, 720, 247, 940, 295, "#fbbf24", 3);

    card(ctx, 60, 298, 520, 200, "⚙️ LINE ORGANIZATION (Direct Action)", [
      "• Production Head → Foreman → Shop Supervisor → Worker",
      "• Direct responsibility for safe machine execution",
      "• Stops unsafe work & supplies PPE daily on shop floor",
    ], "#38bdf8", activeObj === 0 || activeObj === 1);

    card(ctx, 660, 298, 580, 200, "🦺 STAFF ADVISORY (Safety Officer — Sec 40B)", [
      "• Mandatory under Factories Act if Workers ≥ 1000",
      "• Conducts HIRA, Audits, Near-Miss Investigation & Training",
      "• Advises both MD & Line Supervisors on statutory safety",
    ], "#fbbf24", activeObj >= 2);
  };

  window.VIDEO_SCENES.m_u1_committee = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#22c55e", "Unit 1.5 Committee");
    drawStageTitle(ctx, "Unit 1.5: Safety Committee (Sec 41G — 50:50 Joint Partnership)", "1984 Bhopal Gas Tragedy ke baad 1987 Amendment Ch IV-A me mandatory kiya gaya", "#4ade80");

    card(ctx, 40, 170, 560, 155, "👔 Management Reps (50%)", ["Plant Manager, Safety Officer, Maintenance Head", "Approves engineering controls & capital funds"], "#38bdf8", activeObj === 0 || activeObj === 1);
    card(ctx, 680, 170, 560, 155, "👷 Shop-Floor Worker Reps (50%)", ["Machine Operators, Electricians, Welder Reps", "Raises daily hazards, broken guards & noise issues"], "#22c55e", activeObj === 0 || activeObj === 1);

    card(ctx, 40, 355, 1200, 150, "⚖️ Balance Scale & Statutory Mandate (Sec 41G • Quarterly Meetings)", [
      "• Added after 1984 Bhopal Gas Disaster via 1987 Amendment (Chapter IV-A Sec 41A–41H)",
      "• Reviews accident reports, PPE quality, emergency evacuation drills & hazard closure",
    ], "#fbbf24", activeObj >= 2);
  };

  window.VIDEO_SCENES.m_u1_budget = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 1.6 Budget");
    drawStageTitle(ctx, "Unit 1.6: Budgeting for Safety — CapEx, OpEx & Zero-Accident ROI", "₹1 safety investment bachata hai ₹4 se ₹6 tak ka chhipa hua accident kharch!", "#38bdf8");

    card(ctx, 40, 170, 380, 330, "🏗️ CapEx (Long-Term Capital)", [
      "• Light Curtains & CNC Interlocks",
      "• Fire Hydrant Ring & Sprinklers",
      "• LEV Chemical Fume Hoods",
      "• Acoustic Isolation Cabins",
    ], "#38bdf8", activeObj === 0);

    card(ctx, 450, 170, 380, 330, "🧤 OpEx (Recurring Annual)", [
      "• Helmets, Harness & Steel Boots",
      "• Gas Detector Calibration & Refill",
      "• Annual Worker Medical Checkups",
      "• Safety Training & Mock Drills",
    ], "#22c55e", activeObj === 1);

    card(ctx, 860, 170, 380, 330, "💰 High Safety ROI (1 : 5)", [
      "• Direct + Indirect Accident Cost ↓",
      "• Zero Machine Downtime Losses",
      "• Lower Workers' Comp Insurance",
      "• ₹1 Spend → ₹4–₹6 Saved!",
    ], "#fbbf24", activeObj >= 2);
  };

  window.VIDEO_SCENES.m_u1_officer = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#fbbf24", "Unit 1.5 Sec 40B Officer");
    drawStageTitle(ctx, "Unit 1.5: Role of Safety Officer (Section 40B, Factories Act 1948)", "1000+ workers ya hazardous plant me full-time Safety Officer ke 5 mukhya kaam", "#fbbf24");
    const duties = [
      ["⚖️ Section 40B Law", "Mandatory when workers ≥ 1000", "#fbbf24"],
      ["🔍 Accident Investigation", "Find root causes & near-miss logs", "#ef4444"],
      ["🧯 Fire & PPE Training", "Conduct hands-on safety drills", "#22c55e"],
      ["📁 Statutory Reports", "Liaise with Factory Inspector (Form 18)", "#38bdf8"],
    ];
    duties.forEach((d, idx) => {
      card(ctx, 40 + idx * 305, 195, 290, 290, d[0], [d[1]], d[2], activeObj === idx);
    });
  };

  // =========================================================================
  // UNIT 2 SCENES (7)
  // =========================================================================
  window.VIDEO_SCENES.m_u2_train1 = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 2.1 Induction & OJT");
    drawStageTitle(ctx, "Unit 2.1: Safety Training — Induction Orientation & On-the-Job Training", "Naye worker ko Day 1 par Exit/Assembly & SOP ke saath live machine training", "#38bdf8");
    const lvls = [
      ["🎓 1. Induction Orientation", "Day-1 plant rules, fire hazards & alarms", "#22c55e"],
      ["🚪 2. Exit & Assembly Point", "Know escape doors & safe assembly spot", "#fbbf24"],
      ["🔧 3. On-the-Job (OJT)", "Mentor demonstrates LOTO, E-Stop & SOP", "#38bdf8"],
      ["🪖 4. Basic PPE Kit", "Helmet, goggles, gloves & steel-toe fit", "#a78bfa"],
    ];
    lvls.forEach((l, i) => {
      card(ctx, 40 + i * 305, 180, 290, 315, l[0], [l[1]], l[2], activeObj === i);
    });
  };

  window.VIDEO_SCENES.m_u2_train2 = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#f43f5e", "Unit 2.2 TBT & Mock Drills");
    drawStageTitle(ctx, "Unit 2.2: Refresher Training, 5-Min Toolbox Talk & Siren Mock Drills", "Har roz kaam se pehle 5-min briefing aur achanak evacuation mock drill", "#fb7185");
    const lvls = [
      ["🔄 Refresher (6–12 Mo)", "Breaks complacency & updates new SOPs", "#38bdf8"],
      ["🗣️ 5-Min Toolbox Talk", "Daily shift hazards discussed at workstation", "#fbbf24"],
      ["🚨 Siren Mock Drill", "2-minute orderly evacuation to assembly point", "#ef4444"],
      ["🧯 Extinguisher Drill", "Hands-on PASS practice with real team", "#22c55e"],
    ];
    lvls.forEach((l, i) => {
      card(ctx, 40 + i * 305, 180, 290, 315, l[0], [l[1]], l[2], activeObj === i);
    });
  };

  window.VIDEO_SCENES.m_u2_aware = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#22c55e", "Unit 2.3 BBS Awareness");
    drawStageTitle(ctx, "Unit 2.3: Creating Awareness & Behavior-Based Safety (BBS)", "Safety videos, bulletin boards, family letters aur buddy-check se suraksha aadat banti hai", "#4ade80");
    card(ctx, 40, 175, 580, 325, "🧠 Behavior-Based Safety & Case Videos", [
      "• Rules fail unless safe behavior becomes daily habit",
      "• Animated safety films & near-miss case boards",
      "• Family safety letters remind WHY to return safe",
    ], "#38bdf8", activeObj <= 2);
    drawWorker(ctx, 470, 465, 1.25, "idle", "#facc15", "#0284c7");

    card(ctx, 660, 175, 580, 325, "🤝 Peer Buddy Care (Culture)", [
      "• Fellow worker politely reminds buddy to wear goggles",
      "• Openly reporting near-misses without fear",
      "• Zero shortcuts even when supervisor isn't watching",
    ], "#22c55e", activeObj === 3);
    drawWorker(ctx, 1110, 465, 1.25, "raise", "#22c55e", "#0284c7");
  };

  window.VIDEO_SCENES.m_u2_posters = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#fbbf24", "Unit 2.4 ISO Colors");
    drawStageTitle(ctx, "Unit 2.4: Safety Posters & ISO/OSHA Visual Color Codes", "Tasveerein aur rang words se 10x tezi se yaad rehte hain", "#fbbf24");
    const cols = [
      ["🔴 RED — Danger & Fire", "Stop / No Smoking / Extinguisher", "#ef4444"],
      ["🟡 YELLOW — Warning", "Forklift Zone / Slippery Floor / HV", "#facc15"],
      ["🟢 GREEN — First Aid & Exit", "Emergency Exit / Eye Wash / First Aid", "#22c55e"],
      ["🔵 BLUE — Mandatory PPE", "Wear Helmet, Goggles, Ear Muffs", "#3b82f6"],
    ];
    cols.forEach((c, i) => {
      card(ctx, 40 + i * 305, 175, 290, 320, c[0], [c[1]], c[2], activeObj === i);
    });
  };

  window.VIDEO_SCENES.m_u2_displays = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 2.5 Displays & 4 March");
    drawStageTitle(ctx, "Unit 2.5: Scoreboards, Saved PPE Showcase & 4 March National Safety Day", "Gate scoreboard (365 Safe Days), tuta chashma showcase aur 4 March Safety Week", "#38bdf8");
    const days = 365 + Math.floor(t * 2) % 30;
    card(ctx, 50, 175, 570, 325, "📟 Digital Zero-Accident Scoreboard", [
      `DAYS WITHOUT LOST-TIME INJURY: ${days}`,
      "• Cracked goggles & crushed steel-toe displayed at gate",
      "• Proof that PPE literally saved eyes & feet!",
    ], "#22c55e", activeObj <= 1);
    card(ctx, 660, 175, 580, 325, "🎉 4 March — National Safety Day / Week", [
      "• Founded: National Safety Council of India (1966)",
      "• Safety Skits, Quizzes, Posters & Slogan contests",
      "• Entire plant celebrates safe work culture together",
    ], "#fbbf24", activeObj >= 2);
  };

  window.VIDEO_SCENES.m_u2_awards = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#22c55e", "Unit 2.6 Proactive Incentives");
    drawStageTitle(ctx, "Unit 2.6: Safety Awards & Proactive Incentive Schemes", "Warning: Zero-Injury bonus se chot chhipayi jati hai — Near-Miss report & PPE compliance par inaam do!", "#4ade80");
    card(ctx, 40, 175, 390, 325, "⚠️ Avoid Injury Hiding Trap", [
      "• Rewarding 'Zero Injuries' alone causes hiding",
      "• Small cuts stay secret & grow lethal",
    ], "#ef4444", activeObj === 2);
    card(ctx, 455, 175, 385, 325, "📝 Proactive Near-Miss Award", [
      "• Reward top Hazard & Near-Miss reporters",
      "• Reward 100% PPE & LOTO audits",
    ], "#22c55e", activeObj === 1);
    card(ctx, 865, 175, 375, 325, "🏆 100 Safe Days Trophy", [
      "• Best Safe Dept Rolling Trophy & Dinner",
      "• Recognizes proactive team discipline",
    ], "#fbbf24", activeObj === 0 || activeObj === 3);
  };

  window.VIDEO_SCENES.m_u2_pledge = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#f43f5e", "Unit 2.7 Pledge & Campaigns");
    drawStageTitle(ctx, "Unit 2.7: Collective Safety Pledge & Targeted Safety Campaigns", "Safety oath + focused drives (Electrical Safety Week, Road/Forklift Drive) build unbreakable culture", "#fb7185");
    const camps = [
      ["✋ Safety Pledge Oath", "Sworn on 4 March / shift start: No shortcuts!", "#38bdf8"],
      ["📢 Electrical Campaign", "Check ELCB, earthing pits & wet cords", "#fbbf24"],
      ["🛣️ Road & Forklift Drive", "100% helmet & blind-corner horn compliance", "#f97316"],
      ["🛡️ Unbreakable Culture", "Posters + Training + Awards + Pledge", "#22c55e"],
    ];
    camps.forEach((c, i) => {
      card(ctx, 40 + i * 305, 180, 290, 315, c[0], [c[1]], c[2], activeObj === i);
    });
  };

  // =========================================================================
  // UNIT 3 SCENES (9)
  // =========================================================================
  window.VIDEO_SCENES.m_u3_concept = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#ef4444", "Unit 3.1 Accident vs Near-Miss");
    drawStageTitle(ctx, "Unit 3.1: Accident vs Injury vs Near-Miss (Falling Wrench Example)", "Aaj ka Near-Miss kal ka bada hadsa hota hai — chhote sanket ko kabhi ignore mat karo", "#f87171");

    const dropY = 230 + ((t * 95) % 190);
    card(ctx, 40, 170, 580, 330, "💥 Falling Wrench Scenario (Crane Drop)", [
      "• Unplanned & uncontrolled release of energy",
      "• Case A (Hits Helmet/Body) = ACCIDENT / INJURY",
      "• Case B (Misses by 2 inches) = NEAR-MISS (Warning!)",
    ], "#ef4444", activeObj <= 1);

    // Animated falling wrench next to worker
    ctx.save();
    ctx.fillStyle = "#94a3b8";
    R3D.roundRect(ctx, 420, dropY, 18, 42, 4);
    ctx.fill();
    ctx.fillStyle = "#ef4444";
    ctx.font = "bold 13px Segoe UI";
    ctx.fillText("🔧 WRENCH DROP!", 385, dropY - 8);
    drawWorker(ctx, 515, 470, 1.3, "idle", "#facc15", "#0284c7");
    ctx.restore();

    card(ctx, 660, 170, 580, 330, "⚠️ Why Near-Miss Reporting Saves Lives", [
      "• Same unsafe root cause (loose crane latch)",
      "• Zero injury today purely by luck — not safety!",
      "• Fixing near-misses cuts major injuries sharply",
    ], "#fbbf24", activeObj >= 2);
  };

  window.VIDEO_SCENES.m_u3_reportable = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 3.2 Reportable Sec 88");
    drawStageTitle(ctx, "Unit 3.2: Reportable vs Non-Reportable Accidents (Factories Act Sec 88)", "Death ya ≥48 ghante absent = Reportable (Form 18); <48 ghante first aid = Non-Reportable", "#38bdf8");

    card(ctx, 40, 175, 580, 325, "🏥 REPORTABLE ACCIDENT (≥ 48 Hours)", [
      "• Death OR disablement preventing work for ≥ 48 hours",
      "• Must notify Factory Inspector via FORM 18",
      "• Dangerous Occurrence (explosion/collapse) → FORM 18A",
      "• Legal Mandate: Section 88, Factories Act 1948",
    ], "#ef4444", activeObj === 0 || activeObj >= 2);

    card(ctx, 660, 175, 580, 325, "🩹 NON-REPORTABLE ACCIDENT (< 48 Hours)", [
      "• Minor cut, scratch or bruise treated in First-Aid room",
      "• Worker returns to duty WITHIN 48 hours",
      "• Recorded in internal First-Aid Logbook only",
      "• Still investigated internally to prevent repeat!",
    ], "#22c55e", activeObj === 1);
  };

  window.VIDEO_SCENES.m_u3_prevention = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#22c55e", "Unit 3.3 4 E's");
    drawStageTitle(ctx, "Unit 3.3: Principles of Accident Prevention — The 4 E's + Heinrich Steps", "Engineering, Education, Enforcement & Encouragement milkar zero-accident banate hain", "#4ade80");
    const es = [
      ["⚙️ 1. ENGINEERING", "Remove hazard via machine guards & interlocks", "#38bdf8"],
      ["🎓 2. EDUCATION", "Train workers on hazards & SOPs", "#22c55e"],
      ["👮 3. ENFORCEMENT", "Strict permit, helmet & safety rule checks", "#ef4444"],
      ["🌟 4. ENCOURAGEMENT", "Awards, audits & Fact→Analysis→Remedy", "#fbbf24"],
    ];
    es.forEach((e, i) => {
      card(ctx, 40 + i * 305, 180, 290, 315, e[0], [e[1]], e[2], activeObj === i);
    });
  };

  window.VIDEO_SCENES.m_u3_unsafe = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#fbbf24", "Unit 3.4 Ratios");
    drawStageTitle(ctx, "Unit 3.4: Unsafe Act (88%) vs Condition (10%) & Accident Ratio Pyramids", "Heinrich Pyramid (1:29:300) aur Frank Bird Pyramid (1:10:30:600)", "#fbbf24");

    card(ctx, 40, 175, 580, 325, "📊 Root Breakdown of Causes", [
      "• 88% UNSAFE ACT: Removing guard, bypassing LOTO, no PPE",
      "• 10% UNSAFE CONDITION: Oily floor, frayed wire, dim light",
      "• 2% UNPREVENTABLE: Sudden natural calamity / Act of God",
    ], "#38bdf8", activeObj <= 2);

    // Draw Heinrich / Bird Pyramid on right
    const layers = [
      ["1 Major / Fatal", "#ef4444", 120],
      ["29 Minor (Bird: 10)", "#f97316", 220],
      ["300 Near-Miss (Bird: 30+600)", "#22c55e", 340],
    ];
    card(ctx, 650, 175, 590, 325, "🔺 Heinrich 1:29:300 & Frank Bird 1:10:30:600", [], "#fbbf24", activeObj === 3);
    layers.forEach((ly, i) => {
      const w = ly[2];
      const lx = 945 - w / 2;
      const y = 240 + i * 74;
      ctx.fillStyle = ly[1];
      R3D.roundRect(ctx, lx, y, w, 58, 8);
      ctx.fill();
      ctx.fillStyle = "#080f1e";
      ctx.font = "bold 14px Segoe UI";
      ctx.fillText(ly[0], lx + 12, y + 34, w - 24);
    });
  };

  window.VIDEO_SCENES.m_u3_rates = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 3.5 AFR & SR");
    drawStageTitle(ctx, "Unit 3.5: Safety Metrics — Frequency Rate (AFR) & Severity Rate (SR)", "10 Lakh (10⁶) working man-hours ke base par factory ka safety score nikalta hai", "#38bdf8");

    card(ctx, 40, 175, 580, 155, "📊 Accident Frequency Rate (AFR)", [
      "AFR = (Disabling Injuries × 1,000,000) / Total Man-Hours",
      "Measures HOW OFTEN accidents happen in plant",
    ], "#38bdf8", activeObj === 0 || activeObj === 2);

    card(ctx, 660, 175, 580, 155, "📉 Accident Severity Rate (SR)", [
      "SR = (Total Man-Days Lost × 1,000,000) / Total Man-Hours",
      "Measures HOW SERIOUS the injuries were",
    ], "#f43f5e", activeObj === 1);

    card(ctx, 40, 355, 1200, 145, "🧮 Solved Exam Numerical (5,00,000 Man-Hours • 2 Accidents • 60 Days Lost)", [
      "• AFR = (2 × 10,00,000) / 5,00,000 = 4.0 per million man-hours",
      "• SR  = (60 × 10,00,000) / 5,00,000 = 120.0 days lost per million man-hours",
    ], "#22c55e", activeObj === 3);
  };

  window.VIDEO_SCENES.m_u3_domino = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#f97316", "Unit 3.6 Domino Theory");
    drawStageTitle(ctx, "Unit 3.6: Heinrich's 5 Domino Sequence — Domino #3 Hatate hi Accident Rukta Hai!", "1 Ancestry → 2 Fault → 3 Unsafe Act/Cond → 4 Accident → 5 Injury", "#fb923c");

    const dominos = [
      ["1. Ancestry", "Environment", "#94a3b8", 0.35],
      ["2. Person Fault", "Carelessness", "#facc15", 0.35],
      ["3. UNSAFE ACT", "REMOVED!", "#22c55e", 0],
      ["4. ACCIDENT", "SAVED!", "#38bdf8", 0],
      ["5. INJURY", "ZERO HARM!", "#38bdf8", 0],
    ];
    dominos.forEach((d, i) => {
      const x = 65 + i * 235;
      const lift = i === 2 ? -35 : 0;
      ctx.save();
      ctx.translate(x + 90, 370 + lift);
      ctx.rotate(activeObj >= 2 && i < 2 ? d[3] : 0);
      ctx.fillStyle = i === 2 ? "#22c55e" : "rgba(15,23,42,0.92)";
      ctx.strokeStyle = d[2];
      ctx.lineWidth = 3;
      R3D.roundRect(ctx, -85, -135, 170, 230, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = i === 2 ? "#080f1e" : d[2];
      ctx.font = "bold 17px Segoe UI";
      ctx.fillText(d[0], -70, -85, 140);
      ctx.fillStyle = i === 2 ? "#080f1e" : "#e2e8f0";
      ctx.font = "14px Segoe UI";
      ctx.fillText(d[1], -70, -45, 140);
      ctx.restore();
    });
  };

  window.VIDEO_SCENES.m_u3_investigate = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 3.7 5-Whys");
    drawStageTitle(ctx, "Unit 3.7: Accident Investigation — Fact-Finding, 5-Whys & Fishbone RCA", "Dosh madhne (Blame) ki jagah asli Root Cause dhundhna zaroori hai", "#38bdf8");

    card(ctx, 40, 170, 480, 330, "🔍 6 Investigation Steps (Fact-Finding)", [
      "1. Secure scene & rescue injured first",
      "2. Preserve oil marks, broken tools & photos",
      "3. Interview witnesses separately",
      "4. Apply 5-Whys & Fishbone (4M Diagram)",
      "5. Implement Engineering CAPA fix",
    ], "#38bdf8", activeObj === 0 || activeObj === 3);

    card(ctx, 555, 170, 685, 330, "❓ Live 5-Whys Root Cause Example (Oil Slip)", [
      "Why 1? Worker slipped on floor → Oil spill on walkway",
      "Why 2? Why was oil leaking? → Bearing seal failed",
      "Why 3? Why did seal fail? → Missed preventive check",
      "Why 4? Why missed? → Maintenance tracker not updated",
      "ROOT CAUSE: Schedule PM inspection + drip tray!",
    ], "#22c55e", activeObj === 1 || activeObj === 2);
  };

  window.VIDEO_SCENES.m_u3_records = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#22c55e", "Unit 3.8 Records & Supervisor");
    drawStageTitle(ctx, "Unit 3.8: Documentation (Form 21, Reports, CAPA) & Supervisory Role", "Supervisor shop floor ki first line of defense aur team ka role model hota hai", "#4ade80");
    const docs = [
      ["📒 Form 21 & First-Aid", "Statutory Register of Accidents", "#38bdf8"],
      ["🗂️ Dept Accident Report", "Sketch, witness statement & RCA", "#fbbf24"],
      ["👷 Supervisor Duties", "Pre-shift check, JSA & PPE model", "#22c55e"],
      ["✅ CAPA Closure Log", "Owner + target date verification", "#a78bfa"],
    ];
    docs.forEach((d, i) => {
      card(ctx, 40 + i * 305, 180, 290, 315, d[0], [d[1]], d[2], activeObj === i);
    });
  };

  window.VIDEO_SCENES.m_u3_cost = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 3.9 Iceberg Cost");
    drawStageTitle(ctx, "Unit 3.9: Cost of Accident — Heinrich's Iceberg Theory (10–20% vs 80–90%)", "Waterline ke upar sirf medical bill dikhta hai; niche 4–5x bada chhipa nuksan hota hai!", "#38bdf8");

    // Draw glowing Iceberg on left half
    ctx.save();
    ctx.fillStyle = "rgba(14,165,233,0.18)";
    ctx.fillRect(40, 285, 520, 215);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(40, 285); ctx.lineTo(560, 285); ctx.stroke();

    // Tip (Direct)
    ctx.fillStyle = "#bae6fd";
    ctx.beginPath(); ctx.moveTo(235, 285); ctx.lineTo(300, 175); ctx.lineTo(365, 285); ctx.closePath(); ctx.fill();
    // Submerged (Indirect)
    ctx.fillStyle = "#0284c7";
    ctx.beginPath(); ctx.moveTo(235, 285); ctx.lineTo(150, 385); ctx.lineTo(295, 492); ctx.lineTo(445, 385); ctx.lineTo(365, 285); ctx.closePath(); ctx.fill();

    ctx.fillStyle = "#080f1e"; ctx.font = "bold 14px Segoe UI";
    ctx.fillText("10–20% Direct", 248, 265);
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 18px Segoe UI";
    ctx.fillText("80–90% HIDDEN INDIRECT", 190, 375);
    ctx.restore();

    card(ctx, 595, 170, 645, 120, "🧊 Direct Insured Cost (Tip of Iceberg)", [
      "• Hospitalization, medicines & workers' compensation",
    ], "#bae6fd", activeObj === 0);
    card(ctx, 595, 310, 645, 190, "🌊 Uninsured Hidden Indirect Costs (80–90%!)", [
      "• Production assembly stoppage & damaged CNC/machines",
      "• Hiring & training replacement worker + scrap product",
      "• Legal fines, court time & brand reputation loss",
    ], "#38bdf8", activeObj >= 1);
  };
})();
