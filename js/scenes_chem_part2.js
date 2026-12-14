// Chemistry Animated Video Engine — Part 2 (Nernst, Ellingham, PES, IR, UV/Bragg, NMR, Corrosion, Organic, R/S)
(function (global) {
  const { roundRect, drawLabelBadge, drawArrow } = global.R3D;
  const SCENES = global.VIDEO_SCENES = global.VIDEO_SCENES || {};

  function drawPanel(ctx, x, y, w, h, title, col = "#38bdf8") {
    ctx.save();
    roundRect(ctx, x, y, w, h, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
    if (title) { ctx.font = "700 17px 'Inter', sans-serif"; ctx.fillStyle = col; ctx.fillText(title, x + 22, y + 32); }
    ctx.restore();
  }

  // Nernst Equation + Zn/Cu Galvanic Cell
  SCENES.chem_nernst = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 55, 125, 650, 470, "Galvanic Cell (Zn | Zn²⁺ || Cu²⁺ | Cu) & Electron Flow", "#38bdf8");
    // 2 Beakers
    [[120, "ZnSO₄", "#38bdf8", "Zn Anode (-)"], [425, "CuSO₄", "#f97316", "Cu Cathode (+)"]].forEach(([bx, sol, col, lbl], idx) => {
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5; ctx.strokeRect(bx, 295, 195, 215);
      ctx.fillStyle = idx === 0 ? "rgba(56,189,248,0.16)" : "rgba(249,115,22,0.2)";
      ctx.fillRect(bx + 2, 345, 191, 163);
      ctx.fillStyle = col; ctx.fillRect(bx + 78, 255, 36, 200); // Electrode
      drawLabelBadge(ctx, bx + 32, 520, lbl, col);
    });
    // Salt Bridge
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 18;
    ctx.beginPath(); ctx.moveTo(275, 415); ctx.lineTo(275, 315); ctx.lineTo(465, 315); ctx.lineTo(465, 415); ctx.stroke();
    drawLabelBadge(ctx, 315, 285, "Salt Bridge (KCl)", "#e2e8f0");

    // Wire + Voltmeter + Moving Electrons
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(215, 255); ctx.lineTo(215, 185); ctx.lineTo(520, 185); ctx.lineTo(520, 255); ctx.stroke();
    ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(368, 185, 28, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#4ade80"; ctx.stroke();
    ctx.fillStyle = "#4ade80"; ctx.font = "700 13px monospace"; ctx.textAlign = "center";
    ctx.fillText("1.10V", 368, 189); ctx.textAlign = "left";
    const ex = 225 + ((t * 110) % 285);
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(ex, 185, 6, 0, Math.PI * 2); ctx.fill();

    drawPanel(ctx, 735, 125, 485, 470, "Nernst Equation & Applications", "#4ade80");
    ctx.font = "700 16px 'JetBrains Mono', monospace"; ctx.fillStyle = "#fde047";
    ctx.fillText("E = E° - (0.0591 / n) log₁₀ Q", 765, 215);
    ctx.font = "600 15px 'Inter', sans-serif"; ctx.fillStyle = "#e2e8f0";
    ["1. Predict exact cell voltage E", "2. Measure unknown pH of solution", "3. Find unknown ion concentration", "4. Compute Equilibrium Constant K_c"].forEach((s, i) => ctx.fillText(s, 765, 290 + i * 50));
  };

  // Corrosion & Cathodic Protection
  SCENES.chem_corrosion = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 70, 130, 1140, 460, "Cathodic Protection: Sacrificial Mg Anode Protecting Underground Iron Pipe", "#4ade80");
    // Underground soil
    ctx.fillStyle = "rgba(120, 53, 15, 0.25)"; ctx.fillRect(100, 290, 1080, 270);
    // Iron Pipe (Protected Cathode)
    roundRect(ctx, 160, 390, 560, 85, 14);
    ctx.fillStyle = "#475569"; ctx.fill(); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.stroke();
    drawLabelBadge(ctx, 275, 420, "IRON PIPE (Protected Cathode ✓)", "#38bdf8");

    // Sacrificial Mg Block (Corroding Anode)
    const shrink = 1 - ((t * 0.12) % 0.35);
    roundRect(ctx, 880, 390, 160 * shrink, 85 * shrink, 10);
    ctx.fillStyle = "#f97316"; ctx.fill(); ctx.strokeStyle = "#facc15"; ctx.stroke();
    drawLabelBadge(ctx, 835, 495, "Mg / Zn Sacrificial Anode", "#facc15");

    // Wire sending electrons Mg -> Iron Pipe!
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(950, 390); ctx.lineTo(950, 235); ctx.lineTo(440, 235); ctx.lineTo(440, 390); ctx.stroke();
    const ex = 940 - ((t * 150) % 490);
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(ex, 235, 7, 0, Math.PI * 2); ctx.fill();
    drawLabelBadge(ctx, 560, 195, "Electrons (e⁻) Protect Iron from Oxidation!", "#4ade80");
  };

  // Ellingham Diagram
  SCENES.chem_ellingham = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 65, 120, 720, 480, "Ellingham Diagram: ΔG° (kJ/mol O₂) vs Temperature (T)", "#f472b6");
    const gx = 155, gy = 185, gw = 580, gh = 355;
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
    // Crossing curves: Al2O3 (very low), FeO (middle upward), 2C->2CO (downward crossing FeO!)
    const drawCurve = (x1, y1, x2, y2, col, lbl) => {
      ctx.strokeStyle = col; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.font = "700 13px sans-serif"; ctx.fillStyle = col; ctx.fillText(lbl, x2 - 125, y2 - 10);
    };
    drawCurve(gx + 20, gy + 320, gx + 540, gy + 245, "#4ade80", "4/3 Al + O₂ → Al₂O₃");
    drawCurve(gx + 20, gy + 185, gx + 540, gy + 95, "#38bdf8", "2Fe + O₂ → 2FeO");
    drawCurve(gx + 20, gy + 110, gx + 540, gy + 265, "#facc15", "2C + O₂ → 2CO (Downward!)");

    // Highlight intersection point where C reduces FeO!
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(gx + 245, gy + 152, 7 + Math.sin(t * 4) * 2, 0, Math.PI * 2); ctx.fill();
    drawLabelBadge(ctx, gx + 195, gy + 115, "~1000 K: Carbon Reduces FeO!", "#ef4444");

    drawPanel(ctx, 815, 120, 405, 480, "Key Metallurgy Rules", "#facc15");
    ctx.font = "600 15px 'Inter', sans-serif"; ctx.fillStyle = "#e2e8f0";
    ["• Lower ΔG° curve = More stable oxide", "• Lower element reduces upper oxide", "• 2C + O₂ → 2CO slopes downward", "• Limit: Shows feasibility, NOT rate"].forEach((s, i) => ctx.fillText(s, 845, 225 + i * 62));
  };

  // PES Diagram (Saddle Point / Mountain Pass)
  SCENES.chem_pes = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 70, 125, 1140, 470, "Potential Energy Surface (PES) — Valleys & Mountain Pass (Saddle Point)", "#38bdf8");
    const sx = 180, ex = 1080, base = 510;
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const u = i / 100;
      const x = sx + u * (ex - sx);
      const y = base - 230 * Math.exp(-Math.pow((u - 0.5) * 4.2, 2)) - (1 - u) * 55;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // Animated rolling reaction marble!
    const u = (t * 0.25) % 1;
    const mx = sx + u * (ex - sx);
    const my = base - 230 * Math.exp(-Math.pow((u - 0.5) * 4.2, 2)) - (1 - u) * 55;
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(mx, my, 12, 0, Math.PI * 2); ctx.fill();
    drawLabelBadge(ctx, 180, 495, "Reactant Valley (Minimum)", "#4ade80");
    drawLabelBadge(ctx, 515, 195, "⛰️ Saddle Point / Mountain Pass (Transition State)", "#f472b6");
    drawLabelBadge(ctx, 900, 520, "Product Valley (Minimum)", "#38bdf8");
  };

  // IR Vibrational Spectroscopy
  SCENES.chem_ir = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 65, 125, 580, 470, "1. Spring-Like Bond Vibrations (Stretching)", "#38bdf8");
    const stretch = Math.sin(t * 7) * 38;
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(235 - stretch, 345); ctx.lineTo(445 + stretch, 345); ctx.stroke();
    ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(235 - stretch, 345, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(445 + stretch, 345, 36, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 16px sans-serif";
    ctx.fillText("H δ⁺", 220 - stretch, 350); ctx.fillText("Cl δ⁻", 425 + stretch, 350);
    drawLabelBadge(ctx, 130, 525, "Selection Rule: Change in Dipole Moment (dμ/dq ≠ 0)", "#facc15");

    drawPanel(ctx, 675, 125, 540, 470, "2. IR Functional Group Fingerprint", "#4ade80");
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(715, 220); ctx.lineTo(800, 220); ctx.lineTo(825, 420); ctx.lineTo(855, 220);
    ctx.lineTo(955, 220); ctx.lineTo(975, 470); ctx.lineTo(995, 220); ctx.lineTo(1165, 220);
    ctx.stroke();
    drawLabelBadge(ctx, 765, 435, "O–H (~3300 cm⁻¹)", "#38bdf8");
    drawLabelBadge(ctx, 945, 485, "C=O (~1715 cm⁻¹)", "#f472b6");
  };

  // UV-Vis Shifts & Bragg's Law
  SCENES.chem_uvshift = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 55, 125, 580, 470, "1. Bathochromic (Red) & Hyperchromic Shifts", "#f472b6");
    const gx = 120, gy = 510;
    ctx.strokeStyle = "#94a3b8"; ctx.beginPath(); ctx.moveTo(gx, 200); ctx.lineTo(gx, gy); ctx.lineTo(590, gy); ctx.stroke();
    const shiftX = (Math.sin(t * 1.5) * 0.5 + 0.5) * 75;
    const shiftH = (Math.sin(t * 1.5) * 0.5 + 0.5) * 65;
    const drawPeak = (cx, h, col) => {
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
      for (let x = gx + 20; x < 570; x += 4) {
        const y = gy - h * Math.exp(-Math.pow((x - cx) / 48, 2));
        if (x === gx + 20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };
    drawPeak(290, 175, "#38bdf8");
    drawPeak(290 + shiftX, 175 + shiftH, "#f472b6");
    drawLabelBadge(ctx, 135, 535, "→ Bathochromic (λ↑)   •   ↑ Hyperchromic (ε↑)", "#f472b6");

    drawPanel(ctx, 665, 125, 560, 470, "2. Bragg's Law X-Ray Diffraction (nλ = 2d sinθ)", "#38bdf8");
    [320, 410].forEach((py) => {
      ctx.strokeStyle = "rgba(148,163,184,0.5)"; ctx.beginPath(); ctx.moveTo(725, py); ctx.lineTo(1165, py); ctx.stroke();
      for (let x = 760; x <= 1130; x += 65) { ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(x, py, 7, 0, Math.PI * 2); ctx.fill(); }
    });
    drawArrow(ctx, 760, 210, 945, 320, "#facc15", 3, 9);
    drawArrow(ctx, 945, 320, 1130, 210, "#facc15", 3, 9);
    drawArrow(ctx, 760, 300, 945, 410, "#4ade80", 3, 9);
    drawArrow(ctx, 945, 410, 1130, 300, "#4ade80", 3, 9);
    drawLabelBadge(ctx, 815, 520, "Constructive Interference: nλ = 2d sinθ", "#4ade80");
  };

  // NMR Spectrum Peaks
  SCENES.chem_nmr = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 70, 125, 1140, 470, "¹H NMR Spectrum: Distinct Chemical Environments = Distinct Peaks", "#4ade80");
    const gy = 485;
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(130, gy); ctx.lineTo(1140, gy); ctx.stroke();
    // 4 Peaks for 3-Chlorobutane
    const peaks = [
      { x: 310, h: 245, lbl: "(c) -CH(Cl)- (1H)", col: "#f472b6" },
      { x: 560, h: 170, lbl: "(b) -CH₂- (2H)", col: "#facc15" },
      { x: 760, h: 210, lbl: "(d) -CH₃ near Cl (3H)", col: "#38bdf8" },
      { x: 960, h: 215, lbl: "(a) -CH₃ far (3H)", col: "#4ade80" },
    ];
    peaks.forEach((p, i) => {
      const pulse = 0.85 + 0.15 * Math.sin(t * 3 + i);
      ctx.strokeStyle = p.col; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(p.x, gy); ctx.lineTo(p.x, gy - p.h * pulse); ctx.stroke();
      drawLabelBadge(ctx, p.x - 65, gy - p.h * pulse - 38, p.lbl, p.col);
    });
    drawLabelBadge(ctx, 290, 535, "3-Chlorobutane → 4 Signals   |   Isobutane → 2   |   CH₃CH₂Cl → 2   |   CH₄ / HCl → 1", "#38bdf8");
  };

  // Diels-Alder Reaction
  SCENES.chem_dielsalder = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 70, 125, 1140, 470, "Diels-Alder [4+2] Cycloaddition: Diene (4π) + Dienophile (2π) → Cyclohexene", "#facc15");
    drawLabelBadge(ctx, 145, 250, "1,3-Butadiene (4π)", "#38bdf8");
    drawLabelBadge(ctx, 435, 250, "+   Ethene (2π)", "#f472b6");
    drawArrow(ctx, 615, 345, 745, 345, "#4ade80", 4, 12);
    drawLabelBadge(ctx, 625, 305, "Δ (1-Step)", "#4ade80");
    // Cyclohexene hexagon on right
    const cx = 960, cy = 355, r = 95;
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i <= 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const px = cx + r * Math.cos(a), py = cy + r * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    drawLabelBadge(ctx, 855, 490, "Cyclohexene Ring (Syn Addition)", "#4ade80");
  };

  // Paracetamol & Aspirin Drug Synthesis
  SCENES.chem_paracetamol = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 65, 125, 1150, 470, "Drug Synthesis Pipeline: Phenol → p-Nitrophenol → p-Aminophenol → Paracetamol", "#4ade80");
    const steps = [
      { t: "1. Phenol", d: "(C₆H₅OH)", c: "#38bdf8", x: 110 },
      { t: "2. p-Nitrophenol", d: "+ HNO₃/H₂SO₄", c: "#facc15", x: 385 },
      { t: "3. p-Aminophenol", d: "+ Sn / HCl", c: "#a855f7", x: 675 },
      { t: "4. Paracetamol 💊", d: "+ (CH₃CO)₂O", c: "#4ade80", x: 965 },
    ];
    const act = Math.floor((t * 0.8) % 4);
    steps.forEach((s, i) => {
      roundRect(ctx, s.x, 255, 225, 155, 14);
      ctx.fillStyle = i === act ? s.c + "28" : "rgba(15,23,42,0.85)"; ctx.fill();
      ctx.strokeStyle = s.c; ctx.lineWidth = i === act ? 3 : 1.5; ctx.stroke();
      ctx.font = "700 16px sans-serif"; ctx.fillStyle = s.c; ctx.fillText(s.t, s.x + 18, 305);
      ctx.font = "600 14px monospace"; ctx.fillStyle = "#e2e8f0"; ctx.fillText(s.d, s.x + 18, 355);
      if (i < 3) drawArrow(ctx, s.x + 230, 332, steps[i + 1].x - 5, 332, "#4ade80", 3, 9);
    });
    drawLabelBadge(ctx, 260, 495, "Also Aspirin: Salicylic Acid + Acetic Anhydride —(H₂SO₄)→ Aspirin", "#f472b6");
  };

  // Markovnikov & Oxymercuration-Demercuration
  SCENES.chem_markovnikov = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 65, 125, 1150, 470, "Markovnikov vs Anti-Markovnikov & Oxymercuration-Demercuration", "#38bdf8");
    drawLabelBadge(ctx, 115, 220, "Markovnikov: CH₃-CH=CH₂ + HBr → CH₃-CH(Br)-CH₃ (2° Carbocation)", "#4ade80");
    drawLabelBadge(ctx, 115, 315, "Anti-Markovnikov (ROOR): CH₃-CH=CH₂ + HBr → CH₃-CH₂-CH₂Br (Radical)", "#f472b6");
    drawLabelBadge(ctx, 115, 415, "Oxymercuration: 1) Hg(OAc)₂/H₂O → Cyclic Ion   2) NaBH₄ → Pure Alcohol!", "#facc15");
  };

  // R and S Configuration (4 Exact Solved Molecules!)
  SCENES.chem_rs = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 65, 120, 1150, 480, "CIP Priority & R/S Configuration of All 4 Exam Molecules", "#facc15");
    const mols = [
      { title: "(1) 2-Bromobutane", p1: "1: -Br", p2: "2: -Et", p3: "3: -Me", p4: "4: -H (Dash)", ans: "Clockwise → (R)", col: "#4ade80", x: 95, y: 185 },
      { title: "(2) Fischer (CH₂Br vs CHCl₂)", p1: "1: -OH", p2: "2: -CH₂Br", p3: "3: -CHCl₂", p4: "4: -H (Horiz)", ans: "CW Flip → (S)", col: "#38bdf8", x: 660, y: 185 },
      { title: "(3) Alanine Fischer", p1: "1: -NH₂", p2: "2: -COOH", p3: "3: -CH₃", p4: "4: -H (Horiz)", ans: "CW Flip → (S)", col: "#f472b6", x: 95, y: 385 },
      { title: "(4) 2-Chloropentane", p1: "1: -Cl", p2: "2: -Pr", p3: "3: -Me", p4: "4: -H (Dash)", ans: "Clockwise → (R)", col: "#a855f7", x: 660, y: 385 },
    ];
    mols.forEach((m) => {
      roundRect(ctx, m.x, m.y, 520, 175, 12);
      ctx.fillStyle = "rgba(2, 6, 23, 0.78)"; ctx.fill();
      ctx.strokeStyle = m.col; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = "700 16px sans-serif"; ctx.fillStyle = m.col; ctx.fillText(m.title, m.x + 20, m.y + 32);
      ctx.font = "600 14px monospace"; ctx.fillStyle = "#e2e8f0";
      ctx.fillText(`${m.p1}  |  ${m.p2}  |  ${m.p3}  |  ${m.p4}`, m.x + 20, m.y + 78);
      drawLabelBadge(ctx, m.x + 20, m.y + 115, `Result: ${m.ans}`, m.col);
    });
  };

  // Remaining concise visual scenes (Real Gas, Hardness/Softening, Gibbs/Entropy, EN/Zeff/Fajan, Acid/Electrophile/Aromatic/Isomer)
  SCENES.chem_realgas = function (ctx, t) {
    t = Math.max(0, t);
    drawPanel(ctx, 65, 130, 550, 460, "1. Ideal Gas (Point Mass, No Force)", "#38bdf8");
    drawPanel(ctx, 665, 130, 550, 460, "2. Real Gas (van der Waals: a, b)", "#f472b6");
    for (let i = 0; i < 12; i++) {
      const ix = 120 + ((i * 83 + t * 90) % 440), iy = 210 + ((i * 61 + t * 70) % 310);
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(ix, iy, 5, 0, Math.PI * 2); ctx.fill();
      const rx = 720 + ((i * 77 + t * 55) % 420), ry = 210 + ((i * 59 + t * 45) % 310);
      ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(rx, ry, 13, 0, Math.PI * 2); ctx.fill();
    }
    drawLabelBadge(ctx, 735, 530, "(P + an²/V²)(V - nb) = nRT", "#facc15");
  };

  SCENES.chem_hardness = SCENES.chem_softening = function (ctx, t) {
    t = Math.max(0, t);
    drawPanel(ctx, 70, 125, 1140, 470, "Water Hardness & Softening Column (Zeolite / Ion-Exchange)", "#38bdf8");
    drawLabelBadge(ctx, 130, 225, "Hard Water In (Ca²⁺, Mg²⁺, HCO₃⁻, Cl⁻, SO₄²⁻)", "#ef4444");
    roundRect(ctx, 440, 285, 400, 165, 14);
    ctx.fillStyle = "rgba(56,189,248,0.18)"; ctx.fill(); ctx.strokeStyle = "#38bdf8"; ctx.stroke();
    ctx.font = "700 18px sans-serif"; ctx.fillStyle = "#7dd3fc"; ctx.fillText("Zeolite / Cation-Anion Resin Bed", 495, 370);
    drawArrow(ctx, 290, 265, 435, 345, "#ef4444", 3, 9);
    drawArrow(ctx, 845, 365, 965, 435, "#4ade80", 3.5, 10);
    drawLabelBadge(ctx, 815, 470, "Pure Soft Water Out (Na⁺ / H⁺ exchanged!) ✓", "#4ade80");
  };

  SCENES.chem_gibbs = SCENES.chem_entropy = function (ctx, t) {
    t = Math.max(0, t);
    drawPanel(ctx, 70, 125, 1140, 470, "Thermodynamics: Gibbs Free Energy (ΔG = ΔH - TΔS) & Entropy (ΔS)", "#4ade80");
    drawLabelBadge(ctx, 150, 235, "ΔG < 0  →  Spontaneous Reaction (Feasible!)", "#4ade80");
    drawLabelBadge(ctx, 150, 315, "ΔG = 0  →  Dynamic Equilibrium", "#facc15");
    drawLabelBadge(ctx, 150, 395, "ΔG > 0  →  Non-Spontaneous (Needs Energy)", "#ef4444");
    drawLabelBadge(ctx, 150, 480, "ΔG = -nFE_cell   |   G = A + PV   |   S₀ = R ln W (Residual Entropy)", "#38bdf8");
  };

  SCENES.chem_en = SCENES.chem_zeff = SCENES.chem_fajan = function (ctx, t) {
    t = Math.max(0, t);
    drawPanel(ctx, 70, 125, 1140, 470, "Atomic Pull: Electronegativity, Z_eff, Ionic Radii & Fajan's Polarization", "#a855f7");
    const distort = Math.sin(t * 2) * 14;
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(320, 355, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(56,189,248,0.28)"; ctx.beginPath(); ctx.ellipse(540 - distort, 355, 110 + distort, 80, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#38bdf8"; ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.font = "700 15px sans-serif"; ctx.fillText("Cation (+)", 285, 415); ctx.fillText("Polarized Anion (-)", 480, 460);
    drawLabelBadge(ctx, 700, 250, "Isoelectronic Radii: Al³⁺ < Mg²⁺ < Na⁺ < F⁻ < O²⁻ < N³⁻", "#4ade80");
    drawLabelBadge(ctx, 700, 325, "Z_eff = Z - σ   |   χ_M = (IE + EA)/2", "#38bdf8");
    drawLabelBadge(ctx, 700, 400, "Fajan: Small Cation + Large Anion = More Covalent", "#facc15");
  };

  SCENES.chem_acid = SCENES.chem_electrophile = SCENES.chem_aromatic = SCENES.chem_isomer = function (ctx, t) {
    t = Math.max(0, t);
    drawPanel(ctx, 70, 125, 1140, 470, "Organic & Acid-Base Fundamentals (Aromaticity, Electrophiles & Isomers)", "#38bdf8");
    // Animated Benzene hexagon with delocalized π circle
    const cx = 330, cy = 355, r = 95;
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4; ctx.beginPath();
    for (let i = 0; i <= 6; i++) {
      const a = (i * Math.PI) / 3;
      const px = cx + r * Math.cos(a), py = cy + r * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 56, t, t + Math.PI * 2); ctx.stroke(); ctx.restore();
    drawLabelBadge(ctx, 215, 485, "Benzene: 6π Hückel (4n+2) Ring", "#facc15");

    drawLabelBadge(ctx, 575, 225, "Nitration: NO₂⁺  |  Sulphonation: SO₃", "#f472b6");
    drawLabelBadge(ctx, 575, 310, "Arrhenius: H⁺/OH⁻ in Water Only (Fails in NH₃)", "#38bdf8");
    drawLabelBadge(ctx, 575, 395, "HSAB: Hard–Hard & Soft–Soft Pairing", "#4ade80");
  };
})(window);
