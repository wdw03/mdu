// Realistic 3D Shaded Mesh & Hardware Component Rendering Engine (1280x720 Studio Canvas)
(function (global) {
  const V3 = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    scale: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0],
    ],
    len: (a) => Math.hypot(a[0], a[1], a[2]),
    norm: (a) => {
      const l = Math.hypot(a[0], a[1], a[2]) || 1;
      return [a[0] / l, a[1] / l, a[2] / l];
    },
    rotX: (p, a) => {
      const c = Math.cos(a), s = Math.sin(a);
      return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c];
    },
    rotY: (p, a) => {
      const c = Math.cos(a), s = Math.sin(a);
      return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
    },
    rotZ: (p, a) => {
      const c = Math.cos(a), s = Math.sin(a);
      return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]];
    },
  };

  function project3D(p, cx, cy, fov = 560, camDist = 5.5) {
    const z = camDist - p[2];
    const factor = fov / Math.max(0.4, z);
    return [cx + p[0] * factor, cy - p[1] * factor, z, factor];
  }

  function renderMesh3D(ctx, mesh, opts) {
    const {
      cx = 640,
      cy = 360,
      fov = 560,
      camDist = 5.5,
      rx = 0.4,
      ry = 0.6,
      rz = 0,
      scale = 1,
      translate = [0, 0, 0],
      baseColor = [56, 189, 248],
      wireframe = false,
      wireColor = "rgba(186,230,253,0.45)",
      flat = false,
      specular = 0.45,
      shininess = 24,
      lightDir = V3.norm([0.55, 0.75, 0.8]),
      alpha = 1.0,
      backfaceCull = true,
    } = opts || {};

    const xform = (v) => {
      let p = [v[0] * scale, v[1] * scale, v[2] * scale];
      if (rx) p = V3.rotX(p, rx);
      if (ry) p = V3.rotY(p, ry);
      if (rz) p = V3.rotZ(p, rz);
      return [p[0] + translate[0], p[1] + translate[1], p[2] + translate[2]];
    };

    const tv = mesh.verts.map(xform);
    const facesToDraw = [];

    for (let i = 0; i < mesh.faces.length; i++) {
      const f = mesh.faces[i];
      const p0 = tv[f[0]], p1 = tv[f[1]], p2 = tv[f[2]];
      const e1 = V3.sub(p1, p0);
      const e2 = V3.sub(p2, p0);
      const n = V3.norm(V3.cross(e1, e2));

      // View vector toward camera at (0,0,camDist)
      let center = [0, 0, 0];
      for (const vi of f) {
        center[0] += tv[vi][0];
        center[1] += tv[vi][1];
        center[2] += tv[vi][2];
      }
      center = [center[0] / f.length, center[1] / f.length, center[2] / f.length];
      const viewDir = V3.norm(V3.sub([0, 0, camDist], center));

      if (backfaceCull && V3.dot(n, viewDir) <= -0.05) continue;

      const diff = Math.max(0, V3.dot(n, lightDir));
      const halfVec = V3.norm(V3.add(lightDir, viewDir));
      const spec = specular > 0 ? Math.pow(Math.max(0, V3.dot(n, halfVec)), shininess) * specular : 0;

      const amb = 0.22;
      const shade = amb + 0.78 * diff;
      const r = Math.min(255, Math.round(baseColor[0] * shade + 255 * spec));
      const g = Math.min(255, Math.round(baseColor[1] * shade + 255 * spec));
      const b = Math.min(255, Math.round(baseColor[2] * shade + 255 * spec));

      const pts2d = f.map((vi) => project3D(tv[vi], cx, cy, fov, camDist));
      const avgZ = pts2d.reduce((acc, q) => acc + q[2], 0) / pts2d.length;
      facesToDraw.push({ pts2d, avgZ, r, g, b });
    }

    facesToDraw.sort((a, b) => b.avgZ - a.avgZ);

    ctx.save();
    ctx.globalAlpha = alpha;
    for (const face of facesToDraw) {
      ctx.beginPath();
      ctx.moveTo(face.pts2d[0][0], face.pts2d[0][1]);
      for (let k = 1; k < face.pts2d.length; k++) {
        ctx.lineTo(face.pts2d[k][0], face.pts2d[k][1]);
      }
      ctx.closePath();
      if (!wireframe) {
        ctx.fillStyle = `rgb(${face.r},${face.g},${face.b})`;
        ctx.fill();
        ctx.strokeStyle = flat ? "rgba(15,23,42,0.55)" : `rgba(${face.r},${face.g},${face.b},0.65)`;
        ctx.lineWidth = flat ? 1.1 : 0.7;
        ctx.stroke();
      } else {
        ctx.strokeStyle = wireColor;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function makeCubeMesh(sx = 1, sy = 1, sz = 1) {
    const x = sx / 2, y = sy / 2, z = sz / 2;
    return {
      verts: [
        [-x, -y, -z], [x, -y, -z], [x, y, -z], [-x, y, -z],
        [-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z],
      ],
      faces: [
        [0, 3, 2, 1], // back
        [4, 5, 6, 7], // front
        [0, 1, 5, 4], // bottom
        [2, 3, 7, 6], // top
        [0, 4, 7, 3], // left
        [1, 2, 6, 5], // right
      ],
    };
  }

  function makeSphereMesh(rx = 1, ry = 1, rz = 1, latSteps = 14, lonSteps = 22) {
    const verts = [];
    const faces = [];
    for (let i = 0; i <= latSteps; i++) {
      const phi = (i / latSteps) * Math.PI;
      for (let j = 0; j <= lonSteps; j++) {
        const theta = (j / lonSteps) * Math.PI * 2;
        verts.push([
          rx * Math.sin(phi) * Math.cos(theta),
          ry * Math.cos(phi),
          rz * Math.sin(phi) * Math.sin(theta),
        ]);
      }
    }
    const stride = lonSteps + 1;
    for (let i = 0; i < latSteps; i++) {
      for (let j = 0; j < lonSteps; j++) {
        const a = i * stride + j;
        const b = a + stride;
        const c = b + 1;
        const d = a + 1;
        if (i > 0) faces.push([a, d, c]);
        if (i < latSteps - 1) faces.push([a, c, b]);
      }
    }
    return { verts, faces };
  }

  function makeTorusMesh(R = 1.0, r = 0.36, segU = 22, segV = 14) {
    const verts = [];
    const faces = [];
    for (let i = 0; i <= segU; i++) {
      const u = (i / segU) * Math.PI * 2;
      for (let j = 0; j <= segV; j++) {
        const v = (j / segV) * Math.PI * 2;
        const x = (R + r * Math.cos(v)) * Math.cos(u);
        const y = r * Math.sin(v);
        const z = (R + r * Math.cos(v)) * Math.sin(u);
        verts.push([x, y, z]);
      }
    }
    const stride = segV + 1;
    for (let i = 0; i < segU; i++) {
      for (let j = 0; j < segV; j++) {
        const a = i * stride + j;
        const b = a + stride;
        const c = b + 1;
        const d = a + 1;
        faces.push([a, b, c, d]);
      }
    }
    return { verts, faces };
  }

  function makeCylinderMesh(rTop = 0.7, rBot = 0.7, h = 1.8, segs = 20) {
    const verts = [];
    const faces = [];
    const hh = h / 2;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      verts.push([rBot * Math.cos(a), -hh, rBot * Math.sin(a)]);
    }
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      verts.push([rTop * Math.cos(a), hh, rTop * Math.sin(a)]);
    }
    const botCenter = verts.length;
    verts.push([0, -hh, 0]);
    const topCenter = verts.length;
    verts.push([0, hh, 0]);

    for (let i = 0; i < segs; i++) {
      const next = (i + 1) % segs;
      faces.push([i, next, segs + next, segs + i]);
      faces.push([botCenter, next, i]);
      if (rTop > 0.01) faces.push([topCenter, segs + i, segs + next]);
    }
    return { verts, faces };
  }

  function makeHouse3DMesh() {
    // 3D House with pitched roof
    return {
      verts: [
        [-0.8, -0.7, -0.6], [0.8, -0.7, -0.6], [0.8, 0.3, -0.6], [-0.8, 0.3, -0.6], // back wall 0..3
        [-0.8, -0.7, 0.6], [0.8, -0.7, 0.6], [0.8, 0.3, 0.6], [-0.8, 0.3, 0.6],     // front wall 4..7
        [0, 0.95, -0.6], [0, 0.95, 0.6], // roof ridge 8, 9
      ],
      faces: [
        [4, 5, 6, 7],       // front
        [0, 3, 2, 1],       // back
        [0, 4, 7, 3],       // left
        [1, 2, 6, 5],       // right
        [0, 1, 5, 4],       // floor
        [7, 6, 9],          // front gable
        [3, 8, 2],          // back gable
        [3, 7, 9, 8],       // left roof slope
        [2, 8, 9, 6],       // right roof slope
      ],
    };
  }

  // Background Studio Grid
  function drawStudioBg(ctx, w = 1280, h = 720, t = 0) {
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.42, 40, w * 0.5, h * 0.5, w * 0.75);
    grad.addColorStop(0, "#101b33");
    grad.addColorStop(0.55, "#090f1e");
    grad.addColorStop(1, "#050811");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle animated blueprint grid
    ctx.save();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.05)";
    ctx.lineWidth = 1;
    const step = 40;
    for (let x = 0; x <= w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r = 10) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawLabelBadge(ctx, x, y, text, color = "#38bdf8", bg = "rgba(15, 23, 42, 0.85)") {
    ctx.save();
    ctx.font = "600 14px 'Inter', 'Noto Sans Devanagari', sans-serif";
    const m = ctx.measureText(text);
    const padX = 11, padY = 6;
    const bw = m.width + padX * 2;
    const bh = 28;
    roundRect(ctx, x, y, bw, bh, 7);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = "#f1f5f9";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x + padX, y + bh / 2);
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color = "#38bdf8", width = 2.5, headLen = 10) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Realistic CRT Hardware Cross-Section
  function drawCRTCrossSection(ctx, x, y, w, h, t, opts = {}) {
    const {
      colorMode = false,
      beamTargetY = Math.sin(t * 2.5) * 0.72,
      highlightPart = -1,
    } = opts;

    ctx.save();
    const neckH = h * 0.34;
    const neckY = y + (h - neckH) / 2;
    const neckW = w * 0.42;
    const funnelEndX = x + w * 0.88;
    const screenX = x + w * 0.92;

    // Outer glass funnel silhouette
    const glassGrad = ctx.createLinearGradient(x, y, x, y + h);
    glassGrad.addColorStop(0, "rgba(148, 163, 184, 0.20)");
    glassGrad.addColorStop(0.5, "rgba(56, 189, 248, 0.08)");
    glassGrad.addColorStop(1, "rgba(148, 163, 184, 0.20)");

    ctx.beginPath();
    ctx.moveTo(x + 12, neckY);
    ctx.lineTo(x + neckW, neckY);
    ctx.quadraticCurveTo(x + neckW + 60, neckY, funnelEndX, y + 10);
    ctx.quadraticCurveTo(screenX + 26, y + h / 2, funnelEndX, y + h - 10);
    ctx.quadraticCurveTo(x + neckW + 60, neckY + neckH, x + neckW, neckY + neckH);
    ctx.lineTo(x + 12, neckY + neckH);
    ctx.closePath();
    ctx.fillStyle = glassGrad;
    ctx.fill();
    ctx.strokeStyle = "rgba(148, 163, 184, 0.65)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Phosphor screen coating on right inner wall
    ctx.beginPath();
    ctx.moveTo(funnelEndX - 2, y + 16);
    ctx.quadraticCurveTo(screenX + 18, y + h / 2, funnelEndX - 2, y + h - 16);
    ctx.strokeStyle = colorMode ? "#38bdf8" : "#4ade80";
    ctx.lineWidth = 6;
    ctx.stroke();

    // Shadow Mask if colorMode
    if (colorMode) {
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(funnelEndX - 24, y + 26);
      ctx.quadraticCurveTo(screenX - 4, y + h / 2, funnelEndX - 24, y + h - 26);
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }

    // 1. Heater & Cathode
    const cy = y + h / 2;
    const glow = 0.7 + 0.3 * Math.sin(t * 7);
    ctx.fillStyle = `rgba(251, 146, 60, ${glow})`;
    ctx.shadowColor = "#f97316";
    ctx.shadowBlur = 16;
    ctx.fillRect(x + 24, cy - 14, 24, 28);
    ctx.shadowBlur = 0;

    // Cathode cap
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(x + 48, cy - 18, 12, 36);

    // 2. Control Grid
    ctx.fillStyle = highlightPart === 1 ? "#facc15" : "#64748b";
    ctx.fillRect(x + 76, cy - 28, 10, 18);
    ctx.fillRect(x + 76, cy + 10, 10, 18);

    // 3. Focusing & Accelerating Anodes
    ctx.fillStyle = highlightPart === 2 ? "#38bdf8" : "#475569";
    ctx.fillRect(x + 106, cy - 32, 38, 12);
    ctx.fillRect(x + 106, cy + 20, 38, 12);
    ctx.fillStyle = "#334155";
    ctx.fillRect(x + 158, cy - 34, 34, 12);
    ctx.fillRect(x + 158, cy + 22, 34, 12);

    // 4. Vertical & Horizontal Deflection Plates / Coils
    ctx.fillStyle = "#d97706";
    roundRect(ctx, x + neckW - 35, neckY - 12, 65, 16, 4);
    ctx.fill();
    roundRect(ctx, x + neckW - 35, neckY + neckH - 4, 65, 16, 4);
    ctx.fill();

    // Inner deflection plates
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(x + 215, cy - 36, 46, 8);
    ctx.fillRect(x + 215, cy + 28, 46, 8);

    // Electron Beam(s)
    const hitY = cy + beamTargetY * (h * 0.40);
    const hitX = funnelEndX + 4 * (1 - Math.abs(beamTargetY));
    const deflX = x + 238;

    const drawBeam = (startY, col) => {
      ctx.save();
      ctx.strokeStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 60, startY);
      ctx.lineTo(deflX, startY);
      ctx.quadraticCurveTo(deflX + 55, startY, hitX, hitY);
      ctx.stroke();
      ctx.restore();
    };

    if (colorMode) {
      drawBeam(cy - 12, "#ef4444");
      drawBeam(cy, "#22c55e");
      drawBeam(cy + 12, "#3b82f6");
    } else {
      drawBeam(cy, "#38bdf8");
    }

    // Glowing phosphor spot on screen
    ctx.save();
    const spotCol = colorMode ? "#ffffff" : "#4ade80";
    ctx.fillStyle = spotCol;
    ctx.shadowColor = spotCol;
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.arc(hitX, hitY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Component Annotations
    ctx.font = "600 13px 'Inter', sans-serif";
    ctx.fillStyle = "#fdba74";
    ctx.fillText("Heater & Cathode", x + 10, neckY - 36);
    drawArrow(ctx, x + 46, neckY - 28, x + 46, cy - 20, "#fdba74", 1.5, 6);

    ctx.fillStyle = "#cbd5e1";
    ctx.fillText("Control Grid", x + 62, neckY + neckH + 34);
    drawArrow(ctx, x + 84, neckY + neckH + 20, x + 81, cy + 30, "#cbd5e1", 1.5, 6);

    ctx.fillStyle = "#7dd3fc";
    ctx.fillText("Focusing Anodes", x + 128, neckY - 36);
    drawArrow(ctx, x + 152, neckY - 28, x + 135, cy - 34, "#7dd3fc", 1.5, 6);

    ctx.fillStyle = "#fbbf24";
    ctx.fillText("Deflection Coils", x + neckW - 35, neckY + neckH + 34);

    ctx.fillStyle = colorMode ? "#fde047" : "#86efac";
    ctx.fillText(colorMode ? "Shadow Mask & RGB Phosphor" : "Phosphor Screen", screenX - 155, y - 6);
    ctx.restore();
  }

  // Realistic Monitor Bezel + Screen Callback
  function drawMonitor(ctx, x, y, w, h, title, drawScreenFn) {
    ctx.save();
    // Stand
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(x + w * 0.44, y + h, w * 0.12, 26);
    roundRect(ctx, x + w * 0.30, y + h + 24, w * 0.40, 10, 5);
    ctx.fill();

    // Outer metallic frame
    roundRect(ctx, x, y, w, h, 14);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Inner screen area
    const pad = 12;
    const sx = x + pad, sy = y + pad, sw = w - pad * 2, sh = h - pad * 2 - 14;
    ctx.save();
    roundRect(ctx, sx, sy, sw, sh, 6);
    ctx.clip();
    ctx.fillStyle = "#020617";
    ctx.fillRect(sx, sy, sw, sh);
    drawScreenFn(sx, sy, sw, sh);
    ctx.restore();

    // Power LED & label
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(x + w - 22, y + h - 11, 3.5, 0, Math.PI * 2);
    ctx.fill();
    if (title) {
      ctx.font = "600 13px 'Inter', sans-serif";
      ctx.fillStyle = "#94a3b8";
      ctx.fillText(title, x + 16, y + h - 7);
    }
    ctx.restore();
  }

  // Pixel Grid Helper
  function drawPixelGrid(ctx, gx, gy, cols, rows, cell, pixelFn) {
    ctx.save();
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const px = gx + c * cell;
        const py = gy + r * cell;
        const col = pixelFn(c, r);
        ctx.fillStyle = col || "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(px + 1, py + 1, cell - 2, cell - 2);
        ctx.strokeStyle = "rgba(100, 116, 139, 0.25)";
        ctx.lineWidth = 1;
        ctx.strokeRect(px, py, cell, cell);
      }
    }
    ctx.restore();
  }

  // Matrix Box Helper
  function drawMatrix(ctx, x, y, title, rows, accent = "#38bdf8") {
    ctx.save();
    const cellW = 58, cellH = 26;
    const nRows = rows.length, nCols = rows[0].length;
    const mw = nCols * cellW + 18, mh = nRows * cellH + 14;

    if (title) {
      ctx.font = "700 14px 'Inter', sans-serif";
      ctx.fillStyle = accent;
      ctx.fillText(title, x, y - 8);
    }

    roundRect(ctx, x, y, mw, mh, 8);
    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    ctx.fill();
    ctx.strokeStyle = "rgba(148,163,184,0.3)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Brackets
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 6); ctx.lineTo(x + 6, y + 6); ctx.lineTo(x + 6, y + mh - 6); ctx.lineTo(x + 12, y + mh - 6);
    ctx.moveTo(x + mw - 12, y + 6); ctx.lineTo(x + mw - 6, y + 6); ctx.lineTo(x + mw - 6, y + mh - 6); ctx.lineTo(x + mw - 12, y + mh - 6);
    ctx.stroke();

    ctx.font = "600 14px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#f8fafc";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let r = 0; r < nRows; r++) {
      for (let c = 0; c < nCols; c++) {
        ctx.fillText(String(rows[r][c]), x + 9 + c * cellW + cellW / 2, y + 7 + r * cellH + cellH / 2);
      }
    }
    ctx.restore();
  }

  // Virtual Camera Illustration
  function drawVirtualCamera(ctx, x, y, angle = 0, label = "Camera / Eye") {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    // Body
    roundRect(ctx, -28, -16, 42, 32, 6);
    ctx.fillStyle = "#334155";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.stroke();
    // Lens
    ctx.beginPath();
    ctx.moveTo(14, -10);
    ctx.lineTo(28, -16);
    ctx.lineTo(28, 16);
    ctx.lineTo(14, 10);
    ctx.closePath();
    ctx.fillStyle = "#0ea5e9";
    ctx.fill();
    ctx.strokeStyle = "#bae6fd";
    ctx.stroke();
    // Reels
    ctx.fillStyle = "#475569";
    ctx.beginPath(); ctx.arc(-16, -22, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(2, -22, 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    if (label) drawLabelBadge(ctx, x - 48, y + 26, label, "#38bdf8");
  }

  // Light Bulb
  function drawLightBulb(ctx, x, y, pulse = 1) {
    ctx.save();
    const g = ctx.createRadialGradient(x, y, 4, x, y, 42 * pulse);
    g.addColorStop(0, "rgba(254, 240, 138, 0.95)");
    g.addColorStop(0.5, "rgba(250, 204, 21, 0.35)");
    g.addColorStop(1, "rgba(250, 204, 21, 0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, 42 * pulse, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#fde047";
    ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#64748b";
    ctx.fillRect(x - 6, y + 12, 12, 8);
    ctx.restore();
  }

  // Top Header Overlay inside Video Frame
  function drawVideoHud(ctx, q, segIdx, segProgress, t) {
    const seg = q.segments[segIdx] || q.segments[0];
    ctx.save();
    // Subtle top bar
    const g = ctx.createLinearGradient(0, 0, 0, 74);
    g.addColorStop(0, "rgba(2, 6, 23, 0.88)");
    g.addColorStop(1, "rgba(2, 6, 23, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1280, 74);

    // Code Pill
    roundRect(ctx, 24, 16, 102, 32, 8);
    ctx.fillStyle = "rgba(14, 165, 233, 0.22)";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.font = "700 15px 'Inter', sans-serif";
    ctx.fillStyle = "#7dd3fc";
    ctx.textBaseline = "middle";
    ctx.fillText(q.code, 38, 32);

    // Marks Pill
    roundRect(ctx, 136, 16, 86, 32, 8);
    ctx.fillStyle = "rgba(168, 85, 247, 0.22)";
    ctx.fill();
    ctx.strokeStyle = "#c084fc";
    ctx.stroke();
    ctx.fillStyle = "#e9d5ff";
    ctx.fillText(`${q.marks} Marks`, 148, 32);

    // Chapter Title
    ctx.font = "700 19px 'Noto Sans Devanagari', 'Inter', sans-serif";
    ctx.fillStyle = "#f8fafc";
    ctx.fillText(seg ? seg.title : q.title_hi, 238, 32);

    // Active Component Pill on right
    const comp = q.components[Math.min(q.components.length - 1, segIdx % q.components.length)];
    if (comp) {
      ctx.font = "600 13px 'Inter', sans-serif";
      const cw = Math.min(360, ctx.measureText(comp).width + 26);
      roundRect(ctx, 1280 - cw - 24, 17, cw, 30, 8);
      ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
      ctx.fill();
      ctx.strokeStyle = "#34d399";
      ctx.stroke();
      ctx.fillStyle = "#6ee7b7";
      ctx.fillText("⚙ " + comp, 1280 - cw - 12, 32);
    }
    ctx.restore();
  }

  global.R3D = {
    V3,
    project3D,
    renderMesh3D,
    makeCubeMesh,
    makeSphereMesh,
    makeTorusMesh,
    makeCylinderMesh,
    makeHouse3DMesh,
    drawStudioBg,
    roundRect,
    drawLabelBadge,
    drawArrow,
    drawCRTCrossSection,
    drawMonitor,
    drawPixelGrid,
    drawMatrix,
    drawVirtualCamera,
    drawLightBulb,
    drawVideoHud,
  };
})(window);
