// Animated Video Scenes for MDU BCA-307 Java Dec 2022 (21 Questions)
(function (global) {
  const {
    renderMesh3D, makeCar3DMesh, makeHouse3DMesh, makeGear3DMesh, makeCubeMesh, makeSphereMesh,
    roundRect, drawLabelBadge, drawArrow, drawMonitor,
  } = global.R3D;

  const SCENES = global.VIDEO_SCENES = global.VIDEO_SCENES || {};
  const carMesh = makeCar3DMesh();
  const houseMesh = makeHouse3DMesh();
  const gearMesh = makeGear3DMesh(10);
  const cubeMesh = makeCubeMesh(1.1, 1.1, 1.1);
  const sphereMesh = makeSphereMesh(0.85, 0.85, 0.85, 14, 20);

  function drawNodeBox(ctx, x, y, w, h, title, lines, col = "#38bdf8", glow = false) {
    ctx.save();
    if (glow) { ctx.shadowColor = col; ctx.shadowBlur = 18; }
    roundRect(ctx, x, y, w, h, 14);
    ctx.fillStyle = glow ? "rgba(15, 23, 42, 0.94)" : "rgba(15, 23, 42, 0.84)";
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.lineWidth = glow ? 2.8 : 1.6;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.font = "700 16px 'Inter', sans-serif";
    ctx.fillStyle = col;
    ctx.fillText(title, x + 16, y + 30);
    ctx.font = "500 14px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#e2e8f0";
    (lines || []).forEach((ln, i) => ctx.fillText(ln, x + 16, y + 60 + i * 26));
    ctx.restore();
  }

  function drawPadlock(ctx, x, y, col = "#facc15") {
    ctx.save();
    ctx.strokeStyle = col; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y - 12, 12, Math.PI, 0); ctx.stroke();
    roundRect(ctx, x - 16, y - 10, 32, 26, 5);
    ctx.fillStyle = col; ctx.fill();
    ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(x, y + 2, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // j22_q1a: Encapsulation (3D Capsule + Protected Private Vault)
  SCENES.j22_q1a = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    // Capsule Shell
    ctx.save();
    roundRect(ctx, 290, 145, 700, 420, 180);
    ctx.fillStyle = "rgba(56, 189, 248, 0.08)"; ctx.fill();
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4; ctx.stroke();
    ctx.restore();
    drawLabelBadge(ctx, 515, 126, "CLASS CAPSULE (Data + Methods)", "#38bdf8");

    // Inner Private Vault
    drawNodeBox(ctx, 470, 235, 340, 170, "private Data Members", [
      "private double balance = 50000;",
      "private String pin = \"4821\";",
    ], "#ef4444", true);
    drawPadlock(ctx, 775, 268, "#ef4444");

    // Public Getter/Setter Gates on bottom edge
    drawLabelBadge(ctx, 355, 455, "public deposit(amt) ✓", "#4ade80");
    drawLabelBadge(ctx, 685, 455, "public getBalance() ✓", "#4ade80");

    // External Direct Hacker Access bouncing off shield!
    const pulse = (t * 0.9) % 1;
    const ax = 85 + pulse * 175;
    drawArrow(ctx, 80, 315, ax, 315, "#ef4444", 3, 9);
    drawLabelBadge(ctx, 55, 265, "acc.balance = -999 ✖ BLOCKED", "#ef4444");

    // Safe Public Access flowing cleanly
    drawArrow(ctx, 1140, 468, 915, 468, "#4ade80", 3, 9);
    drawLabelBadge(ctx, 975, 415, "Safe Validated Access", "#4ade80");
  };

  // j22_q1b: Inheritance (Parent Car -> SportsCar & ElectricCar with 3D Cars!)
  SCENES.j22_q1b = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawNodeBox(ctx, 450, 105, 380, 145, "Superclass: Car (Parent)", [
      "int wheels = 4;  Engine eng;",
      "void start() { ... }",
    ], "#38bdf8", true);

    // Animated inheritance energy flow arrows
    drawArrow(ctx, 540, 255, 330, 340, "#4ade80", 3.5, 10);
    drawArrow(ctx, 740, 255, 950, 340, "#a855f7", 3.5, 10);
    drawLabelBadge(ctx, 335, 282, "extends Car", "#4ade80");
    drawLabelBadge(ctx, 835, 282, "extends Car", "#a855f7");

    // Flowing green inheritance beads
    for (let i = 0; i < 3; i++) {
      const u = (t * 0.8 + i * 0.33) % 1;
      ctx.fillStyle = "#4ade80";
      ctx.beginPath(); ctx.arc(540 - 210 * u, 255 + 85 * u, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#c084fc";
      ctx.beginPath(); ctx.arc(740 + 210 * u, 255 + 85 * u, 5, 0, Math.PI * 2); ctx.fill();
    }

    drawNodeBox(ctx, 110, 345, 430, 255, "Subclass: SportsCar", [
      "+ Inherits wheels & start()",
      "+ boolean turboBoost = true;",
    ], "#4ade80");
    renderMesh3D(ctx, carMesh, {
      cx: 325, cy: 505, fov: 310, camDist: 4.8, rx: 0.28, ry: t * 0.9 + lab.yaw, scale: 0.72,
      baseColor: [239, 68, 68], wireOverlay: true, showShadow: true,
    });

    drawNodeBox(ctx, 740, 345, 430, 255, "Subclass: ElectricCar", [
      "+ Inherits wheels & start()",
      "+ int batteryKWh = 75;",
    ], "#a855f7");
    renderMesh3D(ctx, carMesh, {
      cx: 955, cy: 505, fov: 310, camDist: 4.8, rx: 0.28, ry: -t * 0.9 + lab.yaw, scale: 0.72,
      baseColor: [56, 189, 248], wireOverlay: true, showShadow: true,
    });
  };

  // j22_q1c: JVM (Write Once, Run Anywhere Hardware Pipeline)
  SCENES.j22_q1c = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawNodeBox(ctx, 55, 225, 210, 155, "1. Hello.java", ["Source Code", "(Human Readable)"], "#facc15");
    drawArrow(ctx, 270, 302, 330, 302, "#facc15", 3, 9);
    drawLabelBadge(ctx, 255, 260, "javac", "#facc15");

    drawNodeBox(ctx, 335, 225, 220, 155, "2. Hello.class", ["0xCAFEBABE", "Platform-Free Bytecode"], "#38bdf8", true);
    drawArrow(ctx, 560, 302, 620, 302, "#38bdf8", 3, 9);

    // JVM Engine Box
    drawNodeBox(ctx, 625, 165, 290, 285, "3. JVM Engine", [
      "• Class Loader",
      "• Bytecode Verifier",
      "• Runtime Heap/Stack",
      "• JIT Compiler",
    ], "#a855f7", true);

    // Fan-out to Windows, Mac, Linux Monitors
    const os = [
      { name: "Windows OS", y: 120, col: "#38bdf8" },
      { name: "macOS", y: 280, col: "#4ade80" },
      { name: "Linux OS", y: 440, col: "#f472b6" },
    ];
    os.forEach((o, i) => {
      drawArrow(ctx, 920, 305, 985, o.y + 52, o.col, 2.5, 8);
      drawMonitor(ctx, 990, o.y, 230, 118, o.name, (sx, sy, sw, sh) => {
        ctx.font = "700 13px 'JetBrains Mono', monospace"; ctx.fillStyle = o.col;
        ctx.fillText("Running Output ✓", sx + 30, sy + sh / 2);
      });
    });
    drawLabelBadge(ctx, 320, 565, "WORA: Write Once (.java → .class), Run Anywhere (via JVM)", "#4ade80");
  };

  // j22_q1d: Final Keyword (3 Golden Padlocks)
  SCENES.j22_q1d = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const cards = [
      { title: "1. final Variable", code: ["final double PI = 3.14;", "PI = 3.15; // ✖ ERROR"], sub: "Constant — Cannot Change Value", col: "#facc15", x: 70 },
      { title: "2. final Method", code: ["final void login() { }", "// Subclass override ✖"], sub: "Locked — Cannot Be Overridden", col: "#38bdf8", x: 465 },
      { title: "3. final Class", code: ["final class String { }", "class MyStr extends ✖"], sub: "Sealed — Cannot Be Inherited", col: "#f472b6", x: 860 },
    ];
    const act = Math.floor((t * 0.7) % 3);
    cards.forEach((c, i) => {
      drawNodeBox(ctx, c.x, 165, 355, 360, c.title, c.code, c.col, i === act);
      drawPadlock(ctx, c.x + 177, 360, c.col);
      drawLabelBadge(ctx, c.x + 28, 450, c.sub, c.col);
    });
  };

  // j22_q1e: Abstract Class (Wireframe Blueprint -> Concrete Subclasses)
  SCENES.j22_q1e = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    // Dashed Incomplete Blueprint
    ctx.save();
    ctx.setLineDash([7, 6]);
    roundRect(ctx, 415, 115, 450, 145, 14);
    ctx.fillStyle = "rgba(15, 23, 42, 0.8)"; ctx.fill();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.restore();
    ctx.font = "700 17px 'Inter', sans-serif"; ctx.fillStyle = "#fde047";
    ctx.fillText("abstract class Shape (Incomplete — No new!)", 440, 152);
    ctx.font = "600 14px 'JetBrains Mono', monospace"; ctx.fillStyle = "#cbd5e1";
    ctx.fillText("abstract void draw();  // Missing body [ ? ]", 440, 192);
    ctx.fillText("void info() { ... }    // Concrete method ✓", 440, 224);

    drawArrow(ctx, 535, 268, 325, 345, "#38bdf8", 3, 9);
    drawArrow(ctx, 745, 268, 955, 345, "#4ade80", 3, 9);

    drawNodeBox(ctx, 110, 350, 430, 235, "class SphereShape extends Shape", ["void draw() { /* 3D Sphere! */ } ✓"], "#38bdf8");
    renderMesh3D(ctx, sphereMesh, { cx: 325, cy: 500, fov: 300, camDist: 4.5, rx: 0.3, ry: t, scale: 0.72, baseColor: [56, 189, 248], showShadow: true });

    drawNodeBox(ctx, 740, 350, 430, 235, "class CubeShape extends Shape", ["void draw() { /* 3D Cube! */ } ✓"], "#4ade80");
    renderMesh3D(ctx, cubeMesh, { cx: 955, cy: 500, fov: 300, camDist: 4.5, rx: 0.4, ry: t, scale: 0.72, baseColor: [74, 222, 128], showShadow: true });
  };

  // j22_q1f: CLASSPATH (Folder Tree + Scanning Radar)
  SCENES.j22_q1f = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawNodeBox(ctx, 70, 165, 300, 260, "JVM Class Loader", [
      "Needs: Student.class",
      "Needs: MySQLDriver.class",
      "",
      "Checking CLASSPATH...",
    ], "#38bdf8", true);

    const folders = [
      { path: "1. .\\ (Current Folder)", hit: "Student.class ✓ FOUND", col: "#4ade80", y: 155 },
      { path: "2. C:\\jdk\\lib\\rt.jar", hit: "String.class ✓ FOUND", col: "#38bdf8", y: 290 },
      { path: "3. C:\\libs\\mysql.jar", hit: "Driver.class ✓ FOUND", col: "#a855f7", y: 425 },
    ];
    const scanIdx = Math.floor((t * 1.1) % 3);
    folders.forEach((f, i) => {
      drawArrow(ctx, 375, 295, 515, f.y + 52, i === scanIdx ? "#facc15" : f.col, 3, 9);
      drawNodeBox(ctx, 520, f.y, 675, 108, f.path, [f.hit], i === scanIdx ? "#facc15" : f.col, i === scanIdx);
    });
  };

  // j22_q1g: Stream Class (Pipe Carrying 8-bit Bytes & 16-bit Chars)
  SCENES.j22_q1g = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawNodeBox(ctx, 70, 245, 230, 160, "Input Source", ["File / Keyboard", "\"Hello.txt\""], "#facc15");
    drawNodeBox(ctx, 505, 235, 270, 180, "Java Program", ["RAM Processing", "fin.read() / fout.write()"], "#38bdf8", true);
    drawNodeBox(ctx, 980, 245, 230, 160, "Output Target", ["Monitor / New File", "\"Out.txt\""], "#4ade80");

    // Pipe walls
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(305, 300); ctx.lineTo(500, 300); ctx.moveTo(305, 350); ctx.lineTo(500, 350); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(780, 300); ctx.lineTo(975, 300); ctx.moveTo(780, 350); ctx.lineTo(975, 350); ctx.stroke();

    // Animated Data Packets flowing inside pipes
    for (let i = 0; i < 4; i++) {
      const u = (t * 0.9 + i * 0.25) % 1;
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(312 + u * 180, 325, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(787 + u * 180, 325, 7, 0, Math.PI * 2); ctx.fill();
    }
    drawLabelBadge(ctx, 325, 255, "InputStream / Reader", "#facc15");
    drawLabelBadge(ctx, 790, 255, "OutputStream / Writer", "#4ade80");
    drawLabelBadge(ctx, 350, 480, "Byte Stream (8-bit binary)  •  Character Stream (16-bit text)", "#38bdf8");
  };

  // j22_q1h: Modifiers (4 Access Doors + Non-Access Badges)
  SCENES.j22_q1h = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const acc = [
      { name: "private", scope: "Same Class Only 🔒", col: "#ef4444", x: 70 },
      { name: "default", scope: "Same Package 🏠", col: "#facc15", x: 365 },
      { name: "protected", scope: "Pkg + Subclasses 👨‍👧", col: "#a855f7", x: 660 },
      { name: "public", scope: "Everywhere 🌍", col: "#4ade80", x: 955 },
    ];
    acc.forEach((a, i) => {
      drawNodeBox(ctx, a.x, 145, 255, 195, a.name, [a.scope, i === 3 ? "Max Visibility" : i === 0 ? "Max Security" : "Controlled"], a.col, Math.floor(t % 4) === i);
    });
    drawNodeBox(ctx, 130, 390, 1020, 175, "Non-Access Modifiers (Behavior Control)", [
      "static (Shared class memory)   |   final (Constant / Locked)   |   abstract (Incomplete)",
      "synchronized (1 Thread at a time)   |   transient (Skip Serialization)",
    ], "#38bdf8");
  };

  // j22_q2: OOP vs POP + Applications (16 Marks)
  SCENES.j22_q2 = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    if (segIdx <= 1) {
      // Split screen POP Spaghetti vs OOP Clean Objects
      roundRect(ctx, 60, 125, 550, 465, 16);
      ctx.fillStyle = "rgba(15, 23, 42, 0.84)"; ctx.fill();
      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = "700 19px 'Inter', sans-serif"; ctx.fillStyle = "#fca5a5";
      ctx.fillText("POP (C Language) — Top-Down", 95, 165);
      // Global shared data at bottom accessed randomly by 3 functions
      drawNodeBox(ctx, 160, 445, 350, 105, "Unprotected Global Data", ["int balance;  // Anyone can edit!"], "#ef4444");
      [110, 285, 460].forEach((fx, i) => {
        drawNodeBox(ctx, fx, 215, 125, 85, `func${i + 1}()`, ["Reads/Writes"], "#f97316");
        drawArrow(ctx, fx + 62, 305, 335, 440, "#ef4444", 2.2, 8);
      });

      roundRect(ctx, 670, 125, 550, 465, 16);
      ctx.fillStyle = "rgba(15, 23, 42, 0.84)"; ctx.fill();
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.font = "700 19px 'Inter', sans-serif"; ctx.fillStyle = "#86efac";
      ctx.fillText("OOP (Java) — Bottom-Up Objects", 705, 165);
      drawNodeBox(ctx, 710, 215, 220, 145, "Object A (Account)", ["private balance", "deposit()"], "#38bdf8", true);
      drawNodeBox(ctx, 975, 215, 210, 145, "Object B (ATM)", ["private cash", "withdraw()"], "#4ade80", true);
      drawNodeBox(ctx, 825, 415, 250, 130, "Object C (Logger)", ["private logs", "saveLog()"], "#a855f7");
      drawArrow(ctx, 935, 285, 970, 285, "#facc15", 2.5, 8);
      drawArrow(ctx, 950, 365, 950, 410, "#facc15", 2.5, 8);
      drawLabelBadge(ctx, 785, 555, "Message Passing • High Security • Reusable", "#4ade80");
    } else {
      // 6 OOP Applications with 3D Showcase
      const apps = [
        { title: "1. Banking & Enterprise", mesh: houseMesh, col: [56, 189, 248] },
        { title: "2. Android & Mobile", mesh: cubeMesh, col: [74, 222, 128] },
        { title: "3. 3D Games & VR", mesh: carMesh, col: [244, 114, 182] },
        { title: "4. CAD / CAM Engineering", mesh: gearMesh, col: [250, 204, 21] },
        { title: "5. AI & Simulations", mesh: sphereMesh, col: [168, 85, 247] },
        { title: "6. Cloud & Web Apps", mesh: makeCubeMesh(1.2, 0.8, 1.2), col: [52, 211, 153] },
      ];
      apps.forEach((a, i) => {
        const cx = 230 + (i % 3) * 405, cy = 235 + Math.floor(i / 3) * 245;
        roundRect(ctx, cx - 175, cy - 110, 350, 215, 14);
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
        ctx.strokeStyle = `rgb(${a.col.join(",")})`; ctx.lineWidth = 2; ctx.stroke();
        renderMesh3D(ctx, a.mesh, { cx, cy: cy + 12, fov: 300, camDist: 4.8, rx: 0.35, ry: t + i, scale: 0.72, baseColor: a.col, wireOverlay: true });
        drawLabelBadge(ctx, cx - 105, cy - 96, a.title, `rgb(${a.col.join(",")})`);
      });
    }
  };

  // j22_q3a: Class, Object & Abstraction (1 Blueprint -> 3 Colored 3D Cars + ATM Wall)
  SCENES.j22_q3a = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    if (segIdx === 0) {
      drawNodeBox(ctx, 70, 175, 360, 350, "Class Car (Blueprint)", [
        "String color;",
        "int speed;",
        "void drive() { ... }",
        "",
        "(0 Bytes Heap Memory)",
      ], "#38bdf8", true);
      renderMesh3D(ctx, carMesh, { cx: 250, cy: 440, fov: 280, camDist: 4.8, rx: 0.3, ry: t * 0.7, scale: 0.7, wireframe: true, wireColor: "#38bdf8" });

      const cars = [
        { name: "car1 (Red)", col: [239, 68, 68], y: 120 },
        { name: "car2 (Green)", col: [74, 222, 128], y: 285 },
        { name: "car3 (Purple)", col: [168, 85, 247], y: 450 },
      ];
      cars.forEach((c) => {
        drawArrow(ctx, 438, 350, 610, c.y + 65, `rgb(${c.col.join(",")})`, 3, 9);
        drawNodeBox(ctx, 620, c.y, 580, 140, `Object: ${c.name}`, ["Allocated in Heap Memory ✓"], `rgb(${c.col.join(",")})`);
        renderMesh3D(ctx, carMesh, { cx: 1055, cy: c.y + 72, fov: 260, camDist: 4.8, rx: 0.3, ry: t * 1.1 + lab.yaw, scale: 0.62, baseColor: c.col, showShadow: true });
      });
    } else {
      // ATM Abstraction Screen vs Hidden Internal Engine
      drawNodeBox(ctx, 90, 165, 430, 390, "User Interface (Essential Only)", [
        "[ 1. Insert ATM Card ]",
        "[ 2. Enter 4-Digit PIN ]",
        "[ 3. Withdraw ₹5000 ]",
        "",
        "Simple, Clean & Safe!",
      ], "#4ade80", true);
      drawArrow(ctx, 525, 355, 685, 355, "#facc15", 3.5, 10);
      drawLabelBadge(ctx, 540, 315, "Abstraction Wall", "#facc15");
      drawNodeBox(ctx, 695, 165, 505, 390, "Hidden Complex Implementation", [
        "• Encrypt PIN with SHA-256",
        "• Connect Bank Server Socket",
        "• Verify Balance & Ledger Lock",
        "• Mechanical Cash Dispenser",
      ], "#a855f7");
      renderMesh3D(ctx, gearMesh, { cx: 950, cy: 465, fov: 260, camDist: 4.8, rx: 0.25, ry: 0.2, rz: t * 1.4, scale: 0.65, baseColor: [168, 85, 247], wireOverlay: true });
    }
  };

  // j22_q3b: Evolution of OO Methodology (5-Era Timeline)
  SCENES.j22_q3b = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const eras = [
      { yr: "1967", name: "Simula-67", desc: "1st Class & Object", col: "#38bdf8" },
      { yr: "1972", name: "Smalltalk", desc: "1st Pure OOP + GUI", col: "#4ade80" },
      { yr: "1983", name: "C++ / OMT", desc: "Booch & Rumbaugh", col: "#facc15" },
      { yr: "1995", name: "Java (JVM)", desc: "WORA + Pure Web OO", col: "#f472b6" },
      { yr: "1997+", name: "UML & Agile", desc: "Unified Modeling", col: "#a855f7" },
    ];
    ctx.strokeStyle = "rgba(148,163,184,0.45)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(90, 355); ctx.lineTo(1190, 355); ctx.stroke();

    const act = Math.floor((t * 0.75) % 5);
    eras.forEach((e, i) => {
      const ex = 140 + i * 245;
      ctx.fillStyle = i === act ? "#ffffff" : e.col;
      ctx.beginPath(); ctx.arc(ex, 355, i === act ? 14 : 9, 0, Math.PI * 2); ctx.fill();
      drawNodeBox(ctx, ex - 105, i % 2 === 0 ? 155 : 405, 215, 130, `${e.yr}: ${e.name}`, [e.desc], e.col, i === act);
    });
  };

  // j22_q4a: Constructors (Factory Stamping New Object)
  SCENES.j22_q4a = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawNodeBox(ctx, 75, 195, 365, 260, "Constructor Call (new)", [
      "new Student(\"Aman\", 20);",
      "",
      "• Same name as Class",
      "• NO return type (not void)",
    ], "#facc15", true);
    drawArrow(ctx, 445, 325, 585, 325, "#4ade80", 4, 11);
    drawLabelBadge(ctx, 455, 280, "Auto-Runs!", "#4ade80");

    const step = Math.floor((t * 0.8) % 2);
    drawNodeBox(ctx, 595, 155, 600, 175, "Default Constructor: Student()", [
      "name = \"Guest\";    age = 18;",
      "(Used when no arguments passed)",
    ], "#38bdf8", step === 0);
    drawNodeBox(ctx, 595, 365, 600, 175, "Parameterized: Student(String n, int a)", [
      "name = \"Aman\";     age = 20;",
      "(Initializes custom values on creation!)",
    ], "#4ade80", step === 1);
  };

  // j22_q4b: Method Overriding & Polymorphism
  SCENES.j22_q4b = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    // Left: Overriding; Right: Polymorphism (1 Button -> 3 Shapes)
    drawNodeBox(ctx, 65, 135, 540, 440, "(i) Method Overriding (Runtime)", [
      "Parent: class Animal { void sound() {} }",
      "",
      "Child 1: class Dog → \"Woof! Woof!\"",
      "Child 2: class Cat → \"Meow!\"",
      "",
      "Animal a = new Dog();",
      "a.sound();  // Calls Dog's version!",
    ], "#38bdf8", segIdx === 0);

    drawNodeBox(ctx, 650, 135, 565, 440, "(ii) Polymorphism (Many Forms)", [
      "Same Method Call: shape.draw()",
      "Changes behavior per runtime object:",
    ], "#f472b6", segIdx === 1);
    const k = Math.floor((t * 0.9) % 3);
    const meshes = [sphereMesh, cubeMesh, carMesh];
    const names = ["Circle.draw()", "Cube.draw()", "Car.draw()"];
    renderMesh3D(ctx, meshes[k], {
      cx: 935, cy: 385, fov: 360, camDist: 4.8, rx: 0.35, ry: t * 1.1 + lab.yaw, scale: 0.95,
      baseColor: k === 0 ? [56, 189, 248] : k === 1 ? [74, 222, 128] : [244, 114, 182], showShadow: true, wireOverlay: true,
    });
    drawLabelBadge(ctx, 845, 520, `Active Form: ${names[k]}`, "#facc15");
  };

  // j22_q5a: Operators in Java (Animated Binary Bitwise + Cards)
  SCENES.j22_q5a = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    const ops = [
      { title: "Arithmetic", ex: "+  -  *  /  % (Mod)", col: "#38bdf8" },
      { title: "Relational", ex: "==  !=  >  <  >=  <=", col: "#4ade80" },
      { title: "Logical", ex: "&& (AND)  || (OR)  !", col: "#facc15" },
      { title: "Bitwise", ex: "&  |  ^  <<  >>", col: "#f472b6" },
      { title: "Assignment", ex: "=  +=  -=  *=  /=", col: "#a855f7" },
      { title: "Ternary", ex: "(cond) ? val1 : val2", col: "#fb923c" },
    ];
    ops.forEach((o, i) => {
      const cx = 75 + (i % 3) * 390, cy = 135 + Math.floor(i / 3) * 160;
      drawNodeBox(ctx, cx, cy, 355, 130, `${i + 1}. ${o.title}`, [o.ex], o.col, Math.floor(t % 6) === i);
    });
    // Live animated Bitwise Shift demonstration at bottom
    const shift = Math.floor((t * 1.5) % 4);
    const val = 5 << shift;
    const bin = val.toString(2).padStart(6, "0");
    drawNodeBox(ctx, 180, 465, 920, 125, `Live Bitwise Left Shift Demo:  5 << ${shift}  =  ${val}`, [
      `Binary Bits:  [ ${bin.split("").join(" ] [ ")} ]   (Each left shift multiplies by 2!)`,
    ], "#f472b6", true);
  };

  // j22_q5b: Garbage Collection & finalize()
  SCENES.j22_q5b = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawNodeBox(ctx, 70, 165, 290, 350, "Stack References", [
      "s1 ──▶ [Obj 1]",
      "",
      "s2 = null;  (Lost!)",
      "",
      "System.gc();",
    ], "#38bdf8");

    // Heap Memory Area
    roundRect(ctx, 430, 155, 780, 390, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = "700 18px 'Inter', sans-serif"; ctx.fillStyle = "#86efac";
    ctx.fillText("JVM Heap Memory (Auto Cleanup)", 460, 195);

    // Live Reachable Object 1
    drawNodeBox(ctx, 470, 230, 260, 120, "Obj 1 (REACHABLE ✓)", ["In Use by s1", "Kept Safe in RAM"], "#4ade80");
    drawArrow(ctx, 365, 235, 465, 275, "#4ade80", 3, 9);

    // Unreachable Orphan Object 2 being swept by Garbage Collector!
    const sweep = (t * 0.45) % 1;
    const alpha = sweep < 0.65 ? 1 : 1 - (sweep - 0.65) / 0.35;
    ctx.save(); ctx.globalAlpha = Math.max(0.15, alpha);
    drawNodeBox(ctx, 470, 385, 285, 130, "Obj 2 (ORPHAN / GARBAGE)", [
      sweep > 0.35 ? "1. Calling finalize()..." : "No Reference (s2 = null)",
      sweep > 0.65 ? "2. Freed RAM! ✓" : "Waiting for GC...",
    ], "#ef4444");
    ctx.restore();

    // Robotic Garbage Collector moving in from right
    const gcX = 1040 - Math.sin(sweep * Math.PI) * 235;
    drawNodeBox(ctx, gcX - 110, 385, 230, 125, "🤖 Garbage Collector", ["Frees Unreachable", "Calls finalize() first!"], "#facc15", true);
  };

  // j22_q6: Exception Handling (Try-Catch-Finally Safety Net + Hierarchy) (16 Marks)
  SCENES.j22_q6 = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    if (segIdx <= 1) {
      drawNodeBox(ctx, 470, 110, 340, 90, "Throwable (Root Class)", ["All Errors & Exceptions"], "#facc15", true);
      drawArrow(ctx, 560, 205, 320, 275, "#ef4444", 3, 9);
      drawArrow(ctx, 720, 205, 950, 275, "#38bdf8", 3, 9);
      drawNodeBox(ctx, 110, 280, 420, 235, "Error (Irrecoverable)", [
        "• OutOfMemoryError",
        "• StackOverflowError",
        "(Program cannot recover)",
      ], "#ef4444");
      drawNodeBox(ctx, 710, 280, 480, 275, "Exception (Recoverable!)", [
        "Checked: IOException, SQLException",
        "Unchecked: ArithmeticException (/0)",
        "           NullPointerException",
        "           ArrayIndexOutOfBounds",
      ], "#38bdf8", true);
    } else {
      // Animated Falling Error Ball caught by Catch Safety Net!
      drawNodeBox(ctx, 120, 145, 420, 155, "try { int x = 10 / 0; }", ["Risky Code Executing..."], "#facc15");
      const fall = (t * 0.65) % 1;
      const by = 275 + Math.sin(fall * Math.PI * 0.5) * 145;
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(330, by, 14, 0, Math.PI * 2); ctx.fill();
      drawLabelBadge(ctx, 355, by - 12, "ArithmeticException!", "#ef4444");

      drawNodeBox(ctx, 120, 415, 420, 145, "catch (ArithmeticException e) 🪂", ["Safely Caught! App Keeps Running ✓"], "#4ade80", true);
      drawArrow(ctx, 545, 485, 680, 485, "#38bdf8", 3.5, 10);
      drawNodeBox(ctx, 685, 195, 510, 365, "finally { /* Always Executes! */ }", [
        "• Runs even if exception occurs",
        "• Runs even if no exception occurs",
        "• Closes DB / File safely",
        "",
        "throw  → Explicitly throw exception",
        "throws → Declare exception in method",
      ], "#a855f7");
    }
  };

  // j22_q7a: Packages (Folder Cabinet + 3 Access Ways)
  SCENES.j22_q7a = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawNodeBox(ctx, 70, 145, 450, 415, "Package Folder: com.college.bca", [
      "📁 java.util   (Scanner, ArrayList)",
      "📁 java.io     (FileInputStream)",
      "📁 mypack      (Student.class, Exam.class)",
      "",
      "Benefits:",
      "• Prevents naming collisions",
      "• Clean modular code organization",
    ], "#facc15", true);

    drawArrow(ctx, 525, 345, 610, 345, "#4ade80", 3.5, 10);
    const ways = [
      { t: "1. import mypack.*;", d: "Imports all classes in package", c: "#38bdf8", y: 145 },
      { t: "2. import mypack.Student;", d: "Imports specific class (Best!)", c: "#4ade80", y: 295 },
      { t: "3. mypack.Student s = ...", d: "Fully Qualified Name (No import)", c: "#a855f7", y: 445 },
    ];
    ways.forEach((w, i) => drawNodeBox(ctx, 620, w.y, 585, 120, w.t, [w.d], w.c, Math.floor(t % 3) === i));
  };

  // j22_q7b: Interfaces (Universal Socket Contract + Multiple Inheritance)
  SCENES.j22_q7b = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    drawNodeBox(ctx, 110, 130, 440, 160, "interface Printable", ["void print();  // 100% Abstract"], "#38bdf8", true);
    drawNodeBox(ctx, 730, 130, 440, 160, "interface Scannable", ["void scan();   // 100% Abstract"], "#a855f7", true);

    drawArrow(ctx, 330, 295, 540, 375, "#38bdf8", 3.5, 10);
    drawArrow(ctx, 950, 295, 740, 375, "#a855f7", 3.5, 10);
    drawLabelBadge(ctx, 515, 315, "implements Printable, Scannable", "#4ade80");

    drawNodeBox(ctx, 340, 380, 600, 190, "class SmartPrinter implements Printable, Scannable", [
      "public void print() { System.out.println(\"Printing...\"); }",
      "public void scan()  { System.out.println(\"Scanning...\"); }",
      "✓ Achieves Multiple Inheritance in Java!",
    ], "#4ade80", true);
  };

  // j22_q8: Multithreading, 5-State Life Cycle & Inter-Thread Communication (16 Marks)
  SCENES.j22_q8 = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    if (segIdx === 0) {
      // 3 Concurrent Thread Lanes
      ["Thread 1 (UI Render)", "Thread 2 (Audio Stream)", "Thread 3 (Auto-Save)"].forEach((name, i) => {
        const y = 175 + i * 135;
        drawNodeBox(ctx, 85, y, 1090, 95, name, [""], ["#38bdf8", "#4ade80", "#f472b6"][i]);
        const pos = ((t * (0.45 + i * 0.15)) % 1) * 740;
        ctx.fillStyle = ["#38bdf8", "#4ade80", "#f472b6"][i];
        roundRect(ctx, 360 + pos, y + 36, 95, 28, 8); ctx.fill();
      });
      drawLabelBadge(ctx, 340, 585, "All 3 Threads Share Same Process Memory & Run Concurrently!", "#facc15");
    } else if (segIdx === 1) {
      // 5-State Thread Life Cycle
      const states = [
        { name: "1. NEW", x: 75, y: 265, col: "#94a3b8" },
        { name: "2. RUNNABLE", x: 325, y: 265, col: "#38bdf8" },
        { name: "3. RUNNING", x: 615, y: 265, col: "#4ade80" },
        { name: "4. WAITING / BLOCKED", x: 465, y: 465, col: "#facc15" },
        { name: "5. TERMINATED", x: 945, y: 265, col: "#ef4444" },
      ];
      const act = Math.floor((t * 0.85) % 5);
      states.forEach((s, i) => drawNodeBox(ctx, s.x, s.y, 235, 95, s.name, [i === act ? "● Active Thread" : ""], s.col, i === act));
      drawArrow(ctx, 275, 312, 320, 312, "#38bdf8", 3, 8);
      drawArrow(ctx, 565, 312, 610, 312, "#4ade80", 3, 8);
      drawArrow(ctx, 855, 312, 940, 312, "#ef4444", 3, 8);
      drawArrow(ctx, 695, 365, 620, 460, "#facc15", 2.5, 8);
      drawArrow(ctx, 515, 460, 445, 365, "#38bdf8", 2.5, 8);
      drawLabelBadge(ctx, 265, 225, "start()", "#38bdf8");
      drawLabelBadge(ctx, 545, 225, "CPU Picks", "#4ade80");
      drawLabelBadge(ctx, 680, 415, "sleep()/wait()", "#facc15");
      drawLabelBadge(ctx, 370, 415, "notify()", "#38bdf8");
    } else {
      // Producer-Consumer wait() / notify()
      const filled = Math.sin(t * 2) > 0;
      drawNodeBox(ctx, 75, 220, 310, 220, "Producer Thread", [
        filled ? "Produced Item ✓" : "Waiting to produce...",
        "Calls notify() 🔔",
      ], "#4ade80", filled);
      drawNodeBox(ctx, 485, 220, 310, 220, "Shared Buffer (Monitor)", [
        filled ? "[ ████ ITEM READY ]" : "[     EMPTY     ]",
        "synchronized block",
      ], "#facc15", true);
      drawNodeBox(ctx, 895, 220, 310, 220, "Consumer Thread", [
        filled ? "Awake & Consuming! ✓" : "Sleeping via wait() 💤",
      ], "#38bdf8", !filled);
      drawArrow(ctx, 390, 330, 480, 330, "#4ade80", 3, 9);
      drawArrow(ctx, 800, 330, 890, 330, "#38bdf8", 3, 9);
    }
  };

  // j22_q9a: String vs StringBuffer (Heap Memory Live Demo)
  SCENES.j22_q9a = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    // Top: String (Immutable - creates NEW object!)
    roundRect(ctx, 65, 125, 1150, 215, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = "700 18px 'Inter', sans-serif"; ctx.fillStyle = "#f9a8d4";
    ctx.fillText("1. String (Immutable) — s = s.concat(\" World\") creates a BRAND NEW Object!", 95, 162);
    drawNodeBox(ctx, 110, 195, 250, 105, "Old Object (0x101)", ["\"Hello\" (Unchanged!)"], "#94a3b8");
    drawArrow(ctx, 370, 248, 495, 248, "#f472b6", 3, 9);
    drawNodeBox(ctx, 505, 195, 380, 105, "New Object Created (0x208)", ["\"Hello World\" (Extra Memory!)"], "#f472b6", true);

    // Bottom: StringBuffer (Mutable - edits in-place!)
    roundRect(ctx, 65, 375, 1150, 225, 16);
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)"; ctx.fill();
    ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.font = "700 18px 'Inter', sans-serif"; ctx.fillStyle = "#86efac";
    ctx.fillText("2. StringBuffer (Mutable & Thread-Safe) — sb.append(\" World\") modifies SAME Memory!", 95, 412);
    const app = Math.sin(t * 2) > 0;
    drawNodeBox(ctx, 110, 445, app ? 540 : 320, 115, "Same Memory Address (0x500)", [
      app ? "\"Hello World\"  (Expanded In-Place! ✓)" : "\"Hello\"",
    ], "#4ade80", true);
    drawLabelBadge(ctx, 735, 485, "Fast • Zero Garbage Objects • Synchronized", "#4ade80");
  };

  // j22_q9b: Streams in Java (Byte vs Character + System.in/out/err)
  SCENES.j22_q9b = function (ctx, t, segIdx, segP, lab) {
    t = Math.max(0, t);
    global.VIDEO_SCENES.j22_q1g(ctx, t, segIdx, segP, lab);
    drawNodeBox(ctx, 70, 455, 360, 125, "Standard Streams", ["System.in  (Keyboard)", "System.out (Screen) | System.err"], "#a855f7");
    drawNodeBox(ctx, 840, 455, 370, 125, "Stream Classes", ["Byte: FileInputStream / Output", "Char: FileReader / FileWriter"], "#4ade80");
  };
})(window);
