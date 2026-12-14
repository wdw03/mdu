# Dec 2022 Paper — Compulsory Q1(a-h) + Unit I & II (Q2-Q5)

DEC2022_PART1 = [
    {
        "id": "d22_q1a",
        "code": "Q1 (a)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is random scan system?",
        "title_hi": "Random Scan System (Vector Display) क्या है?",
        "components": ["Electron Gun", "Refresh Display File (Commands)", "Vector Deflection System", "Phosphor CRT Screen"],
        "segments": [
            {
                "title": "Random Scan (Vector) System की परिभाषा",
                "speech": "नमस्ते दोस्तों! दिसंबर दो हजार बाईस पेपर का पहला प्रश्न है — रैंडम स्कैन सिस्टम क्या है। इसे वेक्टर या स्ट्रोक राइटिंग डिस्प्ले भी कहते हैं। इसमें इलेक्ट्रॉन बीम पूरी स्क्रीन को लाइन बाई लाइन स्कैन नहीं करती, बल्कि सीधे उन्हीं कोऑर्डिनेट्स पर जाती है जहां चित्र या लाइन बनानी होती है।"
            },
            {
                "title": "Display File और Real-World Uses",
                "speech": "स्क्रीन पर देखिए, चित्र के सारे निर्देश रिफ्रेश डिस्प्ले फाइल में लाइन कमांड्स के रूप में सेव रहते हैं। बीम सीधे एक वर्टेक्स से दूसरे वर्टेक्स पर चलती है, जिससे बिना सीढ़ी वाले बिल्कुल शार्प और स्मूद वेक्टर ग्राफिक्स बनते हैं। इसका उपयोग कैड प्लॉटर और इंजीनियरिंग वायरफ्रेम मॉडल बनाने में होता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Random Scan System</strong> (जिसे <em>Vector Display</em> या <em>Calligraphic Display</em> भी कहते हैं) में electron beam पूरी screen scan करने के बजाय सीधे उन्हीं lines और vertices पर जाती है जिन्हें draw करना होता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Exam-Ready Answer (2 Marks)</h4>
          <ul>
            <li><strong>Working:</strong> Picture definition is stored as a set of line-drawing commands in a memory area called the <strong>Refresh Display File</strong> (Display List).</li>
            <li><strong>High Resolution:</strong> Draws crisp, smooth straight lines with zero staircase (aliasing) effect.</li>
            <li><strong>Limitation &amp; Use:</strong> Cannot display realistic shaded images; ideal for CAD/CAM wireframe models and oscilloscopes.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q1b",
        "code": "Q1 (b)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is meant by coordinate systems transformation?",
        "title_hi": "Coordinate Systems Transformation क्या होता है?",
        "components": ["Modeling Coordinates (MC)", "World Coordinates (WC)", "Viewing Coordinates (VC)", "Device Coordinates (DC)"],
        "segments": [
            {
                "title": "Coordinate Systems Transformation का अर्थ",
                "speech": "प्रश्न एक बी है — कोऑर्डिनेट सिस्टम्स ट्रांसफॉर्मेशन से क्या तात्पर्य है। कंप्यूटर ग्राफिक्स में किसी एक कोऑर्डिनेट सिस्टम से दूसरे कोऑर्डिनेट सिस्टम में किसी पॉइंट या ऑब्जेक्ट के कोऑर्डिनेट्स को बदलना ही कोऑर्डिनेट सिस्टम ट्रांसफॉर्मेशन कहलाता है।"
            },
            {
                "title": "Modeling से Device Coordinates तक Live Flow",
                "speech": "एनीमेशन में देखिए: सबसे पहले मॉडल अपने लोकल मॉडलिंग कोऑर्डिनेट्स में बनता है, फिर वर्ल्ड कोऑर्डिनेट्स में ट्रांसफॉर्म होता है, वहां से कैमरे के व्यूइंग कोऑर्डिनेट्स में, और अंत में मॉनिटर के डिवाइस कोऑर्डिनेट्स यानी पिक्सेल्स में बदल जाता है। इसमें ट्रांसलेशन और रोटेशन मैट्रिक्स का उपयोग होता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p>किसी object के points को एक coordinate system (जैसे Modeling या World Space) से दूसरे coordinate system (जैसे Viewing या Screen Pixels) में convert करना <strong>Coordinate Systems Transformation</strong> कहलाता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Exam-Ready Answer (2 Marks)</h4>
          <div class="formula-box">MC (Object Space) → WC (Scene Space) → VC (Camera Space) → NDC → DC (Screen Pixels)</div>
          <ul>
            <li>Performed by translating the new origin and rotating axes to align with the target frame: <code>M = R · T</code>.</li>
            <li>Essential for placing multiple objects into one scene, positioning cameras, and mapping graphics onto any display resolution.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q1c",
        "code": "Q1 (c)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is 2D viewing transformation?",
        "title_hi": "2D Viewing Transformation (Window से Viewport Mapping)",
        "components": ["2D World Scene", "Selected World Window", "Clipping Boundary", "2D Monitor Viewport"],
        "segments": [
            {
                "title": "2D Viewing Transformation क्या है?",
                "speech": "प्रश्न एक सी है — टू डी व्यूइंग ट्रांसफॉर्मेशन क्या है। जब हम बड़े टू डी वर्ल्ड सीन के किसी चुने हुए आयताकार हिस्से यानी विंडो को कंप्यूटर स्क्रीन के किसी हिस्से यानी व्यूपोर्ट पर मैप करते हैं, तो उस प्रक्रिया को टू डी व्यूइंग ट्रांसफॉर्मेशन कहते हैं।"
            },
            {
                "title": "Window-to-Viewport Scaling और Mapping",
                "speech": "एनीमेशन में देखिए: बाईं तरफ वर्ल्ड कोऑर्डिनेट्स में से हरी विंडो चुनी जाती है, बाहर का हिस्सा क्लिप होता है, और दाईं तरफ मॉनिटर के व्यूपोर्ट में फिट होकर स्केल हो जाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p>World Coordinates में चुने गए <strong>Window</strong> area को Device Screen के <strong>Viewport</strong> area में convert और map करने की प्रक्रिया को <strong>2D Viewing Transformation</strong> (Window-to-Viewport transformation) कहते हैं।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Formula (2 Marks)</h4>
          <div class="formula-box">xv = xvmin + (xw - xwmin)·sx,   yv = yvmin + (yw - ywmin)·sy</div>
          <p>Where scaling factors are <code>sx = (xvmax - xvmin)/(xwmax - xwmin)</code> and <code>sy = (yvmax - yvmin)/(ywmax - ywmin)</code>.</p>
        </div>
        """
    },
    {
        "id": "d22_q1d",
        "code": "Q1 (d)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is interactive computer graphics? State its relevance.",
        "title_hi": "Interactive Computer Graphics और इसका महत्व (Relevance)",
        "components": ["User Input (Mouse / Touch / Stylus)", "Real-Time Application & GPU", "Frame Buffer Feedback Loop", "Live Display Monitor"],
        "segments": [
            {
                "title": "Interactive Computer Graphics क्या है?",
                "speech": "प्रश्न एक डी है — इंटरैक्टिव कंप्यूटर ग्राफिक्स क्या है और इसका क्या महत्व है। इंटरैक्टिव कंप्यूटर ग्राफिक्स में यूजर और कंप्यूटर के बीच दोतरफा संवाद होता है। यूजर माउस, कीबोर्ड या टचस्क्रीन से इनपुट देता है और स्क्रीन पर चित्र तुरंत बदल जाता है।"
            },
            {
                "title": "Real-Time Feedback Loop और Relevance",
                "speech": "एनीमेशन में देखिए: जैसे ही माउस या कंट्रोलर से सिग्नल जाता है, सी पी यू तुरंत थ्री डी ऑब्जेक्ट को घुमाता है। यही रीयल-टाइम कंट्रोल वीडियो गेम्स, कैड डिजाइनिंग, फ्लाइट सिमुलेटर और आज के सभी जी यू आई ऐप्स को संभव बनाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Interactive Computer Graphics</strong> में user input devices (Mouse, Keyboard, Touchscreen, VR Controller) के जरिए screen पर दिख रहे graphics को <strong>real-time में control और modify</strong> कर सकता है (two-way communication)।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Relevance / Importance (2 Marks)</h4>
          <ul>
            <li><strong>Two-Way Interaction:</strong> Unlike passive graphics (movies/printed charts), user actions immediately update the Frame Buffer and display.</li>
            <li><strong>Applications:</strong> Essential for CAD/CAM modeling, 3D video games, flight simulators, medical surgery training, and modern Operating System GUIs.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q1e",
        "code": "Q1 (e)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What are viewing coordinates? Illustrate.",
        "title_hi": "Viewing Coordinates (Camera Space Axes u, v, n) क्या हैं?",
        "components": ["View Reference Point (VRP)", "View Plane Normal (N)", "View-Up Vector (V)", "Orthonormal UVN Axes"],
        "segments": [
            {
                "title": "Viewing Coordinates क्या होते हैं?",
                "speech": "प्रश्न एक ई है — व्यूइंग कोऑर्डिनेट्स क्या हैं, चित्र सहित समझाइए। जब हम अपने वर्चुअल कैमरे के हिसाब से एक नया कोऑर्डिनेट सिस्टम सेट करते हैं, तो उसे व्यूइंग कोऑर्डिनेट सिस्टम कहते हैं।"
            },
            {
                "title": "VRP और u, v, n Axes का Illustration",
                "speech": "एनीमेशन में देखिए: कैमरे की पोजीशन को वी आर पी कहते हैं। देखने की दिशा एन एक्सिस होती है, ऊपर की दिशा वी एक्सिस, और दाईं तरफ यू एक्सिस होती है। वर्ल्ड ऑब्जेक्ट्स को इसी यू वी एन फ्रेम में लाकर स्क्रीन पर प्रोजेक्ट किया जाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Viewing Coordinates</strong> virtual camera के अपने coordinate axes होते हैं (2D में <code>u, v</code> और 3D में <code>u, v, n</code>) जो तय करते हैं कि camera कहां से और किस दिशा में scene को देख रहा है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Key Elements (2 Marks)</h4>
          <ul>
            <li><strong>VRP (View Reference Point):</strong> Origin of the viewing frame.</li>
            <li><strong>View Plane Normal (N) &amp; View-Up (V):</strong> Define camera viewing direction (<code>n</code>-axis) and upward tilt (<code>v</code>-axis), with perpendicular <code>u = V × n</code>.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q1f",
        "code": "Q1 (f)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is quadric surface?",
        "title_hi": "Quadric Surface क्या है? (Sphere, Ellipsoid, Torus)",
        "components": ["3D Sphere", "3D Ellipsoid", "3D Torus", "2nd-Degree Equation"],
        "segments": [
            {
                "title": "Quadric Surface की परिभाषा और उदाहरण",
                "speech": "प्रश्न एक एफ है — क्वाड्रिक सरफेस क्या है। ऐसी थ्री डी घुमावदार सतह जिसे सेकंड डिग्री यानी दो घात वाले अलजेब्रिक समीकरण से दर्शाया जाता है, क्वाड्रिक सरफेस कहलाती है। स्क्रीन पर स्फीयर, एलिप्सॉइड और टोरस इसके प्रमुख उदाहरण घूमते हुए दिखाई दे रहे हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Quadric Surface</strong> एक 3D curved surface है जिसे second-degree equation से define किया जाता है। इसके उदाहरण <strong>Sphere, Ellipsoid, Torus, Cylinder और Cone</strong> हैं।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Equation &amp; Examples (2 Marks)</h4>
          <div class="formula-box">Ax² + By² + Cz² + Dxy + Eyz + Fxz + Gx + Hy + Iz + J = 0</div>
          <p>Examples: Sphere (<code>x²+y²+z²=r²</code>), Ellipsoid (<code>(x/rx)²+(y/ry)²+(z/rz)²=1</code>), Torus.</p>
        </div>
        """
    },
    {
        "id": "d22_q1g",
        "code": "Q1 (g)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is 3D shearing?",
        "title_hi": "3D Shearing Transformation क्या है?",
        "components": ["3D Cube Mesh", "Sheared Deformed 3D Solid", "4×4 Shear Matrix"],
        "segments": [
            {
                "title": "3D Shearing का Concept और Matrix",
                "speech": "प्रश्न एक जी है — थ्री डी शियरिंग क्या है। थ्री डी शियरिंग एक ऐसा ट्रांसफॉर्मेशन है जो किसी थ्री डी ऑब्जेक्ट के आकार को एक तरफ झुकाकर तिरछा बना देता है। एनीमेशन में देखिए: जेड शियर में जेड वैल्यू स्थिर रहती है, जबकि एक्स और वाई वैल्यू जेड के अनुपात में खिसक जाती हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>3D Shearing</strong> किसी 3D object को बिना उसका volume बदले एक axis के parallel slant/tilt कर देता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Z-Axis Shear Example (2 Marks)</h4>
          <div class="formula-box">x' = x + sh_xz · z,   y' = y + sh_yz · z,   z' = z</div>
          <div class="matrix-box">SH_z = [ 1 0 sh_xz 0 ; 0 1 sh_yz 0 ; 0 0 1 0 ; 0 0 0 1 ]</div>
        </div>
        """
    },
    {
        "id": "d22_q1h",
        "code": "Q1 (h)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "Why Bresenham's line algorithm is preferred over DDA line algorithm?",
        "title_hi": "DDA की तुलना में Bresenham Line Algorithm को क्यों Prefer किया जाता है?",
        "components": ["DDA Floating-Point Stepper", "Bresenham Integer Adder", "Pixel Grid Comparison Race"],
        "segments": [
            {
                "title": "DDA बनाम Bresenham: Live Speed और Accuracy Comparison",
                "speech": "प्रश्न एक एच बहुत इम्पोर्टेन्ट है — ब्रेसेनहैम लाइन एल्गोरिद्म को डी डी ए से बेहतर क्यों माना जाता है। स्क्रीन पर दोनों की रेस देखिए। डी डी ए में हर कदम पर दशमलव यानी फ्लोटिंग पॉइंट जोड़ और राउंडिंग ऑपरेशन करना पड़ता है, जो धीमा होता है और लंबी लाइन में एरर जमा हो जाता है। वहीं ब्रेसेनहैम केवल पूर्णांक यानी इंटीजर जोड़-घटाव और बिट शिफ्टिंग से काम करता है — इसलिए यह बहुत तेज, सस्ता और शत-प्रतिशत सटीक है!"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>DDA</strong> में हर pixel पर floating-point addition और <code>round()</code> की जरूरत होती है, जबकि <strong>Bresenham</strong> केवल <strong>integer addition/subtraction</strong> का उपयोग करता है — इसलिए यह तेज़ और ज़्यादा accurate है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Reasons Bresenham is Preferred (2 Marks)</h4>
          <ul>
            <li><strong>Integer Arithmetic Only:</strong> Uses only fast integer addition, subtraction, and bit-shifts (no float division or rounding).</li>
            <li><strong>Higher Speed &amp; Hardware Friendly:</strong> Executes much faster and can be implemented directly in graphics hardware chips.</li>
            <li><strong>Higher Accuracy:</strong> Avoids cumulative floating-point rounding drift over long lines.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q2a",
        "code": "Q2 (a)",
        "unit": "Unit I",
        "marks": 6,
        "title": "What do you mean by flood-fill algorithm? What is its relevance? Illustrate.",
        "title_hi": "Flood-Fill Algorithm, इसका महत्व (Relevance) और Live Illustration",
        "components": ["Multi-Color Polygon Border", "Uniform Interior OldColor", "Paint Bucket Seed Pixel", "4-Connected / 8-Connected Stack"],
        "segments": [
            {
                "title": "Flood-Fill Algorithm क्या है?",
                "speech": "यूनिट वन का प्रश्न दो ए है — फ्लड फिल एल्गोरिद्म से आप क्या समझते हैं, इसका क्या महत्व है, उदाहरण से समझाइए। फ्लड फिल एक रीजन-फिलिंग एल्गोरिद्म है जो किसी बंद आकृति के अंदर मौजूद पुराने रंग को पहचानकर पूरे क्षेत्र में नया रंग भर देता है।"
            },
            {
                "title": "इसका Relevance: Multi-Color Border और Live Working",
                "speech": "इसका सबसे बड़ा महत्व तब सामने आता है जब किसी शेप की बाउंड्री एक रंग की न होकर कई अलग-अलग रंगों की बनी हो — जैसे स्क्रीन पर दिख रही रंग-बिरंगी बाउंड्री। ऐसी जगह बाउंड्री फिल फेल हो जाता है, लेकिन फ्लड फिल अंदर के ओल्ड कलर को देखकर आसानी से पूरा क्षेत्र रंग देता है। पेंट सॉफ्टवेयर का बकेट टूल और फोटो एडिटिंग का मैजिक वैंड टूल इसी पर काम करते हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Flood-Fill Algorithm</strong> किसी enclosed region के अंदर के समान <code>oldColor</code> वाले सभी जुड़े हुए pixels को नए <code>fillColor</code> से बदलता है। यह तब सबसे उपयोगी होता है जब boundary कई अलग-अलग colors की हो।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Relevance &amp; Algorithm (6 Marks)</h4>
          <ul>
            <li><strong>Relevance:</strong> Unlike Boundary Fill (which requires one fixed boundary color), Flood Fill works even when boundaries have <strong>multiple colors</strong> or textured borders. Used in Paint Bucket tools, Magic Wand selection, image segmentation, and maze/game map region detection.</li>
          </ul>
<pre class="code-box">void floodFill4(int x, int y, int fillColor, int oldColor) {
    if (getPixel(x, y) == oldColor) {
        setPixel(x, y, fillColor);
        floodFill4(x + 1, y, fillColor, oldColor);
        floodFill4(x - 1, y, fillColor, oldColor);
        floodFill4(x, y + 1, fillColor, oldColor);
        floodFill4(x, y - 1, fillColor, oldColor);
    }
}</pre>
        </div>
        """
    },
    {
        "id": "d22_q2b",
        "code": "Q2 (b)",
        "unit": "Unit I",
        "marks": 10,
        "title": "Steps to plot a line with slope 0 to 30° using Bresenham's method + Scan-convert line from (2, 5) to (6, 10).",
        "title_hi": "Bresenham Line (Slope 0°–30°) + Solved Numerical (2, 5) से (6, 10) तक",
        "components": ["Raster Pixel Grid (0..8 × 0..12)", "Slope 0°–30° (|m| < 1) Steps", "Steep Slope |m| > 1 Swapped Rule", "Live Decision Parameter Table pk"],
        "segments": [
            {
                "title": "Part 1: Slope 0° से 30° (0 < m < 1) के लिए Bresenham Steps",
                "speech": "प्रश्न दो बी दस नंबर का बहुत महत्वपूर्ण न्यूमेरिकल प्रश्न है! पहले भाग में पूछा है कि जीरो से तीस डिग्री स्लोप वाली लाइन के लिए ब्रेसेनहैम के क्या स्टेप्स हैं। चूंकि टैन तीस डिग्री जीरो दशमलव पांच सात होता है, यानी स्लोप एक से कम है, इसलिए हर कदम पर एक्स को एक बढ़ाते हैं। शुरुआती डिसीजन पैरामीटर पी जीरो बराबर टू डी वाई माइनस डी एक्स होता है। अगर पी के जीरो से छोटा है तो केवल एक्स बढ़ता है, और अगर पी के जीरो या उससे बड़ा है तो एक्स और वाई दोनों एक कदम बढ़ते हैं।"
            },
            {
                "title": "Part 2: Numerical (2, 5) से (6, 10) का Complete Solution",
                "speech": "अब दूसरा भाग ध्यान से देखिए — हमें स्क्रीन कोऑर्डिनेट दो कॉमा पांच से छह कॉमा दस तक लाइन प्लॉट करनी है। यहां डी एक्स बराबर चार और डी वाई बराबर पांच है, यानी स्लोप पांच बटे चार यानी एक दशमलव दो पांच है जो एक से बड़ा है! इसलिए अब हम वाई को हर कदम पर एक बढ़ाएंगे और एक्स के लिए फैसला लेंगे। शुरुआती पी जीरो बराबर टू डी एक्स माइनस डी वाई यानी आठ माइनस पांच बराबर तीन होगा। स्क्रीन के ग्रिड और टेबल में देखिए: पहला पॉइंट दो कॉमा पांच, फिर तीन कॉमा छह, चार कॉमा सात, चार कॉमा आठ, पांच कॉमा नौ और आखिर में छह कॉमा दस पिक्सेल चुने जाएंगे!"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 ध्यान देने योग्य मुख्य बात (Exam Trap Alert!)</h4>
          <p>Part 1 में slope <code>0° to 30°</code> (<code>0 ≤ m ≤ 0.577 &lt; 1</code>) पूछा गया है, लेकिन Part 2 में points <code>(2, 5)</code> से <code>(6, 10)</code> का slope <code>m = (10-5)/(6-2) = 5/4 = 1.25 &gt; 1</code> है! इसलिए Part 2 में <code>x</code> और <code>y</code> की भूमिका swap होगी (<code>y</code> हर step पर +1 होगा)।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Part 1: Steps for Slope Between 0° and 30° (0 &lt; m &lt; 1)</h4>
          <ol>
            <li>Input endpoints <code>(x₀, y₀)</code> and <code>(x₁, y₁)</code>; compute <code>Δx = x₁ - x₀</code>, <code>Δy = y₁ - y₀</code>.</li>
            <li>Plot starting pixel <code>(x₀, y₀)</code> and set initial decision parameter: <code>p₀ = 2Δy - Δx</code>.</li>
            <li>For each step <code>k = 0</code> to <code>Δx - 1</code>:
              <ul>
                <li>If <code>p_k &lt; 0</code>: plot <code>(x_k + 1, y_k)</code> and <code>p_{k+1} = p_k + 2Δy</code></li>
                <li>If <code>p_k ≥ 0</code>: plot <code>(x_k + 1, y_k + 1)</code> and <code>p_{k+1} = p_k + 2Δy - 2Δx</code></li>
              </ul>
            </li>
          </ol>
          <h4>🧮 Part 2: Solved Numerical — (2, 5) to (6, 10) (Slope m = 1.25 &gt; 1)</h4>
          <p><code>Δx = 6 - 2 = 4</code>, <code>Δy = 10 - 5 = 5</code>. Since <code>Δy &gt; Δx</code>, step along <code>y</code> by 1:<br>
          <code>p₀ = 2Δx - Δy = 2(4) - 5 = 3</code> | <code>2Δx = 8</code> | <code>2Δx - 2Δy = 8 - 10 = -2</code></p>
          <table class="exam-table">
            <thead><tr><th>Step k</th><th>p_k</th><th>Decision</th><th>Next Pixel Plotted (x, y)</th><th>p_{k+1}</th></tr></thead>
            <tbody>
              <tr><td>Start</td><td>-</td><td>Initial point</td><td><strong>(2, 5)</strong></td><td>p₀ = 3</td></tr>
              <tr><td>0</td><td>3 ≥ 0</td><td>x+1, y+1</td><td><strong>(3, 6)</strong></td><td>3 + (-2) = 1</td></tr>
              <tr><td>1</td><td>1 ≥ 0</td><td>x+1, y+1</td><td><strong>(4, 7)</strong></td><td>1 + (-2) = -1</td></tr>
              <tr><td>2</td><td>-1 &lt; 0</td><td>x same, y+1</td><td><strong>(4, 8)</strong></td><td>-1 + 8 = 7</td></tr>
              <tr><td>3</td><td>7 ≥ 0</td><td>x+1, y+1</td><td><strong>(5, 9)</strong></td><td>7 + (-2) = 5</td></tr>
              <tr><td>4</td><td>5 ≥ 0</td><td>x+1, y+1</td><td><strong>(6, 10)</strong></td><td>End</td></tr>
            </tbody>
          </table>
          <p><strong>Chosen Raster Pixels:</strong> <code>(2, 5), (3, 6), (4, 7), (4, 8), (5, 9), (6, 10)</code></p>
        </div>
        """
    },
    {
        "id": "d22_q3a",
        "code": "Q3 (a)",
        "unit": "Unit I",
        "marks": 8,
        "title": "Explain Ellipse Algorithm in detail.",
        "title_hi": "Mid-Point Ellipse Algorithm (Region 1 & Region 2 + 4-Way Symmetry)",
        "components": ["Pixel Grid & True Ellipse", "Region 1 (Slope > -1)", "Region 2 (Slope < -1)", "4-Way Symmetry Mirroring"],
        "segments": [
            {
                "title": "Mid-Point Ellipse Algorithm और 4-Way Symmetry",
                "speech": "प्रश्न तीन ए है — एलिप्स एल्गोरिद्म को विस्तार से समझाइए। एलिप्स की दो अलग-अलग रेडियस होती हैं — एक्स रेडियस आर एक्स और वाई रेडियस आर वाई। इसलिए एलिप्स में केवल चार क्वाड्रेंट की सिमेट्री होती है। हम केवल पहले क्वाड्रेंट के पिक्सेल्स निकालते हैं और बाकी तीन में मिरर कर देते हैं।"
            },
            {
                "title": "Region 1 और Region 2 का Transition",
                "speech": "एनीमेशन में देखिए: पहले क्वाड्रेंट को स्लोप माइनस वन वाले बिंदु पर दो हिस्सों में बांटा जाता है। रीजन वन में जीरो कॉमा आर वाई से शुरू होकर एक्स एक कदम बढ़ता है और वाई का फैसला मिड पॉइंट से होता है। जैसे ही टू आर वाई स्क्वायर एक्स बड़ा होता है टू आर एक्स स्क्वायर वाई से, रीजन टू शुरू होता है, जिसमें वाई एक कदम घटता है और एक्स का फैसला होता है जब तक वाई जीरो न हो जाए।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Mid-Point Ellipse Algorithm</strong> 4-way symmetry का उपयोग करता है और पहले quadrant को slope <code>-1</code> के आधार पर <strong>Region 1</strong> (x-stepping) और <strong>Region 2</strong> (y-stepping) में बांटता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Complete Algorithm Steps (8 Marks)</h4>
          <p>Ellipse equation: <code>f(x, y) = r_y² x² + r_x² y² - r_x² r_y²</code>. Start at <code>(0, r_y)</code>.</p>
          <ul>
            <li><strong>Region 1 (2r_y² x &lt; 2r_x² y):</strong> Initial <code>p1₀ = r_y² - r_x²·r_y + 0.25·r_x²</code>.
              Increment <code>x = x + 1</code>. If <code>p1_k &lt; 0</code>, keep <code>y</code> same and <code>p1_{k+1} = p1_k + 2r_y²x + r_y²</code>; else <code>y = y - 1</code> and <code>p1_{k+1} = p1_k + 2r_y²x - 2r_x²y + r_y²</code>.</li>
            <li><strong>Region 2 (2r_y² x ≥ 2r_x² y):</strong> Initial <code>p2₀ = r_y²(x + 0.5)² + r_x²(y - 1)² - r_x²r_y²</code>.
              Decrement <code>y = y - 1</code> until <code>y = 0</code>. If <code>p2_k &gt; 0</code>, keep <code>x</code> same; else <code>x = x + 1</code>.</li>
            <li>At every step, plot all 4 symmetric points: <code>(x_c ± x, y_c ± y)</code>.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q3b",
        "code": "Q3 (b)",
        "unit": "Unit I",
        "marks": 8,
        "title": "Explain Plasma Displays in detail.",
        "title_hi": "Plasma Displays (PDP) — असली Internal Layers और Working",
        "components": ["Front & Rear Glass Plates", "Display & Address Electrodes", "Dielectric & MgO Protective Layer", "Neon-Xenon Gas & UV Plasma Discharge", "RGB Phosphor Coating"],
        "segments": [
            {
                "title": "Plasma Display Panel (PDP) क्या है?",
                "speech": "प्रश्न तीन बी है — प्लाज्मा डिस्प्ले को विस्तार से समझाइए। प्लाज्मा डिस्प्ले एक फ्लैट पैनल एमिसिव डिस्प्ले है, जिसमें लाखों छोटे-छोटे गैस चैंबर्स होते हैं जो बिजली मिलने पर खुद रोशनी पैदा करते हैं।"
            },
            {
                "title": "असली Internal Components और UV-to-RGB Working",
                "speech": "स्क्रीन पर प्लाज्मा सेल का असली क्रॉस-सेक्शन देखिए। इसमें आगे और पीछे दो कांच की प्लेटें होती हैं। इनके बीच में एड्रेस और डिस्प्ले इलेक्ट्रोड्स, डाइइलेक्ट्रिक लेयर और एम जी ओ प्रोटेक्टिव लेयर लगी होती है। बीच के छोटे सेल में नियॉन और ज़ेनॉन गैस भरी होती है। जब इलेक्ट्रोड्स के बीच हाई वोल्टेज दिया जाता है, तो गैस आयोनाइज होकर प्लाज्मा बनती है और अल्ट्रावॉयलेट यानी यू वी किरणें छोड़ती है। यह यू वी रोशनी दीवार पर लगे रेड, ग्रीन और ब्लू फॉस्फर से टकराकर चमकदार रंगीन प्रकाश पैदा करती है!"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Plasma Display Panel (PDP)</strong> एक emissive flat-panel display है जिसमें दो glass plates के बीच <strong>Neon-Xenon gas</strong> से भरे छोटे-छोटे cells होते हैं। Voltage देने पर gas <em>plasma</em> बनकर UV light छोड़ती है, जिससे RGB phosphor चमकता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Construction &amp; Working (8 Marks)</h4>
          <ul>
            <li><strong>1. Glass Plates &amp; Electrodes:</strong> Front glass has transparent <em>Display (Sustain) Electrodes</em>; Rear glass has vertical <em>Address Electrodes</em>.</li>
            <li><strong>2. Dielectric &amp; MgO Layer:</strong> Insulating layer + Magnesium Oxide (MgO) protects electrodes and emits secondary electrons.</li>
            <li><strong>3. Gas Mixture:</strong> Each pixel cell is filled with a low-pressure mixture of inert <strong>Neon and Xenon gas</strong>.</li>
            <li><strong>4. Light Emission Process:</strong> Voltage pulse ionizes the gas into <strong>Plasma</strong> → Plasma emits invisible <strong>UV photons</strong> → UV hits <strong>Red, Green, Blue phosphor</strong> walls → Visible colored pixel glows!</li>
            <li><strong>Advantages:</strong> Wide viewing angles (170°+), deep blacks, high contrast, no motion blur. <strong>Disadvantages:</strong> Higher power usage, heavier, risk of screen burn-in.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q4a",
        "code": "Q4 (a)",
        "unit": "Unit II",
        "marks": 7,
        "title": "What is Cyrus-beck Line Clipping algorithm? Illustrate through a suitable example.",
        "title_hi": "Cyrus-Beck Line Clipping Algorithm (Parametric + Example)",
        "components": ["Convex Polygon Window", "Inward Normal Vectors Nᵢ", "Parametric Line P(t)", "Entering tE & Leaving tL"],
        "segments": [
            {
                "title": "Cyrus-Beck Algorithm क्या है?",
                "speech": "यूनिट टू का प्रश्न चार ए है — सायरस बेक लाइन क्लिपिंग एल्गोरिद्म क्या है, उपयुक्त उदाहरण सहित समझाइए। जहां कोहेन सदरलैंड केवल आयताकार विंडो पर काम करता है, वहीं सायरस बेक किसी भी कॉन्वेक्स पॉलीगॉन यानी बहुभुज विंडो के अंदर लाइन को सटीकता से क्लिप कर सकता है।"
            },
            {
                "title": "उदाहरण सहित Working (Inward Normals और tE, tL)",
                "speech": "एनीमेशन में देखिए: हम लाइन को पैरामेट्रिक रूप पी ऑफ टी बराबर पी जीरो प्लस टी डी लिखते हैं। पॉलीगॉन की हर भुजा पर अंदर की तरफ नॉर्मल वेक्टर एन आई लेकर डॉट प्रोडक्ट से एंट्री पॉइंट टी ई और एग्जिट पॉइंट टी एल निकालते हैं। उदाहरण के लिए, अगर एंट्री टी ई बराबर शून्य दशमलव एक दो और एग्जिट टी एल बराबर शून्य दशमलव आठ पांच आता है, तो सिर्फ इसी रेंज का हिस्सा विंडो के अंदर दिखाई देगा।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Cyrus-Beck</strong> एक parametric line-clipping algorithm है जो <strong>किसी भी Convex Polygon</strong> window के अंदर line को clip कर सकता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Equations &amp; Example (7 Marks)</h4>
          <div class="formula-box">P(t) = P₀ + t·D  (D = P₁ - P₀, 0 ≤ t ≤ 1) &nbsp;|&nbsp; t_i = [N_i · (P₀ - P_Ei)] / (-N_i · D)</div>
          <ul>
            <li>If <code>N_i · D &gt; 0</code> → Potentially Entering (<code>PE</code>): update <code>t_E = max(t_E, t_i)</code>.</li>
            <li>If <code>N_i · D &lt; 0</code> → Potentially Leaving (<code>PL</code>): update <code>t_L = min(t_L, t_i)</code>.</li>
            <li><strong>Example:</strong> Clip line from <code>P₀(-1, 2)</code> to <code>P₁(5, 2)</code> against unit square <code>[0,4]×[0,4]</code>:
              Left edge <code>x=0, N=(1,0)</code> gives <code>t_E = 1/6</code>; Right edge <code>x=4, N=(-1,0)</code> gives <code>t_L = 5/6</code>. Clipped endpoints: <code>P(1/6) = (0, 2)</code> and <code>P(5/6) = (4, 2)</code>.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q4b",
        "code": "Q4 (b)",
        "unit": "Unit II",
        "marks": 9,
        "title": "Find the normalization transformation that maps a window (2,3) to (7,10) onto: (i) entire normalized device screen, (ii) viewport (0,0) to (1/2, 1/2).",
        "title_hi": "Normalization Transformation Numerical: Window (2,3)–(7,10) से Viewport Mapping (9 Marks)",
        "components": ["World Window [2..7, 3..10]", "3×3 Normalization Matrix N", "Case (i): Full Screen [0..1, 0..1]", "Case (ii): Quarter Screen [0..0.5, 0..0.5]"],
        "segments": [
            {
                "title": "Normalization Transformation का Formula और Setup",
                "speech": "प्रश्न चार बी नौ नंबर का बहुत बढ़िया न्यूमेरिकल है! हमें एक विंडो दी है जिसका निचला बायां कोना दो कॉमा तीन पर और ऊपरी दायां कोना सात कॉमा दस पर है। पहले हिस्से में इसे पूरी नॉर्मलाइज्ड स्क्रीन यानी जीरो कॉमा जीरो से वन कॉमा वन पर मैप करना है। इसके लिए स्केलिंग फैक्टर एस एक्स बराबर एक बटे सात माइनस दो यानी एक बटे पांच और एस वाई बराबर एक बटे दस माइनस तीन यानी एक बटे सात होगा!"
            },
            {
                "title": "Case (i) और Case (ii) के Final 3×3 Matrices",
                "speech": "स्क्रीन पर दोनों केस का लाइव एनीमेशन और तीन गुणा तीन मैट्रिक्स देखिए। पहले केस में विंडो पूरी नॉर्मलाइज्ड स्क्रीन पर मैप होती है, जहां ट्रांसलेशन माइनस दो बटे पांच और माइनस तीन बटे सात आता है। दूसरे केस में व्यूपोर्ट आधा यानी जीरो से एक बटा दो है, इसलिए पूरा मैट्रिक्स पहले केस से आधा हो जाता है — यानी एस एक्स बराबर एक बटे दस और एस वाई बराबर एक बटे चौदह! यही दोनों आपके नौ नंबर के पक्के मैट्रिक्स उत्तर हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p>Window से Viewport mapping के लिए 3 steps का composite matrix बनता है: <code>N = T(xv_min, yv_min) · S(sx, sy) · T(-xw_min, -yw_min)</code>।</p>
        </div>
        <div class="ans-block">
          <h4>🧮 Complete Solved Numerical (9 Marks)</h4>
          <p>Given Window: <code>xw_min = 2, yw_min = 3, xw_max = 7, yw_max = 10</code><br>
          Window Width = <code>7 - 2 = 5</code>, Window Height = <code>10 - 3 = 7</code>.</p>
          <p>General Window-to-Viewport Transformation Matrix:</p>
          <div class="matrix-box">N = [ sx  0  (xv_min - sx·xw_min) ;  0  sy  (yv_min - sy·yw_min) ;  0  0  1 ]</div>

          <h4>(i) Onto Entire Normalized Device Screen: (0, 0) to (1, 1)</h4>
          <ul>
            <li><code>sx = (1 - 0)/(7 - 2) = 1/5 = 0.2</code>, &nbsp; <code>sy = (1 - 0)/(10 - 3) = 1/7 ≈ 0.143</code></li>
            <li><code>tx = 0 - (1/5)(2) = -2/5 = -0.4</code>, &nbsp; <code>ty = 0 - (1/7)(3) = -3/7 ≈ -0.429</code></li>
          </ul>
          <div class="matrix-box">N₁ = [ 1/5   0   -2/5 ;   0   1/7  -3/7 ;   0    0    1 ]</div>

          <h4>(ii) Onto Viewport: (0, 0) to (1/2, 1/2)</h4>
          <ul>
            <li><code>sx = (0.5 - 0)/5 = 1/10 = 0.1</code>, &nbsp; <code>sy = (0.5 - 0)/7 = 1/14 ≈ 0.071</code></li>
            <li><code>tx = 0 - (1/10)(2) = -1/5 = -0.2</code>, &nbsp; <code>ty = 0 - (1/14)(3) = -3/14 ≈ -0.214</code></li>
          </ul>
          <div class="matrix-box">N₂ = [ 1/10   0   -1/5 ;   0   1/14  -3/14 ;   0    0     1 ]</div>
        </div>
        """
    },
    {
        "id": "d22_q5a",
        "code": "Q5 (a)",
        "unit": "Unit II",
        "marks": 8,
        "title": "Explain 2D Shearing Transformation in detail.",
        "title_hi": "2D Shearing Transformation (X-Shear, Y-Shear & Reference Line Shear)",
        "components": ["2D Square Object", "X-Shear Deformation", "Y-Shear Deformation", "3×3 Shear Matrices"],
        "segments": [
            {
                "title": "2D Shearing Transformation क्या है?",
                "speech": "प्रश्न पांच ए है — टू डी शियरिंग ट्रांसफॉर्मेशन को विस्तार से समझाइए। शियरिंग एक ऐसा ट्रांसफॉर्मेशन है जो किसी टू डी ऑब्जेक्ट की समानांतर भुजाओं को तिरछा यानी स्लैंट कर देता है, लेकिन उसका क्षेत्रफल उतना ही रहता है।"
            },
            {
                "title": "X-Shear, Y-Shear और Matrices",
                "speech": "एनीमेशन में दोनों प्रकार देखिए। एक्स शियर में वाई कोऑर्डिनेट नहीं बदलता, बल्कि एक्स बराबर एक्स प्लस एस एच एक्स गुणा वाई हो जाता है — जिससे चौकोर डिब्बा दाईं या बाईं ओर झुक जाता है। इसी तरह वाई शियर में एक्स स्थिर रहता है और वाई में एस एच वाई गुणा एक्स जुड़ जाता है। परीक्षा में तीन गुणा तीन होमोजीनियस मैट्रिक्स और एक उदाहरण जरूर लिखें।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>2D Shearing</strong> किसी 2D shape (जैसे square या rectangle) को तिरछा (parallelogram) बना देता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Types &amp; Matrices (8 Marks)</h4>
          <ul>
            <li><strong>1. X-Direction Shear (relative to X-axis):</strong> <code>x' = x + sh_x · y,  y' = y</code>
              <div class="matrix-box">SH_x = [ 1  sh_x  0 ;  0  1  0 ;  0  0  1 ]</div></li>
            <li><strong>2. Y-Direction Shear (relative to Y-axis):</strong> <code>x' = x,  y' = y + sh_y · x</code>
              <div class="matrix-box">SH_y = [ 1  0  0 ;  sh_y  1  0 ;  0  0  1 ]</div></li>
            <li><strong>3. X-Shear relative to reference line <code>y = y_ref</code>:</strong> <code>x' = x + sh_x · (y - y_ref)</code></li>
            <li><strong>Example:</strong> Square <code>(0,0), (1,0), (1,1), (0,1)</code> with <code>sh_x = 2</code> becomes parallelogram <code>(0,0), (1,0), (3,1), (2,1)</code>.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q5b",
        "code": "Q5 (b)",
        "unit": "Unit II",
        "marks": 8,
        "title": "Explain Sutherland-Hodgeman polygon clipping algorithm in detail.",
        "title_hi": "Sutherland-Hodgeman Polygon Clipping Algorithm (4 Stages & Rules)",
        "components": ["Input Polygon", "Clip Window Edges (L, R, B, T)", "4 Output Vertex Rules", "Final Clipped Polygon"],
        "segments": [
            {
                "title": "Sutherland-Hodgeman 4-Edge Clipper Pipeline",
                "speech": "प्रश्न पांच बी है — सदरलैंड हॉजमैन पॉलीगॉन क्लिपिंग एल्गोरिद्म। इसमें पूरे पॉलीगॉन को एक साथ काटने के बजाय चार क्लिपर्स की पाइपलाइन से गुजारा जाता है — पहले लेफ्ट एज क्लिपर, फिर राइट, फिर बॉटम और आखिर में टॉप एज क्लिपर।"
            },
            {
                "title": "4 Clipping Cases (In-In, In-Out, Out-Out, Out-In)",
                "speech": "हर बॉर्डर पर हर भुजा के चार केस देखे जाते हैं: इन टू इन में दूसरा पॉइंट सेव होता है, इन टू आउट में केवल इंटरसेक्शन पॉइंट, आउट टू आउट में कुछ नहीं, और आउट टू इन में इंटरसेक्शन व दूसरा पॉइंट दोनों सेव होते हैं। इस तरह बिल्कुल साफ क्लिप किया हुआ पॉलीगॉन मिल जाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Sutherland-Hodgeman Algorithm</strong> polygon को 4 successive clippers (<strong>Left → Right → Bottom → Top</strong>) से गुजारकर clip करता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 4 Output Cases (8 Marks)</h4>
          <table class="exam-table">
            <thead><tr><th>Transition (V₁ → V₂)</th><th>Output Vertices Added</th></tr></thead>
            <tbody>
              <tr><td>Inside → Inside</td><td><code>V₂</code></td></tr>
              <tr><td>Inside → Outside</td><td>Intersection <code>I</code></td></tr>
              <tr><td>Outside → Outside</td><td>None</td></tr>
              <tr><td>Outside → Inside</td><td>Intersection <code>I</code>, then <code>V₂</code></td></tr>
            </tbody>
          </table>
        </div>
        """
    }
]
