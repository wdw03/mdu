// Animated Video Scene Directors — Part 1: Q1(a-h), Q2(a,b), Q3(a,b), Q4(a,b)
(function (global) {
  const {
    V3, project3D, renderMesh3D, makeCubeMesh, makeSphereMesh, makeTorusMesh,
    makeCylinderMesh, makeHouse3DMesh, makeCar3DMesh, makeGear3DMesh,
    roundRect, drawLabelBadge, drawArrow, drawPaintBucket,
    drawCRTCrossSection, drawMonitor, drawPixelGrid, drawMatrix, drawVirtualCamera,
  } = global.R3D;

  const SCENES = global.VIDEO_SCENES = global.VIDEO_SCENES || {};

  const houseMesh = makeHouse3DMesh();
  const carMesh = makeCar3DMesh();
  const gearMesh = makeGear3DMesh(10);
  const sphereMesh = makeSphereMesh(0.95, 0.95, 0.95, 14, 20);
  const ellipMesh = makeSphereMesh(1.25, 0.72, 0.85, 14, 20);
  const torusMesh = makeTorusMesh(0.85, 0.34, 22, 14);
  const cylMesh = makeCylinderMesh(0.65, 0.65, 1.5, 20);

  // Q1(a): Video-display devices
  SCENES.q1a = function (ctx, t, segIdx, segP, lab) {
    if (segIdx === 0) {
      // Intro: Classic CRT Monitor + Flat Panel LCD/LED side by side
      drawMonitor(ctx, 130, 140, 440, 320, "1. CRT Monitor (Cathode Ray Tube)", (sx, sy, sw, sh) => {
        // Glowing green/cyan 3D house preview inside monitor
        renderMesh3D(ctx, houseMesh, {
          cx: sx + sw / 2, cy: sy + sh / 2 + 10, fov: 420, camDist: 4.5,
          rx: 0.35, ry: t * 0.9 + lab.yaw, scale: 1.0, baseColor: [56, 189, 248],
        });
        // Scanline glow
        const scanY = sy + ((t * 140) % sh);
        ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
        ctx.fillRect(sx, scanY, sw, 6);
      });

      drawMonitor(ctx, 700, 140, 440, 320, "2. Modern Flat-Panel (LCD / LED / OLED)", (sx, sy, sw, sh) => {
        renderMesh3D(ctx, torusMesh, {
          cx: sx + sw / 2, cy: sy + sh / 2, fov: 420, camDist: 4.5,
          rx: 0.6 + Math.sin(t) * 0.2, ry: t * 1.1 + lab.yaw, scale: 0.95, baseColor: [244, 114, 182],
        });
        // RGB subpixel bar hint at bottom right
        const cols = ["#ef4444", "#22c55e", "#3b82f6"];
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = cols[i % 3];
          ctx.fillRect(sx + sw - 54 + i * 7, sy + sh - 18, 5, 10);
        }
      });

      drawLabelBadge(ctx, 210, 520, "Frame Buffer → Digital Signal → Visible Light", "#38bdf8");
      drawLabelBadge(ctx, 760, 520, "Emissive (LED/Plasma) & Non-Emissive (LCD)", "#a855f7");
    } else if (segIdx === 1) {
      // Inside a CRT Cross-Section
      const hl = Math.floor((segP * 4)) % 3;
      drawCRTCrossSection(ctx, 130, 140, 980, 430, t, { colorMode: false, highlightPart: hl });
      drawLabelBadge(ctx, 120, 600, "Cathode (Electrons) → Control Grid (Brightness) → Anodes (Focus) → Deflection Plates → Phosphor", "#4ade80");
    } else {
      // Color CRT Shadow Mask + Exploded LCD Stack
      drawCRTCrossSection(ctx, 70, 155, 620, 330, t, { colorMode: true });
      drawLabelBadge(ctx, 120, 520, "Color CRT: 3 Guns (R, G, B) + Shadow Mask", "#f59e0b");

      // Exploded LCD 5-Layer Isometric Stack on Right
      const layers = [
        { name: "LED Backlight", col: "#fde047" },
        { name: "Rear Polarizer", col: "#64748b" },
        { name: "Liquid Crystal", col: "#38bdf8" },
        { name: "RGB Color Filter", col: "#f472b6" },
        { name: "Front Glass", col: "#e2e8f0" },
      ];
      const baseX = 810, baseY = 175;
      layers.forEach((ly, i) => {
        const lx = baseX + i * 48 + Math.sin(t * 1.5 + i * 0.4) * 4;
        const lyPos = baseY + i * 28;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(lx, lyPos);
        ctx.lineTo(lx + 115, lyPos - 26);
        ctx.lineTo(lx + 115, lyPos + 150);
        ctx.lineTo(lx, lyPos + 176);
        ctx.closePath();
        ctx.fillStyle = ly.col + "33";
        ctx.fill();
        ctx.strokeStyle = ly.col;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.font = "600 13px 'Inter', sans-serif";
        ctx.fillStyle = ly.col;
        ctx.fillText(ly.name, lx + 8, lyPos + 200);
        ctx.restore();
      });
      drawLabelBadge(ctx, 820, 520, "LCD Stack: Backlight → Polarizers → RGB Filter", "#38bdf8");
    }
  };

  // Q1(b): Uses of Viewing pipeline in 3-D Viewing
  SCENES.q1b = function (ctx, t, segIdx, segP, lab) {
    const stages = [
      { title: "1. Modeling (MC)", sub: "Local Object", col: "#38bdf8" },
      { title: "2. World (WC)", sub: "Full 3D Scene", col: "#818cf8" },
      { title: "3. Viewing (VC)", sub: "Camera Space", col: "#a855f7" },
      { title: "4. Projection (PC)", sub: "Clip & 3D→2D", col: "#f472b6" },
      { title: "5. Device (DC)", sub: "2D Monitor", col: "#34d399" },
    ];
    const active = segIdx === 0 ? Math.floor((t * 0.8) % 5) : Math.min(4, Math.floor(segP * 5));

    // Pipeline flow boxes across top
    stages.forEach((st, i) => {
      const bx = 55 + i * 240;
      const by = 115;
      const isAct = i === active;
      ctx.save();
      roundRect(ctx, bx, by, 200, 74, 12);
      ctx.fillStyle = isAct ? st.col + "33" : "rgba(15, 23, 42, 0.85)";
      ctx.fill();
      ctx.strokeStyle = isAct ? st.col : "rgba(148,163,184,0.3)";
      ctx.lineWidth = isAct ? 3 : 1.2;
      ctx.stroke();
      ctx.font = "700 15px 'Inter', sans-serif";
      ctx.fillStyle = isAct ? "#ffffff" : st.col;
      ctx.fillText(st.title, bx + 16, by + 30);
      ctx.font = "500 13px 'Inter', sans-serif";
      ctx.fillStyle = "#cbd5e1";
      ctx.fillText(st.sub, bx + 16, by + 54);
      ctx.restore();
      if (i < 4) drawArrow(ctx, bx + 204, by + 37, bx + 236, by + 37, i < active ? "#34d399" : "#64748b", 2.5, 8);
    });

    // Visual Showcase below corresponding to active stage
    ctx.save();
    roundRect(ctx, 70, 230, 680, 390, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    ctx.fill();
    ctx.strokeStyle = stages[active].col;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Glowing animated tracer point moving along Hermite Curve
    const uBead = (t * 0.35) % 1;
    const u2 = uBead * uBead, u3 = u2 * uBead;
    const bx = (2 * u3 - 3 * u2 + 1) * P1[0] + (-2 * u3 + 3 * u2) * P4[0] + (u3 - 2 * u2 + uBead) * R1[0] + (u3 - u2) * R4[0];
    const by = (2 * u3 - 3 * u2 + 1) * P1[1] + (-2 * u3 + 3 * u2) * P4[1] + (u3 - 2 * u2 + uBead) * R1[1] + (u3 - u2) * R4[1];
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    if (active <= 1) {
      // Modeling -> World
      renderMesh3D(ctx, carMesh, {
        cx: 310, cy: 430, fov: 460, camDist: 5,
        rx: 0.3, ry: t * 0.8 + lab.yaw, scale: 1.0, baseColor: [56, 189, 248],
        wireOverlay: true, showShadow: true,
      });
      if (active === 1) {
        renderMesh3D(ctx, sphereMesh, {
          cx: 560, cy: 410, fov: 460, camDist: 5,
          rx: 0.2, ry: t * 0.6, scale: 0.65, baseColor: [74, 222, 128], showShadow: true,
        });
      }
      drawLabelBadge(ctx, 110, 255, active === 0 ? "Object designed in its own Local Axes" : "Multiple objects placed in World Space", stages[active].col);
    } else if (active === 2 || active === 3) {
      drawVirtualCamera(ctx, 160, 430, 0, "Virtual Camera (VC)");
      // View frustum rays
      ctx.save();
      ctx.strokeStyle = "rgba(244, 114, 182, 0.45)";
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(190, 430); ctx.lineTo(660, 270);
      ctx.moveTo(190, 430); ctx.lineTo(660, 580);
      ctx.stroke();
      ctx.restore();
      renderMesh3D(ctx, carMesh, {
        cx: 520, cy: 430, fov: 460, camDist: 5.2,
        rx: 0.25, ry: t * 0.7 + lab.yaw, scale: 0.95, baseColor: [192, 132, 252],
        wireOverlay: true, showShadow: true,
      });
      drawLabelBadge(ctx, 110, 255, active === 2 ? "Aligning scene to Camera Axes (u, v, n)" : "Clipping & 3D → 2D Projection Plane", stages[active].col);
    } else {
      drawMonitor(ctx, 210, 258, 390, 290, "Final 2D Viewport Output", (sx, sy, sw, sh) => {
        renderMesh3D(ctx, carMesh, {
          cx: sx + sw / 2, cy: sy + sh / 2 + 12, fov: 380, camDist: 4.6,
          rx: 0.28, ry: t * 0.8 + lab.yaw, scale: 0.95, baseColor: [52, 211, 153], wireOverlay: true,
        });
      });
    }

    // Right panel: 5 Uses checklist
    const uses = [
      "✓ Separate Modeling & Camera",
      "✓ Easy Camera Angle Rotation",
      "✓ 3D-to-2D Perspective Projection",
      "✓ Hidden Surface & Clipping",
      "✓ Any Screen Size Independence",
    ];
    roundRect(ctx, 785, 230, 435, 390, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
    ctx.fill();
    ctx.strokeStyle = "rgba(148,163,184,0.25)";
    ctx.stroke();
    ctx.font = "700 18px 'Inter', sans-serif";
    ctx.fillStyle = "#7dd3fc";
    ctx.fillText("Why 3D Viewing Pipeline?", 815, 272);
    ctx.font = "600 16px 'Inter', sans-serif";
    uses.forEach((u, idx) => {
      ctx.fillStyle = idx === active ? "#4ade80" : "#cbd5e1";
      ctx.fillText(u, 815, 330 + idx * 54);
    });
  };

  // Q1(c): Quadric Surfaces
  SCENES.q1c = function (ctx, t, segIdx, segP, lab) {
    const shapes = [
      { name: "1. Sphere", eq: "x² + y² + z² = r²", mesh: sphereMesh, col: [56, 189, 248], cx: 220, cy: 365 },
      { name: "2. Ellipsoid", eq: "(x/rx)² + (y/ry)² + (z/rz)² = 1", mesh: ellipMesh, col: [168, 85, 247], cx: 500, cy: 365 },
      { name: "3. Torus", eq: "(r - √(x²+y²))² + z² = r₀²", mesh: torusMesh, col: [244, 114, 182], cx: 785, cy: 365 },
      { name: "4. Cylinder", eq: "x² + z² = r²", mesh: cylMesh, col: [52, 211, 153], cx: 1065, cy: 365 },
    ];
    drawLabelBadge(ctx, 290, 95, "General 2nd-Degree Equation: Ax² + By² + Cz² + Dxy + Eyz + Fxz + Gx + Hy + Iz + J = 0", "#38bdf8");

    const hi = segIdx === 0 ? -1 : Math.floor(segP * 4);
    shapes.forEach((s, i) => {
      const active = hi === i;
      ctx.save();
      roundRect(ctx, s.cx - 125, 165, 250, 395, 16);
      ctx.fillStyle = active ? "rgba(30, 41, 59, 0.9)" : "rgba(15, 23, 42, 0.7)";
      ctx.fill();
      ctx.strokeStyle = active ? "#facc15" : `rgb(${s.col.join(",")})`;
      ctx.lineWidth = active ? 3 : 1.4;
      ctx.stroke();
      ctx.restore();

      renderMesh3D(ctx, s.mesh, {
        cx: s.cx, cy: s.cy - 15, fov: 400, camDist: 4.8,
        rx: 0.45 + Math.sin(t + i) * 0.2,
        ry: t * 0.9 + i + lab.yaw,
        scale: active ? 1.05 : 0.9,
        baseColor: s.col,
        wireOverlay: true,
        showShadow: true,
      });

      ctx.font = "700 18px 'Inter', sans-serif";
      ctx.fillStyle = "#f8fafc";
      ctx.textAlign = "center";
      ctx.fillText(s.name, s.cx, 205);
      ctx.font = "600 13px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#94a3b8";
      ctx.fillText(s.eq, s.cx, 525);
      ctx.textAlign = "left";
    });
  };

  // Q1(d): Composite transforms
  SCENES.q1d = function (ctx, t, segIdx, segP, lab) {
    // 2D coordinate plane on left, matrix pipeline on right
    const ox = 360, oy = 400;
    ctx.save();
    ctx.strokeStyle = "rgba(148,163,184,0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(80, oy); ctx.lineTo(660, oy); ctx.moveTo(ox, 120); ctx.lineTo(ox, 630); ctx.stroke();
    ctx.fillStyle = "#94a3b8"; ctx.font = "600 13px monospace";
    ctx.fillText("(0,0) Origin", ox + 8, oy + 18);
    ctx.restore();

    // Pivot point (120, -100) in canvas coords relative to origin
    const px = 120, py = -100;
    const step = segIdx === 0 ? (t * 0.35) % 1 : segP;
    let dx = 0, dy = 0, ang = 0, stepText = "";
    if (step < 0.33) {
      const k = step / 0.33;
      dx = -px * k; dy = -py * k; ang = 0;
      stepText = "Step 1: Translate Pivot to Origin T(-xf, -yf)";
    } else if (step < 0.66) {
      const k = (step - 0.33) / 0.33;
      dx = -px; dy = -py; ang = -k * (Math.PI / 3);
      stepText = "Step 2: Rotate by θ = 60° about Origin R(θ)";
    } else {
      const k = (step - 0.66) / 0.34;
      dx = -px * (1 - k); dy = -py * (1 - k); ang = -(Math.PI / 3);
      stepText = "Step 3: Translate Back to Pivot T(xf, yf)";
    }

    // Draw original ghost triangle/house at pivot
    const pts = [[0, 0], [80, 0], [80, -60], [40, -95], [0, -60]];
    const drawShape = (tx, ty, theta, stroke, fill) => {
      ctx.save();
      ctx.beginPath();
      pts.forEach((p, idx) => {
        // local relative to pivot: p[0], p[1]
        const rx = p[0] * Math.cos(theta) - p[1] * Math.sin(theta);
        const ry = p[0] * Math.sin(theta) + p[1] * Math.cos(theta);
        const sx = ox + px + tx + rx;
        const sy = oy + py + ty + ry;
        if (idx === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      });
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    };

    drawShape(0, 0, 0, "rgba(148,163,184,0.45)", "rgba(148,163,184,0.08)");
    drawShape(dx, dy, ang, "#38bdf8", "rgba(56, 189, 248, 0.28)");

    // Pivot dot
    ctx.fillStyle = "#facc15";
    ctx.beginPath(); ctx.arc(ox + px, oy + py, 6, 0, Math.PI * 2); ctx.fill();
    drawLabelBadge(ctx, ox + px + 10, oy + py - 12, "Pivot (xf, yf)", "#facc15");
    drawLabelBadge(ctx, 100, 120, stepText, "#4ade80");

    // Right side matrices
    drawMatrix(ctx, 730, 170, "T(xf, yf)", [[1, 0, "xf"], [0, 1, "yf"], [0, 0, 1]], "#34d399");
    drawMatrix(ctx, 975, 170, "R(θ)", [["cosθ", "-sinθ", 0], ["sinθ", "cosθ", 0], [0, 0, 1]], "#a855f7");
    drawMatrix(ctx, 730, 340, "T(-xf, -yf)", [[1, 0, "-xf"], [0, 1, "-yf"], [0, 0, 1]], "#f59e0b");

    drawLabelBadge(ctx, 730, 500, "M = T(xf, yf) · R(θ) · T(-xf, -yf)", "#38bdf8");
    drawLabelBadge(ctx, 730, 550, "Note: Order Matters! (T·R ≠ R·T)", "#f472b6");
  };

  // Q1(e): View Volume in 3-D Viewing
  SCENES.q1e = function (ctx, t, segIdx, segP, lab) {
    // Left: Parallel Box View Volume; Right: Perspective Frustum View Volume
    const drawVolumePanel = (x, y, w, h, isPersp) => {
      roundRect(ctx, x, y, w, h, 16);
      ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
      ctx.fill();
      ctx.strokeStyle = isPersp ? "#f472b6" : "#38bdf8";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = "700 18px 'Inter', sans-serif";
      ctx.fillStyle = isPersp ? "#f472b6" : "#38bdf8";
      ctx.fillText(isPersp ? "2. Perspective View Volume (Frustum)" : "1. Parallel View Volume (Box)", x + 24, y + 36);

      // Camera / PRP
      if (isPersp) drawVirtualCamera(ctx, x + 70, y + h / 2 + 10, 0, "PRP / Eye");

      const nX = x + (isPersp ? 175 : 130);
      const fX = x + w - 75;
      const cy = y + h / 2 + 10;
      const nh = isPersp ? 55 : 95;
      const fh = isPersp ? 135 : 95;

      // Draw rays from PRP if perspective
      if (isPersp) {
        ctx.save();
        ctx.strokeStyle = "rgba(244, 114, 182, 0.35)";
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(x + 95, cy); ctx.lineTo(fX, cy - fh);
        ctx.moveTo(x + 95, cy); ctx.lineTo(fX, cy + fh);
        ctx.stroke();
        ctx.restore();
      }

      // Draw View Volume Box/Frustum
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(nX, cy - nh); ctx.lineTo(fX, cy - fh);
      ctx.lineTo(fX, cy + fh); ctx.lineTo(nX, cy + nh);
      ctx.closePath();
      ctx.fillStyle = isPersp ? "rgba(244, 114, 182, 0.12)" : "rgba(56, 189, 248, 0.12)";
      ctx.fill();
      ctx.strokeStyle = isPersp ? "#f472b6" : "#38bdf8";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Near and Far plane labels
      ctx.font = "600 12px 'Inter', sans-serif";
      ctx.fillStyle = "#fde047";
      ctx.fillText("Near Plane", nX - 24, cy + nh + 20);
      ctx.fillText("Far Plane", fX - 24, cy + fh + 20);
      ctx.restore();

      // Inside visible object (green) & Outside clipped object (red)
      const pulse = Math.sin(t * 2) * 10;
      renderMesh3D(ctx, sphereMesh, {
        cx: (nX + fX) / 2, cy: cy + pulse * 0.6, fov: 300, camDist: 5,
        rx: 0.3, ry: t, scale: 0.55, baseColor: [74, 222, 128],
      });
      drawLabelBadge(ctx, (nX + fX) / 2 - 42, cy + 45, "VISIBLE", "#4ade80");

      renderMesh3D(ctx, makeCubeMesh(0.8, 0.8, 0.8), {
        cx: fX - 50, cy: y + 92, fov: 280, camDist: 5,
        rx: 0.4, ry: t, scale: 0.55, baseColor: [239, 68, 68], alpha: 0.55,
      });
      drawLabelBadge(ctx, fX - 95, y + 52, "CLIPPED", "#ef4444");
    };

    drawVolumePanel(55, 115, 570, 500, false);
    drawVolumePanel(655, 115, 570, 500, true);
  };

  // Q1(f): Points and lines
  SCENES.q1f = function (ctx, t, segIdx, segP, lab) {
    // Magnified Pixel Grid showing Point & Line Scan Conversion
    const cols = 16, rows = 11, cell = 38;
    const gx = 90, gy = 140;

    // Bresenham line points from (1,9) to (14,2)
    const linePts = [];
    let x0 = 1, y0 = 9, x1 = 14, y1 = 2;
    let dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
    let sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    let cx = x0, cy = y0;
    while (true) {
      linePts.push(`${cx},${cy}`);
      if (cx === x1 && cy === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; cx += sx; }
      if (e2 < dx) { err += dx; cy += sy; }
    }

    const animCount = segIdx === 0 ? 1 : Math.max(1, Math.floor(((t * 4) % (linePts.length + 3))));
    const activeSet = new Set(linePts.slice(0, animCount));

    drawPixelGrid(ctx, gx, gy, cols, rows, cell, (c, r) => {
      if (c === 3 && r === 2) return "#facc15"; // Highlight single point
      if (segIdx >= 1 && activeSet.has(`${c},${r}`)) return "#38bdf8";
      return null;
    });

    // Draw true mathematical continuous line overlay
    if (segIdx >= 1) {
      ctx.save();
      ctx.strokeStyle = "#f472b6";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(gx + 1.5 * cell, gy + 9.5 * cell);
      ctx.lineTo(gx + 14.5 * cell, gy + 2.5 * cell);
      ctx.stroke();
      ctx.restore();
    }

    // Labels
    drawLabelBadge(ctx, gx + 3 * cell + 20, gy + 2 * cell - 10, "Point (3, 2) → setPixel(x, y)", "#facc15");
    if (segIdx >= 1) {
      drawLabelBadge(ctx, gx + 140, gy + rows * cell + 18, "Continuous Math Line (Pink) → Discrete Staircase Pixels (Blue)", "#38bdf8");
    }

    // Right explanation card
    roundRect(ctx, 745, 140, 465, 420, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.stroke();

    ctx.font = "700 20px 'Inter', sans-serif";
    ctx.fillStyle = "#7dd3fc";
    ctx.fillText("Scan Conversion (Rasterization)", 775, 190);
    ctx.font = "500 16px 'Inter', sans-serif";
    ctx.fillStyle = "#e2e8f0";
    const notes = [
      "• Point: Smallest addressable pixel in",
      "  the Frame Buffer: setPixel(x, y).",
      "",
      "• Line: Continuous equation y = mx + c",
      "  approximated onto integer grid cells.",
      "",
      "• Algorithms: DDA & Bresenham's Line.",
      "",
      "• Aliasing: Staircase jagged effect on",
      "  slanted lines at low resolution.",
    ];
    notes.forEach((n, i) => ctx.fillText(n, 775, 240 + i * 30));
  };

  // Q1(g): Hermite Curve
  SCENES.q1g = function (ctx, t, segIdx, segP, lab) {
    const P1 = [220, 470], P4 = [690, 290];
    const ang = t * 1.4;
    const R1 = [180 + Math.cos(ang) * 90, -240 + Math.sin(ang) * 90];
    const R4 = [190 + Math.sin(ang) * 80, 220 + Math.cos(ang) * 80];

    // Grid
    ctx.save();
    ctx.strokeStyle = "rgba(148,163,184,0.2)";
    ctx.strokeRect(110, 130, 680, 470);
    ctx.restore();

    // Tangent Vectors
    drawArrow(ctx, P1[0], P1[1], P1[0] + R1[0], P1[1] + R1[1], "#facc15", 3, 10);
    drawArrow(ctx, P4[0], P4[1], P4[0] + R4[0], P4[1] + R4[1], "#f472b6", 3, 10);

    // Draw Hermite Curve
    ctx.save();
    ctx.strokeStyle = "#38bdf8";
    ctx.shadowColor = "#38bdf8";
    ctx.shadowBlur = 12;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    for (let u = 0; u <= 1.001; u += 0.02) {
      const u2 = u * u, u3 = u2 * u;
      const h0 = 2 * u3 - 3 * u2 + 1;
      const h1 = -2 * u3 + 3 * u2;
      const h2 = u3 - 2 * u2 + u;
      const h3 = u3 - u2;
      const x = h0 * P1[0] + h1 * P4[0] + h2 * R1[0] + h3 * R4[0];
      const y = h0 * P1[1] + h1 * P4[1] + h2 * R1[1] + h3 * R4[1];
      if (u === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // Glowing animated tracer point moving along Hermite Curve
    const uBead = (t * 0.35) % 1;
    const u2 = uBead * uBead, u3 = u2 * uBead;
    const bx = (2 * u3 - 3 * u2 + 1) * P1[0] + (-2 * u3 + 3 * u2) * P4[0] + (u3 - 2 * u2 + uBead) * R1[0] + (u3 - u2) * R4[0];
    const by = (2 * u3 - 3 * u2 + 1) * P1[1] + (-2 * u3 + 3 * u2) * P4[1] + (u3 - 2 * u2 + uBead) * R1[1] + (u3 - u2) * R4[1];
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Endpoints
    [[P1, "P₁ (Start)", "#4ade80"], [P4, "P₄ (End)", "#4ade80"]].forEach(([p, lbl, col]) => {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(p[0], p[1], 8, 0, Math.PI * 2); ctx.fill();
      drawLabelBadge(ctx, p[0] - 35, p[1] + 16, lbl, col);
    });
    drawLabelBadge(ctx, P1[0] + R1[0] - 20, P1[1] + R1[1] - 34, "Tangent R₁", "#facc15");
    drawLabelBadge(ctx, P4[0] + R4[0] - 20, P4[1] + R4[1] + 10, "Tangent R₄", "#f472b6");

    drawMatrix(ctx, 835, 180, "Hermite Matrix M_H", [
      [2, -2, 1, 1],
      [-3, 3, -2, -1],
      [0, 0, 1, 0],
      [1, 0, 0, 0],
    ], "#38bdf8");
    drawLabelBadge(ctx, 835, 360, "P(u) = [u³ u² u 1] · M_H · [P₁ P₄ R₁ R₄]ᵀ", "#a855f7");
    drawLabelBadge(ctx, 835, 415, "Provides Smooth C¹ Continuity", "#4ade80");
  };

  // Q1(h): Uses of Graphics Monitors
  SCENES.q1h = function (ctx, t, segIdx, segP, lab) {
    const cards = [
      { title: "1. CAD / Architecture", x: 75, y: 120, col: "#38bdf8", draw: (sx, sy, sw, sh) => {
        renderMesh3D(ctx, houseMesh, { cx: sx + sw / 2, cy: sy + sh / 2 + 8, fov: 360, camDist: 4.5, rx: 0.35, ry: t, scale: 0.9, wireframe: true, wireColor: "#38bdf8" });
      }},
      { title: "2. Medical CT / MRI", x: 655, y: 120, col: "#4ade80", draw: (sx, sy, sw, sh) => {
        // Animated MRI brain scan circles + slice scanner
        const cx = sx + sw / 2, cy = sy + sh / 2;
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2;
        for (let r = 18; r <= 68; r += 16) { ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.15, r * 0.9, 0, 0, Math.PI * 2); ctx.stroke(); }
        const scan = sy + ((t * 90) % sh);
        ctx.strokeStyle = "#facc15"; ctx.beginPath(); ctx.moveTo(sx, scan); ctx.lineTo(sx + sw, scan); ctx.stroke();
      }},
      { title: "3. Flight Simulator & Gaming", x: 75, y: 400, col: "#f472b6", draw: (sx, sy, sw, sh) => {
        const cx = sx + sw / 2, cy = sy + sh / 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.sin(t * 1.2) * 0.25);
        ctx.fillStyle = "rgba(14, 165, 233, 0.25)"; ctx.fillRect(-sw, -sh, sw * 2, sh);
        ctx.fillStyle = "rgba(180, 83, 9, 0.35)"; ctx.fillRect(-sw, 0, sw * 2, sh);
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(120, 0); ctx.stroke();
        ctx.restore();
      }},
      { title: "4. Data Visualization & VFX", x: 655, y: 400, col: "#facc15", draw: (sx, sy, sw, sh) => {
        const vals = [0.6, 0.9, 0.45, 0.82, 0.7];
        vals.forEach((v, i) => {
          const bh = v * 110 * (0.85 + 0.15 * Math.sin(t * 2 + i));
          ctx.fillStyle = ["#38bdf8", "#a855f7", "#f472b6", "#4ade80", "#facc15"][i];
          ctx.fillRect(sx + 65 + i * 75, sy + sh - 20 - bh, 42, bh);
        });
      }},
    ];
    cards.forEach((c) => {
      drawMonitor(ctx, c.x, c.y, 550, 225, c.title, c.draw);
    });
  };

  // Q2(a): Computer Graphics & Applications
  SCENES.q2a = function (ctx, t, segIdx, segP, lab) {
    if (segIdx <= 1) {
      // Hardware Pipeline: Geometry -> Frame Buffer -> Display Controller -> Monitor
      const steps = ["1. CPU / GPU Geometry", "2. Frame Buffer (Pixels)", "3. Display Controller"];
      steps.forEach((s, i) => {
        const bx = 70 + i * 240, by = 270;
        roundRect(ctx, bx, by, 195, 110, 14);
        ctx.fillStyle = "rgba(30, 41, 59, 0.85)";
        ctx.fill();
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.font = "700 15px 'Inter', sans-serif";
        ctx.fillStyle = "#f8fafc";
        ctx.fillText(s, bx + 16, by + 45);
        ctx.font = "500 13px monospace";
        ctx.fillStyle = "#7dd3fc";
        ctx.fillText(i === 1 ? "010110 RGB Grid" : i === 0 ? "Vertices & Polygons" : "Scan Signal", bx + 16, by + 76);
        drawArrow(ctx, bx + 200, by + 55, bx + 235, by + 55, "#4ade80", 3, 9);
      });
      drawMonitor(ctx, 790, 165, 420, 320, "4. Real-Time Graphics Output", (sx, sy, sw, sh) => {
        renderMesh3D(ctx, torusMesh, {
          cx: sx + sw / 2, cy: sy + sh / 2, fov: 400, camDist: 4.5,
          rx: 0.5, ry: t + lab.yaw, scale: 0.95, baseColor: [56, 189, 248],
        });
      });
      drawLabelBadge(ctx, 180, 520, "Computer Graphics = Creation + Storage + Manipulation + Rendering", "#38bdf8");
    } else {
      // 6 Animated Application Windows
      const apps = [
        { name: "CAD / CAM (3D Gear)", col: "#38bdf8", mesh: gearMesh },
        { name: "3D Gaming & VFX", col: "#f472b6", mesh: carMesh },
        { name: "Medical 3D Scan", col: "#4ade80", mesh: sphereMesh },
        { name: "Flight Simulators", col: "#facc15", mesh: cylMesh },
        { name: "Data Charts & GIS", col: "#a855f7", mesh: ellipMesh },
        { name: "GUI & VR Headsets", col: "#fb923c", mesh: torusMesh },
      ];
      apps.forEach((a, i) => {
        const colIdx = i % 3, rowIdx = Math.floor(i / 3);
        const cx = 230 + colIdx * 405, cy = 235 + rowIdx * 255;
        roundRect(ctx, cx - 175, cy - 115, 350, 225, 14);
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fill();
        ctx.strokeStyle = a.col;
        ctx.lineWidth = 2;
        ctx.stroke();

        renderMesh3D(ctx, a.mesh, {
          cx, cy: cy + 8, fov: 320, camDist: 4.8,
          rx: 0.4, ry: t * 0.9 + i, scale: 0.72,
          baseColor: i === 0 ? [56, 189, 248] : i === 1 ? [244, 114, 182] : i === 2 ? [74, 222, 128] : i === 3 ? [250, 204, 21] : i === 4 ? [168, 85, 247] : [251, 146, 60],
          wireframe: i === 0,
          wireOverlay: i !== 0,
          wireColor: "#38bdf8",
        });
        drawLabelBadge(ctx, cx - 95, cy - 102, a.name, a.col);
      });
    }
  };

  // Q2(b): Raster Scan vs Random Scan (Live Dual CRT!)
  SCENES.q2b = function (ctx, t, segIdx, segP, lab) {
    // Left: Raster Scan Monitor
    drawMonitor(ctx, 60, 125, 550, 385, "RASTER SCAN SYSTEM (TV / PC Monitor)", (sx, sy, sw, sh) => {
      // Shaded house & sun
      ctx.fillStyle = "#0ea5e922"; ctx.fillRect(sx, sy, sw, sh * 0.65);
      ctx.fillStyle = "#22c55e22"; ctx.fillRect(sx, sy + sh * 0.65, sw, sh * 0.35);
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(sx + sw - 85, sy + 65, 28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f97316"; ctx.fillRect(sx + 130, sy + 145, 160, 115);
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(sx + 115, sy + 145); ctx.lineTo(sx + 210, sy + 75); ctx.lineTo(sx + 305, sy + 145); ctx.closePath(); ctx.fill();

      // Animated Horizontal Scanlines & Retrace
      const totalLines = 18;
      const curLine = Math.floor((t * 7) % totalLines);
      const frac = (t * 7) % 1;
      for (let l = 0; l < totalLines; l++) {
        const ly = sy + 12 + l * ((sh - 24) / totalLines);
        ctx.strokeStyle = l < curLine ? "rgba(56, 189, 248, 0.25)" : "rgba(56, 189, 248, 0.08)";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(sx + 10, ly); ctx.lineTo(sx + sw - 10, ly); ctx.stroke();
        if (l < totalLines - 1) {
          ctx.strokeStyle = "rgba(250, 204, 21, 0.18)";
          ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(sx + sw - 10, ly); ctx.lineTo(sx + 10, ly + ((sh - 24) / totalLines)); ctx.stroke();
          ctx.setLineDash([]);
        }
      }
      const beamX = sx + 10 + frac * (sw - 20);
      const beamY = sy + 12 + curLine * ((sh - 24) / totalLines);
      ctx.fillStyle = "#38bdf8"; ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(beamX, beamY, 6, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Right: Random (Vector) Scan Monitor
    drawMonitor(ctx, 670, 125, 550, 385, "RANDOM (VECTOR) SCAN SYSTEM (CAD / Radar)", (sx, sy, sw, sh) => {
      const pts = [
        [sx + 130, sy + 260], [sx + 290, sy + 260], [sx + 290, sy + 145],
        [sx + 130, sy + 145], [sx + 130, sy + 260], [sx + 115, sy + 145],
        [sx + 210, sy + 75], [sx + 305, sy + 145], [sx + 290, sy + 145],
      ];
      ctx.save();
      ctx.strokeStyle = "#4ade80";
      ctx.shadowColor = "#4ade80";
      ctx.shadowBlur = 10;
      ctx.lineWidth = 3;
      ctx.beginPath();
      pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
      ctx.stroke();

      // Vector beam jumping directly along vertices
      const seg = Math.floor((t * 3) % (pts.length - 1));
      const f = (t * 3) % 1;
      const bx = pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * f;
      const by = pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * f;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });

    drawLabelBadge(ctx, 110, 565, "Frame Buffer (Bitmap) • Realistic Shading • Inexpensive", "#38bdf8");
    drawLabelBadge(ctx, 710, 565, "Display File (Commands) • Very High Resolution • No Shading", "#4ade80");
  };

  // Q3(a): Boundary Fill & Flood Fill
  SCENES.q3a = function (ctx, t, segIdx, segP, lab) {
    const isFlood = segIdx >= 2;
    const cols = 13, rows = 10, cell = 42;
    const gx = 95, gy = 135;

    // Define closed shape interior vs boundary
    const interior = [];
    for (let r = 2; r <= 7; r++) {
      for (let c = 2; c <= 10; c++) {
        if (r === 2 || r === 7 || c === 2 || c === 10) continue;
        interior.push([c, r]);
      }
    }
    const seed = [6, 5];
    interior.sort((a, b) => (Math.abs(a[0] - seed[0]) + Math.abs(a[1] - seed[1])) - (Math.abs(b[0] - seed[0]) + Math.abs(b[1] - seed[1])));
    const fillCount = Math.floor(((t * 6) % (interior.length + 6)));
    const filledSet = new Set(interior.slice(0, fillCount).map(([c, r]) => `${c},${r}`));

    drawPixelGrid(ctx, gx, gy, cols, rows, cell, (c, r) => {
      const isBorder = (r >= 2 && r <= 7 && c >= 2 && c <= 10) && (r === 2 || r === 7 || c === 2 || c === 10);
      if (isBorder) {
        if (!isFlood) return "#facc15"; // uniform boundary color
        return ["#ef4444", "#a855f7", "#22c55e", "#f97316"][(c + r) % 4]; // multi-color boundary for Flood Fill!
      }
      if (filledSet.has(`${c},${r}`)) return isFlood ? "#f472b6" : "#38bdf8";
      if (r > 2 && r < 7 && c > 2 && c < 10) return isFlood ? "#1e3a5f" : "#0f172a";
      return null;
    });

    // Seed highlight + Animated Paint Bucket pouring droplets!
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5;
    ctx.strokeRect(gx + seed[0] * cell + 3, gy + seed[1] * cell + 3, cell - 6, cell - 6);
    drawPaintBucket(ctx, gx + seed[0] * cell + 42, gy + seed[1] * cell - 26, t, isFlood ? "#f472b6" : "#38bdf8");
    drawLabelBadge(ctx, gx + 120, gy + rows * cell + 18, isFlood ? "Flood Fill: Replaces oldColor regardless of multi-color border" : "Boundary Fill: Stops when pixel == boundaryColor (Yellow)", isFlood ? "#f472b6" : "#38bdf8");

    // Right panel: 4-Connected vs 8-Connected Neighborhood Diagram
    roundRect(ctx, 700, 135, 510, 425, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.stroke();

    const drawNeighborhood = (cx, cy, eight) => {
      const s = 34;
      const dirs = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
      if (eight) dirs.push([1, 1], [-1, 1], [1, -1], [-1, -1]);
      dirs.forEach(([dx, dy]) => {
        ctx.fillStyle = dx === 0 && dy === 0 ? "#facc15" : (Math.abs(dx) + Math.abs(dy) === 2 ? "#f472b6" : "#38bdf8");
        ctx.fillRect(cx + dx * s - s / 2 + 2, cy + dy * s - s / 2 + 2, s - 4, s - 4);
      });
      ctx.font = "700 15px 'Inter', sans-serif";
      ctx.fillStyle = "#f8fafc";
      ctx.textAlign = "center";
      ctx.fillText(eight ? "8-Connected (Diagonal)" : "4-Connected (N,S,E,W)", cx, cy + 78);
      ctx.textAlign = "left";
    };
    drawNeighborhood(830, 245, false);
    drawNeighborhood(1070, 245, true);

    ctx.font = "600 14px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(isFlood ? "if (getPixel(x,y) == oldColor)" : "if (cur != boundary && cur != fill)", 735, 395);
    ctx.fillStyle = "#4ade80";
    ctx.fillText("   setPixel(x, y, fillColor);  // + recurse", 735, 425);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "500 14px 'Inter', sans-serif";
    ctx.fillText("Note: 8-Connected can leak through thin diagonal corners!", 735, 485);
  };

  // Q3(b): Mid-point Circle & Ellipse Algorithms
  SCENES.q3b = function (ctx, t, segIdx, segP, lab) {
    const isEllipse = segIdx >= 2;
    const cx = 370, cy = 385, cell = 20;

    // Grid lines
    ctx.save();
    ctx.strokeStyle = "rgba(148,163,184,0.16)";
    for (let i = -11; i <= 11; i++) {
      ctx.beginPath(); ctx.moveTo(cx + i * cell, cy - 11 * cell); ctx.lineTo(cx + i * cell, cy + 11 * cell); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 11 * cell, cy + i * cell); ctx.lineTo(cx + 11 * cell, cy + i * cell); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(148,163,184,0.45)";
    ctx.beginPath(); ctx.moveTo(cx - 11 * cell, cy); ctx.lineTo(cx + 11 * cell, cy); ctx.moveTo(cx, cy - 11 * cell); ctx.lineTo(cx, cy + 11 * cell); ctx.stroke();
    ctx.restore();

    if (!isEllipse) {
      // Midpoint Circle r = 9
      const r = 9;
      let x = 0, y = r, p = 1 - r;
      const oct1 = [];
      while (x <= y) {
        oct1.push([x, y]);
        x++;
        if (p < 0) p += 2 * x + 1;
        else { y--; p += 2 * (x - y) + 1; }
      }
      const count = Math.max(1, Math.floor((t * 3.5) % (oct1.length + 3)));
      for (let i = 0; i < Math.min(count, oct1.length); i++) {
        const [px, py] = oct1[i];
        const syms = [[px, py], [-px, py], [px, -py], [-px, -py], [py, px], [-py, px], [py, -px], [-py, -px]];
        syms.forEach(([sx, sy], k) => {
          ctx.fillStyle = k === 0 ? "#facc15" : "rgba(56, 189, 248, 0.72)";
          ctx.fillRect(cx + sx * cell - cell / 2 + 1, cy - sy * cell - cell / 2 + 1, cell - 2, cell - 2);
          if (i === Math.min(count, oct1.length) - 1 && k === 0) {
            ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5;
            ctx.strokeRect(cx + sx * cell - cell / 2 - 2, cy - sy * cell - cell / 2 - 2, cell + 4, cell + 4);
          }
        });
      }
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r * cell, 0, Math.PI * 2); ctx.stroke();
      drawLabelBadge(ctx, 130, 615, "8-Way Symmetry: Compute 1st Octant (Yellow) → Mirror to 7 Octants (Blue)", "#38bdf8");
    } else {
      // Midpoint Ellipse rx = 10, ry = 6
      const rx = 10, ry = 6;
      const pts = [];
      let x = 0, y = ry;
      let p1 = ry * ry - rx * rx * ry + 0.25 * rx * rx;
      while (2 * ry * ry * x < 2 * rx * rx * y) {
        pts.push([x, y, 1]);
        x++;
        if (p1 < 0) p1 += 2 * ry * ry * x + ry * ry;
        else { y--; p1 += 2 * ry * ry * x - 2 * rx * rx * y + ry * ry; }
      }
      let p2 = ry * ry * (x + 0.5) * (x + 0.5) + rx * rx * (y - 1) * (y - 1) - rx * rx * ry * ry;
      while (y >= 0) {
        pts.push([x, y, 2]);
        y--;
        if (p2 > 0) p2 += rx * rx - 2 * rx * rx * y;
        else { x++; p2 += 2 * ry * ry * x - 2 * rx * rx * y + rx * rx; }
      }
      const count = Math.max(1, Math.floor((t * 4.5) % (pts.length + 4)));
      for (let i = 0; i < Math.min(count, pts.length); i++) {
        const [px, py, reg] = pts[i];
        [[px, py], [-px, py], [px, -py], [-px, -py]].forEach(([sx, sy], k) => {
          ctx.fillStyle = k === 0 ? (reg === 1 ? "#facc15" : "#4ade80") : "rgba(168, 85, 247, 0.7)";
          ctx.fillRect(cx + sx * cell - cell / 2 + 1, cy - sy * cell - cell / 2 + 1, cell - 2, cell - 2);
        });
      }
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx * cell, ry * cell, 0, 0, Math.PI * 2); ctx.stroke();
      drawLabelBadge(ctx, 130, 615, "4-Way Symmetry • Region 1 (Yellow, step x) → Region 2 (Green, step y)", "#4ade80");
    }

    // Right formulas box
    roundRect(ctx, 680, 145, 535, 440, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.stroke();
    ctx.font = "700 18px 'Inter', sans-serif";
    ctx.fillStyle = "#7dd3fc";
    ctx.fillText(isEllipse ? "Mid-Point Ellipse Equations" : "Mid-Point Circle Equations", 710, 190);
    ctx.font = "600 14px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#e2e8f0";
    const lines = isEllipse ? [
      "Start: (0, ry)",
      "Region 1 (2ry²x < 2rx²y):",
      "  p1₀ = ry² - rx²·ry + 0.25·rx²",
      "  Next pixel: E (x+1,y) or SE (x+1,y-1)",
      "",
      "Region 2 (Slope < -1):",
      "  Next pixel: S (x,y-1) or SE (x+1,y-1)",
      "  Stop when y = 0",
    ] : [
      "Start: (0, r),  p₀ = 1 - r",
      "",
      "If p_k < 0 (Midpoint Inside → East):",
      "  Next = (x_k + 1, y_k)",
      "  p_{k+1} = p_k + 2x_{k+1} + 1",
      "",
      "If p_k ≥ 0 (Midpoint Outside → SE):",
      "  Next = (x_k + 1, y_k - 1)",
      "  p_{k+1} = p_k + 2x_{k+1} + 1 - 2y_{k+1}",
    ];
    lines.forEach((ln, idx) => ctx.fillText(ln, 710, 240 + idx * 32));
  };

  // Q4(a): 2D Viewing Pipeline & VCRF
  SCENES.q4a = function (ctx, t, segIdx, segP, lab) {
    // Left: World Scene with tilted Viewing Window
    roundRect(ctx, 60, 125, 550, 445, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.stroke();

    ctx.font = "700 17px 'Inter', sans-serif";
    ctx.fillStyle = "#7dd3fc";
    ctx.fillText("World Coordinates (WC) + Tilted Viewing Frame (u, v)", 85, 160);

    // Draw World Scene (Mountain, House, Sun)
    ctx.save();
    ctx.fillStyle = "#1e3a5f";
    ctx.beginPath(); ctx.moveTo(90, 460); ctx.lineTo(220, 270); ctx.lineTo(350, 460); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#334155";
    ctx.beginPath(); ctx.moveTo(260, 460); ctx.lineTo(410, 230); ctx.lineTo(560, 460); ctx.closePath(); ctx.fill();
    // House
    ctx.fillStyle = "#f97316"; ctx.fillRect(280, 355, 110, 85);
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(265, 355); ctx.lineTo(335, 300); ctx.lineTo(405, 355); ctx.closePath(); ctx.fill();
    // Sun
    ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(490, 230, 24, 0, Math.PI * 2); ctx.fill();

    // Tilted Viewing Window
    const ang = segIdx >= 2 ? -0.28 + Math.sin(t) * 0.08 : 0;
    ctx.translate(345, 355);
    ctx.rotate(ang);
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 3;
    ctx.strokeRect(-105, -80, 210, 160);
    // VCRF Axes u, v
    drawArrow(ctx, -105, 80, -35, 80, "#facc15", 2.5, 8);
    drawArrow(ctx, -105, 80, -105, 10, "#f472b6", 2.5, 8);
    ctx.font = "700 13px sans-serif";
    ctx.fillStyle = "#facc15"; ctx.fillText("u", -30, 84);
    ctx.fillStyle = "#f472b6"; ctx.fillText("v (View-Up)", -100, 6);
    ctx.restore();

    // Arrow to Monitor Viewport
    drawArrow(ctx, 622, 345, 695, 345, "#4ade80", 4, 12);
    drawLabelBadge(ctx, 610, 300, "Clip & Map", "#4ade80");

    // Right: Monitor Viewport
    drawMonitor(ctx, 705, 145, 510, 360, "Device Viewport (Normalized → Screen)", (sx, sy, sw, sh) => {
      // Clipped House scaled into viewport
      ctx.fillStyle = "#0ea5e922"; ctx.fillRect(sx, sy, sw, sh);
      ctx.fillStyle = "#f97316"; ctx.fillRect(sx + 135, sy + 135, 200, 145);
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(sx + 110, sy + 135); ctx.lineTo(sx + 235, sy + 45); ctx.lineTo(sx + 360, sy + 135); ctx.closePath(); ctx.fill();
    });
    drawLabelBadge(ctx, 130, 600, "Pipeline: MC → WC → VC (Rotate VCRF) → NVC (Clip) → DC (Viewport)", "#38bdf8");
  };

  // Q4(b): Sutherland-Hodgeman Polygon Clipping
  SCENES.q4b = function (ctx, t, segIdx, segP, lab) {
    // 4-Stage Pipeline across top + Live Clipped Polygon below
    const stages = ["Original", "1. Left Clip", "2. Right Clip", "3. Bottom Clip", "4. Top Clip"];
    const curStage = segIdx === 0 ? 0 : Math.min(4, 1 + Math.floor(((t * 0.55) % 4)));

    stages.forEach((st, i) => {
      const bx = 75 + i * 235;
      roundRect(ctx, bx, 105, 195, 44, 10);
      ctx.fillStyle = i === curStage ? "rgba(56, 189, 248, 0.3)" : "rgba(15, 23, 42, 0.85)";
      ctx.fill();
      ctx.strokeStyle = i === curStage ? "#38bdf8" : "rgba(148,163,184,0.35)";
      ctx.lineWidth = i === curStage ? 2.5 : 1;
      ctx.stroke();
      ctx.font = "700 14px 'Inter', sans-serif";
      ctx.fillStyle = "#f8fafc";
      ctx.textAlign = "center";
      ctx.fillText(st, bx + 97, 132);
      ctx.textAlign = "left";
      if (i < 4) drawArrow(ctx, bx + 198, 127, bx + 230, 127, "#4ade80", 2, 7);
    });

    // Clip Window
    const wx1 = 220, wy1 = 230, wx2 = 590, wy2 = 530;
    ctx.save();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3;
    ctx.strokeRect(wx1, wy1, wx2 - wx1, wy2 - wy1);
    ctx.fillStyle = "rgba(250, 204, 21, 0.05)";
    ctx.fillRect(wx1, wy1, wx2 - wx1, wy2 - wy1);
    ctx.restore();

    // Polygon clipping helper
    let poly = [[140, 380], [405, 165], [665, 365], [510, 595], [270, 560]];
    // Draw original dashed ghost
    ctx.save();
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = "rgba(244, 114, 182, 0.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    poly.forEach((p, idx) => idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
    ctx.closePath(); ctx.stroke();
    ctx.restore();

    const clipEdge = (pts, insideFn, intersectFn) => {
      const out = [];
      for (let i = 0; i < pts.length; i++) {
        const A = pts[i], B = pts[(i + 1) % pts.length];
        const aIn = insideFn(A), bIn = insideFn(B);
        if (aIn && bIn) out.push(B);
        else if (aIn && !bIn) out.push(intersectFn(A, B));
        else if (!aIn && bIn) { out.push(intersectFn(A, B)); out.push(B); }
      }
      return out;
    };
    const isectX = (A, B, x) => [x, A[1] + ((B[1] - A[1]) * (x - A[0])) / (B[0] - A[0])];
    const isectY = (A, B, y) => [A[0] + ((B[0] - A[0]) * (y - A[1])) / (B[1] - A[1]), y];

    if (curStage >= 1) poly = clipEdge(poly, (p) => p[0] >= wx1, (A, B) => isectX(A, B, wx1));
    if (curStage >= 2) poly = clipEdge(poly, (p) => p[0] <= wx2, (A, B) => isectX(A, B, wx2));
    if (curStage >= 3) poly = clipEdge(poly, (p) => p[1] <= wy2, (A, B) => isectY(A, B, wy2));
    if (curStage >= 4) poly = clipEdge(poly, (p) => p[1] >= wy1, (A, B) => isectY(A, B, wy1));

    ctx.save();
    ctx.beginPath();
    poly.forEach((p, idx) => idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
    ctx.closePath();
    ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3.5;
    ctx.stroke();
    poly.forEach((p) => {
      ctx.fillStyle = "#4ade80";
      ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    // Right: 4 Output Rules Panel
    roundRect(ctx, 710, 195, 500, 385, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.fill();
    ctx.strokeStyle = "#a855f7";
    ctx.stroke();
    ctx.font = "700 18px 'Inter', sans-serif";
    ctx.fillStyle = "#e9d5ff";
    ctx.fillText("4 Edge Clipping Rules (V₁ → V₂)", 740, 235);
    const rules = [
      { t: "1. In → In", d: "Output: [ V₂ ]", c: "#4ade80" },
      { t: "2. In → Out", d: "Output: [ Intersection I ]", c: "#facc15" },
      { t: "3. Out → Out", d: "Output: [ None ]", c: "#ef4444" },
      { t: "4. Out → In", d: "Output: [ I, V₂ ]", c: "#38bdf8" },
    ];
    rules.forEach((r, idx) => {
      ctx.font = "700 16px 'Inter', sans-serif";
      ctx.fillStyle = r.c;
      ctx.fillText(r.t, 745, 295 + idx * 70);
      ctx.font = "500 15px monospace";
      ctx.fillStyle = "#cbd5e1";
      ctx.fillText(r.d, 900, 295 + idx * 70);
    });
  };
})(window);
