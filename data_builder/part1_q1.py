# Compulsory Question 1 (a) to (h) — 8 x 2 = 16 Marks

QUESTIONS_PART1 = [
    {
        "id": "q1a",
        "code": "Q1 (a)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "Video-display devices",
        "title_hi": "वीडियो डिस्प्ले डिवाइसेस (CRT, LCD, LED, Shadow Mask)",
        "components": [
            "Cathode & Heater Filament",
            "Control Grid & Focusing Anode",
            "Deflection Plates / Coils",
            "Shadow Mask & RGB Phosphor Screen",
            "LCD Backlight, Polarizers & Liquid Crystal Layer"
        ],
        "segments": [
            {
                "title": "परिचय: Video Display Devices क्या हैं?",
                "speech": "नमस्ते दोस्तों! पहला प्रश्न है वीडियो डिस्प्ले डिवाइसेस क्या होती हैं। आसान शब्दों में, वीडियो डिस्प्ले डिवाइस वह आउटपुट हार्डवेयर है जो कंप्यूटर के डिजिटल सिग्नल को हमारी आंखों के लिए विज़ुअल इमेज और वीडियो में बदलता है। इसका सबसे क्लासिक उदाहरण है सी आर टी यानी कैथोड रे ट्यूब मॉनिटर, और आज के एल सी डी तथा एल ई डी डिस्प्ले।"
            },
            {
                "title": "CRT Monitor के असली Components और Working",
                "speech": "अब स्क्रीन पर असली सी आर टी ट्यूब के अंदर का हिस्सा देखिए। सबसे पीछे हीटर और कैथोड होते हैं, जो गर्म होकर इलेक्ट्रॉन्स की बीम छोड़ते हैं। कंट्रोल ग्रिड इस बीम की ब्राइटनेस कंट्रोल करता है। फिर फोकसिंग और एक्सीलरेटिंग एनोड इस बीम को तेज और पतला बनाते हैं। आगे लगी वर्टिकल और हॉरिजॉन्टल डिफ्लेक्शन प्लेट्स इस बीम को ऊपर, नीचे, दाएं और बाएं मोड़ती हैं। जब यह बीम सामने की फॉस्फर स्क्रीन से टकराती है, तो स्क्रीन चमक उठती है और तस्वीर बनती है।"
            },
            {
                "title": "Color CRT (Shadow Mask) और Flat Panel (LCD/LED)",
                "speech": "कलर सी आर टी में तीन इलेक्ट्रॉन गन होती हैं — रेड, ग्रीन और ब्लू, जो शैडो मास्क के छेदों से होकर तीन रंग के फॉस्फर डॉट्स को चमकाती हैं। आजकल हम पतले एल सी डी और एल ई डी मॉनिटर इस्तेमाल करते हैं, जिनमें पीछे एल ई डी बैकलाइट, पोलेराइज़र और लिक्विड क्रिस्टल लेयर मिलकर कम बिजली में शार्प कलर इमेज दिखाते हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें (Concept)</h4>
          <p><strong>Video-display devices</strong> वे output devices हैं जो कंप्यूटर से आने वाले digital data को screen पर text, graphics या video के रूप में दिखाती हैं। सबसे मुख्य display device <strong>CRT (Cathode Ray Tube)</strong> है, और आधुनिक devices में <strong>LCD, LED, OLED, Plasma</strong> और <strong>DVST</strong> आते हैं।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Exam-Ready Answer (2 Marks Key Points)</h4>
          <ul>
            <li><strong>Definition:</strong> A video display device is an output device that converts electrical/digital signals from the graphics adapter (frame buffer) into visible images on a screen.</li>
            <li><strong>1. CRT (Cathode Ray Tube):</strong> Uses an electron gun that shoots an electron beam through focusing &amp; deflection systems onto a phosphor-coated screen, causing it to glow.
              <br><em>Main Components:</em> Heating filament, Cathode, Control Grid (intensity), Focusing Anode, Accelerating Anode, Deflection Coils/Plates (H &amp; V), Phosphor Screen.</li>
            <li><strong>2. Color CRT Techniques:</strong> (i) <em>Beam Penetration</em> (2 phosphor layers: Red &amp; Green), (ii) <em>Shadow-Mask Method</em> (3 electron guns R, G, B + perforated metal mask).</li>
            <li><strong>3. Flat-Panel Displays:</strong>
              <ul>
                <li><strong>Emissive:</strong> Convert electrical energy directly into light (Plasma panels, LED, OLED).</li>
                <li><strong>Non-Emissive:</strong> Use optical effects to convert sunlight/backlight into graphics (LCD - Liquid Crystal Display).</li>
              </ul>
            </li>
            <li><strong>4. DVST (Direct View Storage Tube):</strong> Stores picture information inside the tube as a charge distribution, so no continuous refreshing is required.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q1b",
        "code": "Q1 (b)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "Uses of Viewing pipeline in 3-D Viewing",
        "title_hi": "3-D Viewing में Viewing Pipeline के उपयोग",
        "components": [
            "3D Object in Modeling Coordinates (MC)",
            "World Space Scene (WC)",
            "Virtual Camera & Viewing Coordinates (VC)",
            "Projection Plane & View Volume (PC)",
            "2D Monitor Viewport (DC)"
        ],
        "segments": [
            {
                "title": "3D Viewing Pipeline क्या करता है?",
                "speech": "प्रश्न एक बी है — थ्री डी व्यूइंग में व्यूइंग पाइपलाइन का क्या उपयोग है। सोचिए हमारे पास एक थ्री डी घर या कार का मॉडल है, जिसे हमें टू डी कंप्यूटर स्क्रीन पर दिखाना है। यही काम स्टेप बाय स्टेप व्यूइंग पाइपलाइन करती है।"
            },
            {
                "title": "पांच Stages का Live Flow और मुख्य Uses",
                "speech": "एनीमेशन में देखिए: सबसे पहले मॉडलिंग कोऑर्डिनेट्स में हर ऑब्जेक्ट अलग बनता है। फिर वर्ल्ड कोऑर्डिनेट्स में पूरा सीन सजता है। तीसरे स्टेप में वर्चुअल कैमरा के हिसाब से व्यूइंग कोऑर्डिनेट्स सेट होते हैं। चौथे स्टेप में प्रोजेक्शन ट्रांसफॉर्मेशन से थ्री डी सीन टू डी में बदलता है और कैमरे के बाहर के हिस्से क्लिप हो जाते हैं। आखिर में डिवाइस कोऑर्डिनेट्स इसे आपके मॉनिटर पर दिखाते हैं। इसके मुख्य फायदे हैं — कैमरा एंगल आसानी से बदलना, छुपे हुए हिस्से हटाना और किसी भी स्क्रीन साइज पर इमेज फिट करना।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>3-D Viewing Pipeline</strong> एक step-by-step process है जो 3D virtual world के objects को आपके 2D monitor की screen पर सही perspective और visibility के साथ render करती है।</p>
        </div>
        <div class="ans-block">
          <h4>🔄 Pipeline Stages</h4>
          <div class="formula-box">Modeling Coords (MC) → World Coords (WC) → Viewing Coords (VC) → Projection Coords (PC) → Normalized/Device Coords (DC)</div>
          <h4>📝 Key Uses (2 Marks Exam Points)</h4>
          <ul>
            <li><strong>1. Separation of Modeling &amp; Viewing:</strong> Objects can be designed independently in Modeling Coordinates and placed anywhere in World Coordinates.</li>
            <li><strong>2. Flexible Camera Positioning:</strong> Viewing Coordinates allow placing a virtual camera at any position and orientation without altering the world objects.</li>
            <li><strong>3. 3D-to-2D Mapping (Projection):</strong> Converts 3D scenes into 2D view plane using Parallel or Perspective projection.</li>
            <li><strong>4. Clipping &amp; Hidden Surface Removal:</strong> Discards objects outside the view volume and removes invisible back surfaces to save computation.</li>
            <li><strong>5. Device Independence:</strong> Normalized coordinates ensure the rendered scene scales cleanly onto any monitor resolution.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q1c",
        "code": "Q1 (c)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "Quadric Surfaces",
        "title_hi": "Quadric Surfaces (Sphere, Ellipsoid, Torus, Cylinder)",
        "components": [
            "3D Sphere (r)",
            "3D Ellipsoid (rx, ry, rz)",
            "3D Torus (Ring / Donut)",
            "3D Cylinder & Cone Wireframe/Shaded Mesh"
        ],
        "segments": [
            {
                "title": "Quadric Surfaces क्या होती हैं?",
                "speech": "प्रश्न एक सी है — क्वाड्रिक सरफेसेस। कंप्यूटर ग्राफिक्स में ऐसी थ्री डी घुमावदार सतहें जिन्हें सेकंड डिग्री इक्वेशन यानी दो घात वाले समीकरण से बनाया जाता है, उन्हें क्वाड्रिक सरफेसेस कहते हैं।"
            },
            {
                "title": "असली 3D Shapes और उनका उपयोग",
                "speech": "स्क्रीन पर घूमते हुए असली थ्री डी ऑब्जेक्ट्स देखिए: पहला है स्फीयर यानी गेंद, जो ग्रह या बॉल बनाने में काम आता है। दूसरा है एलिप्सॉइड, जो अंडे या रग्बी बॉल जैसा होता है। तीसरा है टोरस यानी डोनट या टायर जैसा आकार, और चौथा है सिलिंडर व कोन। इनका उपयोग कैड डिजाइन, गेम्स और थ्री डी एनीमेशन में स्मूद गोलाकार ऑब्जेक्ट्स बनाने के लिए होता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Quadric Surfaces</strong> वे 3D curved surfaces हैं जिन्हें 2nd-degree algebraic equation से define किया जाता है। इनकी मदद से sphere, ellipsoid, torus, cylinder और cone जैसे realistic 3D objects बनाए जाते हैं।</p>
        </div>
        <div class="ans-block">
          <h4>📝 General Equation &amp; Examples (2 Marks)</h4>
          <div class="formula-box">Ax² + By² + Cz² + Dxy + Eyz + Fxz + Gx + Hy + Iz + J = 0</div>
          <ul>
            <li><strong>1. Sphere:</strong> <code>x² + y² + z² = r²</code> (Uniform radius <em>r</em> in all directions).</li>
            <li><strong>2. Ellipsoid:</strong> <code>(x/rₓ)² + (y/rᵧ)² + (z/r_z)² = 1</code> (Different semi-axes <em>rₓ, rᵧ, r_z</em>).</li>
            <li><strong>3. Torus (Ring):</strong> <code>(r - √(x² + y²))² + z² = r₀²</code> (Generated by rotating a circle around an axis).</li>
            <li><strong>4. Cylinder / Cone / Hyperboloid:</strong> Used extensively in CAD/CAM modeling, molecular graphics, and ray-tracing.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q1d",
        "code": "Q1 (d)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "Composite transforms",
        "title_hi": "Composite Transformations (Matrix Chaining)",
        "components": [
            "Original 2D Object",
            "Pivot Point (xf, yf)",
            "Translation Matrix T",
            "Rotation Matrix R(θ)",
            "Combined Composite Matrix M = T · R · T⁻¹"
        ],
        "segments": [
            {
                "title": "Composite Transformation क्या है?",
                "speech": "प्रश्न एक डी है — कम्पोजिट ट्रांसफॉर्म्स। जब हमें किसी ऑब्जेक्ट पर एक से ज्यादा ट्रांसफॉर्मेशन, जैसे पहले ट्रांसलेशन, फिर रोटेशन और फिर स्केलिंग एक साथ लागू करने हों, तो अलग-अलग स्टेप करने की बजाय हम उनकी मैट्रिक्स को आपस में गुणा करके एक सिंगल मैट्रिक्स बना लेते हैं। इसे ही कम्पोजिट ट्रांसफॉर्मेशन कहते हैं।"
            },
            {
                "title": "उदाहरण: किसी Pivot Point के चारों ओर Rotation",
                "speech": "एनीमेशन में देखिए, हमें इस ऑब्जेक्ट को इसके कोने वाले पिवट पॉइंट के चारों ओर घुमाना है। इसके लिए पहले ऑब्जेक्ट को ओरिजिन पर लाते हैं, फिर थीटा एंगल पर रोटेट करते हैं, और वापस पिवट पॉइंट पर भेज देते हैं। इन तीनों मैट्रिक्स के गुणा से एक कम्पोजिट मैट्रिक्स बनती है, जिससे कैलकुलेशन बहुत तेज़ हो जाती है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p>जब हम 2 या अधिक transformations (जैसे Translation + Rotation + Scaling) को उनकी <strong>homogeneous matrices को multiply करके</strong> एक single transformation matrix बना लेते हैं, तो उसे <strong>Composite Transformation</strong> कहते हैं। इससे GPU/CPU की speed कई गुना बढ़ जाती है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Mathematical Form &amp; Example (2 Marks)</h4>
          <div class="formula-box">P' = (Mₙ · ... · M₂ · M₁) · P = M_composite · P</div>
          <ul>
            <li><strong>Example — Rotation about an Arbitrary Pivot Point (x_f, y_f):</strong>
              <ol>
                <li>Translate pivot point to origin: <code>T(-x_f, -y_f)</code></li>
                <li>Rotate by angle θ about origin: <code>R(θ)</code></li>
                <li>Translate back to pivot point: <code>T(x_f, y_f)</code></li>
              </ol>
              Composite Matrix: <code>M = T(x_f, y_f) · R(θ) · T(-x_f, -y_f)</code>
            </li>
            <li><strong>Important Property:</strong> Matrix multiplication is <em>associative</em> <code>(M₃·M₂)·M₁ = M₃·(M₂·M₁)</code>, but <em>NOT commutative</em> (<code>T·R ≠ R·T</code>).</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q1e",
        "code": "Q1 (e)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "View Volume in 3-D Viewing",
        "title_hi": "3-D Viewing में View Volume (Box & Frustum)",
        "components": [
            "Virtual Camera / Center of Projection",
            "Near (Front) & Far (Back) Clipping Planes",
            "Parallel View Volume (3D Box)",
            "Perspective View Volume (Frustum)",
            "Inside vs Clipped 3D Objects"
        ],
        "segments": [
            {
                "title": "View Volume क्या होता है?",
                "speech": "प्रश्न एक ई है — थ्री डी व्यूइंग में व्यू वॉल्यूम। जिस तरह टू डी में क्लिपिंग विंडो होती है, उसी तरह थ्री डी स्पेस में एक त्रि-आयामी सीमा क्षेत्र होता है, जिसे व्यू वॉल्यूम कहते हैं। कैमरे को केवल वही ऑब्जेक्ट्स दिखाई देते हैं जो इस व्यू वॉल्यूम के अंदर आते हैं।"
            },
            {
                "title": "Parallel Box बनाम Perspective Frustum",
                "speech": "एनीमेशन में दोनों प्रकार देखिए। पैरेलल प्रोजेक्शन में व्यू वॉल्यूम एक आयताकार बॉक्स जैसा होता है। वहीं पर्सपेक्टिव प्रोजेक्शन में यह एक कटे हुए पिरामिड यानी फ्रस्टम जैसा होता है, जो आगे से छोटा और पीछे से बड़ा होता है। इसमें आगे नियर प्लेन और पीछे फार प्लेन होते हैं। जो ऑब्जेक्ट इस वॉल्यूम के बाहर लाल रंग में दिख रहे हैं, उन्हें ग्राफिक्स सिस्टम क्लिप कर देता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>View Volume</strong> 3D space में वह 3D boundary region है जिसके अंदर आने वाले objects ही camera/screen पर दिखाई देते हैं। इसके बाहर के सभी objects <strong>3D clipping</strong> द्वारा काट दिए जाते हैं।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Types &amp; Boundaries (2 Marks)</h4>
          <ul>
            <li><strong>Bounded by 6 Planes:</strong> Left, Right, Top, Bottom (from view window) + <strong>Front (Near)</strong> and <strong>Back (Far)</strong> clipping planes.</li>
            <li><strong>1. Parallel View Volume:</strong> Shaped like a <strong>rectangular parallelepiped (box)</strong> because projection lines are parallel.</li>
            <li><strong>2. Perspective View Volume:</strong> Shaped like a <strong>frustum (truncated pyramid)</strong> converging toward the Center of Projection (camera eye). Objects farther away appear smaller.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q1f",
        "code": "Q1 (f)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "Points and lines",
        "title_hi": "Points और Lines (Scan Conversion & Pixel Grid)",
        "components": [
            "Discrete Pixel Matrix Grid",
            "Glowing Phosphor Pixel Cell",
            "Continuous Math Line y = mx + c",
            "Scan-Converted Staircase Pixels"
        ],
        "segments": [
            {
                "title": "Computer Graphics में Point और Line क्या हैं?",
                "speech": "प्रश्न एक एफ है — पॉइंट्स और लाइन्स। डिजिटल स्क्रीन छोटे-छोटे चौकोर डॉट्स से बनी होती है जिन्हें पिक्सेल कहते हैं। जब हमें किसी पॉइंट एक्स कॉमा वाई को दिखाना होता है, तो सिस्टम उस पिक्सेल पर इलेक्ट्रॉन बीम या एल ई डी लाइट ऑन करके उसे चमका देता है।"
            },
            {
                "title": "Line Drawing और Scan Conversion",
                "speech": "लेकिन लाइन एक लगातार चलने वाली रेखा होती है, जबकि स्क्रीन पर पिक्सेल्स की ग्रिड फिक्स्ड होती है। इसलिए लाइन खींचने के लिए डी डी ए या ब्रेसेनहैम एल्गोरिद्म की मदद से लाइन के सबसे नजदीकी पिक्सेल्स को चुना जाता है। इसे ही स्कैन कन्वर्जन कहते हैं, जिससे एनीमेशन में दिखने वाली सीढ़ी जैसी पिक्सेल लाइन बनती है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p>Computer Graphics में <strong>Point</strong> सबसे छोटी addressable unit (pixel) होती है, जबकि <strong>Line</strong> दो endpoints को जोड़ने वाले nearest pixels को calculate करके (Scan Conversion) बनाई जाती है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Key Exam Points (2 Marks)</h4>
          <ul>
            <li><strong>Points:</strong> A point at <code>(x, y)</code> is plotted by loading its color/intensity into the corresponding address of the Frame Buffer using a command like <code>setPixel(x, y)</code>.</li>
            <li><strong>Lines:</strong> A continuous straight line follows <code>y = mx + c</code>. On a raster grid, intermediate integer pixel coordinates between <code>(x₁, y₁)</code> and <code>(x₂, y₂)</code> are computed using <strong>DDA</strong> or <strong>Bresenham's Line Algorithm</strong>.</li>
            <li><strong>Staircase Effect (Aliasing):</strong> Slanted lines appear slightly jagged on low-resolution pixel grids due to discrete pixel rounding.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q1g",
        "code": "Q1 (g)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "Hermite Curve",
        "title_hi": "Hermite Curve (Endpoints + Tangent Vectors)",
        "components": [
            "Start Point P₁ & End Point P₄",
            "Tangent Vector R₁ at Start",
            "Tangent Vector R₄ at End",
            "Cubic Parametric Curve P(u)"
        ],
        "segments": [
            {
                "title": "Hermite Curve क्या होता है?",
                "speech": "प्रश्न एक जी है — हर्माइट कर्व। यह एक थर्ड डिग्री यानी क्यूबिक पैरामेट्रिक स्प्लाइन कर्व है, जिसे सिर्फ दो एंडपॉइंट्स और उन दोनों सिरों की टैंजेंट दिशाओं की मदद से बनाया जाता है।"
            },
            {
                "title": "Tangents कैसे Curve का आकार बदलते हैं?",
                "speech": "स्क्रीन पर देखिए: पी वन और पी फोर हमारे दो सिरे हैं। आर वन पहले सिरे का टैंजेंट वेक्टर है और आर फोर दूसरे सिरे का। जैसे ही टैंजेंट वेक्टर की लंबाई या दिशा बदलती है, कर्व मुड़ने लगता है। इसका उपयोग दो कर्व सेगमेंट्स को बिना किसी तेज मोड़ के बिल्कुल स्मूद जोड़ने के लिए किया जाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Hermite Curve</strong> एक cubic spline curve है जो दो endpoints (<strong>P₁, P₄</strong>) और उन दोनों बिंदुओं पर दिए गए दो tangent vectors (<strong>R₁, R₄</strong>) से बनता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Equation &amp; Matrix Form (2 Marks)</h4>
          <div class="formula-box">P(u) = P₁·H₀(u) + P₄·H₁(u) + R₁·H₂(u) + R₄·H₃(u),  where u ∈ [0, 1]</div>
          <ul>
            <li><strong>Blending Functions:</strong>
              <ul>
                <li><code>H₀(u) = 2u³ - 3u² + 1</code></li>
                <li><code>H₁(u) = -2u³ + 3u²</code></li>
                <li><code>H₂(u) = u³ - 2u² + u</code></li>
                <li><code>H₃(u) = u³ - u²</code></li>
              </ul>
            </li>
            <li><strong>Matrix Form:</strong> <code>P(u) = [u³ u² u 1] · M_H · [P₁ P₄ R₁ R₄]ᵀ</code></li>
            <li><strong>Use:</strong> Provides smooth <em>C¹ continuity</em> when joining multiple curve segments in animation paths and CAD.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q1h",
        "code": "Q1 (h)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "Uses of Graphics Monitors",
        "title_hi": "Uses of Graphics Monitors (CAD, Medical, Gaming, Simulators)",
        "components": [
            "CAD/CAM Engineering Monitor",
            "Medical CT/MRI Diagnostic Display",
            "Flight Simulator & 3D Gaming Screen",
            "Data Visualization & VFX Workstation"
        ],
        "segments": [
            {
                "title": "Graphics Monitors क्या होते हैं और कहां उपयोग होते हैं?",
                "speech": "प्रश्न एक एच है — ग्राफिक्स मॉनिटर्स के उपयोग। हाई रेजोल्यूशन और करोड़ों रंग दिखाने वाले ग्राफिक्स मॉनिटर्स आज हर आधुनिक क्षेत्र की रीढ़ बन चुके हैं।"
            },
            {
                "title": "चार प्रमुख क्षेत्र (Real Visual Examples)",
                "speech": "स्क्रीन पर चारों क्षेत्रों के मॉनिटर्स देखिए: पहला, कैड और आर्किटेक्चर में इंजीनियर बिल्डिंग और कार के थ्री डी ब्लूप्रिंट इन्हीं मॉनिटर पर डिजाइन करते हैं। दूसरा, मेडिकल में एम आर आई और सी टी स्कैन की बारीक तस्वीर देखने के लिए। तीसरा, गेमिंग, एनीमेशन और पायलट ट्रेनिंग फ्लाइट सिमुलेटर में। और चौथा, साइंटिफिक रिसर्च व डेटा ग्राफ्स दिखाने में इसका बड़ा उपयोग है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Graphics Monitors</strong> high-resolution, high-refresh-rate और color-accurate displays होते हैं जिनका उपयोग complex 2D/3D visuals को देखने और design करने के लिए किया जाता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Major Uses of Graphics Monitors (2 Marks)</h4>
          <ul>
            <li><strong>1. CAD / CAM &amp; Engineering:</strong> Designing 3D mechanical parts, circuits, and architectural blueprints with high precision.</li>
            <li><strong>2. Medical Imaging:</strong> Displaying high-contrast X-rays, MRI, CT scans, and ultrasound diagnostics.</li>
            <li><strong>3. Entertainment, VFX &amp; Gaming:</strong> Real-time 3D rendering, video editing, color grading, and virtual reality.</li>
            <li><strong>4. Training Simulators:</strong> Flight simulators, driving simulators, and military radar control screens.</li>
            <li><strong>5. Data Visualization &amp; GUI:</strong> Interactive charts, maps, weather forecasting, and modern operating system interfaces.</li>
          </ul>
        </div>
        """
    }
]
