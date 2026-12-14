// Chemistry Animated Video Engine — Part 1 (Crystal Lattice, SN2, Chirality, 1D Box, Butadiene, N2 MOT, CFT, Jablonski)
(function (global) {
  const {
    V3, project3D, renderMesh3D, makeSphereMesh,
    roundRect, drawLabelBadge, drawArrow,
  } = global.R3D;

  const SCENES = global.VIDEO_SCENES = global.VIDEO_SCENES || {};

  function drawAtom(ctx, x, y, r, label, col = "#38bdf8") {
    ctx.save();
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.35, col);
    g.addColorStop(1, "#0f172a");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.4)"; ctx.lineWidth = 1.5; ctx.stroke();
    if (label) {
      ctx.font = `700 ${Math.max(11, Math.round(r * 0.72))}px 'Inter', sans-serif`;
      ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(label, x, y);
    }
    ctx.restore();
  }

  function drawPanel(ctx, x, y, w, h, title, col = "#38bdf8") {
    ctx.save();
    roundRect(ctx, x, y, w, h, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
    if (title) {
      ctx.font = "700 17px 'Inter', sans-serif"; ctx.fillStyle = col;
      ctx.fillText(title, x + 22, y + 32);
    }
    ctx.restore();
  }

  // 1. p-Type Semiconductor & Doping Band Structure
  SCENES.chem_ptype = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 55, 115, 585, 480, "1. Silicon Crystal + Trivalent Boron (B)", "#38bdf8");
    // 3x3 Silicon lattice with center Boron
    const gx = 170, gy = 215, sp = 140;
    ctx.strokeStyle = "rgba(148,163,184,0.45)"; ctx.lineWidth = 3;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const ax = gx + c * sp, ay = gy + r * sp;
        if (c < 2) { ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + sp, ay); ctx.stroke(); }
        if (r < 2) { ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, ay + sp); ctx.stroke(); }
      }
    }
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const ax = gx + c * sp, ay = gy + r * sp;
        const isB = r === 1 && c === 1;
        drawAtom(ctx, ax, ay, isB ? 28 : 24, isB ? "B (3e⁻)" : "Si", isB ? "#f472b6" : "#38bdf8");
      }
    }
    // Animated moving Positive Hole (h+) hopping around bonds!
    const hop = [[0, -1], [1, 0], [0, 1], [-1, 0]][Math.floor((t * 1.8) % 4)];
    const hx = gx + sp + hop[0] * 68, hy = gy + sp + hop[1] * 68;
    ctx.save();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.arc(hx, hy, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.font = "700 13px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("h⁺", hx, hy + 4);
    ctx.restore();
    drawLabelBadge(ctx, 115, 550, "Boron / Indium (3 valence e⁻) creates Mobile Hole (h⁺)", "#f472b6");

    // Right: Energy Band Diagram
    drawPanel(ctx, 670, 115, 555, 480, "2. Energy Band Structure (Acceptor Level)", "#a855f7");
    ctx.fillStyle = "rgba(56, 189, 248, 0.25)"; ctx.fillRect(725, 195, 445, 75);
    ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(725, 195, 445, 75);
    ctx.fillStyle = "#7dd3fc"; ctx.font = "700 15px sans-serif"; ctx.fillText("Conduction Band (Empty)", 835, 238);

    // Acceptor Level dashed near Valence Band
    ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(725, 415); ctx.lineTo(1170, 415); ctx.stroke(); ctx.restore();
    drawLabelBadge(ctx, 810, 382, "Acceptor Level (Boron / Ga)", "#f472b6");

    ctx.fillStyle = "rgba(74, 222, 128, 0.25)"; ctx.fillRect(725, 455, 445, 85);
    ctx.strokeStyle = "#4ade80"; ctx.strokeRect(725, 455, 445, 85);
    ctx.fillStyle = "#86efac"; ctx.fillText("Valence Band (Holes h⁺ Flow!)", 825, 502);
    // Jumping electron VB -> Acceptor
    const jy = 470 - ((t * 45) % 58);
    drawArrow(ctx, 765, 468, 765, 420, "#facc15", 2.5, 7);
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(765, jy, 6, 0, Math.PI * 2); ctx.fill();
  };

  // 2. Intermolecular Forces & Polarity
  SCENES.chem_intermol = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 55, 130, 560, 445, "1. London Dispersion (Temporary Dipole)", "#38bdf8");
    const shift = Math.sin(t * 3) * 18;
    // Two non-polar Helium/Methane clouds oscillating synchronously
    [220, 450].forEach((cx) => {
      ctx.save();
      ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
      ctx.beginPath(); ctx.ellipse(cx + shift, 345, 72, 52, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#38bdf8"; ctx.stroke();
      ctx.restore();
      drawAtom(ctx, cx, 345, 16, "+", "#f472b6");
      ctx.font = "700 14px sans-serif";
      ctx.fillStyle = "#facc15"; ctx.fillText("δ⁻", cx + shift + 35, 320);
      ctx.fillStyle = "#38bdf8"; ctx.fillText("δ⁺", cx - 45, 320);
    });
    drawLabelBadge(ctx, 135, 495, "Weakest Force • Exists in ALL Molecules", "#38bdf8");

    drawPanel(ctx, 665, 130, 560, 445, "2. Dipole–Dipole (Permanent Polar: HCl)", "#4ade80");
    [820, 1065].forEach((cx) => {
      drawAtom(ctx, cx - 38, 345, 22, "H δ⁺", "#38bdf8");
      drawAtom(ctx, cx + 34, 345, 30, "Cl δ⁻", "#4ade80");
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx - 16, 345); ctx.lineTo(cx + 4, 345); ctx.stroke();
    });
    // Strong electrostatic attraction dash
    ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(886, 345); ctx.lineTo(1002, 345); ctx.stroke(); ctx.restore();
    drawLabelBadge(ctx, 745, 495, "Stronger • Only Permanent Polar Molecules", "#4ade80");
  };

  // 3. Chirality, Enantiomers & Optical Activity
  SCENES.chem_chiral = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 65, 125, 1150, 470, "Chiral Carbon (4 Different Groups) + Non-Superimposable Mirror Image", "#a855f7");
    // Mirror plane in center
    ctx.fillStyle = "rgba(56, 189, 248, 0.22)"; ctx.fillRect(632, 180, 16, 345);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.strokeRect(632, 180, 16, 345);
    drawLabelBadge(ctx, 590, 538, "Mirror Plane", "#38bdf8");

    const drawChiralMol = (cx, cy, mirror) => {
      const s = mirror ? -1 : 1;
      const g = [
        [0, -105, "OH", "#ef4444"],
        [-95 * s, 55, "CH₃", "#38bdf8"],
        [85 * s, 68, "Cl", "#4ade80"],
        [25 * s, -22, "H", "#facc15"],
      ];
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 4;
      g.forEach(([dx, dy]) => { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + dx, cy + dy); ctx.stroke(); });
      drawAtom(ctx, cx, cy, 22, "C*", "#a855f7");
      g.forEach(([dx, dy, lbl, col]) => drawAtom(ctx, cx + dx, cy + dy, 22, lbl, col));
    };
    const bob = Math.sin(t * 2) * 8;
    drawChiralMol(350, 355 + bob, false);
    drawChiralMol(930, 355 + bob, true);
    drawLabelBadge(ctx, 245, 538, "d / (+) Enantiomer", "#4ade80");
    drawLabelBadge(ctx, 840, 538, "l / (-) Mirror Enantiomer", "#f472b6");
  };

  // 4. SN2 Backside Attack & Umbrella Inversion!
  SCENES.chem_sn2 = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 70, 125, 1140, 470, "SN2 Reaction: 180° Backside Attack & Walden Umbrella Inversion", "#f472b6");
    const phase = (t * 0.35) % 1; // 0..0.4 attack, 0.4..0.6 TS, 0.6..1 inversion!
    const cx = 640, cy = 360;
    const flip = Math.max(-1, Math.min(1, (phase - 0.5) * 4)); // -1 (left-leaning) -> 0 (planar) -> +1 (flipped right!)

    // Nucleophile OH- coming from left
    const ohX = phase < 0.5 ? 185 + phase * 620 : 510;
    drawAtom(ctx, ohX, cy, 26, "OH⁻", "#4ade80");
    if (phase < 0.45) drawArrow(ctx, ohX + 34, cy, cx - 55, cy, "#4ade80", 3, 9);

    // Leaving Group Br- departing to right
    const brX = phase < 0.5 ? 770 : 770 + (phase - 0.5) * 620;
    drawAtom(ctx, brX, cy, 28, "Br⁻", "#ef4444");

    // 3 Umbrella Bonds flipping smoothly!
    const umbrellaX = -flip * 55;
    [[0, -105, "H"], [-30, 75, "D"], [35, 95, "CH₃"]].forEach(([dx, dy, lbl]) => {
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + umbrellaX + dx * 0.4, cy + dy); ctx.stroke();
      drawAtom(ctx, cx + umbrellaX + dx * 0.4, cy + dy, 20, lbl, "#38bdf8");
    });
    // C-OH and C-Br partial/solid bonds
    ctx.save();
    if (phase < 0.5) ctx.setLineDash([6, 5]);
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(ohX + 26, cy); ctx.lineTo(cx, cy); ctx.stroke();
    ctx.restore();

    ctx.save();
    if (phase > 0.35) ctx.setLineDash([6, 5]);
    ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(brX - 28, cy); ctx.stroke();
    ctx.restore();

    drawAtom(ctx, cx, cy, 24, "C", "#a855f7");
    const msg = phase < 0.38 ? "1. Backside Attack (180° to Br)" : phase < 0.62 ? "2. Planar Pentacoordinate Transition State" : "3. 100% Walden Inversion (Umbrella Flipped!)";
    drawLabelBadge(ctx, 415, 535, msg, "#facc15");
  };

  // 5. Particle in a 1-D Box (Standing Waves & Quantized Energy)
  SCENES.chem_1dbox = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 65, 120, 620, 475, "1. Standing Wave ψₙ(x) & |ψₙ(x)|² inside 1-D Box (0 to L)", "#38bdf8");
    const bx = 140, bw = 470, by = 185, bh = 350;
    // Infinite Potential Walls V = ∞
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.font = "700 14px sans-serif";
    ctx.fillText("V = ∞", bx - 48, by + 20); ctx.fillText("V = ∞", bx + bw + 8, by + 20);
    ctx.fillText("x = 0", bx - 15, by + bh + 22); ctx.fillText("x = L", bx + bw - 15, by + bh + 22);

    // Draw n=1, 2, 3 standing wave levels!
    const activeN = 1 + (Math.floor(t * 0.5) % 3);
    [1, 2, 3].forEach((n) => {
      const baseLine = by + bh - n * 95 + 20;
      ctx.strokeStyle = "rgba(148,163,184,0.3)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(bx, baseLine); ctx.lineTo(bx + bw, baseLine); ctx.stroke();

      const amp = (n === activeN ? 36 : 22) * Math.cos(t * 3.5);
      ctx.strokeStyle = n === activeN ? "#4ade80" : "#38bdf8";
      ctx.lineWidth = n === activeN ? 3.5 : 2;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        const px = bx + u * bw;
        const py = baseLine - amp * Math.sin(n * Math.PI * u);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = n === activeN ? "#4ade80" : "#94a3b8";
      ctx.font = "700 14px monospace";
      ctx.fillText(`n=${n}`, bx - 40, baseLine + 5);
    });

    // Right: Formulas & Energy Levels
    drawPanel(ctx, 715, 120, 500, 475, "2. Quantized Energy & Wave Function", "#4ade80");
    ctx.font = "700 17px 'JetBrains Mono', monospace"; ctx.fillStyle = "#fde047";
    ctx.fillText("ψₙ(x) = √(2/L) · sin(nπx / L)", 750, 215);
    ctx.fillStyle = "#4ade80";
    ctx.fillText("Eₙ = n² h² / (8 m L²)", 750, 265);
    ctx.font = "600 15px 'Inter', sans-serif"; ctx.fillStyle = "#e2e8f0";
    [
      "• E₁ (Zero-Point Energy) = h² / 8mL² ≠ 0",
      "• E₂ = 4 E₁   |   E₃ = 9 E₁",
      `• Active Quantum State: n = ${activeN}`,
      `• Nodes inside box = n - 1 = ${activeN - 1}`,
    ].forEach((s, i) => ctx.fillText(s, 750, 340 + i * 44));
  };

  // 6. Pi-Molecular Orbitals of 1,3-Butadiene
  SCENES.chem_butadiene = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 70, 120, 1140, 475, "1,3-Butadiene: 4 Pi-Molecular Orbitals (ψ₁, ψ₂ HOMO, ψ₃* LUMO, ψ₄*)", "#38bdf8");
    const mos = [
      { name: "ψ₄* (3 Nodes)", signs: [1, -1, 1, -1], e: 0, y: 175, tag: "Anti-bonding" },
      { name: "ψ₃* (2 Nodes — LUMO)", signs: [1, -1, -1, 1], e: 0, y: 280, tag: "LUMO" },
      { name: "ψ₂ (1 Node — HOMO)", signs: [1, 1, -1, -1], e: 2, y: 390, tag: "HOMO (2e⁻)" },
      { name: "ψ₁ (0 Nodes)", signs: [1, 1, 1, 1], e: 2, y: 500, tag: "Lowest (2e⁻)" },
    ];
    const act = Math.floor((t * 0.7) % 4);
    mos.forEach((m, idx) => {
      if (idx === act) {
        ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
        ctx.fillRect(100, m.y - 36, 1080, 82);
      }
      ctx.font = "700 15px 'Inter', sans-serif"; ctx.fillStyle = "#f8fafc";
      ctx.fillText(m.name, 120, m.y + 5);
      // 4 Carbon p-lobes
      m.signs.forEach((sg, c) => {
        const lx = 435 + c * 115, ly = m.y;
        ctx.fillStyle = sg > 0 ? "#ef4444" : "#38bdf8";
        ctx.beginPath(); ctx.ellipse(lx, ly - 15, 14, 18, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = sg > 0 ? "#38bdf8" : "#ef4444";
        ctx.beginPath(); ctx.ellipse(lx, ly + 15, 14, 18, 0, 0, Math.PI * 2); ctx.fill();
        if (c < 3 && m.signs[c] !== m.signs[c + 1]) {
          ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(lx + 57, ly - 32); ctx.lineTo(lx + 57, ly + 32); ctx.stroke();
          ctx.restore();
        }
      });
      drawLabelBadge(ctx, 915, m.y - 14, m.e > 0 ? `↑↓ ${m.tag}` : `Empty (${m.tag})`, m.e > 0 ? "#4ade80" : "#f472b6");
    });
  };

  // 7. N2 Molecular Orbital Diagram (Bond Order = 3)
  SCENES.chem_n2mot = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 65, 120, 680, 480, "N₂ Molecular Orbital Energy Diagram (14 e⁻)", "#38bdf8");
    const levels = [
      { lbl: "σ*2pz (0e⁻)", x: 350, y: 175, e: 0 },
      { lbl: "π*2px  π*2py (0e⁻)", x: 300, y: 235, e: 0, dbl: true },
      { lbl: "σ2pz (2e⁻ ↑↓)", x: 350, y: 315, e: 2 },
      { lbl: "π2px  π2py (4e⁻ ↑↓ ↑↓)", x: 300, y: 380, e: 4, dbl: true },
      { lbl: "σ*2s (2e⁻ ↑↓)", x: 350, y: 455, e: 2 },
      { lbl: "σ2s (2e⁻ ↑↓)", x: 350, y: 525, e: 2 },
    ];
    levels.forEach((lv) => {
      ctx.strokeStyle = lv.e > 0 ? "#4ade80" : "#f472b6"; ctx.lineWidth = 3;
      if (lv.dbl) {
        ctx.beginPath(); ctx.moveTo(lv.x - 45, lv.y); ctx.lineTo(lv.x + 25, lv.y);
        ctx.moveTo(lv.x + 55, lv.y); ctx.lineTo(lv.x + 125, lv.y); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(lv.x - 10, lv.y); ctx.lineTo(lv.x + 95, lv.y); ctx.stroke();
      }
      ctx.font = "600 13px 'JetBrains Mono', monospace"; ctx.fillStyle = "#f8fafc";
      ctx.fillText(lv.lbl, lv.x + 150, lv.y + 4);
    });
    // Side 2p Atomic Orbitals
    ctx.font = "700 14px sans-serif"; ctx.fillStyle = "#facc15";
    ctx.fillText("N (2p³)", 110, 290); ctx.fillText("N (2p³)", 640, 290);

    drawPanel(ctx, 775, 120, 445, 480, "Bond Order & Magnetism", "#4ade80");
    ctx.font = "700 17px 'JetBrains Mono', monospace"; ctx.fillStyle = "#fde047";
    ctx.fillText("N_b = 10,  N_a = 4", 815, 225);
    ctx.fillStyle = "#4ade80";
    ctx.fillText("Bond Order = (10 - 4) / 2 = 3", 815, 280);
    ctx.font = "600 16px 'Inter', sans-serif"; ctx.fillStyle = "#e2e8f0";
    [
      "• Triple Bond (N ≡ N) — Very Strong",
      "• π2p is BELOW σ2pz (Z ≤ 7 mixing)",
      "• Zero unpaired electrons",
      "• Magnetic Nature: DIAMAGNETIC",
    ].forEach((s, i) => ctx.fillText(s, 815, 355 + i * 44));
  };

  // 8. Crystal Field Theory (Octahedral vs Tetrahedral)
  SCENES.chem_cft = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 55, 125, 570, 470, "1. Octahedral Splitting (Δo: t₂g below, e_g above)", "#38bdf8");
    // e_g (2 orbitals) & t2g (3 orbitals)
    ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(220, 225); ctx.lineTo(290, 225); ctx.moveTo(320, 225); ctx.lineTo(390, 225); ctx.stroke();
    ctx.fillStyle = "#f9a8d4"; ctx.font = "700 15px monospace"; ctx.fillText("e_g (+0.6 Δo)", 410, 230);

    ctx.strokeStyle = "#4ade80";
    ctx.beginPath(); ctx.moveTo(190, 435); ctx.lineTo(250, 435); ctx.moveTo(275, 435); ctx.lineTo(335, 435); ctx.moveTo(360, 435); ctx.lineTo(420, 435); ctx.stroke();
    ctx.fillStyle = "#86efac"; ctx.fillText("t₂g (-0.4 Δo)", 435, 440);
    drawArrow(ctx, 145, 435, 145, 225, "#facc15", 2.5, 8);
    drawLabelBadge(ctx, 90, 315, "Δo", "#facc15");
    drawLabelBadge(ctx, 140, 535, "6 Ligands Approach Along X, Y, Z Axes", "#38bdf8");

    drawPanel(ctx, 655, 125, 570, 470, "2. Tetrahedral Splitting (Δt = 4/9 Δo: Inverted!)", "#a855f7");
    ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(790, 275); ctx.lineTo(850, 275); ctx.moveTo(875, 275); ctx.lineTo(935, 275); ctx.moveTo(960, 275); ctx.lineTo(1020, 275); ctx.stroke();
    ctx.fillStyle = "#f9a8d4"; ctx.fillText("t₂ (+0.4 Δt)", 1035, 280);

    ctx.strokeStyle = "#4ade80";
    ctx.beginPath(); ctx.moveTo(820, 395); ctx.lineTo(890, 395); ctx.moveTo(920, 395); ctx.lineTo(990, 395); ctx.stroke();
    ctx.fillStyle = "#86efac"; ctx.fillText("e (-0.6 Δt)", 1015, 400);
    drawArrow(ctx, 745, 395, 745, 275, "#facc15", 2.5, 8);
    drawLabelBadge(ctx, 695, 325, "Δt", "#facc15");
    drawLabelBadge(ctx, 725, 535, "4 Ligands Between Axes → Small Δt → High Spin", "#a855f7");
  };

  // 9. Jablonski Diagram (Fluorescence & Phosphorescence)
  SCENES.chem_jablonski = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawPanel(ctx, 70, 120, 1140, 475, "Jablonski Diagram: Absorption → IC → ISC → Fluorescence & Phosphorescence", "#facc15");
    // Energy bars: S0, S1, S2, T1
    const drawLvl = (x, y, w, lbl, col) => {
      ctx.strokeStyle = col; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
      ctx.font = "700 16px monospace"; ctx.fillStyle = col; ctx.fillText(lbl, x - 40, y + 6);
    };
    drawLvl(220, 505, 420, "S₀", "#94a3b8");
    drawLvl(220, 325, 340, "S₁", "#4ade80");
    drawLvl(220, 200, 340, "S₂", "#38bdf8");
    drawLvl(730, 395, 310, "T₁", "#ef4444");

    // 1. Absorption S0 -> S2
    drawArrow(ctx, 270, 500, 270, 205, "#38bdf8", 3.5, 10);
    drawLabelBadge(ctx, 185, 385, "Absorb hν", "#38bdf8");
    // 2. IC S2 -> S1
    drawArrow(ctx, 355, 205, 355, 320, "#facc15", 2.5, 8);
    drawLabelBadge(ctx, 365, 245, "IC (Heat)", "#facc15");
    // 3. Fast Fluorescence S1 -> S0 (green animated photons!)
    drawArrow(ctx, 470, 330, 470, 500, "#4ade80", 4, 11);
    const fy = 335 + ((t * 140) % 160);
    ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(470, fy, 7, 0, Math.PI * 2); ctx.fill();
    drawLabelBadge(ctx, 485, 415, "Fluorescence (Fast ~10⁻⁸ s)", "#4ade80");
    // 4. ISC S1 -> T1 & Slow Phosphorescence T1 -> S0
    drawArrow(ctx, 565, 335, 725, 392, "#a855f7", 3, 9);
    drawLabelBadge(ctx, 600, 330, "ISC", "#a855f7");
    drawArrow(ctx, 885, 400, 885, 500, "#ef4444", 4, 11);
    const py = 405 + ((t * 45) % 90);
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(885, py, 7, 0, Math.PI * 2); ctx.fill();
    drawLabelBadge(ctx, 905, 440, "Phosphorescence (Slow Glow)", "#ef4444");
  };
})(window);
