// Video Classroom Player Controller (Synced Canvas + Hindi Audio + 3D Orbit + Paper Switcher + Export)
(function () {
  const SUBJECT_PAPERS = {
    ise: [
      { key: "ise40m", label: "5×40m Units (5)", data: window.EXAM_ISE_40M || [], badge: "OEL-709 • 5 × 40-MIN ULTRA MASTERCLASS", title: "Industrial Safety Eng. (OEL-709)" },
      { key: "ise30m", label: "30m Combined (6)", data: window.EXAM_ISE_30M || [], badge: "OEL-709 • 30-MIN MASTERCLASS • VOICE SYNC", title: "Industrial Safety Eng. (OEL-709)" },
      { key: "ise709", label: "Units 1–5 (21)", data: window.EXAM_ISE_OEL709 || [], badge: "OEL-709 • 75+25 MARKS • FULL SYLLABUS", title: "Industrial Safety Eng. (OEL-709)" },
    ],
    chem: [
      { key: "c25", label: "Dec '25 (28)", data: window.EXAM_CHEM_DEC2025 || [], badge: "B.TECH CHEM • CODE C-003103 • DEC 2025", title: "Chemistry (CHU-141-V / BSC-102)" },
      { key: "c24", label: "May '24 (20)", data: window.EXAM_CHEM_MAY2024 || [], badge: "B.TECH CHEM • CODE C-007202 • MAY 2024", title: "Chemistry (BSC-102)" },
      { key: "cbsc", label: "BSC-102 (16)", data: window.EXAM_CHEM_BSC102 || [], badge: "B.TECH CHEM • BSC-102 / BSCH-102", title: "Chemistry (BSC-102 / BSCH-102)" },
    ],
    java: [
      { key: "java2022", label: "Dec '22 (21)", data: window.EXAM_QUESTIONS_JAVA_2022 || [], badge: "MDU BCA 6TH SEM • PAPER 97692 • DEC 2022", title: "OOP Using Java (BCA-307)" },
    ],
    cg: [
      { key: "2022", label: "Dec '22 (24)", data: window.EXAM_QUESTIONS_2022 || [], badge: "MDU BCA 5TH SEM • PAPER 97678 • DEC 2022", title: "Computer Graphics (BCA-302)" },
      { key: "2025", label: "Dec '25 (23)", data: window.EXAM_QUESTIONS || [], badge: "MDU BCA 5TH SEM • PAPER 97678 • DEC 2025", title: "Computer Graphics (BCA-302)" },
    ],
  };
  let activeSubject = "ise";
  let activePaper = "ise40m";
  let questions = (SUBJECT_PAPERS.ise[0].data.length ? SUBJECT_PAPERS.ise[0].data : SUBJECT_PAPERS.chem[0].data);

  const canvas = document.getElementById("videoCanvas");
  const ctx = canvas.getContext("2d");
  const audio = document.getElementById("voiceAudio");
  const subjTabs = document.querySelectorAll(".subj-tab");
  const paperTabsWrap = document.getElementById("paperTabs");

  const playlistEl = document.getElementById("playlist");
  const searchInput = document.getElementById("searchInput");
  const qTitleEl = document.getElementById("qTitle");
  const qTitleHiEl = document.getElementById("qTitleHi");
  const captionBar = document.getElementById("captionBar");
  const bigPlayOverlay = document.getElementById("bigPlayOverlay");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const timelineWrap = document.getElementById("timelineWrap");
  const timelineFill = document.getElementById("timelineFill");
  const chapterMarkers = document.getElementById("chapterMarkers");
  const timeLabel = document.getElementById("timeLabel");
  const muteBtn = document.getElementById("muteBtn");
  const volSlider = document.getElementById("volSlider");
  const ccBtn = document.getElementById("ccBtn");
  const autoNextBtn = document.getElementById("autoNextBtn");
  const speedSelect = document.getElementById("speedSelect");
  const resetOrbitBtn = document.getElementById("resetOrbitBtn");
  const fsBtn = document.getElementById("fsBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const exportVideoBtn = document.getElementById("exportVideoBtn");
  const chaptersStrip = document.getElementById("chaptersStrip");
  const componentsList = document.getElementById("componentsList");
  const answerBody = document.getElementById("answerBody");
  const copyAnsBtn = document.getElementById("copyAnsBtn");
  const playerCard = document.getElementById("playerCard");

  let currentIdx = 0;
  let showCaptions = true;
  let autoNext = true;
  let watched = new Set(JSON.parse(localStorage.getItem("cg_watched") || "[]"));
  let lab = { yaw: 0, pitch: 0 };
  let dragging = false;
  let lastMouse = [0, 0];
  let idleAnimTime = 0;
  let lastRaf = performance.now();

  // Export state
  let isRecording = false;
  let mediaRecorder = null;
  let audioCtx = null;
  let mediaSourceNode = null;
  let audioDestNode = null;

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderPlaylist(filter = "") {
    const qLower = filter.trim().toLowerCase();
    playlistEl.innerHTML = "";
    let lastUnit = "";

    questions.forEach((q, idx) => {
      const hay = `${q.code} ${q.title} ${q.title_hi} ${q.unit} ${q.components.join(" ")}`.toLowerCase();
      if (qLower && !hay.includes(qLower)) return;

      if (q.unit !== lastUnit) {
        const h = document.createElement("div");
        h.className = "unit-heading";
        h.textContent = q.unit;
        playlistEl.appendChild(h);
        lastUnit = q.unit;
      }

      const btn = document.createElement("button");
      btn.className = "q-item" + (idx === currentIdx ? " active" : "");
      btn.innerHTML = `
        <div class="q-item-top">
          <span class="q-code">${q.code}</span>
          <span class="q-meta">
            ${watched.has(q.id) ? '<span style="color:#4ade80">✓</span>' : ""}
            <span class="q-marks">${q.marks}M</span>
            <span>${fmtTime(q.totalDuration)}</span>
          </span>
        </div>
        <div class="q-title">${q.title}</div>
      `;
      btn.addEventListener("click", () => selectQuestion(idx, true));
      playlistEl.appendChild(btn);
    });
  }

  function selectQuestion(idx, autoPlay = false) {
    if (idx < 0 || idx >= questions.length) return;
    currentIdx = idx;
    const q = questions[idx];

    qTitleEl.textContent = `${q.code} — ${q.title}`;
    qTitleHiEl.textContent = q.title_hi;

    // Audio
    audio.pause();
    audio.src = q.audioUrl;
    audio.playbackRate = parseFloat(speedSelect.value);
    audio.load();

    // Chapters markers & strip
    chapterMarkers.innerHTML = "";
    chaptersStrip.innerHTML = "";
    q.segments.forEach((seg, sIdx) => {
      if (sIdx > 0 && q.totalDuration > 0) {
        const tick = document.createElement("div");
        tick.className = "chapter-tick";
        tick.style.left = `${(seg.start / q.totalDuration) * 100}%`;
        chapterMarkers.appendChild(tick);
      }
      const pill = document.createElement("button");
      pill.className = "chap-pill" + (sIdx === 0 ? " active" : "");
      pill.textContent = `${sIdx + 1}. ${seg.title} (${fmtTime(seg.start)})`;
      pill.addEventListener("click", () => {
        audio.currentTime = seg.start + 0.02;
        if (audio.paused) togglePlay(true);
      });
      chaptersStrip.appendChild(pill);
    });

    // Components
    componentsList.innerHTML = "";
    q.components.forEach((c) => {
      const span = document.createElement("span");
      span.className = "comp-tag";
      span.textContent = c;
      componentsList.appendChild(span);
    });

    // Answer HTML
    answerBody.innerHTML = q.answer_html;

    lab = { yaw: 0, pitch: 0 };
    renderPlaylist(searchInput.value);
    updateUIProgress();

    if (autoPlay) {
      togglePlay(true);
    } else {
      bigPlayOverlay.classList.remove("hidden");
      playPauseBtn.textContent = "▶ Play";
    }
  }

  function togglePlay(forcePlay = null) {
    const shouldPlay = forcePlay !== null ? forcePlay : audio.paused;
    if (shouldPlay) {
      bigPlayOverlay.classList.add("hidden");
      playPauseBtn.textContent = "⏸ Pause";
      audio.play().catch((err) => {
        console.warn("Audio play blocked or failed:", err);
        bigPlayOverlay.classList.remove("hidden");
        playPauseBtn.textContent = "▶ Play";
      });
    } else {
      audio.pause();
      bigPlayOverlay.classList.remove("hidden");
      playPauseBtn.textContent = "▶ Play";
    }
  }

  function getActiveSegment(q, t) {
    for (let i = 0; i < q.segments.length; i++) {
      if (t <= q.segments[i].end || i === q.segments.length - 1) {
        const seg = q.segments[i];
        const dur = Math.max(0.1, seg.end - seg.start);
        const segP = Math.max(0, Math.min(1, (t - seg.start) / dur));
        return { segIdx: i, segP };
      }
    }
    return { segIdx: 0, segP: 0 };
  }

  function updateUIProgress() {
    const q = questions[currentIdx];
    if (!q) return;
    const dur = audio.duration && isFinite(audio.duration) ? audio.duration : q.totalDuration;
    const cur = audio.currentTime || 0;
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
    timelineFill.style.width = `${pct}%`;
    timeLabel.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;

    const { segIdx } = getActiveSegment(q, cur);
    const pills = chaptersStrip.querySelectorAll(".chap-pill");
    pills.forEach((p, i) => p.classList.toggle("active", i === segIdx));

    // Subtitles
    if (showCaptions) {
      const sub = q.subtitles.find((s) => cur >= s.start && cur <= s.end);
      if (sub) {
        captionBar.textContent = sub.text;
        captionBar.classList.remove("hidden");
      } else {
        captionBar.classList.add("hidden");
      }
    } else {
      captionBar.classList.add("hidden");
    }
  }

  function renderFrame(now) {
    const dt = Math.max(0, Math.min(0.05, (now - lastRaf) / 1000));
    lastRaf = now;
    if (!audio.paused) {
      idleAnimTime = Math.max(0, audio.currentTime || 0);
    } else {
      idleAnimTime = Math.max(0, idleAnimTime + dt * 0.65);
    }

    const q = questions[currentIdx];
    if (q) {
      const tAudio = audio.currentTime || 0;
      const { segIdx, segP } = getActiveSegment(q, tAudio);
      const tVisual = audio.paused ? idleAnimTime : tAudio;

      window.R3D.drawStudioBg(ctx, 1280, 720, tVisual);
      const seg = (q.segments && q.segments[segIdx]) || null;
      const sub = (q.subtitles || []).find((s) => tAudio >= s.start && tAudio <= s.end) || null;
      const sceneKey = (seg && seg.sceneKey) || q.scene || q.id;
      const sceneFn = window.VIDEO_SCENES && (window.VIDEO_SCENES[sceneKey] || window.VIDEO_SCENES[q.scene] || window.VIDEO_SCENES[q.id]);
      if (sceneFn) {
        try {
          sceneFn(ctx, tVisual, segIdx, segP, { ...lab, seg, sub, tAudio });
        } catch (err) {
          console.error("Scene render error for", q.id, sceneKey, err);
        }
      }
      window.R3D.drawVideoHud(ctx, q, segIdx, segP, tVisual, !audio.paused);
    }

    updateUIProgress();
    requestAnimationFrame(renderFrame);
  }

  // Events
  playPauseBtn.addEventListener("click", () => togglePlay());
  bigPlayOverlay.addEventListener("click", () => togglePlay(true));

  timelineWrap.addEventListener("click", (e) => {
    const q = questions[currentIdx];
    const rect = timelineWrap.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const dur = audio.duration && isFinite(audio.duration) ? audio.duration : q.totalDuration;
    audio.currentTime = frac * dur;
  });

  muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? "🔇" : "🔊";
  });

  volSlider.addEventListener("input", () => {
    audio.volume = parseFloat(volSlider.value);
  });

  speedSelect.addEventListener("change", () => {
    audio.playbackRate = parseFloat(speedSelect.value);
  });

  ccBtn.addEventListener("click", () => {
    showCaptions = !showCaptions;
    ccBtn.classList.toggle("on", showCaptions);
    updateUIProgress();
  });

  autoNextBtn.addEventListener("click", () => {
    autoNext = !autoNext;
    autoNextBtn.classList.toggle("on", autoNext);
  });

  resetOrbitBtn.addEventListener("click", () => {
    lab.yaw = 0;
    lab.pitch = 0;
  });

  fsBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      playerCard.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });

  prevBtn.addEventListener("click", () => selectQuestion(Math.max(0, currentIdx - 1), true));
  nextBtn.addEventListener("click", () => selectQuestion(Math.min(questions.length - 1, currentIdx + 1), true));

  searchInput.addEventListener("input", () => renderPlaylist(searchInput.value));

  audio.addEventListener("ended", () => {
    const q = questions[currentIdx];
    if (q) {
      watched.add(q.id);
      localStorage.setItem("cg_watched", JSON.stringify([...watched]));
      renderPlaylist(searchInput.value);
    }
    if (isRecording && mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
      return;
    }
    if (autoNext && currentIdx < questions.length - 1) {
      selectQuestion(currentIdx + 1, true);
    } else {
      playPauseBtn.textContent = "▶ Replay";
      bigPlayOverlay.classList.remove("hidden");
    }
  });

  // 3D Orbit Drag inside Canvas
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastMouse = [e.clientX, e.clientY];
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastMouse[0];
    const dy = e.clientY - lastMouse[1];
    lastMouse = [e.clientX, e.clientY];
    lab.yaw += dx * 0.01;
    lab.pitch = Math.max(-1.2, Math.min(1.2, lab.pitch + dy * 0.01));
  });
  canvas.addEventListener("pointerup", () => { dragging = false; });

  // Copy Answer
  copyAnsBtn.addEventListener("click", () => {
    const txt = answerBody.innerText;
    navigator.clipboard?.writeText(txt);
    copyAnsBtn.textContent = "✓ Copied!";
    setTimeout(() => { copyAnsBtn.textContent = "📋 Copy Answer"; }, 1800);
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (document.activeElement === searchInput) return;
    if (e.code === "Space") { e.preventDefault(); togglePlay(); }
    else if (e.code === "ArrowRight") audio.currentTime = Math.min(audio.duration || 999, audio.currentTime + 5);
    else if (e.code === "ArrowLeft") audio.currentTime = Math.max(0, audio.currentTime - 5);
    else if (e.key === "m" || e.key === "M") muteBtn.click();
    else if (e.key === "f" || e.key === "F") fsBtn.click();
  });

  // Browser Video Export (Canvas + Audio -> Downloadable .webm)
  exportVideoBtn.addEventListener("click", async () => {
    if (isRecording && mediaRecorder) {
      mediaRecorder.stop();
      return;
    }
    const q = questions[currentIdx];
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        mediaSourceNode = audioCtx.createMediaElementSource(audio);
        audioDestNode = audioCtx.createMediaStreamDestination();
        mediaSourceNode.connect(audioCtx.destination);
        mediaSourceNode.connect(audioDestNode);
      }
      if (audioCtx.state === "suspended") await audioCtx.resume();

      const canvasStream = canvas.captureStream(30);
      const combined = new MediaStream([
        ...canvasStream.getVideoTracks(),
        ...audioDestNode.stream.getAudioTracks(),
      ]);

      const chunks = [];
      mediaRecorder = new MediaRecorder(combined, { mimeType: "video/webm;codecs=vp8,opus" });
      mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      mediaRecorder.onstop = () => {
        isRecording = false;
        exportVideoBtn.textContent = "⬇ Download Video";
        const blob = new Blob(chunks, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${q.id}_${q.code.replace(/\s+/g, "")}_Hindi_CG.webm`;
        a.click();
        URL.revokeObjectURL(url);
      };

      isRecording = true;
      exportVideoBtn.textContent = "⏹ Recording... (Click to Stop & Save)";
      audio.currentTime = 0;
      mediaRecorder.start(250);
      togglePlay(true);
    } catch (err) {
      alert("Video recording requires serving via local HTTP server (run OPEN_VIDEO_CLASSROOM.bat). Error: " + err.message);
    }
  });

  // Subject & Paper Switcher
  const subjectTitleEl = document.getElementById("subjectTitle");
  const paperBadgeEl = document.getElementById("paperBadge");

  function renderPaperTabs() {
    if (!paperTabsWrap) return;
    paperTabsWrap.innerHTML = "";
    const list = SUBJECT_PAPERS[activeSubject] || [];
    list.forEach((p) => {
      const btn = document.createElement("button");
      btn.className = "paper-tab" + (p.key === activePaper ? " active" : "");
      btn.textContent = p.label;
      btn.addEventListener("click", () => switchPaper(activeSubject, p.key));
      paperTabsWrap.appendChild(btn);
    });
  }

  function switchPaper(subj, paperKey) {
    const list = SUBJECT_PAPERS[subj] || [];
    const found = list.find((p) => p.key === paperKey) || list[0];
    if (!found || !found.data.length) return;
    activeSubject = subj;
    activePaper = found.key;
    questions = found.data;
    subjTabs.forEach((b) => b.classList.toggle("active", b.dataset.subj === subj));
    if (paperBadgeEl) paperBadgeEl.textContent = found.badge;
    if (subjectTitleEl) subjectTitleEl.textContent = found.title;
    renderPaperTabs();
    searchInput.value = "";
    renderPlaylist("");
    selectQuestion(0, false);
  }
  subjTabs.forEach((btn) => btn.addEventListener("click", () => switchPaper(btn.dataset.subj)));

  // Boot
  switchPaper(activeSubject, activePaper);
  if (questions.length > 0) {
    requestAnimationFrame(renderFrame);
  } else {
    qTitleEl.textContent = "Question data not loaded yet — run audio generator";
  }
})();
