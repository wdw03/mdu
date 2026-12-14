// Enhanced Animated Video Scenes for MDU BCA-302 Dec 2022 Paper
(function (global) {
  const {
    V3, project3D, renderMesh3D, makeCubeMesh, makeSphereMesh, makeTorusMesh,
    makeHouse3DMesh, makeGear3DMesh, roundRect, drawLabelBadge, drawArrow, drawCRTCrossSection,
    drawMonitor, drawPixelGrid, drawMatrix, drawVirtualCamera, drawLightBulb,
  } = global.R3D;

  const SCENES = global.VIDEO_SCENES = global.VIDEO_SCENES || {};
  const houseMesh = makeHouse3DMesh();
  const gearMesh = makeGear3DMesh(10);
  const cubeMesh = makeCubeMesh(1.3, 1.3, 1.3);
  const sphereMesh = makeSphereMesh(0.9, 0.9, 0.9, 14, 22);

  // d22_q1a: Random Scan System (Compact Display File + Live Vector CRT + Crisp 3D CAD Output)
  SCENES.d22_q1a = function (ctx, t, segIdx, segP, lab) {
    // 1. Compact Display File Card on Left
    roundRect(ctx, 50, 145, 290, 390, 14);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.font = "700 15px 'Inter', sans-serif"; ctx.fillStyle = "#86efac";
    ctx.fillText("1. Refresh Display File", 72, 182);

    const cmds = [
      "MOVE (100, 240)",
      "LINE (260, 240)",
      "LINE (260, 140)",
      "LINE (180,  75)",
      "LINE (100, 140)",
      "LINE (100, 240)",
      "ROTATE_CAD_GEAR",
    ];
    const activeCmd = Math.floor((Math.max(0, t) * 2.2) % cmds.length);
    ctx.font = "600 13px 'JetBrains Mono', monospace";
    cmds.forEach((c, i) => {
      const act = i === activeCmd;
      if (act) {
        ctx.fillStyle = "rgba(74, 222, 128, 0.22)";
        ctx.fillRect(66, 206 + i * 42, 258, 30);
      }
      ctx.fillStyle = act ? "#4ade80" : "#cbd5e1";
      ctx.fillText(`${i + 1}. ${c}`, 76, 226 + i * 42);
    });

    drawArrow(ctx, 348, 340, 385, 340, "#4ade80", 3, 9);

    // 2. Live Vector CRT Tube in Middle
    drawCRTCrossSection(ctx, 385, 195, 360, 290, Math.max(0, t), {
      colorMode: false,
      beamTargetY: Math.sin(t * 3.1) * 0.65,
    });
    drawLabelBadge(ctx, 435, 515, "2. Direct Vector Beam (CRT)", "#38bdf8");

    drawArrow(ctx, 745, 340, 782, 340, "#4ade80", 3, 9);

    // 3. Vector Monitor on Right showing crisp green CAD Gear + Vector House (clean!)
    drawMonitor(ctx, 790, 135, 435, 405, "3. Random Scan Output (Zero Aliasing)", (sx, sy, sw, sh) => {
      // Crisp 3D spinning CAD Gear wireframe in green
      renderMesh3D(ctx, gearMesh, {
        cx: sx + sw * 0.72, cy: sy + sh * 0.44, fov: 320, camDist: 4.8,
        rx: 0.35, ry: 0.35 + Math.sin(t * 0.8) * 0.4 + lab.yaw, rz: t * 0.65, scale: 0.72,
        wireframe: true, wireColor: "#4ade80",
      });
      // Clean Vector House outline (no stray diagonal line!)
      const pts = [
        [sx + 48, sy + 270], [sx + 188, sy + 270], [sx + 188, sy + 170],
        [sx + 118, sy + 105], [sx + 48, sy + 170], [sx + 48, sy + 270],
      ];
      ctx.save();
      ctx.strokeStyle = "#4ade80"; ctx.shadowColor = "#4ade80"; ctx.shadowBlur = 12; ctx.lineWidth = 3;
      ctx.beginPath();
      pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
      ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sx + 48, sy + 170); ctx.lineTo(sx + 188, sy + 170); ctx.stroke();

      const seg = activeCmd % (pts.length - 1);
      const frac = (Math.max(0, t) * 2.2) % 1;
      const bx = pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * frac;
      const by = pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * frac;
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
  };

  // d22_q1b: Coordinate Systems Transformation
  SCENES.d22_q1b = function (ctx, t, segIdx, segP, lab) {
    const boxes = [
      { name: "Modeling (MC)", col: "#38bdf8", x: 90 },
      { name: "World (WC)", col: "#818cf8", x: 375 },
      { name: "Viewing (VC)", col: "#a855f7", x: 660 },
      { name: "Device (DC)", col: "#4ade80", x: 945 },
    ];
    const act = Math.floor((t * 0.7) % 4);
    boxes.forEach((b, i) => {
      roundRect(ctx, b.x, 125, 245, 420, 16);
      ctx.fillStyle = i === act ? b.col + "22" : "rgba(15, 23, 42, 0.8)";
      ctx.fill();
      ctx.strokeStyle = i === act ? "#facc15" : b.col;
      ctx.lineWidth = i === act ? 3 : 1.5;
      ctx.stroke();

      ctx.font = "700 17px 'Inter', sans-serif"; ctx.fillStyle = "#f8fafc";
      ctx.textAlign = "center"; ctx.fillText(b.name, b.x + 122, 165); ctx.textAlign = "left";

      // Draw local coordinate axes rotating/scaling
      const cx = b.x + 122, cy = 355;
      const tilt = i === 0 ? 0 : i === 1 ? 0.25 : i === 2 ? -0.35 : 0;
      drawArrow(ctx, cx, cy, cx + 75 * Math.cos(tilt), cy - 75 * Math.sin(tilt), "#ef4444", 2, 7);
      drawArrow(ctx, cx, cy, cx - 75 * Math.sin(tilt), cy - 75 * Math.cos(tilt), "#4ade80", 2, 7);

      renderMesh3D(ctx, houseMesh, {
        cx, cy, fov: 300, camDist: 5,
        rx: 0.3 + i * 0.1, ry: t * 0.7 + i * 0.6 + lab.yaw,
        scale: i === 3 ? 0.6 : 0.75,
        baseColor: i === 0 ? [56, 189, 248] : i === 1 ? [129, 140, 248] : i === 2 ? [168, 85, 247] : [74, 222, 128],
      });

      if (i < 3) drawArrow(ctx, b.x + 250, 335, boxes[i + 1].x - 5, 335, "#facc15", 3, 9);
    });
    drawLabelBadge(ctx, 315, 585, "Transform Equation: P_new = R(θ) · T(-x₀, -y₀) · P_old", "#38bdf8");
  };

  // d22_q1c: 2D Viewing Transformation
  SCENES.d22_q1c = global.VIDEO_SCENES.q4a;

  // d22_q1d: Interactive Computer Graphics
  SCENES.d22_q1d = function (ctx, t, segIdx, segP, lab) {
    // Closed-loop Interactive Pipeline: User Mouse/Stylus -> Application/CPU -> Frame Buffer -> Monitor -> Eyes
    // 1. User & Input Device
    roundRect(ctx, 75, 210, 245, 210, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.font = "700 17px 'Inter', sans-serif"; ctx.fillStyle = "#fde047";
    ctx.fillText("1. User Input Device", 105, 248);

    // Animated Mouse cursor clicking
    const mx = 190 + Math.cos(t * 2) * 45;
    const my = 325 + Math.sin(t * 3) * 28;
    ctx.fillStyle = "#334155"; roundRect(ctx, 130, 285, 130, 85, 10); ctx.fill();
    ctx.strokeStyle = "#475569"; ctx.stroke();
    // Cursor arrow
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + 14, my + 16); ctx.lineTo(mx + 5, my + 17); ctx.lineTo(mx, my + 24); ctx.closePath(); ctx.fill();
    // Click ripple
    const rip = (t * 2) % 1;
    ctx.strokeStyle = `rgba(250, 204, 21, ${1 - rip})`;
    ctx.beginPath(); ctx.arc(mx, my, 8 + rip * 20, 0, Math.PI * 2); ctx.stroke();

    // Pulse arrow 1 -> 2
    drawArrow(ctx, 325, 315, 425, 315, "#facc15", 3.5, 11);
    drawLabelBadge(ctx, 325, 275, "Events", "#facc15");

    // 2. CPU / GPU Real-Time Processing + Frame Buffer
    roundRect(ctx, 430, 210, 285, 210, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.font = "700 17px 'Inter', sans-serif"; ctx.fillStyle = "#7dd3fc";
    ctx.fillText("2. GPU & Frame Buffer", 460, 248);
    ctx.font = "500 14px 'Inter', sans-serif"; ctx.fillStyle = "#cbd5e1";
    ctx.fillText("• Updates 3D Transform Matrix", 455, 298);
    ctx.fillText("• Re-renders Frame Buffer", 455, 330);
    ctx.fillText("• Instant 60 FPS Feedback!", 455, 362);

    drawArrow(ctx, 720, 315, 815, 315, "#4ade80", 3.5, 11);
    drawLabelBadge(ctx, 722, 275, "Pixels", "#4ade80");

    // 3. Live Monitor responding directly to mouse movement!
    drawMonitor(ctx, 825, 165, 385, 300, "3. Live Display Output", (sx, sy, sw, sh) => {
      renderMesh3D(ctx, houseMesh, {
        cx: sx + sw / 2, cy: sy + sh / 2 + 12, fov: 370, camDist: 4.7,
        rx: 0.35 + Math.sin(t * 3) * 0.25,
        ry: Math.cos(t * 2) * 1.4 + lab.yaw,
        scale: 0.95, baseColor: [56, 189, 248],
      });
    });

    // Bottom feedback arrow back to User
    ctx.save();
    ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(1015, 505); ctx.lineTo(1015, 565); ctx.lineTo(195, 565); ctx.lineTo(195, 432); ctx.stroke();
    drawArrow(ctx, 195, 455, 195, 426, "#a855f7", 3, 10);
    ctx.restore();
    drawLabelBadge(ctx, 440, 548, "Two-Way Real-Time Visual Feedback Loop (CAD, Games, GUI, VR)", "#a855f7");
  };

  // d22_q1e: Viewing Coordinates
  SCENES.d22_q1e = function (ctx, t, segIdx, segP, lab) {
    const cx = 420, cy = 395;
    drawVirtualCamera(ctx, cx, cy, -0.22, "Origin: VRP");
    drawArrow(ctx, cx, cy, cx + 195, cy - 48, "#38bdf8", 3.5, 10);
    drawLabelBadge(ctx, cx + 200, cy - 66, "n-axis (View Direction)", "#38bdf8");
    drawArrow(ctx, cx, cy, cx - 42, cy - 185, "#4ade80", 3.5, 10);
    drawLabelBadge(ctx, cx - 80, cy - 222, "v-axis (View-Up Vector V)", "#4ade80");
    drawArrow(ctx, cx, cy, cx + 145, cy + 120, "#facc15", 3.5, 10);
    drawLabelBadge(ctx, cx + 152, cy + 115, "u-axis = V × n", "#facc15");

    renderMesh3D(ctx, cubeMesh, {
      cx: 950, cy: 365, fov: 420, camDist: 5.0,
      rx: 0.4, ry: t * 0.8 + lab.yaw, scale: 0.95, baseColor: [168, 85, 247],
    });
    drawLabelBadge(ctx, 845, 520, "Object Observed in UVN Space", "#a855f7");
  };

  // d22_q1f: Quadric Surface
  SCENES.d22_q1f = global.VIDEO_SCENES.q1c;
  // d22_q1g: 3D Shearing
  SCENES.d22_q1g = function (ctx, t, segIdx, segP, lab) {
    const sh = 0.58 * (0.5 + 0.5 * Math.sin(t * 2.1));
    const sheared = {
      verts: cubeMesh.verts.map(([x, y, z]) => [x + sh * z, y + 0.4 * sh * z, z]),
      faces: cubeMesh.faces,
    };
    renderMesh3D(ctx, cubeMesh, { cx: 360, cy: 375, fov: 460, camDist: 5.2, rx: 0.45, ry: -0.6 + lab.yaw, wireframe: true, wireColor: "rgba(148,163,184,0.4)" });
    renderMesh3D(ctx, sheared, { cx: 360, cy: 375, fov: 460, camDist: 5.2, rx: 0.45, ry: -0.6 + lab.yaw, baseColor: [56, 189, 248] });
    drawMatrix(ctx, 735, 215, "3D Z-Axis Shear Matrix", [
      [1, 0, "sh_xz", 0], [0, 1, "sh_yz", 0], [0, 0, 1, 0], [0, 0, 0, 1],
    ], "#38bdf8");
    drawLabelBadge(ctx, 735, 405, `Live Shear Factor: ${sh.toFixed(2)}`, "#facc15");
  };

  // d22_q1h: Why Bresenham Preferred over DDA (Live Pixel Race!)
  SCENES.d22_q1h = function (ctx, t, segIdx, segP, lab) {
    const pts = [[1,7],[2,6],[3,6],[4,5],[5,5],[6,4],[7,4],[8,3],[9,3],[10,2]];
    const ddaProg = Math.floor((t * 2.2) % (pts.length + 3));
    const bresProg = Math.min(pts.length, Math.floor((t * 5.0) % (pts.length + 5)));

    // Left: DDA
    roundRect(ctx, 70, 125, 540, 480, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = "700 18px 'Inter', sans-serif"; ctx.fillStyle = "#f9a8d4";
    ctx.fillText("DDA Algorithm (Slower • Floating-Point)", 100, 165);
    drawPixelGrid(ctx, 110, 195, 12, 9, 36, (c, r) => {
      const idx = pts.findIndex(([px, py]) => px === c && py === r);
      return idx >= 0 && idx < ddaProg ? "#f472b6" : null;
    });
    ctx.font = "600 14px 'JetBrains Mono', monospace"; ctx.fillStyle = "#fca5a5";
    ctx.fillText("x += 1;  y += 0.555f;  plot(round(x), round(y))", 100, 555);
    ctx.fillText("Uses Float Math + Round() → Cumulative Drift!", 100, 582);

    // Right: Bresenham
    roundRect(ctx, 670, 125, 540, 480, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.font = "700 18px 'Inter', sans-serif"; ctx.fillStyle = "#86efac";
    ctx.fillText("Bresenham Algorithm (Faster • Integer Only!)", 700, 165);
    drawPixelGrid(ctx, 710, 195, 12, 9, 36, (c, r) => {
      const idx = pts.findIndex(([px, py]) => px === c && py === r);
      return idx >= 0 && idx < bresProg ? "#4ade80" : null;
    });
    ctx.font = "600 14px 'JetBrains Mono', monospace"; ctx.fillStyle = "#86efac";
    ctx.fillText("if (p < 0) p += 2*dy; else { y++; p += 2*(dy-dx); }", 700, 555);
    ctx.fillText("Integer Add/Shift Only → Hardware Friendly & Exact!", 700, 582);
  };

  // d22_q2a: Flood-Fill Algorithm
  SCENES.d22_q2a = function (ctx, t, segIdx, segP, lab) {
    // Force multi-color boundary flood-fill animation
    global.VIDEO_SCENES.q3a(ctx, t, 2, segP, lab);
  };

  // d22_q2b: Bresenham (Slope 0-30 deg + Numerical (2,5) to (6,10))
  SCENES.d22_q2b = function (ctx, t, segIdx, segP, lab) {
    if (segIdx === 0) {
      // Slope 0..30 deg (m < 1)
      const cell = 38, gx = 95, gy = 145;
      const linePts = [[1,7],[2,7],[3,6],[4,6],[5,5],[6,5],[7,4],[8,4],[9,3],[10,3],[11,2]];
      const cnt = Math.max(1, Math.floor((t * 4) % (linePts.length + 3)));
      const set = new Set(linePts.slice(0, cnt).map(([x, y]) => `${x},${y}`));
      drawPixelGrid(ctx, gx, gy, 13, 9, cell, (c, r) => set.has(`${c},${r}`) ? "#38bdf8" : null);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(gx + 1.5 * cell, gy + 7.5 * cell); ctx.lineTo(gx + 11.5 * cell, gy + 2.5 * cell); ctx.stroke();
      drawLabelBadge(ctx, 130, 520, "Slope 0° to 30° (0 ≤ m ≤ 0.577 < 1): Step x by +1 each iteration", "#38bdf8");

      roundRect(ctx, 645, 145, 565, 420, 16);
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
      ctx.strokeStyle = "#38bdf8"; ctx.stroke();
      ctx.font = "700 18px 'Inter', sans-serif"; ctx.fillStyle = "#7dd3fc";
      ctx.fillText("Bresenham Steps for 0° ≤ θ ≤ 30° (m < 1)", 675, 190);
      ctx.font = "500 15px 'JetBrains Mono', monospace"; ctx.fillStyle = "#e2e8f0";
      [
        "1. Compute Δx = x₁ - x₀,  Δy = y₁ - y₀",
        "2. Plot (x₀, y₀),  p₀ = 2Δy - Δx",
        "3. At each x_k:",
        "   If p_k < 0:",
        "     Plot (x_k + 1, y_k)",
        "     p_{k+1} = p_k + 2Δy",
        "   Else (p_k ≥ 0):",
        "     Plot (x_k + 1, y_k + 1)",
        "     p_{k+1} = p_k + 2Δy - 2Δx",
      ].forEach((ln, i) => ctx.fillText(ln, 675, 240 + i * 33));
    } else {
      // Exact Numerical (2,5) to (6,10) on Cartesian Grid (x: 0..8, y: 0..12)
      const gx = 90, gy = 135, cell = 38;
      const cols = 9, rows = 12;
      const chosen = [[2,5],[3,6],[4,7],[4,8],[5,9],[6,10]];
      const table = [
        ["Start", "-", "Init", "(2, 5)", "p₀ = 3"],
        ["k = 0", "3 ≥ 0", "x+1, y+1", "(3, 6)", "3 - 2 = 1"],
        ["k = 1", "1 ≥ 0", "x+1, y+1", "(4, 7)", "1 - 2 = -1"],
        ["k = 2", "-1 < 0", "x, y+1", "(4, 8)", "-1 + 8 = 7"],
        ["k = 3", "7 ≥ 0", "x+1, y+1", "(5, 9)", "7 - 2 = 5"],
        ["k = 4", "5 ≥ 0", "x+1, y+1", "(6, 10)", "End"],
      ];
      const stepIdx = Math.floor((t * 1.4) % (chosen.length + 1));
      const activeSet = new Set(chosen.slice(0, Math.max(1, stepIdx)).map(([x, y]) => `${x},${y}`));

      // Draw bottom-up Cartesian pixel grid (y=0 at bottom, y=11 at top)
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const px = gx + x * cell;
          const py = gy + (rows - 1 - y) * cell;
          const isOn = activeSet.has(`${x},${y}`);
          ctx.fillStyle = isOn ? "#4ade80" : "rgba(15, 23, 42, 0.85)";
          ctx.fillRect(px + 1, py + 1, cell - 2, cell - 2);
          ctx.strokeStyle = "rgba(148,163,184,0.28)";
          ctx.strokeRect(px, py, cell, cell);
        }
      }
      // Axis numbers
      ctx.font = "600 12px monospace"; ctx.fillStyle = "#94a3b8";
      for (let x = 0; x < cols; x++) ctx.fillText(String(x), gx + x * cell + 14, gy + rows * cell + 16);
      for (let y = 0; y < rows; y++) ctx.fillText(String(y), gx - 22, gy + (rows - 1 - y) * cell + 23);

      // True line from (2,5) to (6,10)
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(gx + 2.5 * cell, gy + (rows - 1 - 5 + 0.5) * cell);
      ctx.lineTo(gx + 6.5 * cell, gy + (rows - 1 - 10 + 0.5) * cell);
      ctx.stroke();

      // Right: Live Solved Decision Table
      roundRect(ctx, 485, 135, 735, 455, 16);
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)"; ctx.fill();
      ctx.strokeStyle = "#4ade80"; ctx.stroke();
      ctx.font = "700 17px 'Inter', sans-serif"; ctx.fillStyle = "#86efac";
      ctx.fillText("Solved Table: (2, 5) → (6, 10)  |  Δx=4, Δy=5 (m=1.25 > 1)  |  p₀ = 2Δx - Δy = 3", 510, 175);

      const colX = [515, 600, 695, 845, 990];
      ctx.font = "700 14px 'Inter', sans-serif"; ctx.fillStyle = "#7dd3fc";
      ["Step", "p_k", "Rule", "Plot (x,y)", "Next p_{k+1}"].forEach((h, i) => ctx.fillText(h, colX[i], 220));

      ctx.font = "600 14px 'JetBrains Mono', monospace";
      table.forEach((row, rIdx) => {
        const ry = 262 + rIdx * 48;
        const isHi = rIdx === Math.min(table.length - 1, Math.max(0, stepIdx - 1));
        if (isHi) {
          ctx.fillStyle = "rgba(74, 222, 128, 0.18)";
          ctx.fillRect(505, ry - 20, 695, 36);
        }
        row.forEach((val, cIdx) => {
          ctx.fillStyle = isHi ? "#4ade80" : "#e2e8f0";
          ctx.fillText(val, colX[cIdx], ry);
        });
      });
    }
  };

  // d22_q3a: Ellipse Algorithm
  SCENES.d22_q3a = function (ctx, t, segIdx, segP, lab) {
    global.VIDEO_SCENES.q3b(ctx, t, 2, segP, lab);
  };

  // d22_q3b: Plasma Display Panel (PDP) Realistic Cross-Section!
  SCENES.d22_q3b = function (ctx, t, segIdx, segP, lab) {
    // Realistic Cross-Section of 3 RGB Plasma Cells (R, G, B)
    const bx = 110, by = 145, pw = 1060, ph = 420;
    roundRect(ctx, bx, by, pw, ph, 14);
    ctx.fillStyle = "rgba(15, 23, 42, 0.7)"; ctx.fill();

    // Top Front Glass Plate
    ctx.fillStyle = "rgba(148, 163, 184, 0.25)";
    ctx.fillRect(bx + 20, by + 25, pw - 40, 34);
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.5;
    ctx.strokeRect(bx + 20, by + 25, pw - 40, 34);
    drawLabelBadge(ctx, bx + 35, by + 28, "Front Glass Plate", "#cbd5e1");

    // Display / Sustain Electrodes + Dielectric + MgO
    ctx.fillStyle = "#38bdf8";
    [220, 340, 560, 680, 900, 1020].forEach((ex) => ctx.fillRect(ex, by + 59, 60, 14));
    ctx.fillStyle = "rgba(250, 204, 21, 0.35)";
    ctx.fillRect(bx + 20, by + 73, pw - 40, 16); // Dielectric
    ctx.fillStyle = "rgba(74, 222, 128, 0.35)";
    ctx.fillRect(bx + 20, by + 89, pw - 40, 12); // MgO Protective Layer

    // Bottom Rear Glass + Address Electrodes
    ctx.fillStyle = "rgba(148, 163, 184, 0.25)";
    ctx.fillRect(bx + 20, by + ph - 55, pw - 40, 34);
    ctx.strokeRect(bx + 20, by + ph - 55, pw - 40, 34);
    drawLabelBadge(ctx, bx + 35, by + ph - 52, "Rear Glass + Address Electrodes", "#cbd5e1");

    // 3 Gas Chambers: Red, Green, Blue Phosphor + Glowing Neon-Xenon UV Plasma!
    const cells = [
      { x: bx + 80, col: "#ef4444", name: "RED Subpixel" },
      { x: bx + 420, col: "#22c55e", name: "GREEN Subpixel" },
      { x: bx + 760, col: "#3b82f6", name: "BLUE Subpixel" },
    ];
    cells.forEach((cell, idx) => {
      const cw = 260, ch = 225, cy = by + 101;
      // Chamber cavity
      ctx.fillStyle = "rgba(30, 41, 59, 0.85)";
      ctx.fillRect(cell.x, cy, cw, ch);
      // Phosphor U-lining (R, G, B)
      ctx.strokeStyle = cell.col; ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(cell.x + 10, cy + 8);
      ctx.lineTo(cell.x + 10, cy + ch - 8);
      ctx.lineTo(cell.x + cw - 10, cy + ch - 8);
      ctx.lineTo(cell.x + cw - 10, cy + 8);
      ctx.stroke();

      // Glowing Neon-Xenon UV Plasma Discharge Orb + Expanding UV Wavefront + Electric Spark
      const pulse = 0.65 + 0.35 * Math.sin(t * 5 + idx * 1.4);
      const px = cell.x + cw / 2, py = cy + ch * 0.45;
      const g = ctx.createRadialGradient(px, py, 8, px, py, 76 * pulse);
      g.addColorStop(0, "rgba(216, 180, 254, 0.98)");
      g.addColorStop(0.5, "rgba(168, 85, 247, 0.48)");
      g.addColorStop(1, "rgba(168, 85, 247, 0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(px, py, 76 * pulse, 0, Math.PI * 2); ctx.fill();

      // Expanding UV Photon Ring
      const ringR = 16 + ((t * 48 + idx * 18) % 68);
      ctx.save();
      ctx.strokeStyle = `rgba(232, 121, 249, ${1 - ringR / 84})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(px, py, ringR, 0, Math.PI * 2); ctx.stroke();
      // Electric discharge spark line
      ctx.strokeStyle = "#f0abfc"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px, cy + 4);
      ctx.lineTo(px + Math.sin(t * 17 + idx) * 14, py - 15);
      ctx.lineTo(px - Math.cos(t * 13 + idx) * 12, py + 15);
      ctx.lineTo(px, cy + ch - 10);
      ctx.stroke();
      ctx.restore();

      // UV Photon arrows hitting phosphor
      drawArrow(ctx, px - 22, py, cell.x + 22, py + 28, "#e879f9", 2, 7);
      drawArrow(ctx, px + 22, py, cell.x + cw - 22, py + 28, "#e879f9", 2, 7);
      // Visible colored light emerging upward!
      drawArrow(ctx, px, cy + 45, px, by - 25, cell.col, 4.5, 11);

      ctx.font = "700 14px 'Inter', sans-serif"; ctx.fillStyle = "#f8fafc"; ctx.textAlign = "center";
      ctx.fillText("Ne + Xe Plasma → UV", px, py + 4);
      ctx.fillStyle = cell.col;
      ctx.fillText(cell.name, px, cy + ch - 24);
      ctx.textAlign = "left";
    });

    drawLabelBadge(ctx, 180, 595, "Voltage → Ionized Neon-Xenon Plasma → UV Photons → RGB Phosphor Glows Visible Light", "#a855f7");
  };

  // d22_q4a: Cyrus-Beck Line Clipping
  SCENES.d22_q4a = function (ctx, t, segIdx, segP, lab) {
    global.VIDEO_SCENES.q5a(ctx, t, 2, segP, lab);
  };

  // d22_q4b: Normalization Transformation Numerical (2,3)-(7,10)
  SCENES.d22_q4b = function (ctx, t, segIdx, segP, lab) {
    const isCase2 = segIdx >= 1 && ((t % 10) > 5 || segIdx === 1);
    // Left: World Window (2,3) to (7,10)
    roundRect(ctx, 65, 135, 360, 415, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = "700 17px 'Inter', sans-serif"; ctx.fillStyle = "#7dd3fc";
    ctx.fillText("1. World Window [2..7, 3..10]", 95, 175);

    const ox1 = 120, oy1 = 490, sc1 = 26;
    ctx.strokeStyle = "rgba(148,163,184,0.4)";
    ctx.beginPath(); ctx.moveTo(ox1, 210); ctx.lineTo(ox1, oy1); ctx.lineTo(390, oy1); ctx.stroke();
    // Window box (2,3) to (7,10)
    ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
    ctx.fillRect(ox1 + 2 * sc1, oy1 - 10 * sc1, 5 * sc1, 7 * sc1);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
    ctx.strokeRect(ox1 + 2 * sc1, oy1 - 10 * sc1, 5 * sc1, 7 * sc1);
    drawLabelBadge(ctx, ox1 + 2 * sc1 - 20, oy1 - 3 * sc1 + 8, "(2, 3)", "#facc15");
    drawLabelBadge(ctx, ox1 + 7 * sc1 - 15, oy1 - 10 * sc1 - 34, "(7, 10)", "#facc15");

    drawArrow(ctx, 435, 340, 485, 340, "#4ade80", 3.5, 10);

    // Center: 3x3 Transformation Matrices for (i) and (ii)
    drawMatrix(ctx, 495, 175, "(i) Full Screen [0..1]×[0..1]", [
      ["1/5", "0", "-2/5"],
      ["0", "1/7", "-3/7"],
      ["0", "0", "1"],
    ], "#38bdf8");

    drawMatrix(ctx, 495, 355, "(ii) Half Viewport [0..½]×[0..½]", [
      ["1/10", "0", "-1/5"],
      ["0", "1/14", "-3/14"],
      ["0", "0", "1"],
    ], "#4ade80");

    drawArrow(ctx, 765, 340, 815, 340, "#4ade80", 3.5, 10);

    // Right: Normalized Device Screen [0..1] x [0..1]
    roundRect(ctx, 825, 135, 390, 415, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = "700 17px 'Inter', sans-serif"; ctx.fillStyle = "#86efac";
    ctx.fillText("2. Normalized Screen [0..1]×[0..1]", 855, 175);

    const vx = 895, vy = 225, vs = 250;
    // Case (i) Full 1x1
    ctx.fillStyle = "rgba(56, 189, 248, 0.16)"; ctx.fillRect(vx, vy, vs, vs);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.strokeRect(vx, vy, vs, vs);
    drawLabelBadge(ctx, vx + 135, vy + 12, "Case (i): (1, 1)", "#38bdf8");

    // Case (ii) Quarter [0..0.5, 0..0.5]
    ctx.fillStyle = "rgba(74, 222, 128, 0.35)"; ctx.fillRect(vx, vy + vs / 2, vs / 2, vs / 2);
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3; ctx.strokeRect(vx, vy + vs / 2, vs / 2, vs / 2);
    drawLabelBadge(ctx, vx + 10, vy + vs / 2 - 34, "Case (ii): (½, ½)", "#4ade80");
    drawLabelBadge(ctx, vx - 25, vy + vs + 10, "(0, 0)", "#facc15");
  };

  // d22_q5a: 2D Shearing Transformation
  SCENES.d22_q5a = function (ctx, t, segIdx, segP, lab) {
    const ox = 280, oy = 460;
    ctx.strokeStyle = "rgba(148,163,184,0.4)"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(80, oy); ctx.lineTo(620, oy); ctx.moveTo(ox, 130); ctx.lineTo(ox, 580); ctx.stroke();

    const isY = segIdx >= 1 && (t % 8) > 4;
    const sh = 0.85 * (0.5 + 0.5 * Math.sin(t * 2));
    const sq = [[0, 0], [140, 0], [140, -140], [0, -140]];
    const sheared = sq.map(([x, y]) => isY ? [x, y - sh * x] : [x + sh * (-y), y]);

    const drawP = (pts, stroke, fill) => {
      ctx.save(); ctx.beginPath();
      pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(ox + x, oy + y) : ctx.lineTo(ox + x, oy + y));
      ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    };
    drawP(sq, "rgba(148,163,184,0.5)", "rgba(148,163,184,0.12)");
    drawP(sheared, "#f472b6", "rgba(244, 114, 182, 0.28)");
    drawLabelBadge(ctx, 115, 135, isY ? `2D Y-Shear: y' = y + sh_y·x (sh_y = ${sh.toFixed(2)})` : `2D X-Shear: x' = x + sh_x·y (sh_x = ${sh.toFixed(2)})`, "#f472b6");

    drawMatrix(ctx, 735, 185, "2D X-Shear Matrix", [[1, "sh_x", 0], [0, 1, 0], [0, 0, 1]], "#38bdf8");
    drawMatrix(ctx, 735, 365, "2D Y-Shear Matrix", [[1, 0, 0], ["sh_y", 1, 0], [0, 0, 1]], "#f472b6");
  };

  // Reuse matching core scenes for shared topics & upgrade Q6a, Q7a, Q8a, Q9a
  SCENES.d22_q5b = global.VIDEO_SCENES.q4b;
  SCENES.d22_q6a = function (ctx, t, segIdx, segP, lab) {
    global.VIDEO_SCENES.q6b(ctx, t, segIdx, segP, lab);
    drawLabelBadge(ctx, 880, 92, "⭐ Most Popular: Phong Shading (Per-Pixel Gloss)", "#facc15");
  };
  SCENES.d22_q6b = global.VIDEO_SCENES.q6a;
  SCENES.d22_q7a = function (ctx, t, segIdx, segP, lab) {
    global.VIDEO_SCENES.q1g(ctx, t, segIdx, segP, lab);
    // Add live Hermite Blending Functions mini-plot at bottom right
    const gx = 835, gy = 468, gw = 365, gh = 115;
    roundRect(ctx, gx - 12, gy - 26, gw + 24, gh + 40, 12);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.font = "700 13px 'Inter', sans-serif"; ctx.fillStyle = "#7dd3fc";
    ctx.fillText("Hermite Blending Curves H₀, H₁, H₂, H₃", gx, gy - 8);
    const cols = ["#38bdf8", "#4ade80", "#facc15", "#f472b6"];
    for (let k = 0; k < 4; k++) {
      ctx.strokeStyle = cols[k]; ctx.lineWidth = 2; ctx.beginPath();
      for (let u = 0; u <= 1.001; u += 0.03) {
        const u2 = u * u, u3 = u2 * u;
        const val = k === 0 ? (2 * u3 - 3 * u2 + 1) : k === 1 ? (-2 * u3 + 3 * u2) : k === 2 ? (u3 - 2 * u2 + u) : (u3 - u2);
        const px = gx + u * gw, py = gy + gh * 0.8 - val * gh * 0.65;
        if (u === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    const uBead = (t * 0.35) % 1;
    ctx.strokeStyle = "#ffffff"; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(gx + uBead * gw, gy); ctx.lineTo(gx + uBead * gw, gy + gh); ctx.stroke();
    ctx.setLineDash([]);
  };
  SCENES.d22_q7b = global.VIDEO_SCENES.q7b;
  SCENES.d22_q8a = function (ctx, t, segIdx, segP, lab) {
    global.VIDEO_SCENES.q9(ctx, t, 2, segP, lab);
    drawLabelBadge(ctx, 130, 92, "Blueprint (True Size)", "#38bdf8");
    drawLabelBadge(ctx, 735, 92, "Camera / Railway Track (Depth)", "#f472b6");
  };
  SCENES.d22_q8b = global.VIDEO_SCENES.q1b;
  SCENES.d22_q9a = function (ctx, t, segIdx, segP, lab) {
    global.VIDEO_SCENES.q8b(ctx, t, 2, segP, lab);
    drawMatrix(ctx, 680, 445, "Combined Pivot Scaling Matrix", [
      ["sx", 0, 0, "xf(1-sx)"],
      [0, "sy", 0, "yf(1-sy)"],
      [0, 0, "sz", "zf(1-sz)"],
      [0, 0, 0, 1],
    ], "#4ade80");
  };

  // d22_q9b: 3D Reflection (Glowing Mirror Planes XY, YZ, XZ!)
  SCENES.d22_q9b = function (ctx, t, segIdx, segP, lab) {
    const cx = 385, cy = 365;
    const planeIdx = Math.floor((t * 0.35) % 3); // 0: YZ (x->-x), 1: XZ (y->-y), 2: XY (z->-z)
    const rx = 0.35, ry = -0.55 + lab.yaw;

    // Original House on +side
    const origPos = planeIdx === 0 ? [1.35, 0, 0] : planeIdx === 1 ? [0, 1.15, 0] : [0, 0, 1.35];
    const reflHouse = {
      verts: houseMesh.verts.map(([x, y, z]) => [
        planeIdx === 0 ? -x : x,
        planeIdx === 1 ? -y : y,
        planeIdx === 2 ? -z : z,
      ]),
      faces: houseMesh.faces,
    };
    const reflPos = origPos.map((v) => -v);

    // Draw Mirror Plane in center
    ctx.save();
    const mVerts = planeIdx === 0
      ? [[0, -1.6, -1.6], [0, 1.6, -1.6], [0, 1.6, 1.6], [0, -1.6, 1.6]]
      : planeIdx === 1
      ? [[-1.6, 0, -1.6], [1.6, 0, -1.6], [1.6, 0, 1.6], [-1.6, 0, 1.6]]
      : [[-1.6, -1.6, 0], [1.6, -1.6, 0], [1.6, 1.6, 0], [-1.6, 1.6, 0]];
    const m2d = mVerts.map((v) => {
      let q = V3.rotY(v, ry); q = V3.rotX(q, rx);
      return project3D(q, cx, cy, 450, 5.8);
    });
    ctx.beginPath();
    m2d.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
    ctx.closePath();
    ctx.fillStyle = "rgba(56, 189, 248, 0.2)"; ctx.fill();
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.restore();

    renderMesh3D(ctx, houseMesh, { cx, cy, fov: 450, camDist: 5.8, rx, ry, scale: 0.75, translate: origPos, baseColor: [74, 222, 128], wireOverlay: true, showShadow: true });
    renderMesh3D(ctx, reflHouse, { cx, cy, fov: 450, camDist: 5.8, rx, ry, scale: 0.75, translate: reflPos, baseColor: [244, 114, 182], backfaceCull: false, wireOverlay: true, showShadow: true });

    const planeNames = ["YZ-Plane (x → -x)", "XZ-Plane (y → -y)", "XY-Plane (z → -z)"];
    drawLabelBadge(ctx, 130, 565, `Green = Original  •  Blue Glass = ${planeNames[planeIdx]}  •  Pink = Mirror Image`, "#38bdf8");

    const mat = planeIdx === 0
      ? [[-1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]
      : planeIdx === 1
      ? [[1, 0, 0, 0], [0, -1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]
      : [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, -1, 0], [0, 0, 0, 1]];
    drawMatrix(ctx, 760, 210, `3D Reflection Matrix (${planeNames[planeIdx]})`, mat, "#f472b6");
  };
})(window);
