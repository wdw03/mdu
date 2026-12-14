// Animated Video Scene Directors — Part 2: Q5(a,b), Q6(a,b), Q7(a,b), Q8(a,b), Q9
(function (global) {
  const {
    V3, project3D, renderMesh3D, makeCubeMesh, makeSphereMesh, makeHouse3DMesh,
    roundRect, drawLabelBadge, drawArrow, drawMonitor, drawMatrix, drawVirtualCamera, drawLightBulb,
  } = global.R3D;

  const SCENES = global.VIDEO_SCENES = global.VIDEO_SCENES || {};
  const cubeMesh = makeCubeMesh(1.3, 1.3, 1.3);
  const houseMesh = makeHouse3DMesh();
  const lowSphere = makeSphereMesh(0.85, 0.85, 0.85, 8, 12);
  const smoothSphere = makeSphereMesh(0.85, 0.85, 0.85, 16, 26);

  // Q5(a): Cohen-Sutherland & Cyrus-Beck Line Clipping
  SCENES.q5a = function (ctx, t, segIdx, segP, lab) {
    if (segIdx <= 1) {
      // Cohen-Sutherland 9-Region Grid
      const gx = 100, gy = 135, cw = 185, ch = 145;
      const codes = [
        ["1001", "1000", "1010"],
        ["0001", "0000", "0010"],
        ["0101", "0100", "0110"],
      ];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const x = gx + c * cw, y = gy + r * ch;
          const isWin = r === 1 && c === 1;
          ctx.fillStyle = isWin ? "rgba(56, 189, 248, 0.14)" : "rgba(15, 23, 42, 0.72)";
          ctx.fillRect(x, y, cw, ch);
          ctx.strokeStyle = isWin ? "#facc15" : "rgba(148,163,184,0.35)";
          ctx.lineWidth = isWin ? 3.5 : 1.2;
          ctx.strokeRect(x, y, cw, ch);
          ctx.font = "700 18px 'JetBrains Mono', monospace";
          ctx.fillStyle = isWin ? "#facc15" : "rgba(148,163,184,0.5)";
          ctx.fillText(codes[r][c], x + 16, y + 32);
        }
      }

      // 3 Demo Lines: Accept, Reject, Clipped
      // 1. Accepted inside 0000
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(gx + cw + 35, gy + ch + 85); ctx.lineTo(gx + cw + 145, gy + ch + 55); ctx.stroke();
      drawLabelBadge(ctx, gx + cw + 20, gy + ch + 100, "0000 & 0000 → Accept", "#4ade80");

      // 2. Rejected outside (top-right to right)
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(gx + 2 * cw + 30, gy + 50); ctx.lineTo(gx + 2 * cw + 150, gy + ch + 80); ctx.stroke();
      drawLabelBadge(ctx, gx + 2 * cw + 10, gy + 15, "(code1 & code2) != 0 → Reject", "#ef4444");

      // 3. Partially inside (clipped dynamically!)
      const p1 = [gx + 60, gy + 2 * ch + 60];
      const p2 = [gx + 2 * cw + 80, gy + 70];
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = "rgba(244, 114, 182, 0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
      ctx.restore();
      // Clipped middle segment inside window
      const clipProg = Math.min(1, (t * 0.6) % 1.4);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
      const ix1 = gx + cw, iy1 = p1[1] + ((p2[1] - p1[1]) * (ix1 - p1[0])) / (p2[0] - p1[0]);
      const iy2 = gy + ch, ix2 = p1[0] + ((p2[0] - p1[0]) * (iy2 - p1[1])) / (p2[1] - p1[1]);
      ctx.beginPath();
      ctx.moveTo(ix1, iy1);
      ctx.lineTo(ix1 + (ix2 - ix1) * clipProg, iy1 + (iy2 - iy1) * clipProg);
      ctx.stroke();

      // Right card
      roundRect(ctx, 700, 145, 510, 410, 16);
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
      ctx.strokeStyle = "#38bdf8"; ctx.stroke();
      ctx.font = "700 19px 'Inter', sans-serif"; ctx.fillStyle = "#7dd3fc";
      ctx.fillText("Cohen-Sutherland Outcode (TBRL)", 730, 190);
      ctx.font = "500 15px 'Inter', sans-serif"; ctx.fillStyle = "#e2e8f0";
      [
        "• Bit 4 (T): y > ymax   |  Bit 3 (B): y < ymin",
        "• Bit 2 (R): x > xmax   |  Bit 1 (L): x < xmin",
        "",
        "1. Trivial Accept:  out1 == 0000 && out2 == 0000",
        "2. Trivial Reject:  (out1 & out2) != 0000",
        "3. Clipping Case:  Compute boundary intersection",
        "   y = y1 + m(x_edge - x1)",
      ].forEach((s, i) => ctx.fillText(s, 730, 240 + i * 38));
    } else {
      // Cyrus-Beck Arbitrary Convex Polygon Clipping
      const poly = [[190, 220], [520, 160], [630, 390], [450, 580], [160, 480]];
      ctx.save();
      ctx.beginPath();
      poly.forEach((p, idx) => idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
      ctx.closePath();
      ctx.fillStyle = "rgba(168, 85, 247, 0.14)"; ctx.fill();
      ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 3; ctx.stroke();
      ctx.restore();

      // Draw Inward Normals N_i on edges
      for (let i = 0; i < poly.length; i++) {
        const A = poly[i], B = poly[(i + 1) % poly.length];
        const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2;
        const ex = B[0] - A[0], ey = B[1] - A[1];
        const len = Math.hypot(ex, ey);
        // CW polygon in screen coords -> inward normal is (-ey, ex)
        const nx = -ey / len, ny = ex / len;
        drawArrow(ctx, mx, my, mx + nx * 48, my + ny * 48, "#facc15", 2.2, 8);
      }

      // Parametric line P(t) = P0 + t(P1 - P0)
      const P0 = [110, 530], P1 = [650, 210];
      ctx.save();
      ctx.setLineDash([6, 6]); ctx.strokeStyle = "rgba(239, 68, 68, 0.55)"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(P0[0], P0[1]); ctx.lineTo(P1[0], P1[1]); ctx.stroke();
      ctx.restore();

      // Clipped tE..tL portion
      const tE = 0.12, tL = 0.85;
      const sx = P0[0] + (P1[0] - P0[0]) * tE, sy = P0[1] + (P1[1] - P0[1]) * tE;
      const ex = P0[0] + (P1[0] - P0[0]) * tL, ey = P0[1] + (P1[1] - P0[1]) * tL;
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();

      drawLabelBadge(ctx, sx - 20, sy + 14, "Entering tE", "#4ade80");
      drawLabelBadge(ctx, ex - 20, ey - 38, "Leaving tL", "#4ade80");

      roundRect(ctx, 700, 155, 510, 395, 16);
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
      ctx.strokeStyle = "#a855f7"; ctx.stroke();
      ctx.font = "700 19px 'Inter', sans-serif"; ctx.fillStyle = "#e9d5ff";
      ctx.fillText("Cyrus-Beck Parametric Clipping", 730, 200);
      ctx.font = "500 15px 'Inter', sans-serif"; ctx.fillStyle = "#e2e8f0";
      [
        "• Works on ANY Convex Polygon window!",
        "• Line: P(t) = P₀ + t·(P₁ - P₀),  0 ≤ t ≤ 1",
        "• Yellow arrows = Inward Normals Nᵢ",
        "• tᵢ = [Nᵢ · (P₀ - P_Ei)] / (-Nᵢ · D)",
        "• Keep largest Entering tE and smallest",
        "  Leaving tL → Visible if tE ≤ tL.",
      ].forEach((s, i) => ctx.fillText(s, 730, 250 + i * 42));
    }
  };

  // Q5(b): 2D Geometrical Transforms
  SCENES.q5b = function (ctx, t, segIdx, segP, lab) {
    const ox = 360, oy = 390;
    // Axes
    ctx.save();
    ctx.strokeStyle = "rgba(148,163,184,0.35)"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(75, oy); ctx.lineTo(660, oy); ctx.moveTo(ox, 120); ctx.lineTo(ox, 635); ctx.stroke();
    ctx.restore();

    // Base 2D Rocket/House points in centered local coordinates
    const base = [[0, -65], [48, -20], [48, 45], [-48, 45], [-48, -20]];
    const mode = segIdx === 0 ? Math.floor((t * 0.45) % 4) : segIdx === 1 ? Math.floor(segP * 2) : 2 + Math.floor(segP * 2);

    const k = 0.5 + 0.5 * Math.sin(t * 2.1);
    let tx = 0, ty = 0, sx = 1, sy = 1, ang = 0, label = "", matRows = [];

    if (mode === 0) {
      tx = 120 * k; ty = -95 * k;
      label = "1. Translation: x' = x + tx,  y' = y + ty";
      matRows = [[1, 0, Math.round(tx)], [0, 1, Math.round(-ty)], [0, 0, 1]];
    } else if (mode === 1) {
      sx = 0.7 + 1.1 * k; sy = 0.7 + 0.8 * k;
      label = "2. Scaling: x' = x · sx,  y' = y · sy";
      matRows = [[sx.toFixed(1), 0, 0], [0, sy.toFixed(1), 0], [0, 0, 1]];
    } else if (mode === 2) {
      ang = -k * Math.PI * 0.75;
      const deg = Math.round((-ang * 180) / Math.PI);
      label = `3. Rotation (θ = ${deg}°): Counterclockwise`;
      matRows = [["cosθ", "-sinθ", 0], ["sinθ", "cosθ", 0], [0, 0, 1]];
    } else {
      // Reflection about X-axis (y' = -y)
      sy = -1; tx = 110; ty = -90;
      label = "4. Reflection about X-Axis: (x, y) → (x, -y)";
      matRows = [[1, 0, 0], [0, -1, 0], [0, 0, 1]];
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(90, oy); ctx.lineTo(640, oy); ctx.stroke();
    }

    const drawPoly = (pts, stroke, fill) => {
      ctx.save();
      ctx.beginPath();
      pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
      ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
      ctx.strokeStyle = stroke; ctx.lineWidth = 2.8; ctx.stroke();
      ctx.restore();
    };

    const origScreen = base.map(([x, y]) => [ox + (mode === 3 ? x + 110 : x), oy + (mode === 3 ? y - 90 : y)]);
    drawPoly(origScreen, "rgba(148,163,184,0.5)", "rgba(148,163,184,0.1)");

    const xformed = base.map(([x, y]) => {
      let px = x * sx, py = y * sy;
      const rx = px * Math.cos(ang) - py * Math.sin(ang);
      const ry = px * Math.sin(ang) + py * Math.cos(ang);
      return [ox + rx + tx, oy + ry + (mode === 3 ? 90 : ty)];
    });
    drawPoly(xformed, "#38bdf8", "rgba(56, 189, 248, 0.3)");

    drawLabelBadge(ctx, 110, 120, label, "#4ade80");
    drawMatrix(ctx, 760, 210, "3×3 Homogeneous Matrix", matRows, "#38bdf8");
    drawLabelBadge(ctx, 760, 380, "P' = M · P  (Column Vector)", "#a855f7");
  };

  // Q6(a): Bezier & B-Spline Surfaces
  SCENES.q6a = function (ctx, t, segIdx, segP, lab) {
    const isBSpline = segIdx >= 2;
    const cx = 420, cy = 370;
    const rotY = t * 0.45 + lab.yaw;
    const rotX = 0.55 + lab.pitch;

    // Generate 4x4 3D Control Net
    const ctrl = [];
    const bump = isBSpline ? Math.sin(t * 2.5) * 1.15 : Math.sin(t * 2) * 0.9;
    for (let i = 0; i < 4; i++) {
      const row = [];
      for (let j = 0; j < 4; j++) {
        const x = (i - 1.5) * 0.85;
        const z = (j - 1.5) * 0.85;
        let y = 0;
        if (i === 1 && j === 2) y = bump;
        else if (!isBSpline && (i === 1 || i === 2) && (j === 1 || j === 2)) y = bump * 0.45;
        else y = Math.cos(i + j) * 0.25;
        row.push([x, y, z]);
      }
      ctrl.push(row);
    }

    const bernstein = (i, u) => {
      const c = [1, 3, 3, 1][i];
      return c * Math.pow(u, i) * Math.pow(1 - u, 3 - i);
    };

    const evalSurf = (u, v) => {
      let sx = 0, sy = 0, sz = 0;
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          const w = isBSpline
            ? Math.exp(-Math.pow((u * 3 - i) * 1.1, 2) - Math.pow((v * 3 - j) * 1.1, 2))
            : bernstein(i, u) * bernstein(j, v);
          sx += ctrl[i][j][0] * w;
          sy += ctrl[i][j][1] * w;
          sz += ctrl[i][j][2] * w;
        }
      }
      if (isBSpline) {
        // Normalize local weights for smooth B-spline display
        let wSum = 0;
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
          wSum += Math.exp(-Math.pow((u * 3 - i) * 1.1, 2) - Math.pow((v * 3 - j) * 1.1, 2));
        }
        return [sx / wSum, sy / wSum, sz / wSum];
      }
      return [sx, sy, sz];
    };

    const steps = 14;
    const verts = [], faces = [];
    for (let r = 0; r <= steps; r++) {
      for (let c = 0; c <= steps; c++) {
        verts.push(evalSurf(r / steps, c / steps));
      }
    }
    const stride = steps + 1;
    for (let r = 0; r < steps; r++) {
      for (let c = 0; c < steps; c++) {
        const a = r * stride + c, b = a + stride, d = a + 1, e = b + 1;
        faces.push([a, d, e, b]);
      }
    }

    renderMesh3D(ctx, { verts, faces }, {
      cx, cy, fov: 490, camDist: 5.0, rx: rotX, ry: rotY, scale: 1.0,
      baseColor: isBSpline ? [52, 211, 153] : [56, 189, 248], backfaceCull: false,
    });

    // Draw Control Cage & Highlighted Control Point (1, 2)
    const xform = (p) => {
      let q = V3.rotX(p, rotX);
      q = V3.rotY(q, rotY);
      return project3D(q, cx, cy, 490, 5.0);
    };
    ctx.save();
    ctx.strokeStyle = "rgba(250, 204, 21, 0.45)"; ctx.lineWidth = 1.2;
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        const p = xform(ctrl[i][j]);
        if (i < 3) { const p2 = xform(ctrl[i + 1][j]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); }
        if (j < 3) { const p2 = xform(ctrl[i][j + 1]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); }
        ctx.fillStyle = (i === 1 && j === 2) ? "#f472b6" : "#facc15";
        ctx.beginPath(); ctx.arc(p[0], p[1], (i === 1 && j === 2) ? 7 : 4, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();

    roundRect(ctx, 770, 155, 440, 390, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = isBSpline ? "#34d399" : "#38bdf8"; ctx.stroke();
    ctx.font = "700 20px 'Inter', sans-serif";
    ctx.fillStyle = isBSpline ? "#6ee7b7" : "#7dd3fc";
    ctx.fillText(isBSpline ? "B-Spline Surface (Local Control)" : "Bezier Surface (Global Control)", 798, 200);
    ctx.font = "500 15px 'Inter', sans-serif"; ctx.fillStyle = "#e2e8f0";
    const lines = isBSpline ? [
      "• Uses B-Spline Basis N_{i,k}(u) & Knot Vectors",
      "• Pink Control Point moves ONLY nearby region",
      "  (Local Control!)",
      "• Degree is independent of # control points",
      "• High C² Continuity for complex CAD models",
    ] : [
      "• Tensor Product of Bernstein Polynomials:",
      "  P(u,v) = Σ Σ P_{i,j} · B_{i,n}(u) · B_{j,m}(v)",
      "• Moving 1 control point warps ENTIRE surface",
      "  (Global Control!)",
      "• Strictly inside Convex Hull of control cage",
    ];
    lines.forEach((l, idx) => ctx.fillText(l, 798, 255 + idx * 42));
  };

  // Q6(b): Polygon Rendering Methods (Flat vs Gouraud vs Phong)
  SCENES.q6b = function (ctx, t, segIdx, segP, lab) {
    const lightDir = V3.norm([Math.cos(t * 0.9), 0.7, Math.sin(t * 0.9) + 0.8]);
    const panels = [
      { title: "1. Constant (Flat)", sub: "1 Normal per Face (Faceted)", cx: 230, flat: true, spec: 0.0, mesh: lowSphere, col: [56, 189, 248] },
      { title: "2. Gouraud Shading", sub: "Vertex Intensity Interp.", cx: 640, flat: false, spec: 0.08, mesh: smoothSphere, col: [168, 85, 247] },
      { title: "3. Phong Shading", sub: "Per-Pixel Normal + Specular", cx: 1050, flat: false, spec: 0.85, mesh: smoothSphere, col: [244, 114, 182] },
    ];

    panels.forEach((p, idx) => {
      const active = (segIdx === 1 && idx <= 1) || (segIdx === 2 && idx === 2);
      roundRect(ctx, p.cx - 175, 130, 350, 460, 16);
      ctx.fillStyle = "rgba(15, 23, 42, 0.8)"; ctx.fill();
      ctx.strokeStyle = active ? "#facc15" : `rgb(${p.col.join(",")})`;
      ctx.lineWidth = active ? 3 : 1.5; ctx.stroke();

      renderMesh3D(ctx, p.mesh, {
        cx: p.cx, cy: 345, fov: 440, camDist: 4.4,
        rx: 0.25, ry: t * 0.5 + lab.yaw, scale: 1.25,
        baseColor: p.col, flat: p.flat, specular: p.spec, shininess: 36, lightDir, showShadow: true,
      });

      ctx.font = "700 19px 'Inter', sans-serif"; ctx.fillStyle = "#f8fafc"; ctx.textAlign = "center";
      ctx.fillText(p.title, p.cx, 175);
      ctx.font = "500 14px 'Inter', sans-serif"; ctx.fillStyle = "#94a3b8";
      ctx.fillText(p.sub, p.cx, 555);
      ctx.textAlign = "left";
    });
  };

  // Q7(a): Bezier Curve & Relation with Control Points (12 Marks!)
  SCENES.q7a = function (ctx, t, segIdx, segP, lab) {
    // Interactive / animated de Casteljau Cubic Bezier on left + Bernstein Graph on right
    const pts = [
      [140, 490],
      [230, 175 + Math.sin(t * 1.2) * 35],
      [560, 185 + Math.cos(t * 1.1) * 35],
      [670, 480],
    ];

    // Convex Hull shading
    ctx.save();
    ctx.beginPath();
    pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
    ctx.closePath();
    ctx.fillStyle = "rgba(56, 189, 248, 0.08)"; ctx.fill();
    ctx.strokeStyle = "rgba(148,163,184,0.4)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();

    const lerp = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    const uCur = (t * 0.28) % 1;

    // Draw full Bezier curve
    ctx.save();
    ctx.strokeStyle = "#38bdf8"; ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 12; ctx.lineWidth = 4.5;
    ctx.beginPath();
    for (let u = 0; u <= 1.001; u += 0.015) {
      const q0 = lerp(pts[0], pts[1], u), q1 = lerp(pts[1], pts[2], u), q2 = lerp(pts[2], pts[3], u);
      const r0 = lerp(q0, q1, u), r1 = lerp(q1, q2, u);
      const s = lerp(r0, r1, u);
      if (u === 0) ctx.moveTo(s[0], s[1]); else ctx.lineTo(s[0], s[1]);
    }
    ctx.stroke();
    ctx.restore();

    // de Casteljau tangent segments at uCur
    const q0 = lerp(pts[0], pts[1], uCur), q1 = lerp(pts[1], pts[2], uCur), q2 = lerp(pts[2], pts[3], uCur);
    const r0 = lerp(q0, q1, uCur), r1 = lerp(q1, q2, uCur);
    const s = lerp(r0, r1, uCur);
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(r0[0], r0[1]); ctx.lineTo(r1[0], r1[1]); ctx.stroke();
    ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(s[0], s[1], 7, 0, Math.PI * 2); ctx.fill();

    // Control Points
    pts.forEach((p, i) => {
      ctx.fillStyle = (i === 0 || i === 3) ? "#4ade80" : "#facc15";
      ctx.beginPath(); ctx.arc(p[0], p[1], 8, 0, Math.PI * 2); ctx.fill();
      drawLabelBadge(ctx, p[0] - 20, p[1] + 12, `P${i}`, "#f8fafc");
    });
    drawLabelBadge(ctx, 130, 565, `N = 4 Control Points → Degree n = N - 1 = 3 (Cubic) • Convex Hull Property`, "#38bdf8");

    // Right: Bernstein Polynomials Graph
    const gx = 760, gy = 160, gw = 440, gh = 220;
    roundRect(ctx, gx - 20, gy - 35, gw + 40, gh + 250, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#a855f7"; ctx.stroke();
    ctx.font = "700 17px 'Inter', sans-serif"; ctx.fillStyle = "#e9d5ff";
    ctx.fillText("Bernstein Blending Weights B_{i,3}(t)", gx, gy - 5);

    ctx.strokeStyle = "rgba(148,163,184,0.4)";
    ctx.strokeRect(gx, gy + 20, gw, gh);
    const colors = ["#ef4444", "#facc15", "#4ade80", "#38bdf8"];
    for (let i = 0; i < 4; i++) {
      const c = [1, 3, 3, 1][i];
      ctx.strokeStyle = colors[i]; ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 0; x <= 1.001; x += 0.02) {
        const y = c * Math.pow(x, i) * Math.pow(1 - x, 3 - i);
        const px = gx + x * gw, py = gy + 20 + gh - y * gh;
        if (x === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    // Current t cursor
    ctx.strokeStyle = "#ffffff"; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(gx + uCur * gw, gy + 20); ctx.lineTo(gx + uCur * gw, gy + 20 + gh); ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = "500 14px 'Inter', sans-serif"; ctx.fillStyle = "#cbd5e1";
    [
      "• Touches P₀ (t=0) and P₃ (t=1)",
      "• Tangent at P₀ along (P₁ - P₀)",
      "• More Control Points = Higher Degree",
      "  (N points → polynomial degree N-1)",
    ].forEach((ln, idx) => ctx.fillText(ln, gx, gy + 275 + idx * 30));
  };

  // Q7(b): Basic Illumination Models
  SCENES.q7b = function (ctx, t, segIdx, segP, lab) {
    const lx = 220 + Math.cos(t * 0.9) * 55;
    const ly = 185 + Math.sin(t * 0.9) * 35;
    drawLightBulb(ctx, lx, ly, 1 + 0.12 * Math.sin(t * 4));
    drawLabelBadge(ctx, lx - 48, ly - 52, "Light Source", "#fde047");

    // 3D Glossy Sphere
    const scx = 460, scy = 430;
    const lightDir = V3.norm([(lx - scx) / 300, (scy - ly) / 300, 0.7]);
    renderMesh3D(ctx, smoothSphere, {
      cx: scx, cy: scy, fov: 460, camDist: 4.5,
      rx: 0.2, ry: t * 0.3, scale: 1.45,
      baseColor: [56, 189, 248], specular: 0.9, shininess: 40, lightDir, showShadow: true,
    });

    // Eye / Viewer on right
    drawVirtualCamera(ctx, 735, 225, Math.PI * 0.82, "Eye (View V)");

    // Vectors N, L, R, V from sphere surface point + Flying Light Photons!
    const surf = [scx, scy - 105];
    for (let i = 0; i < 3; i++) {
      const u = (t * 0.9 + i * 0.33) % 1;
      // Photon traveling Light -> Surface -> Reflected R
      if (u < 0.5) {
        const k = u * 2;
        const px = lx + (surf[0] - lx) * k, py = ly + (surf[1] - ly) * k;
        ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
      } else {
        const k = (u - 0.5) * 2;
        const px = surf[0] + 155 * k, py = surf[1] - 90 * k;
        ctx.fillStyle = "#f472b6"; ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawArrow(ctx, surf[0], surf[1], surf[0], surf[1] - 115, "#4ade80", 3, 9);
    drawLabelBadge(ctx, surf[0] - 25, surf[1] - 148, "Normal N", "#4ade80");

    drawArrow(ctx, surf[0], surf[1], lx + 14, ly + 18, "#fde047", 3, 9);
    drawLabelBadge(ctx, (surf[0] + lx) / 2 - 20, (surf[1] + ly) / 2 - 25, "L", "#fde047");

    drawArrow(ctx, surf[0], surf[1], 710, 235, "#38bdf8", 3, 9);
    drawLabelBadge(ctx, 610, 290, "View V", "#38bdf8");

    drawArrow(ctx, surf[0], surf[1], surf[0] + 155, surf[1] - 90, "#f472b6", 3, 9);
    drawLabelBadge(ctx, surf[0] + 145, surf[1] - 115, "Reflected R", "#f472b6");

    // Formula Card on Right
    roundRect(ctx, 815, 165, 410, 415, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.86)"; ctx.fill();
    ctx.strokeStyle = "#fde047"; ctx.stroke();
    ctx.font = "700 19px 'Inter', sans-serif"; ctx.fillStyle = "#fde047";
    ctx.fillText("Phong Illumination Components", 845, 210);
    ctx.font = "600 15px 'Inter', sans-serif";
    const items = [
      { t: "1. Ambient:  I_a · k_a", d: "Uniform background glow", c: "#94a3b8" },
      { t: "2. Diffuse:  I_l · k_d · (N · L)", d: "Lambert matte shading", c: "#4ade80" },
      { t: "3. Specular: I_l · k_s · (R · V)^n", d: "Glossy shiny highlight", c: "#f472b6" },
    ];
    items.forEach((it, idx) => {
      ctx.fillStyle = it.c; ctx.fillText(it.t, 845, 265 + idx * 90);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "500 14px 'Inter', sans-serif";
      ctx.fillText(it.d, 865, 292 + idx * 90);
      ctx.font = "600 15px 'Inter', sans-serif";
    });
  };

  // Q8(a): 3D Translation, Scaling & Rotation with Example
  SCENES.q8a = function (ctx, t, segIdx, segP, lab) {
    const cx = 365, cy = 385;
    // Draw 3D XYZ Axes
    const origin = [0, 0, 0];
    const axPts = [[2.2, 0, 0, "X", "#ef4444"], [0, 2.2, 0, "Y", "#4ade80"], [0, 0, 2.2, "Z", "#38bdf8"]];
    const camRx = 0.38, camRy = -0.55 + lab.yaw;
    const xformPt = (p) => {
      let q = V3.rotY(p, camRy);
      q = V3.rotX(q, camRx);
      return project3D(q, cx, cy, 460, 6.2);
    };
    const o2 = xformPt(origin);
    axPts.forEach(([x, y, z, lbl, col]) => {
      const p2 = xformPt([x, y, z]);
      drawArrow(ctx, o2[0], o2[1], p2[0], p2[1], col, 2.5, 9);
      drawLabelBadge(ctx, p2[0] + 6, p2[1] - 12, lbl, col);
    });

    const k = 0.5 + 0.5 * Math.sin(t * 1.8);
    let tr = [0, 0, 0], sc = 0.8, rx = 0, ry = 0, rz = 0, matTitle = "", mat = [], exText = "";
    if (segIdx === 0 || (segIdx === 1 && segP < 0.5)) {
      tr = [1.1 * k, 0.8 * k, 0.4 * k];
      matTitle = "3D Translation Matrix T";
      mat = [[1, 0, 0, "tx"], [0, 1, 0, "ty"], [0, 0, 1, "tz"], [0, 0, 0, 1]];
      exText = "Example: P(1,2,1) + (2,3,1) = P'(3,5,2)";
    } else if (segIdx === 1) {
      sc = 0.65 + 0.7 * k;
      matTitle = "3D Scaling Matrix S";
      mat = [["sx", 0, 0, 0], [0, "sy", 0, 0], [0, 0, "sz", 0], [0, 0, 0, 1]];
      exText = "Example: P(1,2,1) × (2,1.5,2) = P'(2,3,2)";
    } else {
      rz = t * 1.2;
      matTitle = "3D Z-Axis Rotation R_z(θ)";
      mat = [["cosθ", "-sinθ", 0, 0], ["sinθ", "cosθ", 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
      exText = "Example: Rotate (1,0,1) by 90° about Z → (0,1,1)";
    }

    // Ghost cube
    renderMesh3D(ctx, cubeMesh, { cx, cy, fov: 460, camDist: 6.2, rx: camRx, ry: camRy, scale: 0.8, wireframe: true, wireColor: "rgba(148,163,184,0.35)" });
    // Transformed 3D cube
    renderMesh3D(ctx, cubeMesh, {
      cx, cy, fov: 460, camDist: 6.2,
      rx: camRx + rx, ry: camRy + ry, rz, scale: sc, translate: tr,
      baseColor: [56, 189, 248],
    });

    drawMatrix(ctx, 735, 185, matTitle, mat, "#38bdf8");
    drawLabelBadge(ctx, 735, 375, exText, "#4ade80");
    drawLabelBadge(ctx, 735, 430, "All 3D Transforms use 4×4 Homogeneous Matrices", "#a855f7");
  };

  // Q8(b): Shear & Composite Transformation
  SCENES.q8b = function (ctx, t, segIdx, segP, lab) {
    if (segIdx <= 1) {
      // 3D Cube Shearing Live
      const shx = 0.55 * (0.5 + 0.5 * Math.sin(t * 2));
      const baseCube = makeCubeMesh(1.3, 1.3, 1.3);
      const sheared = {
        verts: baseCube.verts.map(([x, y, z]) => [x + shx * y, y, z + 0.35 * shx * y]),
        faces: baseCube.faces,
      };
      renderMesh3D(ctx, baseCube, { cx: 350, cy: 375, fov: 460, camDist: 5.2, rx: 0.35, ry: -0.5 + lab.yaw, wireframe: true, wireColor: "rgba(148,163,184,0.4)" });
      renderMesh3D(ctx, sheared, { cx: 350, cy: 375, fov: 460, camDist: 5.2, rx: 0.35, ry: -0.5 + lab.yaw, baseColor: [244, 114, 182] });
      drawLabelBadge(ctx, 165, 560, `3D Shear Deformation: x' = x + sh_x · y  (sh_x = ${shx.toFixed(2)})`, "#f472b6");

      drawMatrix(ctx, 735, 195, "3D Z-Shear Matrix SH_z", [
        [1, 0, "sh_xz", 0],
        [0, 1, "sh_yz", 0],
        [0, 0, 1, 0],
        [0, 0, 0, 1],
      ], "#f472b6");
      drawLabelBadge(ctx, 735, 385, "Slants shape like pushing a deck of cards!", "#facc15");
    } else {
      // Composite 3D Transformation Pipeline
      const steps = ["1. T(-xf,-yf,-zf)", "2. S(sx,sy,sz)", "3. T(xf,yf,zf)"];
      const act = Math.floor((t * 0.9) % 3);
      steps.forEach((s, i) => {
        roundRect(ctx, 100 + i * 360, 120, 300, 62, 12);
        ctx.fillStyle = i === act ? "rgba(52, 211, 153, 0.25)" : "rgba(15, 23, 42, 0.8)";
        ctx.fill();
        ctx.strokeStyle = i === act ? "#4ade80" : "#475569"; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = "700 16px 'Inter', sans-serif"; ctx.fillStyle = "#f8fafc";
        ctx.fillText(s, 130 + i * 360, 156);
        if (i < 2) drawArrow(ctx, 408 + i * 360, 151, 452 + i * 360, 151, "#38bdf8", 3, 9);
      });

      const sc = act === 1 ? 1.3 : act === 2 ? 1.3 : 0.85;
      const tr = act === 0 ? [0, 0, 0] : [0.5, 0.2, 0];
      renderMesh3D(ctx, houseMesh, {
        cx: 410, cy: 405, fov: 460, camDist: 5.4, rx: 0.35, ry: t * 0.7 + lab.yaw,
        scale: sc, translate: tr, baseColor: [52, 211, 153],
      });
      drawLabelBadge(ctx, 680, 330, "Combined Matrix: M = M₃ · M₂ · M₁", "#38bdf8");
      drawLabelBadge(ctx, 680, 385, "Single Pass Transformation for Millions of Vertices!", "#4ade80");
    }
  };

  // Q9: 3-D Viewing Masterclass (16 Marks!)
  SCENES.q9 = function (ctx, t, segIdx, segP, lab) {
    if (segIdx === 0) {
      // Camera & 3D World Scene
      drawVirtualCamera(ctx, 185, 375, 0, "Virtual Camera (VRP)");
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.35)"; ctx.setLineDash([6, 6]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(215, 375); ctx.lineTo(750, 175); ctx.moveTo(215, 375); ctx.lineTo(750, 575); ctx.stroke();
      ctx.restore();
      renderMesh3D(ctx, houseMesh, { cx: 560, cy: 380, fov: 460, camDist: 5.2, rx: 0.32, ry: t * 0.7 + lab.yaw, scale: 1.1, baseColor: [56, 189, 248] });
      drawMonitor(ctx, 815, 185, 390, 290, "2D Photograph on Screen", (sx, sy, sw, sh) => {
        renderMesh3D(ctx, houseMesh, { cx: sx + sw / 2, cy: sy + sh / 2 + 12, fov: 360, camDist: 4.8, rx: 0.32, ry: t * 0.7 + lab.yaw, scale: 0.95, baseColor: [74, 222, 128] });
      });
    } else if (segIdx === 1) {
      // UVN Viewing Coordinate System
      const cx = 400, cy = 395;
      drawVirtualCamera(ctx, cx, cy, -0.25, "VRP (View Ref Point)");
      drawArrow(ctx, cx, cy, cx + 185, cy - 50, "#38bdf8", 3.5, 10);
      drawLabelBadge(ctx, cx + 190, cy - 68, "n = N / |N|  (View Plane Normal)", "#38bdf8");
      drawArrow(ctx, cx, cy, cx - 45, cy - 180, "#4ade80", 3.5, 10);
      drawLabelBadge(ctx, cx - 75, cy - 215, "v = n × u  (View-Up)", "#4ade80");
      drawArrow(ctx, cx, cy, cx + 135, cy + 125, "#facc15", 3.5, 10);
      drawLabelBadge(ctx, cx + 140, cy + 115, "u = (V × n) / |V × n|", "#facc15");

      drawMatrix(ctx, 795, 195, "WC → VC Rotation R", [
        ["u_x", "u_y", "u_z", 0],
        ["v_x", "v_y", "v_z", 0],
        ["n_x", "n_y", "n_z", 0],
        [0, 0, 0, 1],
      ], "#a855f7");
      drawLabelBadge(ctx, 795, 385, "M_{WC,VC} = R · T(-VRP)", "#38bdf8");
    } else if (segIdx === 2) {
      // Parallel vs Perspective Projection
      roundRect(ctx, 70, 140, 550, 440, 16);
      ctx.fillStyle = "rgba(15, 23, 42, 0.82)"; ctx.fill();
      ctx.strokeStyle = "#38bdf8"; ctx.stroke();
      ctx.font = "700 18px 'Inter', sans-serif"; ctx.fillStyle = "#7dd3fc";
      ctx.fillText("1. Parallel Projection (Orthographic / Oblique)", 100, 180);
      for (let y = 260; y <= 460; y += 50) drawArrow(ctx, 130, y, 310, y, "#38bdf8", 2, 7);
      renderMesh3D(ctx, cubeMesh, { cx: 430, cy: 365, fov: 9000, camDist: 100, rx: 0.4, ry: t * 0.6, scale: 1.0, baseColor: [56, 189, 248] });
      drawLabelBadge(ctx, 140, 530, "Parallel Rays • Preserves True Measurements", "#38bdf8");

      roundRect(ctx, 660, 140, 550, 440, 16);
      ctx.fillStyle = "rgba(15, 23, 42, 0.82)"; ctx.fill();
      ctx.strokeStyle = "#f472b6"; ctx.stroke();
      ctx.font = "700 18px 'Inter', sans-serif"; ctx.fillStyle = "#f472b6";
      ctx.fillText("2. Perspective Projection (x' = x·d/z, y' = y·d/z)", 690, 180);
      [250, 350, 450].forEach((y) => drawArrow(ctx, 715, 365, 920, y, "#f472b6", 2, 7));
      drawLabelBadge(ctx, 685, 395, "PRP", "#facc15");
      renderMesh3D(ctx, cubeMesh, { cx: 1045, cy: 365, fov: 360, camDist: 4.2, rx: 0.4, ry: t * 0.6, scale: 1.05, baseColor: [244, 114, 182] });
      drawLabelBadge(ctx, 735, 530, "Converging Rays • Distant Objects Look Smaller", "#f472b6");
    } else {
      // 6-Plane 3D Frustum Clipping + Numerical Example
      drawVirtualCamera(ctx, 135, 375, 0, "PRP (0,0,0)");
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(270, 265); ctx.lineTo(660, 155); ctx.lineTo(660, 595); ctx.lineTo(270, 485); ctx.closePath();
      ctx.fillStyle = "rgba(56, 189, 248, 0.14)"; ctx.fill();
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.stroke();
      ctx.restore();
      drawLabelBadge(ctx, 225, 505, "Near (z=5)", "#facc15");
      drawLabelBadge(ctx, 615, 608, "Far (z=50)", "#facc15");

      // Point A Inside & Point B Outside
      ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(465, 345, 9, 0, Math.PI * 2); ctx.fill();
      drawLabelBadge(ctx, 410, 305, "A(4,6,20) → x'=2, y'=3", "#4ade80");

      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(730, 325, 9, 0, Math.PI * 2); ctx.fill();
      drawLabelBadge(ctx, 680, 285, "B(10,5,80) CLIPPED!", "#ef4444");

      roundRect(ctx, 845, 165, 385, 385, 16);
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
      ctx.strokeStyle = "#4ade80"; ctx.stroke();
      ctx.font = "700 18px 'Inter', sans-serif"; ctx.fillStyle = "#6ee7b7";
      ctx.fillText("6-Bit 3D Outcode Clipping", 875, 210);
      ctx.font = "500 14px 'Inter', sans-serif"; ctx.fillStyle = "#e2e8f0";
      [
        "• 6 Planes: Left, Right, Bottom,",
        "  Top, Near, Far",
        "• View Plane distance d = 10",
        "• Point A (z=20 ∈ [5, 50]):",
        "  x_p = 4×(10/20) = 2",
        "  y_p = 6×(10/20) = 3",
        "• Point B (z=80 > Far 50):",
        "  Bit 6 = 1 → Rejected!",
      ].forEach((s, idx) => ctx.fillText(s, 875, 255 + idx * 36));
    }
  };
})(window);
