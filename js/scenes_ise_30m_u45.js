// OEL-709 30-Minute Masterclass — Units 4 & 5 Real-Time Voice-Synced Scenes (17 Micro-Scenes)
(function () {
  window.VIDEO_SCENES = window.VIDEO_SCENES || {};
  const R3D = window.R3D;
  const HUD = window.ISE30_HUD;

  // =========================================================================
  // UNIT 4 SCENES (9)
  // =========================================================================
  window.VIDEO_SCENES.m_u4_hazards = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#f97316", "Unit 4.1 Mechanical Hazards");
    HUD.drawStageTitle(ctx, "Unit 4.1: Mechanical Hazards — Rotating Shafts, In-Running Nip Points & Sec 21", "Ghumte rollers ya gears ke beech ka nip point dhile kapde ya haath ko andar khinch leta hai", "#fb923c");

    HUD.card(ctx, 40, 170, 560, 330, "⚙️ Rotating & In-Running Nip Points", [
      "• Two gears / belt-pulley pinch point pulls worker in",
      "• Loose sleeves, rings or long hair catch on shafts",
      "• Section 21 Factories Act: Mandatory Fencing!",
    ], "#ef4444", activeObj === 0 || activeObj === 3);
    const g1 = R3D.makeGear3DMesh(9, 44, 28, 16, "#ef4444");
    const g2 = R3D.makeGear3DMesh(9, 44, 28, 16, "#fb923c");
    R3D.renderMesh3D(ctx, g1, 210, 395, 1.35, t * 2.3, 0.25, 0, 200);
    R3D.renderMesh3D(ctx, g2, 345, 395, 1.35, -t * 2.3, -0.25, 0, 200);
    ctx.fillStyle = "#fde047";
    ctx.font = "bold 14px Segoe UI";
    ctx.fillText("⚠ NIP POINT", 232, 328);

    HUD.card(ctx, 640, 170, 600, 155, "✂️ Shearing & Cutting Hazards", [
      "• Guillotine paper/metal cutters & circular saw blades",
      "• Instant amputation risk at Point of Operation",
    ], "#fbbf24", activeObj === 1);
    HUD.card(ctx, 640, 345, 600, 155, "🔨 Crushing, Punching & Impact", [
      "• Hydraulic presses, dies & reciprocating rams",
      "• Prevented by Sec 21 rigid fencing + Presence Sensors",
    ], "#38bdf8", activeObj === 2 || activeObj === 3);
  };

  window.VIDEO_SCENES.m_u4_guards = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#22c55e", "Unit 4.2 4 Guards");
    HUD.drawStageTitle(ctx, "Unit 4.2: 4 Types of Machine Guards & Optical Sensors", "Fixed, Interlocked (CNC door), Adjustable (Band saw) & Self-Adjusting (Circular saw)", "#4ade80");
    const guards = [
      ["🔩 1. FIXED GUARD", "Bolted sheet cover over belts/chains", "#38bdf8"],
      ["🔌 2. INTERLOCKED GUARD", "Power cuts instantly when door opens", "#22c55e"],
      ["🔧 3. ADJUSTABLE GUARD", "Slides to job height on drill/band saw", "#fbbf24"],
      ["🪚 4. SELF-ADJUSTING + SENSORS", "Spring cover + Two-Hand & Light Curtain", "#a78bfa"],
    ];
    guards.forEach((g, i) => {
      HUD.card(ctx, 40 + i * 305, 180, 290, 315, g[0], [g[1]], g[2], activeObj === i);
    });
  };

  window.VIDEO_SCENES.m_u4_welding = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 4.3 Arc Welding");
    HUD.drawStageTitle(ctx, "Unit 4.3: Electric Arc Welding Safety (3000°C Arc, UV Rays & 35-Ft Rule)", "Shade 10-12 helmet, LEV fume extractor aur 35-ft fire clearance + 30 min watch", "#38bdf8");

    HUD.card(ctx, 40, 170, 580, 330, "🥽 Arc Eye Protection & Welding Helmet", [
      "• 3000°C arc emits strong UV & IR rays ('Welder Flash')",
      "• Mandatory: Shade 10–12 auto-darkening helmet",
      "• Flame-resistant Leather Apron, Gauntlets & Earthed clamp",
    ], "#38bdf8", activeObj === 0 || activeObj === 3);

    // Animated sparkling weld arc
    const spark = 6 + Math.abs(Math.sin(t * 25)) * 18;
    ctx.save();
    ctx.fillStyle = "#e0f2fe";
    ctx.shadowColor = "#38bdf8";
    ctx.shadowBlur = 24;
    ctx.beginPath(); ctx.arc(465, 395, spark * 0.45, 0, Math.PI * 2); ctx.fill();
    for (let s = 0; s < 6; s++) {
      const a = t * 6 + s * 1.05;
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(465, 395);
      ctx.lineTo(465 + Math.cos(a) * 36, 395 + Math.sin(a) * 36);
      ctx.stroke();
    }
    ctx.restore();

    HUD.card(ctx, 650, 170, 590, 155, "💨 LEV Toxic Fume Extraction", [
      "• Local Exhaust Ventilation (LEV) hood pulls metal fumes",
      "• Protects lungs from Zinc, Chromium & Ozone gas",
    ], "#22c55e", activeObj === 1);
    HUD.card(ctx, 650, 345, 590, 155, "🔥 The 35-Foot Hot-Work Rule", [
      "• Clear flammables within 35 ft (or use fire blankets)",
      "• Keep CO₂ extinguisher + 30-minute Fire Watch after job",
    ], "#ef4444", activeObj === 2);
  };

  window.VIDEO_SCENES.m_u4_gascut = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#ef4444", "Unit 4.4 Gas Cutting");
    HUD.drawStageTitle(ctx, "Unit 4.4: Oxy-Acetylene Gas Cutting — 5 Golden Lifesaving Rules", "O₂ (Black) par kabhi oil mat lagao; dono cylinder upright chain aur Flashback Arrestor lagao!", "#f87171");

    // Draw upright chained O2 (Black) & Acetylene (Maroon) Cylinders
    HUD.card(ctx, 40, 170, 440, 330, "🧪 Chained Vertical Cylinders", [], "#38bdf8", activeObj <= 1);
    ctx.save();
    // Oxygen Black cylinder
    ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
    R3D.roundRect(ctx, 130, 240, 72, 200, 24); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 14px Segoe UI"; ctx.fillText("O₂", 156, 345);
    // Acetylene Maroon shorter cylinder
    ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#f87171";
    R3D.roundRect(ctx, 250, 265, 82, 175, 24); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.fillText("C₂H₂", 274, 355);
    // Safety Chain
    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 5; ctx.setLineDash([8, 4]);
    ctx.beginPath(); ctx.moveTo(115, 315); ctx.lineTo(350, 315); ctx.stroke();
    ctx.restore();

    HUD.card(ctx, 510, 170, 730, 155, "🛑 Flashback Arrestor & Max 15 PSI Pressure", [
      "• Flashback Arrestor + NRV on BOTH torch & regulator stops fire entering cylinder",
      "• Acetylene working pressure MUST NOT exceed 15 PSI (unstable above!)",
    ], "#ef4444", activeObj === 2);
    HUD.card(ctx, 510, 345, 730, 155, "🚫 ZERO Oil on Oxygen + Soap Leak Test", [
      "• Pure O₂ + oil/grease = Instant explosive auto-ignition!",
      "• NEVER check leaks with a match — ALWAYS use soap-water solution",
    ], "#fbbf24", activeObj === 3);
  };

  window.VIDEO_SCENES.m_u4_manual = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#22c55e", "Unit 4.5 Manual Handling");
    HUD.drawStageTitle(ctx, "Unit 4.5: Ergonomics in Manual Material Handling (NIOSH 23 kg Limit)", "Kamar mat jhukao — ghutne modkar aur load sharir ke paas rakhkar uthao!", "#4ade80");

    HUD.card(ctx, 40, 175, 580, 325, "❌ WRONG LIFT (Slip Disc / Back Strain)", [
      "• Bending from waist with straight legs multiplies spine force",
      "• Twisting torso while carrying heavy box",
    ], "#ef4444", false);
    HUD.drawWorker(ctx, 470, 465, 1.25, "bendBad", "#facc15", "#ef4444");

    HUD.card(ctx, 660, 175, 580, 325, "✅ RIGHT ERGONOMIC LIFT (NIOSH ≤ 23 kg)", [
      "• Wide foot base, bend KNEES, keep back straight",
      "• Hold load tight in Power Zone (mid-thigh to chest)",
      "• Wear Cut-Resistant Gloves & Steel-Toe Boots",
    ], "#22c55e", activeObj >= 0);
    HUD.drawWorker(ctx, 1110, 465, 1.25, "squat", "#22c55e", "#0284c7");
  };

  window.VIDEO_SCENES.m_u4_mech = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#fbbf24", "Unit 4.6 Forklift & Crane");
    HUD.drawStageTitle(ctx, "Unit 4.6: Mechanical Handling — Forklifts & Cranes (SWL & Outriggers)", "Forklift ka Stability Triangle, 4–6\" fork height aur Crane ke liye 10-ft power line gap", "#fbbf24");

    HUD.card(ctx, 40, 175, 580, 325, "🚜 Forklift Stability Triangle Rules", [
      "• Carry load LOW (4–6 inches off ground), mast tilted back",
      "• Sound horn at blind corners; NEVER lift passengers on forks",
      "• Center of gravity stays inside 3-point Stability Triangle",
    ], "#fbbf24", activeObj === 0);

    HUD.card(ctx, 660, 175, 580, 325, "🏗️ Crane SWL, Slings & Overhead Wires", [
      "• Never exceed Safe Working Load (SWL) chart limit",
      "• Extend all Outriggers fully on firm timber/steel pads",
      "• Check wire rope & hook safety latch daily",
      "• Keep ≥ 10 ft clearance from overhead HV power lines",
    ], "#38bdf8", activeObj >= 1);
  };

  window.VIDEO_SCENES.m_u4_elec = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 4.7 Electrical Safety");
    HUD.drawStageTitle(ctx, "Unit 4.7: Electrical Safety — 50mA Fatal Threshold, Earthing & 30mA RCCB", "Voltage se zyada Current (mA) jaanleta hai; 30mA RCCB 30ms me supply kaat deta hai!", "#38bdf8");

    HUD.card(ctx, 40, 175, 580, 325, "⚡ Human Body Current Thresholds", [
      "• 1 mA: Slight tingle sensation",
      "• 10–20 mA: 'Can't Let Go' muscular freeze",
      "• 50–100 mA: Ventricular Fibrillation → FATAL!",
      "• Never put WATER on live electrical fires (use CO₂!)",
    ], "#ef4444", activeObj === 0);

    HUD.card(ctx, 660, 175, 580, 325, "🛡️ 3-Layer Electrical Protection", [
      "• 🌍 Earthing Pit: Low-resistance safe return path to ground",
      "• 🔌 ELCB / RCCB (30 mA): Trips power in 30 milliseconds!",
      "• 🧤 Rubber Insulating Mats + Double-Insulated Tools",
    ], "#22c55e", activeObj >= 1);
  };

  window.VIDEO_SCENES.m_u4_loto = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#ef4444", "Unit 4.8 LOTO 6-Step");
    HUD.drawStageTitle(ctx, "Unit 4.8: Lockout / Tagout (LOTO — OSHA 1910.147) 6-Step Protocol", "One Worker = One Personal Padlock = One Key! Repair se pehle Try-Start test zaroori hai", "#f87171");

    const steps = [
      ["1. Prepare & Notify", "Inform team & identify energy sources", "#38bdf8"],
      ["2. Shut Down & 3. Isolate", "Turn OFF machine & open main breaker", "#fbbf24"],
      ["4. Personal Lock & Red Tag", "1 Worker = 1 Lock + 1 Key (NO shared key!)", "#ef4444"],
      ["5. Drain + 6. TRY Test", "Bleed hydraulic/capacitor & Verify Zero Energy", "#22c55e"],
    ];
    steps.forEach((s, i) => {
      HUD.card(ctx, 40 + i * 305, 180, 290, 315, s[0], [s[1]], s[2], activeObj === i);
    });
  };

  window.VIDEO_SCENES.m_u4_chem = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#a78bfa", "Unit 4.9 Toxicology & Control");
    HUD.drawStageTitle(ctx, "Unit 4.9: Toxicity (LD50, TLV), Occupational Lung Diseases & Control Pyramid", "Silicosis, Asbestosis, Byssinosis (Monday Fever), Metal Fume Fever & 5-Level Control", "#c084fc");

    HUD.card(ctx, 40, 170, 580, 155, "☠️ LD50, LC50 & Threshold Limit Value (TLV)", [
      "• TLV-TWA: 8-hr shift average | TLV-STEL: 15-min limit",
      "• TLV-Ceiling: Never exceed even for 1 second!",
    ], "#ef4444", activeObj === 0);

    HUD.card(ctx, 40, 345, 580, 155, "🫁 Dust, Fume & Solvent Diseases", [
      "• Silica→Silicosis | Asbestos→Asbestosis | Cotton→Byssinosis",
      "• Coal→Pneumoconiosis | Zn Fume→Metal Fume Fever | Benzene→Cancer",
    ], "#fbbf24", activeObj === 1 || activeObj === 2);

    HUD.card(ctx, 650, 170, 590, 330, "🔺 5-Level Hierarchy of Controls (Most → Least Effective)", [
      "1. ELIMINATION (Physically remove the chemical/hazard)",
      "2. SUBSTITUTION (Replace toxic Benzene with safe water solvent)",
      "3. ENGINEERING (LEV Hoods, Guards, Enclosures)",
      "4. ADMINISTRATIVE (Job rotation, SOPs, Shifts, Training)",
      "5. PPE (Respirators, Goggles, Gloves — Last Line of Defense!)",
    ], "#22c55e", activeObj === 3);
  };

  // =========================================================================
  // UNIT 5 SCENES (8)
  // =========================================================================
  window.VIDEO_SCENES.m_u5_triangle = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#f97316", "Unit 5.1 Fire Triangle");
    HUD.drawStageTitle(ctx, "Unit 5.1: Fire Triangle, Tetrahedron & 4 Extinguishment Principles", "Fuel + O₂ + Heat + Chain Reaction — inme se koi ek side todte hi aag bujh jati hai!", "#fb923c");

    // Animated Fire Triangle + Flame in left half
    HUD.card(ctx, 40, 170, 510, 330, "🔥 Fire Tetrahedron (4 Elements)", [], "#f97316", activeObj <= 1);
    ctx.save();
    ctx.strokeStyle = "#f97316"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(295, 225); ctx.lineTo(155, 455); ctx.lineTo(435, 455); ctx.closePath(); ctx.stroke();
    HUD.drawFlame(ctx, 295, 415, 90, t, "#ef4444");
    ctx.fillStyle = "#fde047"; ctx.font = "bold 14px Segoe UI";
    ctx.fillText("OXYGEN (21%)", 245, 218);
    ctx.fillText("HEAT", 112, 476);
    ctx.fillText("FUEL", 425, 476);
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("4th: Chain Reaction", 225, 480);
    ctx.restore();

    HUD.card(ctx, 580, 170, 660, 155, "🍽️ Starvation & Smothering", [
      "• STARVATION: Shut off gas/fuel valve (remove Fuel)",
      "• SMOTHERING: Blanket / Foam / CO₂ cuts off Oxygen",
    ], "#fbbf24", activeObj === 2);
    HUD.card(ctx, 580, 345, 660, 155, "❄️ Cooling & Chemical Chain Breaking", [
      "• COOLING: Water drops Heat below ignition temperature",
      "• CHAIN INHIBITION: DCP / Halotron interrupts free radicals",
    ], "#38bdf8", activeObj === 3);
  };

  window.VIDEO_SCENES.m_u5_classes = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#ef4444", "Unit 5.2 Fire Classes");
    HUD.drawStageTitle(ctx, "Unit 5.2: Types of Fire (Classes A, B, C, D & Electrical) + Right Agent", "Tel (Class B) ya Bijli ki aag par kabhi PAANI mat daalo — CO₂ ya DCP chalaao!", "#f87171");
    const cls = [
      ["🪵 CLASS A — Solids", "Wood, Paper, Cloth → Water / ABC", "#22c55e"],
      ["🛢️ CLASS B — Liquids", "Petrol, Oil, Paint → Foam (AFFF) / CO₂", "#ef4444"],
      ["⛽ CLASS C — Gases", "LPG, CNG, Methane → Cut Valve + DCP", "#fbbf24"],
      ["⚡ CLASS D & ELECTRICAL", "Metals→TEC Powder | Live Panel→CO₂", "#38bdf8"],
    ];
    cls.forEach((c, i) => {
      HUD.card(ctx, 40 + i * 305, 180, 290, 315, c[0], [c[1]], c[2], activeObj === i);
    });
  };

  window.VIDEO_SCENES.m_u5_pass = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#ef4444", "Unit 5.3 PASS Method");
    HUD.drawStageTitle(ctx, "Unit 5.3: First-Aid Firefighting Equipment & The P.A.S.S. Technique", "Pull Pin → Aim low at Base of Fire → Squeeze Lever → Sweep Side-to-Side (Hawa ke saath!)", "#f87171");
    const pass = [
      ["🧯 P — PULL Pin", "Break seal & pull safety pin on top", "#ef4444"],
      ["🎯 A — AIM Low", "Point nozzle at BASE of fire (not flames!)", "#fbbf24"],
      ["✊ S — SQUEEZE", "Press top handle firmly to discharge", "#38bdf8"],
      ["↔️ S — SWEEP + Sand", "Sweep side-to-side + Stand Upwind!", "#22c55e"],
    ];
    pass.forEach((p, i) => {
      HUD.card(ctx, 40 + i * 305, 180, 290, 315, p[0], [p[1]], p[2], activeObj === i);
    });
  };

  window.VIDEO_SCENES.m_u5_flam = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#f59e0b", "Unit 5.4 LEL & UEL");
    HUD.drawStageTitle(ctx, "Unit 5.4: Flammability Limits (LEL/UEL) & Pressurized Gas (PG) Safety", "LPG: LEL 1.8% se UEL 9.5% — Hawa se 1.5x bhari hone se floor par gas sensor lagate hain!", "#fbbf24");

    // Explosive zone gauge bar (0% -> 100%)
    HUD.card(ctx, 40, 170, 1200, 165, "📊 Flammability Range Meter (Example: LPG / Propane in Air)", [], "#fbbf24", activeObj === 0);
    ctx.save();
    ctx.fillStyle = "#334155"; R3D.roundRect(ctx, 75, 225, 1130, 48, 10); ctx.fill();
    // Lean zone 0..18%
    ctx.fillStyle = "#38bdf8"; R3D.roundRect(ctx, 75, 225, 210, 48, 10); ctx.fill();
    // Explosive Zone 1.8%..9.5%
    ctx.fillStyle = "#ef4444"; ctx.fillRect(285, 225, 290, 48);
    // Rich zone
    ctx.fillStyle = "#475569"; ctx.fillRect(575, 225, 630, 48);
    ctx.fillStyle = "#080f1e"; ctx.font = "bold 14px Segoe UI";
    ctx.fillText("TOO LEAN (<1.8% LEL)", 95, 254);
    ctx.fillStyle = "#ffffff";
    ctx.fillText("💥 EXPLOSIVE (1.8% – 9.5%)", 320, 254);
    ctx.fillText("TOO RICH (>9.5% UEL — Low O₂)", 740, 254);
    ctx.restore();

    HUD.card(ctx, 40, 355, 580, 145, "💨 Heavy LPG Floor Pooling", [
      "• Vapor density ~1.5x air → sinks into pits & drains",
      "• Place LEL sensors near FLOOR LEVEL (15–30 cm)",
    ], "#38bdf8", activeObj === 1);

    HUD.card(ctx, 660, 355, 580, 145, "🛑 Gas Detector (20% LEL) + Ex-Proof + ESD", [
      "• Siren @ 20% LEL + auto-trip ESD Valve @ 40% LEL",
      "• Flameproof (Ex-d) switches & non-sparking bronze tools",
    ], "#22c55e", activeObj >= 2);
  };

  window.VIDEO_SCENES.m_u5_act_intro = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 5.5 Factories Act");
    HUD.drawStageTitle(ctx, "Unit 5.5: Factories Act 1948 — Applicability (Sec 2m) & Chapter III Health", "≥10 workers WITH power ya ≥20 WITHOUT power; Ch III Health Sec 11–20 (14.2m³ space!)", "#38bdf8");

    HUD.card(ctx, 40, 175, 580, 325, "🏭 Applicability (Sec 2m) & Occupier (Sec 7A)", [
      "• ≥ 10 Workers WITH Power OR ≥ 20 Workers WITHOUT Power",
      "• Sec 7A: Occupier bears ultimate statutory duty for plant safety",
      "• Covers plant maintenance, safe handling & training",
    ], "#38bdf8", activeObj <= 1);

    HUD.card(ctx, 660, 175, 580, 325, "🌬️ Chapter III: Worker Health (Sec 11–20)", [
      "• Sec 11–12: Cleanliness & Waste Disposal",
      "• Sec 13–14: Ventilation, Temp & Dust/Fume control",
      "• Sec 16: Minimum 14.2 m³ breathing space per worker",
      "• Sec 17–20: Good lighting, cool drinking water, toilets",
    ], "#22c55e", activeObj >= 2);
  };

  window.VIDEO_SCENES.m_u5_act_safety = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#22c55e", "Unit 5.6 Ch IV & Penalties");
    HUD.drawStageTitle(ctx, "Unit 5.6: Factories Act — Chapter IV Safety (Sec 21–41G), Welfare & Penalties", "Sec 21 Fencing, Sec 38 Fire, Sec 40B Officer (1000+), Sec 41G Committee & Sec 92 Fine", "#4ade80");
    const secs = [
      ["⚙️ Ch IV: Machine & Fire", "Sec 21 Guard | 28 Crane | 35 Eye | 36 Confined | 38 Fire", "#38bdf8"],
      ["🦺 Sec 40B Safety Officer", "Mandatory when factory employs ≥ 1000 workers", "#fbbf24"],
      ["🤝 Sec 41G Committee", "1987 Ch IV-A (Bhopal): 50:50 Joint Safety Panel", "#22c55e"],
      ["⚖️ Ch V Welfare & Sec 92", "First-Aid, Canteen, Creche | Violation: 2 yr / ₹1L", "#ef4444"],
    ];
    secs.forEach((s, i) => {
      HUD.card(ctx, 40 + i * 305, 180, 290, 315, s[0], [s[1]], s[2], activeObj === i);
    });
  };

  window.VIDEO_SCENES.m_u5_ohsas = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#38bdf8", "Unit 5.7 OHSAS → ISO 45001");
    HUD.drawStageTitle(ctx, "Unit 5.7: OHSAS 18000 (18001 / 18002) → Modern ISO 45001 (2018)", "OHSAS 18001 audit standard tha; March 2018 se iski jagah global ISO 45001 ne le li", "#38bdf8");

    HUD.card(ctx, 40, 175, 560, 325, "🌍 OHSAS 18001 & 18002 (1999)", [
      "• Occupational Health & Safety Assessment Series",
      "• OHSAS 18001: Certification Specification / Requirements",
      "• OHSAS 18002: Practical Implementation Guidelines",
    ], "#fbbf24", activeObj <= 1);

    R3D.drawArrow(ctx, 608, 335, 652, 335, "#22c55e", 4);

    HUD.card(ctx, 660, 175, 580, 325, "🔄 ISO 45001:2018 Global Upgrade", [
      "• Replaced OHSAS 18001 with Annex SL unified structure",
      "• Direct Top Management Leadership & Accountability",
      "• Mandatory Worker Consultation & Participation",
      "• Proactive Risk + Opportunity management",
    ], "#22c55e", activeObj >= 2);
  };

  window.VIDEO_SCENES.m_u5_pdca = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const { activeObj } = HUD.beginStage(ctx, t, segP, lab, "#22c55e", "Unit 5.8 PDCA Finale");
    HUD.drawStageTitle(ctx, "Unit 5.8: Continuous Improvement PDCA Cycle & OEL-709 Exam Zero-Harm Recap", "PLAN (HIRA) → DO (Train & LOTO) → CHECK (Audit & AFR/SR) → ACT (CAPA Upgrade)", "#4ade80");

    // Spinning PDCA Center Ring + 4 glowing quadrant cards
    ctx.save();
    ctx.translate(640, 340);
    ctx.rotate(t * 0.45);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 6;
    ctx.setLineDash([40, 18]);
    ctx.beginPath(); ctx.arc(0, 0, 108, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 20px Segoe UI";
    ctx.fillText("PDCA", 612, 338);
    ctx.fillStyle = "#4ade80"; ctx.font = "bold 13px Segoe UI";
    ctx.fillText("ZERO HARM", 598, 358);

    HUD.card(ctx, 45, 175, 450, 145, "📝 P — PLAN", ["HIRA Risk Matrix, Legal Rules & Zero-Harm Targets"], "#38bdf8", activeObj === 0);
    HUD.card(ctx, 785, 175, 450, 145, "⚙️ D — DO", ["Machine Guards, LOTO, PPE, Toolbox Talks & Drills"], "#22c55e", activeObj === 1);
    HUD.card(ctx, 785, 355, 450, 145, "🔍 C — CHECK", ["Safety Audits, AFR/SR KPIs & 5-Whys RCA"], "#fbbf24", activeObj === 2);
    HUD.card(ctx, 45, 355, 450, 145, "🚀 A — ACT", ["Close CAPA Actions, Upgrade Policy — Repeat Better!"], "#a78bfa", activeObj === 3);
  };

  // Fallback registration for parent track IDs (in case seg.sceneKey isn't passed)
  ["ise_full30", "ise_m1", "ise_m2", "ise_m3", "ise_m4", "ise_m5"].forEach((id) => {
    if (!window.VIDEO_SCENES[id]) {
      window.VIDEO_SCENES[id] = window.VIDEO_SCENES.m_u1_intro;
    }
  });
})();
