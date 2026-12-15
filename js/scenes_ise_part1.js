// Industrial Safety Engineering (OEL-709) Animated Scenes — Part 1: Units 1, 2 & 3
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
    if (title) {
      ctx.font = "700 16px 'Inter', sans-serif"; ctx.fillStyle = col;
      ctx.fillText(title, x + 18, y + 32);
    }
    ctx.font = "500 14px 'Inter', sans-serif"; ctx.fillStyle = "#e2e8f0";
    (lines || []).forEach((ln, i) => ctx.fillText(ln, x + 18, y + 62 + i * 26));
    ctx.restore();
  }

  // Unit 1.1: Evolution of Modern Safety Concept & Safety Policy
  SCENES.ise_evolution = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const eras = [
      { t: "1. Fatalistic Era", d: "Accidents = Bad Luck", c: "#ef4444", x: 75 },
      { t: "2. Guarding Era", d: "Reactive Laws & Fencing", c: "#facc15", x: 465 },
      { t: "3. Modern Proactive Era", d: "Prevention by Design (PtD)", c: "#4ade80", x: 855 },
    ];
    const act = segIdx === 0 ? Math.floor((t * 0.7) % 3) : 2;
    eras.forEach((e, i) => {
      drawCard(ctx, e.x, 125, 350, 155, e.t, [e.d, i === 2 ? "Zero-Accident Culture ✓" : ""], e.c, i === act);
      if (i < 2) drawArrow(ctx, e.x + 356, 202, eras[i + 1].x - 6, 202, "#38bdf8", 3, 9);
    });

    // Bottom: Signed Written Safety Policy Document
    drawCard(ctx, 130, 325, 1020, 265, "📜 Official Written Safety Policy (Top Management Commitment)", [
      "1. Safety & Health of every worker comes BEFORE production targets.",
      "2. Comply strictly with Factories Act 1948 & OHSAS 18001 / ISO 45001.",
      "3. Provide safe machinery, proper training, PPE & emergency preparedness.",
      "4. Signed by Managing Director / Occupier — displayed across the plant.",
    ], "#38bdf8", segIdx >= 1);
    renderMesh3D(ctx, gearMesh, { cx: 1020, cy: 465, fov: 260, camDist: 4.8, rx: 0.3, ry: 0.25, rz: t, scale: 0.72, baseColor: [74, 222, 128], wireOverlay: true });
  };

  // Unit 1.2: Safety Organization
  SCENES.ise_org = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 435, 105, 410, 90, "1. Top Management (Occupier)", ["Sets Policy, Budget & Accountability"], "#facc15", true);
    drawArrow(ctx, 640, 200, 640, 245, "#facc15", 3, 9);
    drawCard(ctx, 435, 250, 410, 90, "2. Plant / Factory Manager", ["Overall Line Safety Responsibility"], "#38bdf8");

    // Staff Advisor (Safety Officer Sec 40B) on right
    drawArrow(ctx, 850, 295, 925, 295, "#4ade80", 3, 9);
    drawCard(ctx, 930, 220, 290, 165, "Safety Officer (Sec 40B)", ["• Advisory & Audit Staff", "• Risk HIRA & Training", "• Accident Investigation"], "#4ade80", true);

    drawArrow(ctx, 640, 345, 640, 390, "#38bdf8", 3, 9);
    drawCard(ctx, 410, 395, 460, 85, "3. Line Supervisors & Foremen", ["Daily Shop-Floor PPE & SOP Enforcement"], "#a855f7");
    drawArrow(ctx, 640, 485, 640, 520, "#a855f7", 3, 9);
    drawCard(ctx, 355, 525, 570, 80, "4. Shop-Floor Workers (Follow SOPs & Report Hazards)", [], "#4ade80");
  };

  // Unit 1.3: Safety Committee (50:50)
  SCENES.ise_committee = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 70, 125, 1140, 470, "Joint Safety Committee (Section 41G, Factories Act 1948)", [], "#38bdf8");
    drawCard(ctx, 115, 195, 430, 165, "👔 50% Management Reps", ["• Plant Head (Chairperson)", "• Maintenance & Production Leads", "• Safety Officer (Secretary)"], "#38bdf8", true);
    drawCard(ctx, 735, 195, 430, 165, "👷 50% Worker Reps", ["• Elected Shop-Floor Operators", "• Welding, Machine & Chem Staff", "• Voice Real Ground Hazards"], "#4ade80", true);
    drawArrow(ctx, 550, 275, 730, 275, "#facc15", 3, 9);
    drawArrow(ctx, 730, 275, 550, 275, "#facc15", 3, 9);
    drawLabelBadge(ctx, 575, 232, "Equal 50:50", "#facc15");

    drawCard(ctx, 165, 395, 950, 170, "Monthly Functions & Impact", [
      "✓ Joint Shop-Floor Safety Walk-Throughs   ✓ Review Near-Miss & Accident Reports",
      "✓ Recommend Guarding & PPE Upgrades      ✓ Improves Worker Morale & Cuts Injuries",
    ], "#a855f7");
  };

  // Unit 1.4: Budgeting for Safety
  SCENES.ise_budget = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 75, 130, 530, 455, "1. CapEx (Equipment & Engineering)", [
      "• Machine Guards & Interlocks",
      "• Fire Hydrants, Sprinklers & Alarms",
      "• Local Exhaust Ventilation (LEV)",
      "• Gas Leak Detectors & PPE Kits",
    ], "#38bdf8", true);
    drawCard(ctx, 675, 130, 530, 455, "2. OpEx (Operations & ROI)", [
      "• Worker Safety Training & Mock Drills",
      "• Medical Checkups & Hygiene Audits",
      "• Extinguisher Refills & Signage",
      "",
      "📈 ROI: ₹1 on Safety saves ₹10 in Accidents!",
    ], "#4ade80", true);
  };

  // Unit 2.1: Safety Training & Awareness
  SCENES.ise_training = function (ctx, t) {
    t = Math.max(0, t);
    const steps = [
      { t: "1. Induction Training", d: "New Joiners: Exits, Rules & PPE", c: "#38bdf8", x: 75 },
      { t: "2. On-the-Job Training", d: "Machine SOPs, LOTO & Handling", c: "#4ade80", x: 465 },
      { t: "3. Refresher & Drills", d: "Fire Mock Drills & First-Aid", c: "#facc15", x: 855 },
    ];
    const act = Math.floor((t * 0.7) % 3);
    steps.forEach((s, i) => {
      drawCard(ctx, s.x, 145, 350, 215, s.t, [s.d, i === act ? "● Active Module" : ""], s.c, i === act);
      if (i < 2) drawArrow(ctx, s.x + 356, 252, steps[i + 1].x - 6, 252, "#4ade80", 3, 9);
    });
    drawCard(ctx, 145, 405, 990, 175, "Creating Continuous Workplace Awareness", [
      "• Daily 5-Minute Toolbox Talks before every shift starts",
      "• Visual Near-Miss Case Discussions & Hazard Alerts across Shop-Floor",
    ], "#a855f7");
  };

  // Unit 2.2: Safety Posters, Displays, Awards & Celebrations
  SCENES.ise_posters = function (ctx, t) {
    t = Math.max(0, t);
    const signs = [
      { t: "RED: DANGER / FIRE", d: "Stop / Emergency / Fire Hydrant", c: "#ef4444", x: 75, y: 125 },
      { t: "YELLOW: CAUTION", d: "Forklift Zone / Slippery / Radiation", c: "#facc15", x: 660, y: 125 },
      { t: "GREEN: SAFE / FIRST AID", d: "Emergency Exit / Eye Wash / First-Aid", c: "#4ade80", x: 75, y: 310 },
      { t: "BLUE: MANDATORY PPE", d: "Wear Helmet, Goggles, Earplugs, Boots", c: "#38bdf8", x: 660, y: 310 },
    ];
    signs.forEach((s) => drawCard(ctx, s.x, s.y, 545, 155, s.t, [s.d], s.c));
    const days = 365 + Math.floor(t * 2);
    drawCard(ctx, 160, 495, 960, 105, `🏆 Digital Safety Display: [ ${days} ACCIDENT-FREE DAYS ]  •  National Safety Day: 4th March`, [], "#facc15", true);
  };

  // Unit 2.3: Safety Pledge, Incentive Scheme & Safety Campaign
  SCENES.ise_campaign = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 70, 130, 360, 450, "1. Safety Pledge", ["\"I pledge to work safely,", "wear PPE, never take", "shortcuts, and protect", "my fellow workers.\""], "#38bdf8", true);
    drawCard(ctx, 460, 130, 360, 450, "2. Incentive Scheme", ["Rewards Proactive Actions:", "✓ Near-Miss Reporting", "✓ Hazard Suggestions", "✓ 100% PPE Compliance", "(Avoids hiding injuries!)"], "#4ade80", true);
    drawCard(ctx, 850, 130, 360, 450, "3. Safety Campaign", ["Focused Safety Drives:", "• Fire Safety Week", "• Zero-LOTO Violation", "• Eye & Ear Protection", "• Competitions & Skits"], "#f472b6", true);
  };

  // Unit 3.1: Accident Concept, Reportable vs Non-Reportable
  SCENES.ise_accident = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 70, 135, 545, 450, "1. Reportable Accident (Sec 88)", [
      "• Causes DEATH of a worker",
      "• OR disables worker from resuming",
      "  duty for 48 HOURS OR MORE",
      "• OR dangerous occurrence (Boiler burst)",
      "",
      "➡ Mandatory Report to Factory Inspector!",
    ], "#ef4444", true);
    drawCard(ctx, 665, 135, 545, 450, "2. Non-Reportable Accident", [
      "• Minor cuts, bruises, sprains",
      "• Treated with First-Aid on site",
      "• Worker resumes duty within < 48 hrs",
      "",
      "➡ Logged internally in First-Aid Register",
      "   (Also investigate Near-Misses!)",
    ], "#4ade80");
  };

  // Unit 3.2: Unsafe Act (88%) vs Unsafe Condition (10%)
  SCENES.ise_unsafe = function (ctx, t) {
    t = Math.max(0, t);
    drawCard(ctx, 70, 130, 560, 455, "Unsafe Act vs Unsafe Condition (Heinrich Ratio)", [], "#facc15");
    // Animated Horizontal Ratio Bars
    const prog = Math.min(1, 0.3 + ((t * 0.4) % 0.9));
    const bars = [
      { lbl: "Unsafe Act (Human Error): 88%", pct: 0.88, col: "#ef4444", y: 215 },
      { lbl: "Unsafe Condition (Hazard): 10%", pct: 0.10, col: "#facc15", y: 315 },
      { lbl: "Unpreventable (Act of God): 2%", pct: 0.02, col: "#94a3b8", y: 415 },
    ];
    bars.forEach((b) => {
      ctx.font = "700 15px sans-serif"; ctx.fillStyle = "#f8fafc"; ctx.fillText(b.lbl, 100, b.y);
      ctx.fillStyle = "rgba(148,163,184,0.2)"; ctx.fillRect(100, b.y + 12, 480, 32);
      ctx.fillStyle = b.col; ctx.fillRect(100, b.y + 12, 480 * b.pct * prog, 32);
    });
    drawCard(ctx, 665, 130, 545, 455, "4 E's of Accident Prevention", [
      "1. ENGINEERING: Eliminate hazard / Add Guard",
      "2. EDUCATION: Train workers on safe SOPs",
      "3. ENFORCEMENT: Strict PPE & LOTO rules",
      "4. ENCOURAGEMENT: Safety incentives & awards",
    ], "#4ade80", true);
  };

  // Unit 3.3: Heinrich's 5 Falling Dominos Animation!!
  SCENES.ise_domino = function (ctx, t) {
    t = Math.max(0, t);
    const cycle = (t * 0.28) % 2; // 0..1: All 5 fall! 1..2: Domino #3 REMOVED -> Accident prevented!
    const safeMode = cycle >= 1;
    const phase = cycle % 1;

    drawLabelBadge(ctx, 290, 105, safeMode ? "🛡️ SAFE MODE: Domino #3 (Unsafe Act/Condition) REMOVED — Chain Broken!" : "⚠️ HAZARD MODE: All 5 Dominos Fall in Chain Reaction!", safeMode ? "#4ade80" : "#ef4444");

    const dominos = [
      { num: "1", title: "Ancestry & Env", col: "#38bdf8" },
      { num: "2", title: "Fault of Person", col: "#a855f7" },
      { num: "3", title: "Unsafe Act / Cond", col: "#facc15" },
      { num: "4", title: "ACCIDENT", col: "#f97316" },
      { num: "5", title: "INJURY", col: "#ef4444" },
    ];

    dominos.forEach((d, i) => {
      const dx = 180 + i * 220, dy = 480;
      const removed = safeMode && i === 2;
      let tilt = 0;
      const startAt = i * 0.14;
      if (phase > startAt) {
        if (!safeMode || i < 2) {
          tilt = Math.min(1.08, (phase - startAt) * 4.5);
        }
      }
      ctx.save();
      ctx.translate(dx, removed ? dy - 165 : dy);
      ctx.rotate(tilt);
      if (removed) ctx.globalAlpha = 0.45;
      roundRect(ctx, -38, -230, 76, 230, 10);
      ctx.fillStyle = d.col + "33"; ctx.fill();
      ctx.strokeStyle = d.col; ctx.lineWidth = 3; ctx.stroke();
      ctx.font = "700 26px sans-serif"; ctx.fillStyle = d.col; ctx.textAlign = "center";
      ctx.fillText(d.num, 0, -185);
      ctx.font = "700 13px sans-serif"; ctx.fillStyle = "#f8fafc";
      ctx.fillText(d.title, 0, -110);
      ctx.restore();
    });
    drawLabelBadge(ctx, 240, 545, safeMode ? "Domino #4 (Accident) & #5 (Injury) Stay Standing Safe! ✓" : "Remove Domino #3 (Unsafe Act/Condition) to Stop Every Accident!", safeMode ? "#4ade80" : "#facc15");
  };

  // Unit 3.4: Accident Investigation & Supervisor Role
  SCENES.ise_investigation = function (ctx, t) {
    t = Math.max(0, t);
    const steps = ["1. Secure & First-Aid", "2. Gather Facts/Photos", "3. 5-Whys Root Cause", "4. Apply CAPA Fix", "5. Record Form 18/21"];
    const act = Math.floor((t * 0.9) % 5);
    steps.forEach((s, i) => {
      const x = 65 + i * 235;
      drawCard(ctx, x, 145, 215, 130, s, [i === act ? "● Active Step" : ""], i === act ? "#4ade80" : "#38bdf8", i === act);
      if (i < 4) drawArrow(ctx, x + 218, 210, x + 232, 210, "#facc15", 2.5, 7);
    });
    drawCard(ctx, 85, 325, 1110, 260, "Supervisory Role & Departmental Accident Reports", [
      "• Fact-Finding (NOT Fault-Finding!): Find root cause so accident never repeats.",
      "• Maintain Accident Register (Form 21), First-Aid Log & Near-Miss records.",
      "• Supervisor: Daily PPE checks, Toolbox talks, Machine Guard inspection & immediate reporting.",
    ], "#a855f7");
  };

  // Unit 3.5: Cost of Accident — Animated Floating Iceberg!
  SCENES.ise_iceberg = function (ctx, t) {
    t = Math.max(0, t);
    const bob = Math.sin(t * 2) * 8;
    // Ocean Waterline
    ctx.fillStyle = "rgba(14, 165, 233, 0.22)"; ctx.fillRect(60, 290, 1160, 320);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 290); ctx.lineTo(1220, 290); ctx.stroke();

    // Iceberg Polygon
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(390, 135 + bob);
    ctx.lineTo(485, 290);
    ctx.lineTo(595, 565 + bob);
    ctx.lineTo(205, 565 + bob);
    ctx.lineTo(295, 290);
    ctx.closePath();
    ctx.fillStyle = "rgba(186, 230, 253, 0.35)"; ctx.fill();
    ctx.strokeStyle = "#bae6fd"; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();

    drawCard(ctx, 645, 115, 565, 145, "TIP OF ICEBERG: Direct Costs (10–20%)", [
      "• Medical & Hospital Bills   • Workers' Compensation",
      "• Visible Insured Expenses",
    ], "#facc15", true);
    drawCard(ctx, 645, 320, 565, 265, "BELOW WATERLINE: Hidden Indirect Costs (80–90%)", [
      "• Production Downtime & Delays",
      "• Damaged Equipment & Wasted Material",
      "• Hiring & Training Replacement Workers",
      "• Investigation Time, Low Morale & Lost Reputation",
    ], "#ef4444", true);
  };
})(window);
