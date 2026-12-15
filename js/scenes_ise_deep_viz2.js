// OEL-709 40-Min Deep Masterclasses — Visualizers 9..15 + All 120 Scene Handler Registrations
(function () {
  window.VIDEO_SCENES = window.VIDEO_SCENES || {};
  const R3D = window.R3D;
  const IV = window.ISE_VIZ;
  const VIZ = IV.VIZ;

  VIZ.investigation = function (ctx, t, st) {
    IV.panel(ctx, 28, 124, 728, 386, "🐟 Fact-Finding 5-Whys, Fishbone Diagram & Statutory Forms 18 / 18A / 21", st.col, true);
    ctx.save();
    // Fishbone Spine
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(80, 325); ctx.lineTo(540, 325); ctx.stroke();
    // Fish Head (Problem)
    ctx.fillStyle = "#ef4444"; R3D.roundRect(ctx, 540, 290, 185, 70, 14); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 14px Segoe UI"; ctx.fillText("ACCIDENT /", 566, 318); ctx.fillText("ROOT CAUSE", 566, 340);

    const bones = [
      [165, -1, "MAN (Act / Fatigue)", "#f59e0b"],
      [345, -1, "MACHINE (Seal / Guard)", "#38bdf8"],
      [215, 1, "METHOD (No PM Alert)", "#22c55e"],
      [395, 1, "ENV / FORM 18 & 21", "#a78bfa"],
    ];
    bones.forEach((b, idx) => {
      const bx = b[0], dir = b[1], col = b[3], hot = idx === st.activeObj;
      ctx.strokeStyle = col; ctx.lineWidth = hot ? 4 : 2.5;
      ctx.beginPath(); ctx.moveTo(bx, 325); ctx.lineTo(bx - 55, 325 + dir * 115); ctx.stroke();
      ctx.fillStyle = col; ctx.font = "bold 13px Segoe UI";
      ctx.fillText(b[2], bx - 105, 325 + dir * 130);
    });
    // Animated Scanning Magnifying Glass moving along spine!
    const mx = 140 + ((t * 70) % 360);
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(mx, 325, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(mx + 17, 342); ctx.lineTo(mx + 34, 362); ctx.stroke();
    IV.drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.machine_guards = function (ctx, t, st) {
    IV.panel(ctx, 28, 124, 728, 386, "⚙️ Live 4 Types of Machine Guards, Optical Curtain & Nip Points", st.col, true);
    ctx.save();
    // 1. Top-Left: Belt & Nip Point + Fixed Guard Cage
    R3D.renderMesh3D(ctx, R3D.makeGear3DMesh(8, 36, 22, 14, "#ef4444"), 145, 245, 1.15, t * 2.4, 0.25, 0, 180);
    R3D.renderMesh3D(ctx, R3D.makeGear3DMesh(8, 36, 22, 14, "#fb923c"), 240, 245, 1.15, -t * 2.4, -0.25, 0, 180);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.setLineDash([7, 4]);
    R3D.roundRect(ctx, 68, 175, 250, 130, 12); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "#38bdf8"; ctx.font = "bold 13px Segoe UI"; ctx.fillText("1. FIXED BOLTED CAGE", 88, 326);

    // 2. Top-Right: CNC Interlock Sliding Door + Cut Power Spark
    const doorOpen = Math.sin(t * 2.2) > 0.3;
    ctx.fillStyle = "#1e293b"; R3D.roundRect(ctx, 410, 175, 310, 130, 12); ctx.fill();
    ctx.fillStyle = doorOpen ? "#ef4444" : "#22c55e";
    R3D.roundRect(ctx, doorOpen ? 565 : 430, 190, 130, 100, 8); ctx.fill();
    ctx.fillStyle = "#080f1e"; ctx.font = "bold 13px Segoe UI";
    ctx.fillText(doorOpen ? "POWER CUT! ⚡" : "INTERLOCK ON ✓", doorOpen ? 576 : 444, 245);
    ctx.fillStyle = "#4ade80"; ctx.fillText("2. INTERLOCKED CNC DOOR", 448, 326);

    // 3. Bottom-Left: Optical Light Curtain Laser Beams
    for (let b = 0; b < 5; b++) {
      ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(85, 365 + b * 22); ctx.lineTo(315, 365 + b * 22); ctx.stroke();
    }
    ctx.fillStyle = "#a78bfa"; ctx.fillText("3. OPTICAL LIGHT CURTAIN + TWO-HAND", 62, 482);

    // 4. Bottom-Right: Circular Saw + Moving Wood + Self-Adjusting Hood
    const woodX = 415 + ((t * 95) % 240);
    const hoodLift = Math.max(0, Math.sin(((woodX - 415) / 240) * Math.PI) * 30);
    ctx.fillStyle = "#94a3b8";
    ctx.beginPath(); ctx.arc(575, 435, 36, Math.PI, 0); ctx.fill();
    // Wood plank moving right
    ctx.fillStyle = "#b45309"; ctx.fillRect(woodX, 422, 75, 22);
    // Spring-loaded self adjusting cover rising smoothly
    ctx.fillStyle = "rgba(56,189,248,0.55)"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(575, 435 - hoodLift, 42, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fbbf24"; ctx.fillText("4. SELF-ADJUSTING SAW GUARD", 448, 482);
    IV.drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.welding_gas = function (ctx, t, st) {
    IV.panel(ctx, 28, 124, 728, 386, "🔥 Arc Welding (UV / LEV / 35-ft) & Chained O₂ / C₂H₂ Flashback Arrestor", st.col, true);
    ctx.save();
    // Left Half: Sparkling 3000°C Arc Welding + LEV Fume Suction Hood
    ctx.fillStyle = "#0f172a"; R3D.roundRect(ctx, 48, 174, 330, 316, 12); ctx.fill();
    // LEV Suction Hood pulling rising particles
    ctx.fillStyle = "#475569";
    ctx.beginPath(); ctx.moveTo(150, 195); ctx.lineTo(270, 195); ctx.lineTo(310, 245); ctx.lineTo(110, 245); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#38bdf8"; ctx.font = "bold 12px Segoe UI"; ctx.fillText("💨 LEV EXHAUST HOOD", 142, 226);
    for (let p = 0; p < 7; p++) {
      const py = 365 - ((t * 50 + p * 18) % 115);
      ctx.fillStyle = "rgba(148,163,184,0.65)";
      ctx.beginPath(); ctx.arc(175 + Math.sin(p + t * 3) * 28, py, 6, 0, Math.PI * 2); ctx.fill();
    }
    // Electric Arc Spark
    const sp = 8 + Math.abs(Math.sin(t * 24)) * 18;
    ctx.fillStyle = "#e0f2fe"; ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 22;
    ctx.beginPath(); ctx.arc(210, 385, sp * 0.45, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#fde047"; ctx.font = "bold 13px Segoe UI";
    ctx.fillText("🥽 SHADE 10-12 | 35-FT RULE", 92, 466);

    // Right Half: Upright Chained Black O2 + Maroon C2H2 + Flashback Arrestor!
    ctx.fillStyle = "#0f172a"; R3D.roundRect(ctx, 405, 174, 330, 316, 12); ctx.fill();
    // Black Oxygen cylinder
    ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
    R3D.roundRect(ctx, 455, 225, 68, 195, 22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.font = "bold 14px Segoe UI"; ctx.fillText("O₂", 480, 330);
    ctx.fillStyle = "#ef4444"; ctx.font = "bold 11px Segoe UI"; ctx.fillText("NO OIL!", 465, 255);
    // Maroon Acetylene cylinder
    ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#f87171";
    R3D.roundRect(ctx, 560, 248, 76, 172, 22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.font = "bold 14px Segoe UI"; ctx.fillText("C₂H₂", 580, 338);
    // Brass Chain across both
    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 5; ctx.setLineDash([7, 4]);
    ctx.beginPath(); ctx.moveTo(440, 305); ctx.lineTo(655, 305); ctx.stroke(); ctx.setLineDash([]);
    // Flashback Arrestor Badge
    ctx.fillStyle = "#22c55e"; R3D.roundRect(ctx, 440, 440, 265, 34, 8); ctx.fill();
    ctx.fillStyle = "#080f1e"; ctx.font = "bold 13px Segoe UI"; ctx.fillText("🛑 FLASHBACK ARRESTOR + SOAP TEST", 448, 462);
    IV.drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.ergo_forklift = function (ctx, t, st) {
    IV.panel(ctx, 28, 124, 728, 386, "🚜 Ergonomic Lift (NIOSH 23kg) & Forklift Stability Triangle / Crane SWL", st.col, true);
    ctx.save();
    // Left Half: Bad Bend vs Good Knee Squat Worker
    ctx.fillStyle = "#0f172a"; R3D.roundRect(ctx, 48, 174, 330, 316, 12); ctx.fill();
    IV.drawWorker(ctx, 135, 395, 1.35, "bendBad", "#facc15", "#ef4444");
    ctx.fillStyle = "#ef4444"; ctx.font = "bold 13px Segoe UI"; ctx.fillText("❌ BACK BEND", 86, 440);
    IV.drawWorker(ctx, 280, 395, 1.35, "squat", "#22c55e", "#0284c7");
    ctx.fillStyle = "#22c55e"; ctx.fillText("✅ KNEES (≤23kg)", 218, 440);
    ctx.fillStyle = "#fbbf24"; ctx.fillText("RWL = 23 kg × Multipliers (LI ≤ 1)", 92, 206);

    // Right Half: Animated Forklift + 3-Point Stability Triangle + CG Dot!
    ctx.fillStyle = "#0f172a"; R3D.roundRect(ctx, 405, 174, 330, 316, 12); ctx.fill();
    const drive = Math.sin(t * 2) * 14;
    // Stability Triangle
    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(570, 215); ctx.lineTo(465, 355); ctx.lineTo(675, 355); ctx.closePath(); ctx.stroke();
    // Oscillating Safe Center of Gravity dot INSIDE triangle
    const cgx = 570 + Math.sin(t * 3.1) * 28;
    const cgy = 305 + Math.cos(t * 2.6) * 18;
    ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(cgx, cgy, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 12px Segoe UI"; ctx.fillText("CG SAFE IN CONE", 516, 204);
    // Mini forklift forks + load box
    ctx.fillStyle = "#eab308"; R3D.roundRect(ctx, 455 + drive, 385, 85, 42, 8); ctx.fill();
    ctx.fillStyle = "#94a3b8"; ctx.fillRect(540 + drive, 370, 8, 60); ctx.fillRect(548 + drive, 424, 52, 6);
    ctx.fillStyle = "#38bdf8"; ctx.fillText("4–6\" Low Forks | Crane 10-ft HV Gap", 435, 466);
    IV.drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.elec_loto = function (ctx, t, st) {
    IV.panel(ctx, 28, 124, 728, 386, "⚡ Shock mA Gauge, 30ms RCCB Trip & 6-Step LOTO Padlock Animation", st.col, true);
    ctx.save();
    // Left Half: Sweeping Ammeter (1mA -> 15mA Freeze -> 50mA Fatal) + RCCB Trip
    ctx.fillStyle = "#0f172a"; R3D.roundRect(ctx, 48, 174, 330, 316, 12); ctx.fill();
    const ang = -Math.PI + ((t * 0.45) % 1) * Math.PI;
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(213, 330, 95, Math.PI, Math.PI * 1.45); ctx.stroke();
    ctx.strokeStyle = "#fbbf24";
    ctx.beginPath(); ctx.arc(213, 330, 95, Math.PI * 1.45, Math.PI * 1.72); ctx.stroke();
    ctx.strokeStyle = "#ef4444";
    ctx.beginPath(); ctx.arc(213, 330, 95, Math.PI * 1.72, Math.PI * 2); ctx.stroke();
    // Needle
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(213, 330); ctx.lineTo(213 + Math.cos(ang) * 82, 330 + Math.sin(ang) * 82); ctx.stroke();
    ctx.fillStyle = "#4ade80"; ctx.font = "bold 14px Segoe UI"; ctx.fillText("30mA RCCB TRIPS IN 30ms!", 106, 395);
    ctx.fillStyle = "#f87171"; ctx.font = "13px Segoe UI"; ctx.fillText("50–100mA = Fatal | Always Use Earthing", 82, 435);

    // Right Half: Animated LOTO Personal Padlock + Red Tag + 0.0V Bleed Meter
    ctx.fillStyle = "#0f172a"; R3D.roundRect(ctx, 405, 174, 330, 316, 12); ctx.fill();
    const locked = Math.sin(t * 2) > -0.4;
    // Shackle
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(520, locked ? 250 : 230, 34, Math.PI, 0); ctx.stroke();
    // Padlock body
    ctx.fillStyle = "#ef4444"; R3D.roundRect(ctx, 474, 252, 92, 82, 12); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 14px Segoe UI"; ctx.fillText("LOCKED", 492, 298);
    // Red LOTO Tag
    ctx.fillStyle = "#dc2626"; R3D.roundRect(ctx, 588, 252, 118, 90, 8); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 12px Segoe UI";
    ctx.fillText("DO NOT", 618, 282); ctx.fillText("OPERATE", 614, 302); ctx.fillText("1 KEY!", 620, 326);
    ctx.fillStyle = "#4ade80"; ctx.font = "bold 15px Consolas, monospace";
    ctx.fillText("STORED ENERGY: 0.0 VOLTS ✓", 442, 405);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "13px Segoe UI"; ctx.fillText("Step 6 Verified Try-Start Zero", 475, 438);
    IV.drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.lungs_pyramid = function (ctx, t, st) {
    IV.panel(ctx, 28, 124, 728, 386, "🫁 Lung Disease Simulator, Toxicity (LD50 / TLV) & 5-Step Control Pyramid", st.col, true);
    ctx.save();
    // Left Half: Breathing Lungs + Dust/Gas Particle Attack
    const breath = 1 + Math.sin(t * 3.2) * 0.06;
    ctx.fillStyle = "#0f172a"; R3D.roundRect(ctx, 48, 174, 310, 316, 12); ctx.fill();
    ctx.save(); ctx.translate(202, 315); ctx.scale(breath, breath);
    // Trachea
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-8, -110, 16, 55);
    // Left & Right Lungs changing tint with disease stage
    const lCol = st.activeObj === 0 ? "#94a3b8" : st.activeObj === 1 ? "#f97316" : st.activeObj === 2 ? "#78350f" : "#fb7185";
    ctx.fillStyle = lCol;
    R3D.roundRect(ctx, -95, -55, 80, 145, 36); ctx.fill();
    R3D.roundRect(ctx, 15, -55, 80, 145, 36); ctx.fill();
    ctx.restore();
    // Inhaled toxic particles entering trachea
    for (let p = 0; p < 5; p++) {
      const py = 185 + ((t * 55 + p * 22) % 85);
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(202 + Math.sin(p * 2 + t * 5) * 8, py, 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#fbbf24"; ctx.font = "bold 12.5px Segoe UI";
    ctx.fillText("Silicosis • Byssinosis • Fume • TLV", 76, 466);

    // Right Half: 5-Level Control Hierarchy Inverted Funnel!
    const lvls = [
      ["1. ELIMINATION (Best!)", "#22c55e", 295],
      ["2. SUBSTITUTION", "#10b981", 250],
      ["3. ENGINEERING (Guard/LEV)", "#38bdf8", 215],
      ["4. ADMIN (SOP/Rotate)", "#f59e0b", 175],
      ["5. PPE (Last!)", "#ef4444", 130],
    ];
    lvls.forEach((lv, i) => {
      const w = lv[2], lx = 555 - w / 2, y = 180 + i * 60;
      ctx.fillStyle = lv[1]; R3D.roundRect(ctx, lx, y, w, 46, 8); ctx.fill();
      ctx.fillStyle = "#080f1e"; ctx.font = "bold 12.5px Segoe UI"; ctx.fillText(lv[0], lx + 10, y + 28, w - 20);
    });
    IV.drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  VIZ.fire_flam_law = function (ctx, t, st) {
    IV.panel(ctx, 28, 124, 728, 386, "🔥 Fire Tetrahedron, PASS Foam Jet, LPG LEL–UEL & ISO 45001 PDCA", st.col, true);
    ctx.save();
    // Left Half: Fire Tetrahedron + Animated Pulsing Fire + Foam Spray Jet!
    ctx.fillStyle = "#0f172a"; R3D.roundRect(ctx, 48, 174, 330, 316, 12); ctx.fill();
    ctx.strokeStyle = "#f97316"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(213, 210); ctx.lineTo(98, 415); ctx.lineTo(328, 415); ctx.closePath(); ctx.stroke();
    IV.drawFlame(ctx, 213, 395, 88, t, "#ef4444");
    ctx.fillStyle = "#fde047"; ctx.font = "bold 12.5px Segoe UI";
    ctx.fillText("O₂ (>16%)", 180, 200); ctx.fillText("HEAT", 78, 434); ctx.fillText("FUEL", 315, 434);
    ctx.fillStyle = "#38bdf8"; ctx.fillText("4th: Chain Reaction | PASS Method", 96, 466);

    // Right Top: Explosive LEL–UEL LPG Bar (1.8% – 9.5%)
    ctx.fillStyle = "#0f172a"; R3D.roundRect(ctx, 405, 174, 330, 146, 12); ctx.fill();
    ctx.fillStyle = "#fbbf24"; ctx.font = "bold 13.5px Segoe UI"; ctx.fillText("LPG FLAMMABILITY (LEL 1.8%–9.5%)", 424, 202);
    ctx.fillStyle = "#38bdf8"; R3D.roundRect(ctx, 424, 218, 70, 34, 6); ctx.fill();
    ctx.fillStyle = "#ef4444"; ctx.fillRect(494, 218, 105, 34);
    ctx.fillStyle = "#475569"; ctx.fillRect(599, 218, 115, 34);
    ctx.fillStyle = "#fff"; ctx.font = "bold 11.5px Segoe UI";
    ctx.fillText("LEAN", 438, 240); ctx.fillText("EXPLOSIVE", 510, 240); ctx.fillText("TOO RICH", 622, 240);
    ctx.fillStyle = "#cbd5e1"; ctx.fillText("Heavier 1.5x → Floor Sensor @ 20% LEL", 424, 288);

    // Right Bottom: Spinning ISO 45001 PDCA Flywheel
    ctx.fillStyle = "#0f172a"; R3D.roundRect(ctx, 405, 334, 330, 156, 12); ctx.fill();
    ctx.save(); ctx.translate(570, 412); ctx.rotate(t * 0.55);
    ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 6; ctx.setLineDash([28, 12]);
    ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#fff"; ctx.font = "bold 16px Segoe UI"; ctx.fillText("PDCA", 547, 418);
    ctx.fillStyle = "#38bdf8"; ctx.font = "bold 12px Segoe UI";
    ctx.fillText("P:PLAN", 430, 368); ctx.fillText("D:DO", 660, 368);
    ctx.fillText("A:ACT", 430, 466); ctx.fillText("C:CHECK", 648, 466);
    IV.drawSpokenBadge(ctx, t, st);
    ctx.restore();
  };

  // Master Dispatcher registered for every d_u*_* scene AND fallback ise_u*_40 IDs!
  function masterSceneRenderer(ctx, t, segIdx, segP, lab) {
    const st = IV.renderFrameShell(ctx, t, segP, lab);
    const vizName = (st.seg && st.seg.viz) || "factory_evol";
    const fn = VIZ[vizName] || VIZ.factory_evol;
    fn(ctx, st.t, st);
  }

  for (let u = 1; u <= 5; u++) {
    window.VIDEO_SCENES[`ise_u${u}_40`] = masterSceneRenderer;
    for (let s = 1; s <= 40; s++) {
      const num = s < 10 ? `0${s}` : `${s}`;
      window.VIDEO_SCENES[`d_u${u}_${num}`] = masterSceneRenderer;
    }
  }
})();
