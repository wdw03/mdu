// Industrial Safety Engineering (OEL-709) Animated Scenes — Part 2: Units 4 & 5
(function (global) {
  const { renderMesh3D, makeGear3DMesh, roundRect, drawLabelBadge, drawArrow } = global.R3D;
  const SCENES = global.VIDEO_SCENES = global.VIDEO_SCENES || {};
  const gearMesh = makeGear3DMesh(10);

  function drawCard(ctx, x, y, w, h, title, lines, col = "#38bdf8", glow = false) {
    ctx.save();
    if (glow) { ctx.shadowColor = col; ctx.shadowBlur = 18; }
    roundRect(ctx, x, y, w, h, 14);
    ctx.fillStyle = glow ? "rgba(15, 23, 42, 0.94)" : "rgba(15, 23, 42, 0.84)";
    ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = glow ? 2.8 : 1.6; ctx.stroke();
    ctx.shadowBlur = 0;
    if (title) { ctx.font = "700 16px 'Inter', sans-serif"; ctx.fillStyle = col; ctx.fillText(title, x + 18, y + 32); }
    ctx.font = "500 14px 'Inter', sans-serif"; ctx.fillStyle = "#e2e8f0";
    (lines || []).forEach((ln, i) => ctx.fillText(ln, x + 18, y + 62 + i * 26));
    ctx.restore();
  }

  // Unit 4.1: Machine Guarding (Interlocked Guard Opening -> Machine Stops!)
  SCENES.ise_guarding = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const guardOpen = Math.sin(t * 1.1) > 0.2;
    drawCard(ctx, 60, 125, 560, 465, "Live Interlocked Guard Simulation", [], guardOpen ? "#facc15" : "#4ade80", true);
    // Spinning 3D Meshing Gears (STOP immediately when guardOpen!)
    const gearAngle = guardOpen ? 0.5 : t * 2.6;
    renderMesh3D(ctx, gearMesh, { cx: 265, cy: 350, fov: 300, camDist: 4.8, rx: 0.15, ry: 0.15, rz: gearAngle, scale: 0.95, baseColor: [56, 189, 248], wireOverlay: true });
    renderMesh3D(ctx, gearMesh, { cx: 430, cy: 350, fov: 300, camDist: 4.8, rx: 0.15, ry: 0.15, rz: -gearAngle + 0.3, scale: 0.85, baseColor: [168, 85, 247], wireOverlay: true });

    // Translucent Safety Guard Cover sliding/opening
    ctx.save();
    ctx.translate(guardOpen ? -145 : 0, 0);
    roundRect(ctx, 145, 220, 395, 255, 16);
    ctx.fillStyle = "rgba(74, 222, 128, 0.16)"; ctx.fill();
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
    drawLabelBadge(ctx, 130, 530, guardOpen ? "⚠️ GUARD OPEN → Interlock Cut Power! Gears STOPPED ✓" : "🔒 GUARD CLOSED → Machine Running Safely", guardOpen ? "#facc15" : "#4ade80");

    drawCard(ctx, 655, 125, 565, 465, "4 Types of Machine Guards", [
      "1. Fixed Guard: Permanently bolted (Belts, Gears)",
      "2. Interlocked Guard: Opening trips power immediately!",
      "3. Adjustable Guard: Manual slot adjustment (Band Saw)",
      "4. Self-Adjusting Guard: Adjusts automatically (Table Saw)",
    ], "#38bdf8");
  };

  // Unit 4.2: Welding & Gas Cutting Safety
  SCENES.ise_welding = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 60, 125, 560, 465, "Welding Arc, UV Shield & Chained Cylinders", [], "#facc15");
    // Oxygen (Black/Green) & Acetylene (Maroon) Chained Cylinders
    [[145, "#22c55e", "O₂ (Chained)"], [245, "#ef4444", "C₂H₂ (Acetylene)"]].forEach(([cx, col, lbl]) => {
      roundRect(ctx, cx, 265, 65, 215, 22);
      ctx.fillStyle = col + "44"; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
      ctx.font = "700 12px sans-serif"; ctx.fillStyle = "#f8fafc"; ctx.fillText(lbl, cx - 5, 505);
    });
    // Chain across cylinders
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(135, 360); ctx.lineTo(320, 360); ctx.stroke();

    // Electric Welding Arc Sparks!
    const ax = 475, ay = 345;
    for (let i = 0; i < 8; i++) {
      const ang = t * 5 + i * 0.8;
      const dist = 12 + ((t * 70 + i * 15) % 55);
      ctx.fillStyle = i % 2 === 0 ? "#fde047" : "#fb923c";
      ctx.beginPath(); ctx.arc(ax + Math.cos(ang) * dist, ay + Math.sin(ang) * dist, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(ax, ay, 10, 0, Math.PI * 2); ctx.fill();
    drawLabelBadge(ctx, 375, 425, "Arc + Flashback Arrestor", "#fb923c");

    drawCard(ctx, 655, 125, 565, 465, "Essential Welding & Cutting Safety Rules", [
      "✓ Shade 10–12 Welding Helmet (blocks UV/IR rays)",
      "✓ Fit Flashback Arrestors on both hoses",
      "✓ Clear combustibles within 35 ft + Fire Extinguisher",
      "✓ Local Exhaust Ventilation (LEV) for toxic fumes",
      "✖ NEVER use oil or grease on Oxygen valve fittings!",
    ], "#4ade80", true);
  };

  // Unit 4.3: Manual & Mechanical Material Handling
  SCENES.ise_handling = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 60, 125, 555, 465, "1. Manual Handling (Ergonomic Lift)", [
      "✓ Bend KNEES, keep BACK STRAIGHT",
      "✓ Hold load close to body",
      "✓ Avoid twisting spine while turning",
      "✓ Use hand-trucks / team-lift for heavy loads",
    ], "#4ade80", true);
    drawCard(ctx, 655, 125, 565, 465, "2. Mechanical Handling (Forklift & Crane)", [], "#38bdf8");
    // Animated Crane lifting SWL load
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(750, 215); ctx.lineTo(1140, 215); ctx.stroke();
    const trolleyX = 835 + Math.sin(t * 1.1) * 95;
    const ropeLen = 85 + Math.cos(t * 1.5) * 35;
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(trolleyX, 215); ctx.lineTo(trolleyX, 215 + ropeLen); ctx.stroke();
    roundRect(ctx, trolleyX - 45, 215 + ropeLen, 90, 55, 8);
    ctx.fillStyle = "rgba(56,189,248,0.35)"; ctx.fill(); ctx.strokeStyle = "#38bdf8"; ctx.stroke();
    ctx.font = "700 13px monospace"; ctx.fillStyle = "#fff"; ctx.fillText("SWL 2T", trolleyX - 24, 246 + ropeLen);
    drawLabelBadge(ctx, 705, 435, "Forklift: Load 4–6\" Low, Mast Tilted Back", "#facc15");
    drawLabelBadge(ctx, 705, 485, "Crane: Check Slings, Never Exceed SWL, Clear Power Lines", "#38bdf8");
  };

  // Unit 4.4: Electrical Safety (Earthing + LOTO)
  SCENES.ise_electrical = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 60, 125, 555, 465, "1. Earthing & RCCB Shock Protection", [], "#38bdf8");
    roundRect(ctx, 130, 225, 230, 165, 12);
    ctx.fillStyle = "#1e293b"; ctx.fill(); ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.font = "700 15px sans-serif"; ctx.fillStyle = "#fca5a5"; ctx.fillText("Faulty Motor Casing", 170, 310);
    // Green Earthing line straight to Ground symbol!
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(245, 390); ctx.lineTo(245, 495); ctx.stroke();
    [48, 32, 16].forEach((w, i) => { ctx.beginPath(); ctx.moveTo(245 - w / 2, 495 + i * 9); ctx.lineTo(245 + w / 2, 495 + i * 9); ctx.stroke(); });
    const fy = 395 + ((t * 95) % 95);
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(245, fy, 6, 0, Math.PI * 2); ctx.fill();
    drawLabelBadge(ctx, 375, 285, "Fault Current → Earth ✓", "#4ade80");
    drawLabelBadge(ctx, 375, 335, "ELCB Trips in < 30 ms!", "#facc15");

    drawCard(ctx, 655, 125, 565, 465, "2. LOTO (Lockout / Tagout) — 6 Steps", [
      "1. Notify all affected workers",
      "2. Shut down machine normally",
      "3. Isolate all energy (Elec / Hydraulic / Air)",
      "4. Apply PERSONAL Padlock 🔒 & Danger Tag",
      "5. Release stored energy (Capacitors/Springs)",
      "6. VERIFY (Try-Out start button = Dead!) ✓",
    ], "#facc15", true);
  };

  // Unit 4.5: Toxicity, TLV, Chemical Hazards & Lung Diseases
  SCENES.ise_chemical = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 60, 125, 555, 465, "1. Occupational Lung Diseases (Dust / Fibers)", [], "#f472b6");
    // Stylized Lungs with inhaled toxic dust particles
    [[265, 345], [395, 345]].forEach(([lx, ly]) => {
      roundRect(ctx, lx - 52, ly - 105, 104, 195, 42);
      ctx.fillStyle = "rgba(244, 114, 182, 0.22)"; ctx.fill(); ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 3; ctx.stroke();
    });
    for (let i = 0; i < 8; i++) {
      const py = 195 + ((t * 60 + i * 25) % 190);
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(265 + ((i % 2) * 130) + Math.sin(t + i) * 20, py, 4, 0, Math.PI * 2); ctx.fill();
    }
    drawLabelBadge(ctx, 95, 475, "Silica → Silicosis  |  Asbestos → Asbestosis  |  Cotton → Byssinosis", "#f472b6");

    drawCard(ctx, 655, 125, 565, 465, "2. TLV Limits & Control Pyramid", [
      "• TLV-TWA: 8-hr/day safe average limit",
      "• TLV-STEL: 15-min short-term limit",
      "• TLV-Ceiling (C): NEVER exceed!",
      "",
      "Control Hierarchy (Best → Last Resort):",
      "Elimination → Substitution → Engineering (LEV) → Admin → PPE",
    ], "#4ade80", true);
  };

  // Unit 5.1: Fire Triangle, Classes & Extinguishers
  SCENES.ise_fire = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 60, 125, 555, 465, "1. The Fire Triangle (Remove 1 → Fire Out!)", [], "#ef4444");
    const cx = 335, cy = 365;
    ctx.strokeStyle = "#fb923c"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx, cy - 135); ctx.lineTo(cx + 150, cy + 105); ctx.lineTo(cx - 150, cy + 105); ctx.closePath(); ctx.stroke();
    // Pulsing Flame in middle
    const sc = 1 + 0.14 * Math.sin(t * 7);
    ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.ellipse(cx, cy + 15, 32 * sc, 52 * sc, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.ellipse(cx, cy + 25, 16 * sc, 28 * sc, 0, 0, Math.PI * 2); ctx.fill();

    drawLabelBadge(ctx, cx - 55, cy - 165, "HEAT (Cooling)", "#ef4444");
    drawLabelBadge(ctx, cx - 195, cy + 120, "FUEL (Starvation)", "#facc15");
    drawLabelBadge(ctx, cx + 45, cy + 120, "OXYGEN (Smothering)", "#38bdf8");

    drawCard(ctx, 655, 125, 565, 465, "2. Fire Classes & PASS Method", [
      "• Class A (Wood/Paper) → Water / Foam / ABC",
      "• Class B (Petrol/Oil) → Foam / CO₂ (NO Water!)",
      "• Class C (Gas: LPG) → DCP + Shut Valve",
      "• Class D (Metals: Na/Mg) → Special Metal Powder",
      "• Electrical → CO₂ / Clean Agent",
      "Method: P (Pull) → A (Aim) → S (Squeeze) → S (Sweep)",
    ], "#4ade80", true);
  };

  // Unit 5.2: Flammability Limit (LEL/UEL) & LPG Safety
  SCENES.ise_lpg = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 70, 125, 1140, 465, "Flammability Limits (LEL & UEL) & LPG / Process Gas (PG) Safety", [], "#facc15");
    // Animated Gas Concentration Meter Bar (0% to 15%)
    const gx = 140, gy = 235, gw = 1000, gh = 68;
    ctx.fillStyle = "rgba(56, 189, 248, 0.3)"; ctx.fillRect(gx, gy, gw * 0.12, gh); // < 1.8% Too Lean
    ctx.fillStyle = "rgba(239, 68, 68, 0.6)"; ctx.fillRect(gx + gw * 0.12, gy, gw * 0.52, gh); // 1.8% - 9.5% EXPLOSIVE!
    ctx.fillStyle = "rgba(250, 204, 21, 0.3)"; ctx.fillRect(gx + gw * 0.64, gy, gw * 0.36, gh); // > 9.5% Too Rich
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.strokeRect(gx, gy, gw, gh);

    drawLabelBadge(ctx, gx - 20, gy - 42, "0% Too Lean", "#38bdf8");
    drawLabelBadge(ctx, gx + gw * 0.12 - 35, gy + 82, "LEL (1.8%)", "#facc15");
    drawLabelBadge(ctx, gx + gw * 0.30, gy + 18, "💥 EXPLOSIVE RANGE", "#ffffff", "rgba(239,68,68,0.85)");
    drawLabelBadge(ctx, gx + gw * 0.64 - 35, gy + 82, "UEL (9.5%)", "#facc15");
    drawLabelBadge(ctx, gx + gw * 0.80, gy - 42, "Too Rich (No O₂)", "#facc15");

    // Moving gas needle
    const needle = gx + ((t * 140) % gw);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(needle, gy - 12); ctx.lineTo(needle, gy + gh + 12); ctx.stroke();

    drawCard(ctx, 140, 375, 1000, 175, "LPG / PG Plant Safety Measures", [
      "• LPG is heavier than air → pools on floor & trenches → install floor-level ventilation & gas detectors!",
      "• Use Flameproof (Ex) electrical switches, ESD shut-off valves & earthing against static sparks.",
    ], "#4ade80");
  };

  // Unit 5.3: Factories Act, 1948 Overview
  SCENES.ise_factories = function (ctx, t) {
    t = Math.max(0, t);
    const chaps = [
      { t: "Ch III: Health (Sec 11–20)", d: ["Cleanliness, Wastes, Ventilation,", "Lighting, Drinking Water, Toilets"], c: "#4ade80", x: 70 },
      { t: "Ch IV: Safety (Sec 21–41G)", d: ["Sec 21 Fencing | Sec 31 Pressure Plant", "Sec 36 Fumes | Sec 38 Fire", "Sec 40B Safety Officer | Sec 41G Comm."], c: "#38bdf8", x: 465 },
      { t: "Ch V: Welfare & Sec 88", d: ["Sec 45 First-Aid | Canteen (250+)", "Creches (30+ women)", "Sec 88 Accident Notice (≥48 hrs)"], c: "#facc15", x: 860 },
    ];
    const act = Math.floor((t * 0.7) % 3);
    chaps.forEach((c, i) => drawCard(ctx, c.x, 145, 360, 340, c.t, c.d, c.c, i === act));
    drawLabelBadge(ctx, 215, 535, "Applicability: ≥ 10 Workers (With Power) OR ≥ 20 Workers (Without Power)", "#a855f7");
  };

  // Unit 5.4: OHSAS 18000 / 18001 & Spinning PDCA Cycle!
  SCENES.ise_ohsas = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 60, 125, 560, 465, "OHSAS 18001 / ISO 45001: Continuous PDCA Cycle", [], "#38bdf8");
    const cx = 340, cy = 365, r = 135;
    const quads = [
      { lbl: "1. PLAN", col: "#38bdf8", a0: -Math.PI, a1: -Math.PI / 2 },
      { lbl: "2. DO", col: "#4ade80", a0: -Math.PI / 2, a1: 0 },
      { lbl: "3. CHECK", col: "#facc15", a0: 0, a1: Math.PI / 2 },
      { lbl: "4. ACT", col: "#f472b6", a0: Math.PI / 2, a1: Math.PI },
    ];
    const act = Math.floor((t * 0.8) % 4);
    quads.forEach((q, i) => {
      ctx.save();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, i === act ? r + 10 : r, q.a0, q.a1); ctx.closePath();
      ctx.fillStyle = q.col + (i === act ? "55" : "25"); ctx.fill();
      ctx.strokeStyle = q.col; ctx.lineWidth = 3; ctx.stroke();
      const mid = (q.a0 + q.a1) / 2;
      ctx.font = "700 15px sans-serif"; ctx.fillStyle = "#fff"; ctx.textAlign = "center";
      ctx.fillText(q.lbl, cx + Math.cos(mid) * (r * 0.6), cy + Math.sin(mid) * (r * 0.6));
      ctx.restore();
    });
    drawCard(ctx, 655, 125, 565, 465, "4 Stages of OHSAS 18001 Management", [
      "1. PLAN: Safety Policy, HIRA Risk Assessment, Legal rules",
      "2. DO: Training, Roles, PPE, LOTO & Emergency Drills",
      "3. CHECK: Internal Audits, Monitoring & Incident Reports",
      "4. ACT: Corrective CAPA & Management Review",
      "",
      "Note: OHSAS 18001 later upgraded to ISO 45001!",
    ], "#4ade80", true);
  };
})(window);
