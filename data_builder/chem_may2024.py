# Chemistry May 2024 (Code C-007202, BSC-102) — 20 Sub-Questions

CHEM_MAY2024 = [
    {
        "id": "c24_1a", "scene": "chem_realgas", "code": "Q1 (a)", "unit": "Part A (Compulsory)", "marks": 1.5,
        "title": "How does ideal gas differ from real gas?",
        "title_hi": "Ideal Gas बनाम Real Gas में अंतर",
        "components": ["Point Mass Ideal Gas", "Finite Volume & Attraction Real Gas", "PV = nRT vs van der Waals"],
        "segments": [{"title": "Ideal Gas vs Real Gas", "speech": "मई दो हजार चौबीस पेपर का पहला प्रश्न है — आदर्श गैस और वास्तविक गैस में अंतर। आदर्श गैस सभी दाब व तापमान पर पी वी बराबर एन आर टी नियम का पालन करती है, इसमें अणुओं का आयतन व आकर्षण शून्य माना जाता है। वहीं वास्तविक गैस केवल उच्च तापमान व निम्न दाब पर ही आदर्श लगती है और वैन डर वाल्स समीकरण का पालन करती है।"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🎈 काल्पनिक आदर्श छात्र बनाम असली छात्र</h4><p><strong>Ideal Gas</strong> केवल किताबों में होती है (no size, no attraction, obeys <code>PV = nRT</code>); <strong>Real Gas</strong> (O₂, CO₂, N₂) के molecules की अपनी जगह (<em>b</em>) और आकर्षण (<em>a</em>) होता है!</p></div>
        <div class="ans-block"><h4>📊 Difference (1.5 Marks)</h4><table class="exam-table"><thead><tr><th>Ideal Gas</th><th>Real Gas</th></tr></thead><tbody><tr><td>Obeys <code>PV = nRT</code> at all T and P.</td><td>Obeys van der Waals equation <code>(P + an²/V²)(V - nb) = nRT</code>.</td></tr><tr><td>Zero molecular volume &amp; zero intermolecular forces.</td><td>Finite molecular volume &amp; real intermolecular forces exist.</td></tr></tbody></table></div>"""
    },
    {
        "id": "c24_1b", "scene": "chem_aromatic", "code": "Q1 (b)", "unit": "Part A (Compulsory)", "marks": 1.5,
        "title": "What do you understand by Aromaticity?",
        "title_hi": "Aromaticity और Hückel's (4n + 2)π Electron Rule",
        "components": ["Cyclic Planar Conjugated Ring", "Delocalized π-Electron Cloud", "Hückel (4n + 2)π Electrons"],
        "segments": [{"title": "Aromaticity और Hückel's Rule", "speech": "प्रश्न एक बी है — एरोमैटिसिटी क्या है। एरोमैटिसिटी वह विशेष स्थिरता है जो चक्रीय, समतल और पूर्णतः कॉन्जुगेटेड अणुओं में होती है जो हकल के चार एन प्लस टू पाई इलेक्ट्रॉन नियम का पालन करते हैं — जैसे बेंजीन में छह पाई इलेक्ट्रॉन्स होते हैं!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🤝 6 दोस्तों का गोल घेरा बनाकर हाथ थामना</h4><p>Benzene में 6 π-electrons एक गोल समतल रिंग में लगातार घूमते रहते हैं, जिससे रिंग को जबरदस्त extra stability मिलती है — यही <strong>Aromaticity</strong> है!</p></div>
        <div class="ans-block"><h4>📝 Conditions for Aromaticity (1.5 Marks)</h4><ul><li>Molecule must be <strong>cyclic, planar (sp² carbons), and completely conjugated</strong>.</li><li>Must obey <strong>Hückel's Rule:</strong> contain <code>(4n + 2) π</code> electrons (e.g., 2, 6, 10, 14...; Benzene has 6π for n=1).</li></ul></div>"""
    },
    {
        "id": "c24_1c", "scene": "chem_acid", "code": "Q1 (c)", "unit": "Part A (Compulsory)", "marks": 1.5,
        "title": "What is the concept of hard and soft acids and bases (HSAB)?",
        "title_hi": "Pearson's HSAB Concept (Hard–Hard & Soft–Soft Pairing)",
        "components": ["Hard Acid/Base (Small, Non-Polarizable)", "Soft Acid/Base (Large, Polarizable)", "Stable Pairing Rule"],
        "segments": [{"title": "HSAB Principle (Hard-Soft Acid-Base)", "speech": "प्रश्न एक सी है — हार्ड और सॉफ्ट एसिड-बेस यानी एच एस ए बी सिद्धांत। पियर्सन के अनुसार छोटे व कम पोलराइज़ेबल आयन हार्ड होते हैं, जैसे एच प्लस व एफ माइनस; जबकि बड़े व आसानी से पोलराइज़ होने वाले आयन सॉफ्ट होते हैं, जैसे ए जी प्लस व आई माइनस। नियम यह है कि हार्ड एसिड हार्ड बेस के साथ और सॉफ्ट एसिड सॉफ्ट बेस के साथ सबसे स्थिर यौगिक बनाता है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🪨 सख्त पत्थरों की जोड़ी और 🧽 नरम स्पंज की जोड़ी</h4><p>Pearson का नियम है: <strong>Hard Acid + Hard Base</strong> (जैसे Li⁺F⁻) और <strong>Soft Acid + Soft Base</strong> (जैसे Ag⁺I⁻) सबसे मजबूत bond बनाते हैं!</p></div>
        <div class="ans-block"><h4>📝 HSAB Concept (1.5 Marks)</h4><ul><li><strong>Hard Acids/Bases:</strong> Small size, high charge density, low polarizability (e.g., H⁺, Li⁺, Al³⁺; F⁻, OH⁻, H₂O).</li><li><strong>Soft Acids/Bases:</strong> Large size, low charge, high polarizability (e.g., Ag⁺, Hg²⁺, Pt²⁺; I⁻, S²⁻, CO).</li><li><strong>Principle:</strong> Hard acids prefer hard bases, and soft acids prefer soft bases.</li></ul></div>"""
    },
    {
        "id": "c24_1d", "scene": "chem_ir", "code": "Q1 (d)", "unit": "Part A (Compulsory)", "marks": 1.5,
        "title": "What are electromagnetic radiations? How are they related to spectroscopy?",
        "title_hi": "Electromagnetic Radiations और Spectroscopy से संबंध (E = hν = hc/λ)",
        "components": ["Oscillating E & B Waves", "UV / Visible / IR / Radio Spectrum", "Energy Transition ΔE = hν"],
        "segments": [{"title": "Electromagnetic Radiation और Spectroscopy", "speech": "प्रश्न एक डी है — विद्युतचुंबकीय विकिरण क्या हैं और स्पेक्ट्रोस्कोपी से कैसे जुड़े हैं। यह प्रकाश तरंगें हैं जिनमें विद्युत और चुंबकीय क्षेत्र लंबवत कंपन करते हैं। स्पेक्ट्रोस्कोपी में जब अणु इन तरंगों की खास ऊर्जा ई बराबर एच न्यू सोखते हैं, तो रेडियो से एन एम आर, आई आर से बॉन्ड वाइब्रेशन और यू वी से इलेक्ट्रॉनिक ट्रांजिशन दिखता है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 📡 X-Ray, Wi-Fi और धूप की तरंगों से अणु का स्कैन करना</h4><p>जैसे डॉक्टर X-Ray डालकर हड्डी की फोटो लेता है, वैसे ही <strong>Spectroscopy</strong> में अणुओं पर EM waves (UV, IR, Radio) डालकर उनकी अंदरूनी संरचना पढ़ी जाती है!</p></div>
        <div class="ans-block"><h4>📝 Answer (1.5 Marks)</h4><ul><li><strong>EM Radiations:</strong> Transverse waves of oscillating electric &amp; magnetic fields traveling at speed <code>c = 3×10⁸ m/s</code>, carrying photon energy <code>E = hν = hc/λ</code>.</li><li><strong>Relation to Spectroscopy:</strong> Spectroscopy measures absorption/emission of EM waves when <code>ΔE = hν</code> matches molecular transitions (Radio → NMR, IR → Vibrational, UV-Vis → Electronic).</li></ul></div>"""
    },
    {
        "id": "c24_1e", "scene": "chem_intermol", "code": "Q1 (e)", "unit": "Part A (Compulsory)", "marks": 1.5,
        "title": "What do you understand by Polarity? Write some examples of polar and non-polar compounds.",
        "title_hi": "Molecular Polarity — Polar (H₂O, HCl) vs Non-Polar (CH₄, CO₂)",
        "components": ["Unequal Electron Sharing (δ+ / δ-)", "Net Dipole Moment μ ≠ 0", "Symmetric Non-Polar μ = 0"],
        "segments": [{"title": "Polarity और इसके Examples", "speech": "प्रश्न एक ई है — पोलैरिटी से आप क्या समझते हैं। जब किसी अणु में इलेक्ट्रोनेगेटिविटी अंतर के कारण इलेक्ट्रॉन्स का बंटवारा असमान हो जाए और कुल डाइपोल मोमेंट शून्य न हो, तो वह पोलर कहलाता है — जैसे पानी, एच सी एल और अमोनिया। वहीं सममित अणुओं में चार्ज बंटवारा बराबर होता है और डाइपोल मोमेंट शून्य रहता है — जैसे मीथेन, सी ओ टू और बेंजीन!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — ⚖️ एक तरफ झुका तराजू</h4><p>अगर एक परमाणु electrons को अपनी तरफ खींच ले तो <code>δ⁺</code> और <code>δ⁻</code> सिरे बन जाते हैं (<strong>Polar</strong>: H₂O, HCl); बराबर खिंचाव में दोनों कट जाते हैं (<strong>Non-Polar</strong>: CO₂, CH₄)!</p></div>
        <div class="ans-block"><h4>📝 Polar vs Non-Polar (1.5 Marks)</h4><ul><li><strong>Polarity:</strong> Separation of electric charge leading to a net dipole moment (<code>μ ≠ 0</code>).</li><li><strong>Polar Examples:</strong> <code>H₂O, HCl, NH₃, CH₃OH</code>.</li><li><strong>Non-Polar Examples:</strong> <code>CH₄, CO₂ (linear), CCl₄, H₂, C₆H₆</code> (<code>μ = 0</code>).</li></ul></div>"""
    },
    {
        "id": "c24_1f", "scene": "chem_nmr", "code": "Q1 (f)", "unit": "Part A (Compulsory)", "marks": 1.5,
        "title": "How many NMR peaks do HCl, CH4, and CH3CH2Cl show?",
        "title_hi": "HCl (1), CH₄ (1) और CH₃CH₂Cl (2) में ¹H NMR Peaks",
        "components": ["HCl: 1 Peak", "CH₄: 1 Peak (4 Equivalent H)", "CH₃CH₂Cl: 2 Peaks (Triplet & Quartet)"],
        "segments": [{"title": "HCl, CH4 और CH3CH2Cl के NMR Peaks", "speech": "प्रश्न एक एफ है — एच सी एल, सी एच फोर और सी एच थ्री सी एच टू सी एल में कितने एन एम आर पीक बनेंगे। एच सी एल में एक प्रोटॉन है तो एक पीक मिलेगा। मीथेन के चारों हाइड्रोजन एक समान हैं इसलिए एक ही पीक मिलेगा। और क्लोरोइथेन सी एच थ्री सी एच टू सी एल में दो अलग-अलग सेट हैं — इसलिए कुल दो पीक मिलेंगे!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 👕 एक जैसे रंग की टी-शर्ट गिनना</h4><p><strong>HCl</strong> में 1 तरह का H → <strong>1 peak</strong>; <strong>CH₄</strong> के चारों H एक जैसे → <strong>1 peak</strong>; <strong>CH₃–CH₂Cl</strong> में CH₃ और CH₂ दो अलग समूह हैं → <strong>2 peaks!</strong></p></div>
        <div class="ans-block"><h4>📝 Answer (1.5 Marks)</h4><ul><li><code>HCl</code> → <strong>1 ¹H NMR peak</strong></li><li><code>CH₄</code> → <strong>1 ¹H NMR peak</strong> (all 4 protons equivalent)</li><li><code>CH₃CH₂Cl</code> → <strong>2 ¹H NMR peaks</strong> (CH₃ triplet &amp; CH₂ quartet)</li></ul></div>"""
    },
    {
        "id": "c24_1g", "scene": "chem_nernst", "code": "Q1 (g)", "unit": "Part A (Compulsory)", "marks": 1.5,
        "title": "Discuss the Nernst equation and its application in predicting cell voltages.",
        "title_hi": "Nernst Equation से Cell Voltage (E_cell) निकालना",
        "components": ["E_cell = E°_cell - (0.0591/n)log Q", "Concentration Effect", "Galvanic Cell Voltmeter"],
        "segments": [{"title": "Cell Voltage निकालने में Nernst Equation", "speech": "प्रश्न एक जी है — नर्नस्ट समीकरण और सेल वोल्टेज बताने में इसका उपयोग। किसी गैर-स्टैंडर्ड सांद्रता और पच्चीस डिग्री सेल्सियस पर सेल वोल्टेज ई सेल बराबर ई नॉट सेल माइनस शून्य दशमलव शून्य पांच नौ एक बटे एन लॉग एनोड आयन बटे कैथोड आयन से आसानी से निकाला जा सकता है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🔋 बैटरी में आयन कम होने पर Voltage गिरना</h4><p>Nernst Equation बताती है कि reactant/product की concentration बदलने पर Galvanic cell का exact voltage कितना होगा।</p></div>
        <div class="ans-block"><h4>📝 Equation &amp; Prediction (1.5 Marks)</h4><div class="formula-box">E_cell = E°_cell - (0.0591 / n) log₁₀ ([Products] / [Reactants])  at 298 K</div><p>If calculated <code>E_cell &gt; 0</code>, the cell operates spontaneously and predicts exact voltage at any ion concentration.</p></div>"""
    },
    {
        "id": "c24_1h", "scene": "chem_corrosion", "code": "Q1 (h)", "unit": "Part A (Compulsory)", "marks": 1.5,
        "title": "What is corrosion and how does it occur in Iron?",
        "title_hi": "Corrosion (Rusting of Iron: Fe₂O₃·xH₂O Electrochemical Mechanism)",
        "components": ["Iron Anode (Fe → Fe²⁺ + 2e⁻)", "Oxygen Cathode (O₂ + H₂O)", "Hydrated Ferric Oxide Rust"],
        "segments": [{"title": "Iron में Corrosion (जंग लगने) की प्रक्रिया", "speech": "प्रश्न एक एच है — संक्षारण क्या है और लोहे में जंग कैसे लगता है। नमी और हवा के संपर्क में आने पर लोहे पर छोटे विद्युत-रासायनिक सेल बन जाते हैं। एनोड पर लोहा ऑक्सीकृत होकर एफ ई टू प्लस बनाता है और कैथोड पर ऑक्सीजन व पानी मिलकर ओ एच माइनस बनाते हैं। अंततः भूरा हाइड्रेटेड आयरन ऑक्साइड यानी जंग बन जाता है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🚲 बारिश में साइकिल की चेन लाल-भूरी पड़ जाना</h4><p>पानी और हवा मिलते ही लोहा छोटी-सी बैटरी बन जाता है — एक जगह लोहा घुलता है (Anode) और दूसरी जगह हवा से जुड़कर भूरा जंग (<code>Fe₂O₃·xH₂O</code>) बना देता है!</p></div>
        <div class="ans-block"><h4>📝 Mechanism of Rusting (1.5 Marks)</h4><ul><li><strong>Anode:</strong> <code>Fe(s) → Fe²⁺(aq) + 2e⁻</code> (Oxidation)</li><li><strong>Cathode:</strong> <code>O₂(g) + 4H⁺ + 4e⁻ → 2H₂O</code></li><li><strong>Rust Formation:</strong> <code>Fe²⁺</code> oxidizes further to hydrated ferric oxide: <strong><code>Fe₂O₃ · xH₂O</code></strong> (brown rust).</li></ul></div>"""
    },
    {
        "id": "c24_1i", "scene": "chem_zeff", "code": "Q1 (i)", "unit": "Part A (Compulsory)", "marks": 1.5,
        "title": "What is meant by an effective nuclear charge?",
        "title_hi": "Effective Nuclear Charge (Z_eff = Z - σ, Shielding Effect)",
        "components": ["Positive Nucleus (+Z)", "Inner Shielding Electrons (σ)", "Outer Valence Electron Pull"],
        "segments": [{"title": "Effective Nuclear Charge (Z_eff) और Shielding", "speech": "प्रश्न एक आई है — इफेक्टिव न्यूक्लियर चार्ज से क्या आशय है। किसी परमाणु के बाहरी इलेक्ट्रॉन को नाभिक की पूरी ताकत महसूस नहीं होती, क्योंकि अंदर वाले इलेक्ट्रॉन एक पर्दा या शील्डिंग प्रभाव डालकर आकर्षण को कम कर देते हैं। इसलिए बाहरी इलेक्ट्रॉन द्वारा महसूस होने वाला वास्तविक धनावेश जेड इफेक्टिव बराबर जेड माइनस सिग्मा कहलाता है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🔥 आग के सामने बैठे लोगों की भीड़</h4><p>बीच में बैठे लोग (inner electrons) अंगीठी की गर्मी रोक लेते हैं (<strong>Shielding σ</strong>), इसलिए पीछे बैठे आदमी (outer electron) को कम गर्मी (<strong>Z_eff = Z - σ</strong>) मिलती है!</p></div>
        <div class="ans-block"><h4>📝 Answer (1.5 Marks)</h4><div class="formula-box">Z_eff = Z - σ   (where Z = atomic number, σ = screening/shielding constant)</div><p>It is the net positive charge actually experienced by an outer-shell electron after accounting for inner-shell electron repulsion (increases left-to-right across a period).</p></div>"""
    },
    {
        "id": "c24_1j", "scene": "chem_gibbs", "code": "Q1 (j)", "unit": "Part A (Compulsory)", "marks": 1.5,
        "title": "How is free energy related to electromotive force (emf) in electrochemical reactions?",
        "title_hi": "Free Energy & EMF Relation (ΔG = -nFE_cell)",
        "components": ["Gibbs Free Energy ΔG", "Cell EMF (E_cell)", "ΔG° = -nFE° = -RT ln K"],
        "segments": [{"title": "ΔG और EMF के बीच संबंध", "speech": "प्रश्न एक जे है — विद्युत-रासायनिक अभिक्रियाओं में मुक्त ऊर्जा डेल्टा जी और ई एम एफ कैसे संबंधित हैं। जब सेल एन मोल इलेक्ट्रॉन प्रवाहित करता है तो किया गया अधिकतम विद्युत कार्य एन एफ ई सेल के बराबर होता है। इसलिए डेल्टा जी बराबर माइनस एन एफ ई सेल होता है — यानी सेल के स्पॉन्टेनियस चलने के लिए ई एम एफ पॉजिटिव होना जरूरी है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — ⚡ बैटरी की ताकत (EMF) से मिलने वाला काम (Work)</h4><p>जितना ज़्यादा बैटरी का voltage (<code>E</code>), उतना ज़्यादा काम मिलेगा — और जब <code>E &gt; 0</code> होता है, तभी <code>ΔG &lt; 0</code> (रिएक्शन खुद चलता है)!</p></div>
        <div class="ans-block"><h4>📝 Relation (1.5 Marks)</h4><div class="formula-box">ΔG = -n F E_cell &nbsp;&nbsp;|&nbsp;&nbsp; ΔG° = -n F E°_cell = -RT ln K</div><p>Where <code>n</code> = moles of electrons transferred, <code>F</code> = Faraday constant (96500 C/mol). Positive <code>E_cell</code> gives negative <code>ΔG</code> (spontaneous cell).</p></div>"""
    },
    {
        "id": "c24_2a", "scene": "chem_entropy", "code": "Q2 (a)", "unit": "Part B — Q2", "marks": 10,
        "title": "Discuss entropy and free energy. Methods for calculating ΔS and ΔG and their significance in predicting feasibility.",
        "title_hi": "Entropy (ΔS) & Free Energy (ΔG) — Calculation & Reaction Feasibility (10 Marks)",
        "components": ["Solid → Liquid → Gas Disorder", "ΔS = q_rev / T & ΔS° = ΣS°_prod - ΣS°_react", "ΔG = ΔH - TΔS Feasibility Table"],
        "segments": [{"title": "Entropy और Gibbs Free Energy क्या हैं?", "speech": "प्रश्न दो ए दस नंबर का प्रश्न है — एंट्रॉपी और फ्री एनर्जी क्या हैं, इनकी गणना कैसे करते हैं और अभिक्रिया की संभवता में इनका महत्व। एंट्रॉपी किसी सिस्टम की अव्यवस्था यानी रैंडमनेस की माप है — ठोस से द्रव और गैस बनने पर एंट्रॉपी बढ़ती है। डेल्टा एस बराबर क्यू रिवर्सिबल बटे टी होता है।"}, {"title": "ΔG की गणना और Feasibility Criteria", "speech": "किसी अभिक्रिया के लिए डेल्टा जी नॉट बराबर प्रोडक्ट्स की गिब्स ऊर्जा माइनस रिएक्टेंट्स की ऊर्जा, या डेल्टा एच माइनस टी डेल्टा एस से निकलता है। यदि डेल्टा जी निगेटिव है तो अभिक्रिया संभव यानी फिजिबल है, चाहे डेल्टा एच पॉजिटिव ही क्यों न हो!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🧊 बर्फ का पिघलना और 🧹 कमरे का बिखरना</h4><p>कमरा अपने आप बिखरता है (<strong>Entropy ΔS ↑</strong>), और कोई भी काम तभी अपने आप होगा जब <strong>ΔG = ΔH - TΔS &lt; 0</strong> हो!</p></div>
        <div class="ans-block"><h4>📝 Calculations &amp; Feasibility (10 Marks)</h4><ul><li><strong>Entropy Calculation:</strong> <code>ΔS = q_rev / T</code>; Phase change: <code>ΔS_vap = ΔH_vap / T_b</code>; Standard reaction: <code>ΔS° = Σ S°(products) - Σ S°(reactants)</code>.</li><li><strong>Free Energy Calculation:</strong> <code>ΔG = ΔH - TΔS</code>; <code>ΔG° = Σ ΔG_f°(prod) - Σ ΔG_f°(react)</code>; <code>ΔG° = -RT ln K = -nFE°</code>.</li><li><strong>Feasibility:</strong> Always feasible when <code>ΔH &lt; 0, ΔS &gt; 0</code>; Feasible at high T when <code>ΔH &gt; 0, ΔS &gt; 0</code>; Never feasible when <code>ΔH &gt; 0, ΔS &lt; 0</code>.</li></ul></div>"""
    },
    {
        "id": "c24_2b", "scene": "chem_chiral", "code": "Q2 (b)", "unit": "Part B — Q2", "marks": 5,
        "title": "What is Chirality and how does it relate to the concept of optical activity in molecules?",
        "title_hi": "Chirality & Optical Activity (Polarimeter & Plane-Polarized Light) (5 Marks)",
        "components": ["Chiral Carbon Mirror Pair", "Polarizer & Plane-Polarized Light", "Dextrorotatory (+/d) & Levorotatory (-/l)"],
        "segments": [{"title": "Chirality और Optical Activity में संबंध", "speech": "प्रश्न दो बी है — कायरलिटी क्या है और यह अणुओं की ऑप्टिकल एक्टिविटी से कैसे जुड़ी है। वे अणु जो अपने दर्पण प्रतिबिंब पर अध्यारोपित नहीं होते कायरल कहलाते हैं। जब पोलेरीमीटर में प्लेन-पोलेराइज्ड लाइट को कायरल विलयन से गुजारा जाता है, तो अणु प्रकाश के तल को दाईं यानी डेक्सट्रो या बाईं यानी लीवो दिशा में घुमा देते हैं — यही ऑप्टिकल एक्टिविटी है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🕶️ Polarized चश्मे से घूमती हुई रोशनी देखना</h4><p>Chiral molecules अपने asymmetrical shape की वजह से Plane-Polarized Light के तल को दाईं (<code>d/+</code>) या बाईं (<code>l/-</code>) तरफ मोड़ देते हैं — यही <strong>Optical Activity</strong> है!</p></div>
        <div class="ans-block"><h4>📝 Chirality &amp; Optical Activity (5 Marks)</h4><ul><li><strong>Chirality:</strong> Property of asymmetry where a molecule's mirror image is non-superimposable (lacks σ and i).</li><li><strong>Optical Activity:</strong> Ability of a chiral substance to rotate the plane of plane-polarized light (measured via Polarimeter: <code>[α] = α / (l·c)</code>).</li><li>One enantiomer rotates light clockwise (<code>d/+</code>), the mirror enantiomer rotates equally counterclockwise (<code>l/-</code>); a 50:50 racemic mixture is optically inactive.</li></ul></div>"""
    },
    {
        "id": "c24_3a", "scene": "chem_jablonski", "code": "Q3 (a)", "unit": "Part B — Q3", "marks": 8,
        "title": "Differentiate between fluorescence and phosphorescence using the Jablonski diagram.",
        "title_hi": "Jablonski Diagram: Fluorescence vs Phosphorescence (8 Marks)",
        "components": ["Singlet S₀, S₁, S₂", "Internal Conversion (IC)", "Intersystem Crossing (ISC → T₁)", "Prompt vs Delayed Light"],
        "segments": [{"title": "Jablonski Diagram में सभी Energy Transitions", "speech": "प्रश्न तीन ए है — जेब्लोंस्की डायग्राम की मदद से फ्लोरोसेंस और फॉस्फोरोसेंस में अंतर बताइए। डायग्राम में देखिए: पहले अणु फोटॉन सोखकर एस जीरो से एस टू या एस वन में जाता है। इंटरनल कन्वर्जन से वह एस वन की निचली सतह पर आता है। यहां से सीधे एस जीरो में लौटने पर तेज फ्लोरोसेंस चमक निकलती है। लेकिन अगर वह इंटरसिस्टम क्रॉसिंग से ट्रिपलेट स्टेट टी वन में चला जाए, तो धीरे-धीरे फॉस्फोरोसेंस प्रकाश उत्सर्जित होता है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🎢 दो अलग-अलग झूले (सीधा रास्ता vs रुकावट वाला रास्ता)</h4><p><code>S₁ → S₀</code> सीधा फिसलकर तुरंत लाइट देना = <strong>Fluorescence</strong>; <code>S₁ → T₁ → S₀</code> स्पिन बदलकर धीरे-धीरे चमकना = <strong>Phosphorescence</strong>!</p></div>
        <div class="ans-block"><h4>📊 Jablonski Comparison (8 Marks)</h4><table class="exam-table"><thead><tr><th>Property</th><th>Fluorescence</th><th>Phosphorescence</th></tr></thead><tbody><tr><td><strong>Transition</strong></td><td><code>S₁ → S₀</code> (Spin-allowed)</td><td><code>T₁ → S₀</code> (Spin-forbidden via ISC)</td></tr><tr><td><strong>Lifetime</strong></td><td>Fast (~10⁻⁹ to 10⁻⁷ s)</td><td>Slow (~10⁻³ s to minutes/hours)</td></tr><tr><td><strong>Afterglow</strong></td><td>Stops immediately when light is off</td><td>Persists even after light is turned off</td></tr></tbody></table></div>"""
    },
    {
        "id": "c24_3b", "scene": "chem_ptype", "code": "Q3 (b)", "unit": "Part B — Q3", "marks": 8,
        "title": "How does doping affect the band structure of solids? Explain role of dopants in semiconductors.",
        "title_hi": "Doping & Band Structure of Semiconductors (n-Type vs p-Type) (8 Marks)",
        "components": ["Intrinsic Band Gap (Eg)", "n-Type Donor Level (P/As)", "p-Type Acceptor Level (B/Ga)", "Fermi Level Shift"],
        "segments": [{"title": "Doping से Band Structure में बदलाव", "speech": "प्रश्न तीन बी है — डोपिंग ठोस पदार्थों की बैंड संरचना को कैसे प्रभावित करती है। शुद्ध सिलिकॉन में कंडक्शन और वैलेंस बैंड के बीच ऊर्जा अंतराल के कारण चालकता कम होती है। ग्रुप पंद्रह का पेंटावैलेंट डोपेंट मिलाने पर कंडक्शन बैंड के ठीक नीचे डोनर लेवल और फर्मी लेवल ऊपर खिसक जाता है, जिससे इलेक्ट्रॉन आसानी से करंट चलाते हैं। वहीं ग्रुप तेरह का ट्राइवैलेंट डोपेंट वैलेंस बैंड के ठीक ऊपर एक्सेप्टर लेवल बनाकर होल्स से चालकता लाखों गुना बढ़ा देता है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🌉 नदी पार करने के लिए बीच में पिलर लगाना</h4><p>Intrinsic semiconductor में बड़ा Band Gap कूदना मुश्किल है, पर <strong>n-type</strong> या <strong>p-type</strong> doping बीच में एक नया energy level जोड़कर current flow को लाखों गुना आसान बना देती है!</p></div>
        <div class="ans-block"><h4>📝 Role of Dopants on Band Structure (8 Marks)</h4><ul><li><strong>n-Type Doping (Group 15: P, As, Sb):</strong> Adds extra electrons, introducing a discrete <strong>Donor Level</strong> (~0.01–0.05 eV below Conduction Band) and shifting the Fermi level upward.</li><li><strong>p-Type Doping (Group 13: B, Al, Ga):</strong> Creates electron vacancies (holes), introducing an <strong>Acceptor Level</strong> just above the Valence Band and shifting the Fermi level downward.</li></ul></div>"""
    },
    {
        "id": "c24_4", "scene": "chem_ellingham", "code": "Q4", "unit": "Part B — Q4", "marks": 15,
        "title": "What do you understand by Ellingham diagram? Information on stability of metal oxides, free energy & metallurgy applications.",
        "title_hi": "Ellingham Diagram — Oxide Stability, ΔG° Analysis & Metallurgy (15 Marks)",
        "components": ["ΔG° vs T Oxide Curves", "Relative Oxide Stability", "Slope Changes at Melting/Boiling", "Fe₂O₃ Reduction by CO/C"],
        "segments": [{"title": "Ellingham Diagram से Oxide Stability और Metallurgy", "speech": "प्रश्न चार पंद्रह नंबर का प्रश्न है — एलिंगहम डायग्राम क्या है, विभिन्न तापमान पर धातु ऑक्साइड की स्थिरता, मुक्त ऊर्जा और धातुकर्म में उपयोग। इस ग्राफ में जिस धातु ऑक्साइड की रेखा जितनी नीचे होती है, वह उतना ही अधिक स्थिर होता है — जैसे एम जी ओ और एल्युमिना। तापमान बढ़ने पर डेल्टा जी कम निगेटिव होता है यानी स्थिरता घटती है। नीचे वाली धातु या कार्बन ऊपर वाली धातु के ऑक्साइड को आसानी से रिड्यूस कर सकती है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🏆 Thermal Stability Leaderboard</h4><p>Ellingham graph में जो Metal Oxide सबसे <strong>नीचे</strong> है (जैसे MgO, Al₂O₃), वह सबसे ज़्यादा ताकतवर/stable है; और Carbon की नीचे जाती रेखा ज़्यादातर ऑक्साइड्स से oxygen छीन सकती है!</p></div>
        <div class="ans-block"><h4>📝 Complete 15-Mark Analysis</h4><ul><li><strong>Stability of Oxides:</strong> Lower ΔG° curve = greater thermodynamic stability. Upward slopes mean oxide stability decreases as temperature rises; upward bends appear at melting/boiling points of metal/oxide.</li><li><strong>Free Energy Principle:</strong> For coupled reaction <code>M' + MO → M'O + M</code>, net <code>ΔG° = ΔG°(M'O) - ΔG°(MO) &lt; 0</code> whenever M' curve lies below M curve.</li><li><strong>Metallurgy:</strong> Above ~983 K, <code>C → CO</code> curve drops below <code>FeO</code>, enabling coke reduction in Blast Furnace; Al reduces Cr₂O₃ in Thermite process.</li></ul></div>"""
    },
    {
        "id": "c24_5a", "scene": "chem_butadiene", "code": "Q5 (a)", "unit": "Part B — Q5", "marks": 5,
        "title": "Discuss the pi-molecular orbital diagram of butadiene.",
        "title_hi": "Pi-Molecular Orbital Diagram of 1,3-Butadiene (5 Marks)",
        "components": ["4 π-Electrons Filling", "ψ₁, ψ₂ (Bonding)", "ψ₃*, ψ₄* (Anti-bonding)", "0, 1, 2, 3 Nodes"],
        "segments": [{"title": "Butadiene MO Diagram और Nodes", "speech": "प्रश्न पांच ए है — ब्यूटाडाइन का पाई मॉलिक्यूलर ऑर्बिटल डायग्राम। चार पी-जेड ऑर्बिटल्स मिलकर साई वन, साई टू, साई थ्री स्टार और साई फोर स्टार बनाते हैं। ऊर्जा बढ़ने के साथ नोड्स की संख्या शून्य, एक, दो और तीन होती जाती है, और चार पाई इलेक्ट्रॉन नीचे के दो बॉन्डिंग ऑर्बिटल्स में भरते हैं।"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🎵 गिटार की तार के 0, 1, 2, 3 नोड्स वाले कंपन</h4><p>जैसे-जैसे energy बढ़ती है, <code>ψ₁ → ψ₂ → ψ₃* → ψ₄*</code> में sign पलटने वाले <strong>Nodes (0, 1, 2, 3)</strong> बढ़ते जाते हैं!</p></div>
        <div class="ans-block"><h4>📝 Butadiene π-MO Diagram (5 Marks)</h4><p><code>1,3-Butadiene (CH₂=CH–CH=CH₂)</code> has 4 p-orbitals forming 4 π-MOs filled with 4 π-electrons: <code>ψ₁² ψ₂² ψ₃*⁰ ψ₄*⁰</code> (HOMO = ψ₂ with 1 node, LUMO = ψ₃* with 2 nodes).</p></div>"""
    },
    {
        "id": "c24_5b", "scene": "chem_en", "code": "Q5 (b)", "unit": "Part B — Q5", "marks": 10,
        "title": "What is Electronegativity? Explain periodic trends and implications for bond polarity and chemical reactivity.",
        "title_hi": "Electronegativity — Periodic Trends, Bond Polarity & Reactivity (10 Marks)",
        "components": ["Period Trend (Left → Right ↑)", "Group Trend (Top → Bottom ↓)", "Bond Polarity (δ+ / δ-)", "Acid Strength & Reactivity"],
        "segments": [{"title": "Electronegativity Trends, Polarity और Chemical Reactivity", "speech": "प्रश्न पांच बी दस नंबर का प्रश्न है — इलेक्ट्रोनेगेटिविटी क्या है, आवर्त सारणी में इसके ट्रेंड्स और बॉन्ड पोलैरिटी व रासायनिक क्रियाशीलता पर प्रभाव। आवर्त सारणी में बाएं से दाएं जाने पर परमाणु आकार घटने और जेड इफेक्टिव बढ़ने से इलेक्ट्रोनेगेटिविटी बढ़ती है, जिसमें फ्लोरीन सर्वाधिक चार शून्य पर है। ऊपर से नीचे जाने पर आकार बढ़ने से यह घटती है। अधिक अंतर होने पर बॉन्ड अधिक पोलर और अम्लीय या आयनिक बनता है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🧲 छोटा आकार = ज़्यादा मज़बूत Electron खिंचाव</h4><p>Period में बाएं से दाएं (Li → F) size छोटा होता है तो Electronegativity बढ़ती है (F = 4.0 सबसे ज़्यादा); Group में नीचे (F → I) size बढ़ने से घटती है!</p></div>
        <div class="ans-block"><h4>📝 Periodic Trends &amp; Implications (10 Marks)</h4><ul><li><strong>Across a Period (L → R):</strong> Increases due to increasing nuclear charge (<code>Z_eff</code>) and decreasing atomic radius.</li><li><strong>Down a Group (Top → Bottom):</strong> Decreases due to increasing atomic size and shielding effect.</li><li><strong>Bond Polarity:</strong> Greater <code>Δχ</code> produces stronger partial charges (<code>Hδ⁺–Fδ⁻ &gt; HCl &gt; HBr &gt; HI</code>).</li><li><strong>Reactivity &amp; Acidity:</strong> High Δχ leads to ionic character, strong H-bonding, and determines acidic/basic nature of oxides (non-metal oxides are acidic).</li></ul></div>"""
    },
    {
        "id": "c24_6a", "scene": "chem_cft", "code": "Q6 (a)", "unit": "Part B — Q6", "marks": 10,
        "title": "Explain Crystal Field Theory (CFT) and energy level diagram of transition metals. Differentiate Octahedral and Tetrahedral CFT diagrams.",
        "title_hi": "Crystal Field Theory (CFT) — Octahedral (t₂g, e_g) vs Tetrahedral (e, t₂) (10 Marks)",
        "components": ["5 Degenerate d-Orbitals", "Octahedral Splitting (Δo: t₂g below, e_g above)", "Tetrahedral Splitting (Δt = 4/9 Δo: e below, t₂ above)", "Ligand Approach Geometry"],
        "segments": [{"title": "Crystal Field Theory (CFT) का मूल सिद्धांत", "speech": "प्रश्न छह ए दस नंबर का बहुत महत्वपूर्ण प्रश्न है — क्रिस्टल फील्ड थ्योरी यानी सी एफ टी समझाइए तथा ऑक्टाहेड्रल और टेट्राहेड्रल कॉम्प्लेक्स के एनर्जी लेवल डायग्राम में अंतर बताइए। सी एफ टी में धातु आयन और लिगैंड्स के बीच शुद्ध इलेक्ट्रोस्टैटिक आकर्षण माना जाता है। जब लिगैंड्स पास आते हैं तो पांचों समान डी ऑर्बिटल्स रिपल्शन के कारण दो ऊर्जा स्तरों में टूट जाते हैं — इसे क्रिस्टल फील्ड स्प्लिटिंग कहते हैं।"}, {"title": "Octahedral (Δo) बनाम Tetrahedral (Δt) Splitting", "speech": "एनीमेशन में दोनों डायग्राम देखिए! बाईं तरफ ऑक्टाहेड्रल कॉम्प्लेक्स में छह लिगैंड्स सीधे एक्स, वाई, जेड एक्सिस से आते हैं, इसलिए ई जी ऑर्बिटल्स ऊपर जाते हैं और टी टू जी नीचे रहते हैं। दाईं तरफ टेट्राहेड्रल कॉम्प्लेक्स में चार लिगैंड्स एक्सिस के बीच से आते हैं — इसलिए टी टू ऊपर जाता है और ई नीचे रहता है, और स्प्लिटिंग डेल्टा टी बराबर चार बटे नौ डेल्टा ओ होती है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🎯 जिस रास्ते से मेहमान (Ligands) आएंगे, वहां भीड़ (Energy) बढ़ेगी!</h4><p><strong>Octahedral</strong> में 6 ligands सीधा axes पर आते हैं → <code>e_g</code> (axes पर) ऊपर जाता है। <strong>Tetrahedral</strong> में 4 ligands axes के बीच से आते हैं → <code>t₂</code> ऊपर जाता है, और <code>Δt = (4/9) Δo</code> होता है!</p></div>
        <div class="ans-block"><h4>📊 Octahedral vs Tetrahedral CFT (10 Marks)</h4><table class="exam-table"><thead><tr><th>Feature</th><th>Octahedral CFT (ML₆)</th><th>Tetrahedral CFT (ML₄)</th></tr></thead><tbody><tr><td><strong>Lower Energy Set</strong></td><td><code>t₂g</code> (d_xy, d_yz, d_xz) at <code>-0.4 Δo</code></td><td><code>e</code> (d_z², d_x²-y²) at <code>-0.6 Δt</code></td></tr><tr><td><strong>Higher Energy Set</strong></td><td><code>e_g</code> (d_x²-y², d_z²) at <code>+0.6 Δo</code></td><td><code>t₂</code> (d_xy, d_yz, d_xz) at <code>+0.4 Δt</code></td></tr><tr><td><strong>Splitting Magnitude</strong></td><td>Large <code>Δo</code> (High &amp; Low spin both possible)</td><td>Small <code>Δt = (4/9) Δo</code> (almost always High Spin)</td></tr></tbody></table></div>"""
    },
    {
        "id": "c24_6b", "scene": "chem_aromatic", "code": "Q6 (b)", "unit": "Part B — Q6", "marks": 5,
        "title": "How does Benzene contribute to the unique properties of aromaticity?",
        "title_hi": "Benzene और Aromaticity के Unique Properties (Resonance & Substitution) (5 Marks)",
        "components": ["Planar Hexagonal Ring (1.39 Å)", "6π Electron Cloud Donut", "Resonance Stabilization (150 kJ/mol)", "Electrophilic Substitution"],
        "segments": [{"title": "Benzene में Aromaticity के Unique Properties", "speech": "प्रश्न छह बी है — बेंजीन एरोमैटिसिटी के अद्वितीय गुण कैसे दिखाता है। बेंजीन में छह एसपी-टू संकरित कार्बन समतल षट्कोण बनाते हैं, जहां सभी सी-सी बॉन्ड लंबाई समान एक दशमलव तीन नौ एंग्स्ट्रॉम होती है। इसके छह डीलोकलाइज्ड पाई इलेक्ट्रॉन एक सौ पचास किलोजूल प्रति मोल की रेजोनेंस एनर्जी देते हैं — इसी वजह से बेंजीन एडिशन की बजाय इलेक्ट्रोफिलिक सब्स्टीट्यूशन रिएक्शन पसंद करता है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — 🛡️ रेज़ोनेंस की सुरक्षा कवच वाली रिंग</h4><p>Benzene के 6 π-electrons पूरे रिंग पर डोनट की तरह फैले रहते हैं, इसलिए यह अपनी stable ring को टूटने (Addition) नहीं देता बल्कि सिर्फ <code>H</code> बदलता (Substitution) है!</p></div>
        <div class="ans-block"><h4>📝 Unique Properties of Benzene (5 Marks)</h4><ul><li><strong>Equal Bond Lengths:</strong> All C–C bonds are <code>1.39 Å</code> (intermediate between single 1.54 Å and double 1.34 Å).</li><li><strong>High Resonance Energy (~150 kJ/mol):</strong> Makes benzene exceptionally stable.</li><li><strong>Reaction Preference:</strong> Undergoes <strong>Electrophilic Substitution</strong> (nitration, halogenation) rather than addition, preserving its 6π aromatic sextet.</li><li><strong>Diamagnetic Ring Current:</strong> Shifts ¹H NMR signals downfield (~7.27 ppm).</li></ul></div>"""
    },
    {
        "id": "c24_7", "scene": "chem_paracetamol", "code": "Q7", "unit": "Part B — Q7", "marks": 15,
        "title": "Main types of organic reactions with examples (substitution, addition, elimination, oxidation, reduction, cyclization, ring opening) + Synthesis of paracetamol.",
        "title_hi": "7 Types of Organic Reactions + Synthesis of Paracetamol (15 Marks)",
        "components": ["Substitution & Addition", "Elimination & Oxidation/Reduction", "Cyclization & Ring Opening", "3-Step Paracetamol Synthesis"],
        "segments": [{"title": "Organic Reactions के 7 मुख्य प्रकार", "speech": "प्रश्न सात पंद्रह नंबर का है — मुख्य कार्बनिक अभिक्रियाओं के प्रकार उदाहरण सहित बताइए और पैरासिटामोल का संश्लेषण लिखिए। सात प्रकार देखिए: पहला सब्स्टीट्यूशन जहां एक ग्रुप दूसरे को हटाता है; दूसरा एडिशन जहां डबल बॉन्ड पर अणु जुड़ते हैं; तीसरा एलिमिनेशन जहां छोटा अणु निकलकर डबल बॉन्ड बनाता है; चौथा ऑक्सीकरण; पांचवां अपचयन या रिडक्शन; छठा साइक्लाइजेशन यानी रिंग बनना; और सातवां रिंग ओपनिंग।"}, {"title": "Paracetamol Synthesis (Phenol से 3 Steps में)", "speech": "पैरासिटामोल बनाने के लिए पहले फिनॉल का नाइट्रेशन कर पैरा-नाइट्रोफिनॉल बनाते हैं, फिर एस एन व एच सी एल से रिडक्शन कर पैरा-अमीनोफिनॉल, और अंत में एसिटिक एनहाइड्राइड के साथ एसिटाइलेशन करके पैरासिटामोल तैयार होता है!"}],
        "answer_html": """
        <div class="ans-block easy-example-box"><h4>🌍 Real-Life Example — ⚽ टीम में खिलाड़ी बदलना, जोड़ना और निकालना</h4><p><strong>Substitution</strong> = 1 खिलाड़ी बदलना; <strong>Addition</strong> = 2 नए खिलाड़ी जोड़ना; <strong>Elimination</strong> = पानी/HCl निकालकर double bond बनाना!</p></div>
        <div class="ans-block"><h4>📝 7 Organic Reaction Types (15 Marks)</h4><ol><li><strong>Substitution:</strong> <code>CH₃Cl + OH⁻ → CH₃OH + Cl⁻</code></li><li><strong>Addition:</strong> <code>CH₂=CH₂ + Br₂ → BrCH₂–CH₂Br</code></li><li><strong>Elimination:</strong> <code>CH₃CH₂OH —(H₂SO₄, 170°C)→ CH₂=CH₂ + H₂O</code></li><li><strong>Oxidation:</strong> <code>CH₃CH₂OH —(KMnO₄)→ CH₃COOH</code></li><li><strong>Reduction:</strong> <code>R–NO₂ + 6[H] —(Sn/HCl)→ R–NH₂ + 2H₂O</code></li><li><strong>Cyclization:</strong> <code>1,3-Butadiene + Ethene → Cyclohexene</code> (Diels-Alder)</li><li><strong>Ring Opening:</strong> <code>Ethylene oxide + H₂O/H⁺ → HO–CH₂CH₂–OH</code></li></ol>
          <h4>💊 Synthesis of Paracetamol</h4><p><code>Phenol —(HNO₃/H₂SO₄)→ p-Nitrophenol —(Sn/HCl)→ p-Aminophenol —((CH₃CO)₂O)→ Paracetamol</code></p></div>"""
    }
]
