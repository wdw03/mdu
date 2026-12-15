// OEL-709 40-Min Deep Masterclasses — Real-Time Voice-Synced Motion Engine + 8 Bespoke Visualizers
(function () {
  window.VIDEO_SCENES = window.VIDEO_SCENES || {};
  const R3D = window.R3D;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Extended Bilingual Hindi/English Voice-to-Object Matcher across all 5 Units
  function extractKws(label) {
    const clean = String(label || "").toLowerCase();
    const out = clean.replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter((w) => w.length >= 2);
    const syn = [
      ["fatalistic", ["किस्मत", "फैटलिस्टिक", "भगवान", "अठारह"]],
      ["luck", ["किस्मत", "अठारह", "कर्म"]],
      ["guard", ["गार्ड", "जाली", "फेंसिंग", "इक्कीस"]],
      ["heinrich", ["हेनरीख", "पचहत्तर", "अट्ठासी"]],
      ["ptd", ["डिजाइन", "पी टी डी", "प्रिवेंशन", "एयरबैग"]],
      ["airbag", ["एयरबैग", "सीटबेल्ट", "कार", "ब्रेक"]],
      ["reactive", ["रिएक्टिव", "पुरानी", "लागत", "मुआवजा"]],
      ["proactive", ["प्रोएक्टिव", "हीरा", "नियर-मिस", "भविष्य"]],
      ["bhopal", ["भोपाल", "चौरासी", "मिथाइल", "यूनियन"]],
      ["41b", ["इकतालीस बी", "पॉलिसी", "एम एस डी एस"]],
      ["41g", ["इकतालीस जी", "पचास", "सत्तासी", "कमेटी"]],
      ["40b", ["चालीस बी", "एक हजार", "ऑफिसर"]],
      ["occupier", ["ऑक्युपायर", "डायरेक्टर", "हस्ताक्षर", "दस्तखत"]],
      ["intent", ["इंटेंट", "इरादे", "मुनाफे"]],
      ["line", ["लाइन", "कप्तान", "प्रोडक्शन", "सुपरवाइजर"]],
      ["staff", ["स्टाफ", "कोच", "एडवाइजरी", "ऑफिसर"]],
      ["contractor", ["ठेका", "कॉन्ट्रैक्ट", "गेट"]],
      ["union", ["यूनियन", "मजदूर", "प्रतिनिधि"]],
      ["capex", ["कैपेक्स", "स्थायी", "हाइड्रेंट", "लाइट"]],
      ["opex", ["ओपेक्स", "दैनिक", "रिफिल", "मेडिकल"]],
      ["roi", ["आर ओ आई", "निवेश", "रुपया", "बचत"]],
      ["tna", ["टी एन ए", "जरूरत", "विभाग"]],
      ["induction", ["इंडक्शन", "नब्बे", "पहले दिन"]],
      ["tell", ["टेल", "शो", "डू", "चेक"]],
      ["tbt", ["टूलबॉक्स", "टी बी टी", "पांच से दस"]],
      ["mock", ["मॉक ड्रिल", "सायरन", "असेंबली"]],
      ["kirkpatrick", ["किर्कपैट्रिक", "रिएक्शन", "लर्निंग", "बिहेवियर"]],
      ["bradley", ["ब्रैडले", "ड्यूपॉन्ट", "डिपेंडेंट", "इंटरडिपेंडेंट"]],
      ["abc", ["ए बी सी", "शॉर्टकट", "जल्दबाजी", "कम्फर्ट"]],
      ["poster", ["पोस्टर", "साठ हजार", "चित्र"]],
      ["red", ["लाल", "रेड", "निषेध", "आग"]],
      ["yellow", ["पीला", "येलो", "चेतावनी", "त्रिकोण"]],
      ["green", ["हरा", "ग्रीन", "फर्स्ट-एड", "एग्जिट"]],
      ["blue", ["नीला", "ब्लू", "अनिवार्य", "पी पी ई"]],
      ["scoreboard", ["स्कोरबोर्ड", "एल ई डी", "तीन सौ"]],
      ["march", ["चार मार्च", "छियासठ", "नेशनल सेफ्टी"]],
      ["pledge", ["शपथ", "प्लेज", "कसम", "परिवार"]],
      ["trophy", ["ट्रॉफी", "अवॉर्ड", "मंच", "सम्मान"]],
      ["trap", ["ट्रैप", "छिपाने", "बोनस", "दबाव"]],
      ["campaign", ["कैंपेन", "मानसून", "अभियान", "हाइड्रेशन"]],
      ["48", ["अड़तालीस", "धारा अठासी", "मृत्यु"]],
      ["form 18", ["फॉर्म अठारह", "इंस्पेक्टर", "डेंजरस"]],
      ["4 e", ["इंजीनियरिंग", "एजुकेशन", "एनफोर्समेंट", "एनकरेजमेंट"]],
      ["bird", ["फ्रैंक बर्ड", "छह सौ", "सत्रह लाख"]],
      ["afr", ["फ्रीक्वेंसी", "ए एफ आर", "दस लाख"]],
      ["sr", ["सीवियरिटी", "छह हजार", "मैन-डेज"]],
      ["domino", ["डॉमिनो", "ताश", "तीसरा", "एंसेस्ट्री"]],
      ["5-why", ["फाइव वाइज", "क्यों", "बेयरिंग", "ओ-रिंग"]],
      ["fishbone", ["फिशबोन", "इशीकावा", "मछली", "फोर एम"]],
      ["form 21", ["फॉर्म इक्कीस", "रजिस्टर", "पांच से दस साल"]],
      ["capa", ["सी ए पी ए", "स्केच", "गवाह"]],
      ["supervisor", ["सुपरवाइजर", "की मैन", "फोरमैन", "आठों घंटे"]],
      ["iceberg", ["आइसबर्ग", "बर्फ", "पानी के नीचे", "इनडायरेक्ट"]],
      ["nip", ["निप पॉइंट", "रोलर", "ढीली बाजू"]],
      ["fixed", ["फिक्स्ड", "बोल्ट", "वी-बेल्ट", "पुली"]],
      ["interlock", ["इंटरलॉक्ड", "सी एन सी", "दरवाजा"]],
      ["adjustable", ["एडजस्टेबल", "बैंड सॉ", "ड्रिल"]],
      ["self-adjust", ["सेल्फ-एडजस्टेबल", "स्प्रिंग", "सर्कुलर"]],
      ["arc", ["आर्क", "तीन हजार", "शेड", "यू वी"]],
      ["35-ft", ["पैंतीस", "ब्लैंकेट", "फायर वॉच"]],
      ["o2", ["ऑक्सीजन", "एसिटिलीन", "मैरून", "तेल"]],
      ["flashback", ["फ्लैशबैक", "नॉन-रिटर्न", "थर्मल", "सिंटर्ड"]],
      ["niosh", ["नायोश", "तेईस", "इक्यावन", "लिफ्टिंग"]],
      ["knees", ["घुटनों", "कमर", "ट्विस्ट", "स्टील-टो"]],
      ["forklift", ["फोर्कलिफ्ट", "ट्रायंगल", "चार से छह", "हॉर्न"]],
      ["crane", ["क्रेन", "एस डब्ल्यू एल", "आउट्रिगर्स", "दस फीट"]],
      ["ohm", ["ओम", "पचास", "झनझनाहट", "लैट-गो"]],
      ["rccb", ["आर सी सी बी", "ई एल सी बी", "अर्थिंग", "तीस मिलीसेकंड"]],
      ["loto", ["लोटो", "पैडलॉक", "एक चाबी", "स्टोर्ड", "ट्राई"]],
      ["ld50", ["एल डी फिफ्टी", "एल सी फिफ्टी", "चूहों"]],
      ["tlv", ["टी एल वी", "आठ घंटे", "पंद्रह मिनट", "सीलिंग", "आई डी एल एच"]],
      ["silicosis", ["सिलिकोसिस", "एस्बेस्टोसिस", "बाइसिनोसिस", "मंडे फीवर"]],
      ["benzene", ["मेटल फ्यूम", "जिंक", "बेंजीन", "कार्बन मोनोऑक्साइड"]],
      ["pyramid", ["एलिमिनेशन", "सब्स्टीट्यूशन", "इंजीनियरिंग", "आखिरी रक्षा"]],
      ["tetrahedron", ["टेट्राहेड्रॉन", "त्रिकोण", "चेन रिएक्शन", "सोलह"]],
      ["starvation", ["स्टार्वेशन", "स्मदरिंग", "कूलिंग", "ब्रेकिंग"]],
      ["class", ["क्लास ए", "क्लास बी", "क्लास सी", "क्लास डी"]],
      ["is 2190", ["इक्कीस नब्बे", "क्रीम", "नीला बैंड", "पांच साल"]],
      ["pass", ["पास", "पुल", "स्क्वीज", "स्वीप"]],
      ["lel", ["एल ई एल", "यू ई एल", "टू लीन", "टू रिच"]],
      ["lpg", ["डेढ़", "फर्श", "ई एस डी", "फ्लेमप्रूफ"]],
      ["2m", ["टू एम", "दस या", "बीस या", "सात ए"]],
      ["14.2", ["चौदह दशमलव दो", "ग्यारह", "सोलह", "क्लीनलीनेस"]],
      ["36", ["कन्फाइंड", "छत्तीस", "अड़तीस", "इक्कीस"]],
      ["45", ["पैंतालीस", "कैंटीन", "क्रेच", "बानवे"]],
      ["ohsas", ["ओहसास", "अठारह हजार एक", "अठारह हजार दो"]],
      ["45001", ["पैंतालीस हजार एक", "एनेक्स", "लीडरशिप"]],
      ["pdca", ["पी डी सी ए", "प्लान", "चेक", "एक्ट"]],
    ];
    for (const [k, vals] of syn) {
      if (clean.includes(k)) out.push(...vals);
    }
    return out;
  }

  function matchSpokenObj(seg, segP, sub) {
    const objs = (seg && seg.objects) || [];
    if (!objs.length) return 0;
    const spoken = (sub && sub.text ? sub.text : "").toLowerCase();
    if (spoken) {
      let bestIdx = -1, bestScore = 0;
      for (let i = 0; i < objs.length; i++) {
        let s = 0;
        for (const kw of extractKws(objs[i])) {
          if (kw.length >= 2 && spoken.includes(kw)) s++;
        }
        if (s > bestScore) { bestScore = s; bestIdx = i; }
      }
      if (bestIdx >= 0) return bestIdx;
    }
    return clamp(Math.floor(segP * objs.length), 0, objs.length - 1);
  }

  function panel(ctx, x, y, w, h, title, col, glow) {
    ctx.save();
    if (glow) { ctx.shadowColor = col; ctx.shadowBlur = 16; }
    ctx.fillStyle = glow ? "rgba(15,28,50,0.94)" : "rgba(10,18,34,0.88)";
    ctx.strokeStyle = col || "#38bdf8";
    ctx.lineWidth = glow ? 2.4 : 1.4;
    R3D.roundRect(ctx, x, y, w, h, 14);
    ctx.fill(); ctx.stroke();
    if (title) {
      ctx.fillStyle = col || "#38bdf8";
      ctx.font = "bold 15px Segoe UI, sans-serif";
      ctx.fillText(title, x + 16, y + 26, w - 32);
    }
    ctx.restore();
  }

  function drawWorker(ctx, x, y, sc, pose, hCol, sCol) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    const knee = pose === "squat" ? 13 : 0;
    const tilt = pose === "bendBad" ? 0.58 : pose === "fall" ? 1.2 : 0;
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-7, -30 + knee); ctx.lineTo(-9 - knee * 0.4, -14 + knee * 0.5); ctx.lineTo(-9, 0);
    ctx.moveTo(7, -30 + knee); ctx.lineTo(9 + knee * 0.4, -14 + knee * 0.5); ctx.lineTo(9, 0);
    ctx.stroke();
    ctx.fillStyle = "#0f172a"; ctx.fillRect(-15, -5, 12, 6); ctx.fillRect(3, -5, 12, 6);
    ctx.save();
    ctx.translate(0, -30 + knee); ctx.rotate(tilt);
    ctx.fillStyle = sCol || "#0284c7";
    R3D.roundRect(ctx, -12, -34, 24, 36, 7); ctx.fill();
    ctx.fillStyle = "#fde047"; ctx.fillRect(-8, -32, 3, 32); ctx.fillRect(5, -32, 3, 32);
    ctx.strokeStyle = "#f1c27d"; ctx.lineWidth = 5.5;
    ctx.beginPath();
    if (pose === "raise") { ctx.moveTo(-11, -28); ctx.lineTo(-22, -48); ctx.moveTo(11, -28); ctx.lineTo(22, -48); }
    else { ctx.moveTo(-11, -26); ctx.lineTo(-19, -4); ctx.moveTo(11, -26); ctx.lineTo(19, -4); }
    ctx.stroke();
    ctx.fillStyle = "#f1c27d"; ctx.beginPath(); ctx.arc(0, -45, 9, 0, Math.PI * 2); ctx.fill();
    if (hCol !== "none") {
      ctx.fillStyle = hCol || "#facc15";
      ctx.beginPath(); ctx.arc(0, -48, 11, Math.PI, 0); ctx.fill();
      ctx.fillRect(-13, -49, 26, 3.5);
    }
    ctx.restore();
    ctx.restore();
  }

  function drawFlame(ctx, x, y, sz, t, col) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(t * 10 + x) * 0.09);
    const h = sz * (0.92 + 0.14 * Math.sin(t * 12));
    ctx.fillStyle = col || "#f97316";
    ctx.beginPath(); ctx.moveTo(0, -h);
    ctx.bezierCurveTo(sz * 0.55, -h * 0.35, sz * 0.48, 0, 0, 0);
    ctx.bezierCurveTo(-sz * 0.48, 0, -sz * 0.55, -h * 0.35, 0, -h); ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.beginPath(); ctx.moveTo(0, -h * 0.58);
    ctx.bezierCurveTo(sz * 0.25, -h * 0.22, sz * 0.22, -2, 0, -2);
    ctx.bezierCurveTo(-sz * 0.22, -2, -sz * 0.25, -h * 0.22, 0, -h * 0.58); ctx.fill();
    ctx.restore();
  }

  // Draws top Live Voice Sync bar + title + right-side spoken-concept tracker + bottom 4-object tray
  function renderFrameShell(ctx, t, segP, lab) {
    t = Math.max(0, t);
    const seg = (lab && lab.seg) || { title: "OEL-709 Masterclass", objects: [], accent: "#38bdf8", viz: "factory_evol" };
    const sub = (lab && lab.sub) || null;
    const tAudio = lab && typeof lab.tAudio === "number" ? lab.tAudio : t;
    const col = seg.accent || "#38bdf8";
    const activeObj = matchSpokenObj(seg, segP, sub);

    // 1. Live Voice Karaoke Strip (y: 48..84)
    ctx.save();
    ctx.fillStyle = "rgba(8,14,28,0.9)"; ctx.strokeStyle = col; ctx.lineWidth = 1.4;
    R3D.roundRect(ctx, 28, 48, 1224, 34, 9); ctx.fill(); ctx.stroke();
    for (let b = 0; b < 5; b++) {
      const bh = 5 + Math.abs(Math.sin(t * 11 + b * 1.2)) * 15;
      ctx.fillStyle = col; ctx.fillRect(42 + b * 6, 65 - bh / 2, 4, bh);
    }
    ctx.fillStyle = "#94a3b8"; ctx.font = "bold 11px Segoe UI"; ctx.fillText("VOICE SYNC", 80, 69);

    const line = (sub && sub.text) ? sub.text : seg.title;
    const words = String(line || "").trim().split(/\s+/).slice(0, 15);
    let subP = segP;
    if (sub && sub.end > sub.start) subP = clamp((tAudio - sub.start) / (sub.end - sub.start), 0, 1);
    const activeW = clamp(Math.floor(subP * words.length), 0, Math.max(0, words.length - 1));
    let wx = 172;
    ctx.font = "bold 13.5px Segoe UI";
    for (let i = 0; i < words.length && wx < 1190; i++) {
      const w = words[i], ww = ctx.measureText(w).width;
      if (wx + ww > 1195) break;
      if (i === activeW) {
        ctx.fillStyle = col; R3D.roundRect(ctx, wx - 4, 53, ww + 8, 22, 5); ctx.fill();
        ctx.fillStyle = "#080f1e";
      } else {
        ctx.fillStyle = i < activeW ? "#f8fafc" : "#64748b";
      }
      ctx.fillText(w, wx, 69);
      wx += ww + 8;
    }
    ctx.restore();

    // 2. Scene Header
    ctx.save();
    ctx.fillStyle = col; ctx.font = "bold 20px Segoe UI";
    ctx.fillText(seg.title, 30, 110, 1215);
    ctx.restore();

    // 3. Right Side Synchronized Key Pillars Stack with REAL Study Details (x: 780..1248, y: 124..512)
    const objs = seg.objects || [];
    const details = seg.objDetails || [];
    for (let i = 0; i < objs.length && i < 4; i++) {
      const oy = 124 + i * 98;
      const hot = i === activeObj;
      panel(ctx, 780, oy, 468, 86, `${hot ? "🔊 " : i < activeObj ? "✓ " : "• "}${objs[i]}`, hot ? col : "rgba(148,163,184,0.45)", hot);
      ctx.save();
      const note = details[i] || (hot ? "Explained live on stage right now" : seg.title);
      ctx.fillStyle = hot ? "#f8fafc" : "#cbd5e1";
      ctx.font = "12.5px Segoe UI";
      const mid = Math.min(note.length, 46);
      const splitAt = note.length > 46 ? (note.lastIndexOf(" ", 48) > 20 ? note.lastIndexOf(" ", 48) : 46) : note.length;
      const l1 = note.slice(0, splitAt).trim();
      const l2 = note.slice(splitAt).trim();
      ctx.fillText(l1, 796, oy + 46, 435);
      if (l2) ctx.fillText(l2, 796, oy + 63, 435);
      ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(796, oy + 73, 435, 4);
      ctx.fillStyle = hot ? col : i < activeObj ? "#22c55e" : "#334155";
      ctx.fillRect(796, oy + 73, hot ? 435 * ((t * 0.45) % 1) : i < activeObj ? 435 : 40, 4);
      ctx.restore();
    }

    // 4. Bottom Spoken Object Tray (y: 526..606)
    if (objs.length) {
      const gap = 14, w = (1224 - gap * (objs.length - 1)) / objs.length;
      for (let i = 0; i < objs.length; i++) {
        const cx = 28 + i * (w + gap), hot = i === activeObj, p = hot ? 1 + 0.025 * Math.sin(t * 9) : 1;
        ctx.save();
        ctx.translate(cx + w / 2, 566); ctx.scale(p, p);
        if (hot) { ctx.shadowColor = col; ctx.shadowBlur = 16; }
        ctx.fillStyle = hot ? "rgba(16,36,64,0.96)" : "rgba(15,23,42,0.8)";
        ctx.strokeStyle = hot ? col : "rgba(148,163,184,0.3)"; ctx.lineWidth = hot ? 2.4 : 1.2;
        R3D.roundRect(ctx, -w / 2, -36, w, 72, 11); ctx.fill(); ctx.stroke();
        ctx.fillStyle = hot ? col : "#94a3b8"; ctx.font = "bold 11px Segoe UI";
        ctx.fillText(hot ? "▶ SPOKEN OBJECT NOW" : i < activeObj ? "✓ ANIMATED" : "• NEXT OBJECT", -w / 2 + 12, -14);
        ctx.fillStyle = hot ? "#ffffff" : "#cbd5e1"; ctx.font = "bold 15px Segoe UI";
        ctx.fillText(objs[i], -w / 2 + 12, 16, w - 24);
        ctx.restore();
      }
    }

    return { seg, activeObj, col, sub, t };
  }

  // Floating Real-Time Spoken Keyword Visual Badge inside Stage top-right
  function drawSpokenBadge(ctx, t, st) {
    const trigs = (st.seg && st.seg.triggers) || [];
    const spoken = (st.sub && st.sub.text ? st.sub.text : "").toLowerCase();
    let hit = null;
    if (spoken && trigs.length) {
      for (const tr of trigs) {
        if ((tr[3] || []).some((kw) => spoken.includes(kw))) { hit = tr; break; }
      }
    }
    if (!hit && trigs.length) hit = trigs[Math.floor(t * 0.35) % trigs.length];
    if (!hit) return;
    const bounce = 1 + 0.05 * Math.sin(t * 8);
    ctx.save();
    ctx.translate(632, 198); ctx.scale(bounce, bounce);
    ctx.fillStyle = "rgba(15,23,42,0.94)"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2;
    ctx.shadowColor = "#fde047"; ctx.shadowBlur = 14;
    R3D.roundRect(ctx, -104, -28, 208, 56, 12); ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.font = "24px Segoe UI"; ctx.fillText(hit[1], -90, 9);
    ctx.fillStyle = "#fde047"; ctx.font = "bold 11px Segoe UI"; ctx.fillText("VOICE VISUAL", -54, -7);
    ctx.fillStyle = "#f8fafc"; ctx.font = "bold 13px Segoe UI"; ctx.fillText(hit[2], -54, 14, 146);
    ctx.restore();
  }

  // =========================================================================
  // BESPOKE ANIMATED STAGE VISUALIZERS 1..8 (x: 28..756, y: 124..510)
  // =========================================================================
  const VIZ = {};

  VIZ.factory_evol = function (ctx, t, st) {
    const key = (st.seg && st.seg.sceneKey) || "";
    const isCarPtD = key === "d_u1_05";
    panel(ctx, 28, 124, 728, 386, isCarPtD ? "🚗 Modern PtD — Built-In Airbags, ABS Sensors & Laser Curtains" : "🏭 Live Factory Transformation: Exposed Belts → Sensors & Guards", st.col, true);
    ctx.save();
    ctx.fillStyle = "#1e293b"; R3D.roundRect(ctx, 56, 392, 670, 30, 12); ctx.fill();
    for (let r = 0; r < 11; r++) {
      const rx = 74 + ((r * 62 + t * 55) % 635);
      ctx.fillStyle = st.activeObj >= 2 ? "#22c55e" : "#f59e0b";
      ctx.beginPath(); ctx.arc(rx, 407, 7, 0, Math.PI * 2); ctx.fill();
    }
    if (isCarPtD) {
      R3D.renderMesh3D(ctx, R3D.makeCar3DMesh("#38bdf8"), 235, 315, 2.35, t * 0.75, 0.25, 0, 260);
      ctx.fillStyle = "rgba(34,197,94,0.28)"; ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(235, 315, 82 + Math.sin(t * 5) * 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#4ade80"; ctx.font = "bold 13px Segoe UI"; ctx.fillText("PtD SAFETY BUBBLE + ABS", 150, 206);
    } else {
      const gCol = st.activeObj === 0 ? "#ef4444" : "#38bdf8";
      R3D.renderMesh3D(ctx, R3D.makeGear3DMesh(9, 44, 28, 15, gCol), 165, 295, 1.3, t * 2.1, 0.25, 0, 200);
      R3D.renderMesh3D(ctx, R3D.makeGear3DMesh(9, 38, 22, 14, "#f59e0b"), 285, 295, 1.3, -t * 2.1, -0.25, 0, 200);
    }
    for (let b = 0; b < 5; b++) {
      ctx.strokeStyle = Math.sin(t * 8 + b) > 0 ? "#22c55e" : "#38bdf8";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(420, 225 + b * 30); ctx.lineTo(545, 225 + b * 30); ctx.stroke();
    }
    ctx.fillStyle = "#4ade80"; ctx.font = "bold 12px Segoe UI"; ctx.fillText("LASER CURTAIN", 435, 210);
    drawWorker(ctx, 640, 390, 1.22, st.activeObj >= 2 ? "raise" : "idle", st.activeObj >= 1 ? "#22c55e" : "none", "#0284c7");
    ctx.fillStyle = st.col; ctx.font = "bold 15px Segoe UI";
    ctx.fillText(`▶ ${st.seg.objects[st.activeObj] || ""}`, 58, 474, 670);
    drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.policy_law = function (ctx, t, st) {
    const key = (st.seg && st.seg.sceneKey) || "";
    const isBhopal = key === "d_u1_07" || key === "d_u5_21";
    panel(ctx, 28, 124, 728, 386, isBhopal ? "☣️ Chemical Disaster Lesson → Bhopal 1984 / Ch IV-A Legal Shield" : "📜 Statutory Charter, Factories Act Sections & Compliance Animator", st.col, true);
    ctx.save();
    if (isBhopal) {
      // Animated pressurized chemical tank + drifting gas cloud + 1987 Law Shield
      ctx.fillStyle = "#334155"; R3D.roundRect(ctx, 88, 240, 165, 165, 36); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 16px Segoe UI"; ctx.fillText("MIC / GAS", 128, 325);
      for (let g = 0; g < 6; g++) {
        const gx = 260 + ((t * 55 + g * 28) % 150);
        const gy = 250 + Math.sin(t * 3 + g) * 28;
        ctx.fillStyle = "rgba(34,197,94,0.38)";
        ctx.beginPath(); ctx.arc(gx, gy, 24 + (g % 3) * 7, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(440, 185); ctx.lineTo(440, 445); ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 14px Segoe UI";
      ctx.fillText("1987 CH IV-A LAW SHIELD", 460, 290);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "13px Segoe UI";
      ctx.fillText("• Sec 41A Site Appraisal", 460, 322);
      ctx.fillText("• Sec 41B MSDS & Emergency Plan", 460, 348);
      ctx.fillText("• Sec 41G 50:50 Committee", 460, 374);
    } else {
      ctx.fillStyle = "#f8fafc"; R3D.roundRect(ctx, 64, 174, 340, 305, 12); ctx.fill();
      ctx.fillStyle = "#0f172a"; ctx.font = "bold 17px Segoe UI"; ctx.fillText("FACTORIES ACT & POLICY", 86, 210);
      ctx.fillStyle = "#334155"; ctx.font = "13px Segoe UI";
      (st.seg.objects || []).slice(0, 4).forEach((ln, idx) => ctx.fillText(`✓ ${ln}`, 84, 248 + idx * 36, 300));
      const prog = (t * 0.45) % 1;
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(96, 434); ctx.bezierCurveTo(140, 405, 180, 452, 96 + prog * 170, 422); ctx.stroke();
      const scaleY = 335 + Math.sin(t * 3) * 8;
      ctx.fillStyle = st.col; ctx.beginPath(); ctx.arc(570, scaleY, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#080f1e"; ctx.font = "bold 16px Segoe UI";
      ctx.fillText("LAW & ISO", 528, scaleY - 4); ctx.fillText(st.seg.badge || "1948", 542, scaleY + 18);
    }
    drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.org_tree = function (ctx, t, st) {
    panel(ctx, 28, 124, 728, 386, "🏛️ Live Line vs Staff Organization & 50:50 Committee Balance", st.col, true);
    ctx.save();
    // Top Node
    ctx.fillStyle = "#7c3aed"; R3D.roundRect(ctx, 275, 168, 220, 48, 10); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 14px Segoe UI"; ctx.fillText("OCCUPIER / MD (Top)", 308, 197);

    // Animated Signal Pulse flowing down Line vs Staff
    const pulse = (t * 0.8) % 1;
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(350, 216); ctx.lineTo(195, 270); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(420, 216); ctx.lineTo(575, 270); ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.beginPath(); ctx.arc(350 + (195 - 350) * pulse, 216 + 54 * pulse, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(420 + (575 - 420) * pulse, 216 + 54 * pulse, 6, 0, Math.PI * 2); ctx.fill();

    // Left Line Box + Right Staff Box
    ctx.fillStyle = "#0284c7"; R3D.roundRect(ctx, 70, 270, 250, 74, 10); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 14px Segoe UI"; ctx.fillText("⚙️ LINE AUTHORITY", 92, 298);
    ctx.font = "12.5px Segoe UI"; ctx.fillText("Plant Head → Supervisor → Floor", 86, 324);

    ctx.fillStyle = "#b45309"; R3D.roundRect(ctx, 450, 270, 260, 74, 10); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 14px Segoe UI"; ctx.fillText("🦺 STAFF OFFICER (Sec 40B)", 468, 298);
    ctx.font = "12.5px Segoe UI"; ctx.fillText("1000+ Workers • HIRA & Audit", 468, 324);

    // Bottom 50:50 Seesaw Balance (Sec 41G)
    const tilt = Math.sin(t * 2) * 0.06;
    ctx.translate(390, 442); ctx.rotate(tilt);
    ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-210, 0); ctx.lineTo(210, 0); ctx.stroke();
    ctx.fillStyle = "#22c55e"; R3D.roundRect(ctx, -205, -36, 155, 32, 8); ctx.fill();
    ctx.fillStyle = "#38bdf8"; R3D.roundRect(ctx, 50, -36, 155, 32, 8); ctx.fill();
    ctx.fillStyle = "#080f1e"; ctx.font = "bold 13px Segoe UI";
    ctx.fillText("50% WORKERS", -180, -15); ctx.fillText("50% MGMT", 85, -15);
    ctx.restore();
    drawSpokenBadge(ctx, t, st);
  };

  VIZ.roi_iceberg = function (ctx, t, st) {
    panel(ctx, 28, 124, 728, 386, "🧊 Accident Cost Iceberg & CapEx/OpEx ROI Simulation", st.col, true);
    ctx.save();
    // Moving ocean wave line
    const wy = 285;
    ctx.fillStyle = "rgba(14,165,233,0.18)";
    ctx.fillRect(46, wy, 690, 204);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 46; x <= 736; x += 20) {
      const y = wy + Math.sin(x * 0.03 + t * 4) * 5;
      if (x === 46) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Bobbing Iceberg Tip (Direct) & Mass (Indirect 4x-50x)
    const bob = Math.sin(t * 2.2) * 5;
    ctx.fillStyle = "#e0f2fe";
    ctx.beginPath(); ctx.moveTo(225, wy + bob); ctx.lineTo(295, 175 + bob); ctx.lineTo(365, wy + bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#0369a1";
    ctx.beginPath(); ctx.moveTo(225, wy + bob); ctx.lineTo(135, 388 + bob); ctx.lineTo(295, 476 + bob); ctx.lineTo(455, 388 + bob); ctx.lineTo(365, wy + bob); ctx.closePath(); ctx.fill();

    ctx.fillStyle = "#080f1e"; ctx.font = "bold 13px Segoe UI"; ctx.fillText("10–20% Direct", 248, wy - 18 + bob);
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 16px Segoe UI"; ctx.fillText("80–90% HIDDEN COST", 206, 365 + bob);
    ctx.font = "13px Segoe UI"; ctx.fillText("Downtime • Scrap • Legal • Brand", 185, 395 + bob);

    // Floating ROI Shield
    ctx.fillStyle = "rgba(34,197,94,0.2)"; ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2;
    R3D.roundRect(ctx, 485, 180, 235, 275, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#4ade80"; ctx.font = "bold 18px Segoe UI"; ctx.fillText("SAFETY ROI", 545, 222);
    ctx.fillStyle = "#f8fafc"; ctx.font = "bold 30px Segoe UI"; ctx.fillText("₹1 → ₹5+", 535, 276);
    ctx.font = "13.5px Segoe UI"; ctx.fillStyle = "#cbd5e1";
    ctx.fillText("• Stops 4x–50x losses", 505, 325);
    ctx.fillText("• Protects Near-Misses", 505, 355);
    ctx.fillText("• Protects CapEx/OpEx", 505, 385);
    drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.bradley_curve = function (ctx, t, st) {
    panel(ctx, 28, 124, 728, 386, "📈 DuPont Bradley Curve — Culture Maturity vs Injury Rate", st.col, true);
    ctx.save();
    // Axes
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(95, 175); ctx.lineTo(95, 435); ctx.lineTo(715, 435); ctx.stroke();
    ctx.fillStyle = "#cbd5e1"; ctx.font = "12px Segoe UI";
    ctx.fillText("HIGH INJURIES", 40, 170); ctx.fillText("ZERO HARM", 640, 456);

    // Smooth downward exponential Bradley Curve
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(115, 205);
    ctx.bezierCurveTo(260, 220, 420, 355, 695, 412);
    ctx.stroke();

    const stages = [
      [140, 212, "1. REACTIVE", "#ef4444"],
      [295, 265, "2. DEPENDENT", "#f59e0b"],
      [475, 355, "3. INDEPENDENT", "#38bdf8"],
      [645, 405, "4. INTERDEPENDENT", "#22c55e"],
    ];
    stages.forEach((s, i) => {
      const r = i === st.activeObj ? 13 + Math.sin(t * 7) * 3 : 8;
      ctx.fillStyle = s[3]; ctx.beginPath(); ctx.arc(s[0], s[1], r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f8fafc"; ctx.font = "bold 12.5px Segoe UI";
      ctx.fillText(s[2], s[0] - 45, s[1] - 18);
    });
    // Animated runner ball along the curve
    const u = (t * 0.18) % 1;
    const bx = 115 + u * 580;
    const by = 205 + 207 * Math.pow(u, 1.3);
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
    drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.drill_posters = function (ctx, t, st) {
    panel(ctx, 28, 124, 728, 386, "🎨 ISO Visual Color Posters, Scoreboards & Mock Drill Animation", st.col, true);
    ctx.save();
    const tiles = [
      ["🔴 RED — DANGER", "Stop / No Fire / Extinguisher", "#ef4444", 56, 174],
      ["🟡 YELLOW — CAUTION", "Forklift / Wet Floor / HV", "#eab308", 402, 174],
      ["🟢 GREEN — SAFE EXIT", "Mock Drill Assembly / First-Aid", "#22c55e", 56, 336],
      ["🔵 BLUE — MANDATORY", "Helmet, Goggles & Boots", "#3b82f6", 402, 336],
    ];
    tiles.forEach((tl, i) => {
      const hot = i === st.activeObj;
      ctx.fillStyle = hot ? tl[2] : "rgba(15,23,42,0.9)";
      ctx.strokeStyle = tl[2]; ctx.lineWidth = hot ? 3 : 2;
      R3D.roundRect(ctx, tl[3], tl[4], 324, 144, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = hot ? "#080f1e" : tl[2];
      ctx.font = "bold 17px Segoe UI"; ctx.fillText(tl[0], tl[3] + 18, tl[4] + 42);
      ctx.fillStyle = hot ? "#080f1e" : "#e2e8f0";
      ctx.font = "14px Segoe UI"; ctx.fillText(tl[1], tl[3] + 18, tl[4] + 76);
      if (i === 2) {
        // Animated walking worker heading to green exit!
        const wx = tl[3] + 225 + Math.sin(t * 4) * 28;
        drawWorker(ctx, wx, tl[4] + 132, 0.72, "raise", "#22c55e", "#0284c7");
      }
    });
    // Live LED scoreboard top center pill
    const days = 365 + Math.floor(t * 2) % 25;
    ctx.fillStyle = "#080f1e"; ctx.strokeStyle = "#22c55e";
    R3D.roundRect(ctx, 250, 304, 280, 36, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#4ade80"; ctx.font = "bold 15px Consolas, monospace";
    ctx.fillText(`SAFE DAYS SCORE: ${days} ✓`, 284, 327);
    drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.pyramid_stats = function (ctx, t, st) {
    panel(ctx, 28, 124, 728, 386, "🔺 Safety Ratio Pyramid & IS 3786 Calculator (AFR & SR)", st.col, true);
    ctx.save();
    // Stacked glowing 4-layer Bird Pyramid on Left
    const tiers = [
      ["1 Fatal / Major", "#ef4444", 125],
      ["10 Minor (Heinrich 29)", "#f97316", 205],
      ["30 Property Damage", "#eab308", 290],
      ["600 Near-Misses (Base)", "#22c55e", 380],
    ];
    tiers.forEach((tr, i) => {
      const w = tr[2], lx = 245 - w / 2, y = 185 + i * 74;
      const pulse = i === st.activeObj ? Math.sin(t * 8) * 3 : 0;
      ctx.fillStyle = tr[1];
      R3D.roundRect(ctx, lx - pulse, y, w + pulse * 2, 58, 9); ctx.fill();
      ctx.fillStyle = "#080f1e"; ctx.font = "bold 13.5px Segoe UI";
      ctx.fillText(tr[0], lx + 12, y + 34, w - 24);
    });
    // Right Formulas & Live IS 3786 Box
    ctx.fillStyle = "rgba(15,23,42,0.94)"; ctx.strokeStyle = "#38bdf8";
    R3D.roundRect(ctx, 455, 185, 280, 285, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#38bdf8"; ctx.font = "bold 15px Segoe UI"; ctx.fillText("IS 3786 FORMULAS", 475, 218);
    ctx.fillStyle = "#f8fafc"; ctx.font = "13.5px Consolas, monospace";
    ctx.fillText("AFR = (LTI × 10⁶) / Hrs", 475, 260);
    ctx.fillText("SR  = (Days × 10⁶) / Hrs", 475, 295);
    ctx.fillStyle = "#fbbf24"; ctx.fillText("Death = 6,000 Days Lost", 475, 336);
    ctx.fillStyle = "#4ade80"; ctx.font = "bold 14px Segoe UI";
    ctx.fillText("Ex: 500×300×8 = 12L Hrs", 475, 385);
    ctx.fillText("6 LTI → AFR = 5.0 ✓", 475, 415);
    ctx.fillText("180d → SR = 150.0 ✓", 475, 445);
    drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.domino_physics = function (ctx, t, st) {
    panel(ctx, 28, 124, 728, 386, "🧱 Physics Domino Cascade — Pull Domino #3 to Stop Injury!", st.col, true);
    ctx.save();
    const cycle = (t * 0.35) % 1;
    const saved = st.activeObj >= 2 || (cycle > 0.55);
    const names = ["1. ANCESTRY", "2. FAULT", saved ? "3. REMOVED!" : "3. UNSAFE ACT", "4. ACCIDENT", "5. INJURY"];
    const cols = ["#94a3b8", "#facc15", saved ? "#22c55e" : "#f97316", "#ef4444", "#dc2626"];
    for (let i = 0; i < 5; i++) {
      const dx = 115 + i * 135;
      const lift = (saved && i === 2) ? -68 : 0;
      let ang = 0;
      if (saved) {
        ang = i < 2 ? 0.42 : 0;
      } else {
        const trigger = Math.max(0, cycle * 2.2 - i * 0.25);
        ang = Math.min(0.85, trigger * 0.9);
      }
      ctx.save();
      ctx.translate(dx, 440 + lift);
      ctx.rotate(ang);
      ctx.fillStyle = cols[i];
      R3D.roundRect(ctx, -28, -195, 56, 195, 8); ctx.fill();
      ctx.save(); ctx.translate(0, -35); ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = "#080f1e"; ctx.font = "bold 14px Segoe UI";
      ctx.fillText(names[i], 0, 5);
      ctx.restore();
      ctx.restore();
    }
    ctx.fillStyle = saved ? "#4ade80" : "#f87171";
    ctx.font = "bold 16px Segoe UI";
    ctx.fillText(saved ? "🛡️ Domino #3 Removed → Accident & Injury STOPPED!" : "💥 Domino Chain Reaction Falling!", 135, 488);
    drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  window.ISE_VIZ = { clamp, panel, drawWorker, drawFlame, renderFrameShell, drawSpokenBadge, VIZ };
})();
