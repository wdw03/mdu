# Dec 2022 Paper — Unit III & Unit IV (Q6-Q9, 8 Marks each)

DEC2022_PART2 = [
    {
        "id": "d22_q6a",
        "code": "Q6 (a)",
        "unit": "Unit III",
        "marks": 8,
        "title": "What are polygon-rendering methods? Which method is most popular? Justify your answer.",
        "title_hi": "Polygon-Rendering Methods + सबसे Popular Method कौन सा है और क्यों?",
        "components": ["Flat (Constant) Shaded Sphere", "Gouraud Shaded Sphere", "Phong Specular Shaded Sphere", "Moving Spotlight"],
        "segments": [
            {
                "title": "तीनों Polygon-Rendering Methods (Flat, Gouraud, Phong)",
                "speech": "यूनिट थ्री का प्रश्न छह ए है — पॉलीगॉन रेंडरिंग मेथड्स क्या हैं, इनमें से सबसे पॉपुलर कौन सा है और क्यों। किसी थ्री डी पॉलीगॉन मेश को असली और स्मूद दिखाने के लिए तीन शेडिंग मेथड उपयोग होते हैं: पहला कॉन्स्टैंट या फ्लैट शेडिंग, दूसरा गौराउड शेडिंग यानी इंटेंसिटी इंटरपोलेशन, और तीसरा फॉन्ग शेडिंग यानी नॉर्मल वेक्टर इंटरपोलेशन।"
            },
            {
                "title": "सबसे Popular Method कौन सा है और इसका Justification",
                "speech": "स्क्रीन पर तीनों गोलों की तुलना देखिए। रीयल-टाइम गेम्स और हार्डवेयर रेंडरिंग में गौराउड शेडिंग अपनी तेज स्पीड और स्मूद शेडिंग की वजह से बहुत लोकप्रिय रहा है, लेकिन आज के मॉडर्न जी पी यू, थ्री डी एनीमेशन और रियलिस्टिक रेंडरिंग में फॉन्ग शेडिंग सबसे पॉपुलर और स्टैंडर्ड मेथड है! इसका कारण साफ है — फॉन्ग शेडिंग हर पिक्सेल पर नॉर्मल वेक्टर को इंटरपोलेट करता है, जिससे मैक-बैंड इफेक्ट खत्म हो जाता है और असली कांच या धातु जैसा सटीक स्पेक्युलर हाइलाइट मिलता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Polygon-Rendering Methods</strong> 3D mesh के polygons पर light और color भरने के तरीके हैं: <strong>Constant (Flat)</strong>, <strong>Gouraud</strong>, और <strong>Phong Shading</strong>। आधुनिक 3D graphics में <strong>Phong Shading</strong> (और real-time hardware में Gouraud/Phong) सबसे popular है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Three Methods &amp; Justification (8 Marks)</h4>
          <ol>
            <li><strong>Constant (Flat) Shading:</strong> Computes illumination once per polygon face. Very fast, but produces blocky facets.</li>
            <li><strong>Gouraud Shading (Intensity Interpolation):</strong> Computes intensity at each vertex and linearly interpolates colors across scanlines. Smooth edges, fast in hardware, but misses sharp specular highlights inside faces.</li>
            <li><strong>Phong Shading (Normal-Vector Interpolation):</strong> Linearly interpolates vertex <strong>normals N</strong> pixel-by-pixel and evaluates illumination at every pixel.</li>
          </ol>
          <h4>⭐ Which Method is Most Popular &amp; Why?</h4>
          <p><strong>Phong Shading</strong> is the most popular standard in modern 3D rendering and GPU pipelines (fragment/pixel shaders) because:</p>
          <ul>
            <li>Produces <strong>accurate glossy specular highlights</strong> anywhere inside a polygon.</li>
            <li>Eliminates Mach-band artifacts and faceted edges completely.</li>
            <li>Modern GPUs execute per-pixel normal interpolation effortlessly at 60+ FPS. (<em>Note: For ultra-low-power/legacy systems, Gouraud was historically preferred for speed.</em>)</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q6b",
        "code": "Q6 (b)",
        "unit": "Unit III",
        "marks": 8,
        "title": "What are Bezier surfaces? How are these represented? Illustrate their relevance in graphics.",
        "title_hi": "Bezier Surfaces: Representation, Properties और Graphics में Relevance",
        "components": ["4×4 3D Control Net", "Bicubic Bezier Surface Patch", "Convex Hull & Corner Interpolation", "CAD / Car Body Modeling"],
        "segments": [
            {
                "title": "Bezier Surface क्या है और इसे कैसे Represent करते हैं?",
                "speech": "प्रश्न छह बी है — बेज़ियर सरफेस क्या है, इसे कैसे दर्शाया जाता है और ग्राफिक्स में इसका क्या महत्व है। बेज़ियर सरफेस दो पैरामीटर यू और वी पर आधारित एक पैरामेट्रिक थ्री डी सतह है, जिसे कंट्रोल पॉइंट्स के एक चार गुणा चार ग्रिड यानी मेश से बनाया जाता है। इसका समीकरण दो बेज़ियर कर्व्स के बर्नस्टीन पॉलिनॉमियल्स के टेंसर प्रोडक्ट से लिखा जाता है।"
            },
            {
                "title": "Bezier Surface के Properties और Relevance",
                "speech": "स्क्रीन पर थ्री डी बेज़ियर पैच देखिए: यह चारों कोनों के पॉइंट्स से गुजरता है और पूरे कंट्रोल जाल के कॉन्वेक्स हल के अंदर रहता है। इसका उपयोग कार की बॉडी, हवाई जहाज के पंख, जूते, बोतल और थ्री डी एनीमेशन कैरेक्टर्स की स्मूद घुमावदार सतहें बनाने में होता है, क्योंकि एक साथ हजारों पिक्सेल्स की जगह सिर्फ सोलह कंट्रोल पॉइंट्स स्टोर करने पड़ते हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Bezier Surface</strong> 3D control points के एक 2D grid (जैसे 4×4 mesh) से बनने वाली smooth curved 3D surface है, जो car bodies और aircraft wings जैसे complex shapes बनाने में काम आती है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Mathematical Representation &amp; Relevance (8 Marks)</h4>
          <div class="formula-box">P(u, v) = Σ_{i=0}^{n} Σ_{j=0}^{m} P_{i,j} · B_{i,n}(u) · B_{j,m}(v),   u, v ∈ [0, 1]</div>
          <ul>
            <li><strong>Representation:</strong> Tensor product of two Bernstein polynomial sets using a <code>(n+1)×(m+1)</code> control polygon mesh <code>P_{i,j}</code>.</li>
            <li><strong>Properties:</strong> Passes through the 4 corner control points, lies inside the Convex Hull, and exhibits affine invariance.</li>
            <li><strong>Relevance in Graphics:</strong> Saves massive memory (only 16 points define a whole bicubic patch instead of thousands of triangles), guarantees smooth surface continuity across patches, and is foundational in CAD/CAM, automobile design, and 3D animation.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q7a",
        "code": "Q7 (a)",
        "unit": "Unit III",
        "marks": 8,
        "title": "Explain Hermite Curve in detail.",
        "title_hi": "Hermite Curve — Geometry Vector, Blending Functions & Matrix Form (8 Marks)",
        "components": ["Endpoints P₁ & P₄", "Tangent Vectors R₁ & R₄", "4 Hermite Blending Functions H₀..H₃", "Hermite Matrix M_H"],
        "segments": [
            {
                "title": "Hermite Curve क्या है और इसके 4 Controls",
                "speech": "प्रश्न सात ए है — हर्माइट कर्व को विस्तार से समझाइए। हर्माइट कर्व एक थर्ड डिग्री यानी क्यूबिक पैरामेट्रिक कर्व है, जिसे चार चीजों से डिफाइन किया जाता है — दो एंडपॉइंट्स पी वन और पी फोर, तथा उन दोनों सिरों के टैंजेंट वेक्टर्स आर वन और आर फोर।"
            },
            {
                "title": "Blending Functions H0–H3 और Matrix Form",
                "speech": "एनीमेशन में देखिए: जब यू का मान जीरो से वन तक बदलता है, तो चार हर्माइट ब्लेंडिंग फंक्शन्स एच जीरो से एच थ्री तक मिलकर स्मूद कर्व बनाते हैं। इसकी मैट्रिक्स एम एच में चार गुणा चार के फिक्स्ड कोएफिशिएंट्स होते हैं। टैंजेंट वेक्टर की लंबाई बढ़ाने पर कर्व ज्यादा दूर तक खिंचता है, और दिशा बदलने पर कर्व का मोड़ बदल जाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Hermite Curve</strong> एक cubic spline curve है जो दो endpoints (<code>P₁, P₄</code>) और उन सिरों की tangent directions (<code>R₁, R₄</code>) से define होता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Blending Functions &amp; Matrix Representation (8 Marks)</h4>
          <div class="formula-box">P(u) = P₁·H₀(u) + P₄·H₁(u) + R₁·H₂(u) + R₄·H₃(u),   u ∈ [0, 1]</div>
          <ul>
            <li><code>H₀(u) = 2u³ - 3u² + 1</code></li>
            <li><code>H₁(u) = -2u³ + 3u²</code></li>
            <li><code>H₂(u) = u³ - 2u² + u</code></li>
            <li><code>H₃(u) = u³ - u²</code></li>
          </ul>
          <div class="matrix-box">M_H = [ 2  -2  1  1 ;  -3  3  -2  -1 ;  0  0  1  0 ;  1  0  0  0 ]</div>
          <p><strong>Boundary Conditions:</strong> <code>P(0)=P₁, P(1)=P₄, P'(0)=R₁, P'(1)=R₄</code>. Ideal for joining curve segments smoothly with <em>C¹ continuity</em>.</p>
        </div>
        """
    },
    {
        "id": "d22_q7b",
        "code": "Q7 (b)",
        "unit": "Unit III",
        "marks": 8,
        "title": "Explain Illumination Models in detail.",
        "title_hi": "Illumination Models — Ambient, Diffuse (Lambert) & Specular (Phong) Light (8 Marks)",
        "components": ["Point Light Source", "3D Glossy Sphere", "Surface Normal N & Light L", "Reflected R & Viewer Eye V"],
        "segments": [
            {
                "title": "Illumination Models और रोशनी के 3 मुख्य घटक",
                "speech": "प्रश्न सात बी है — इल्यूमिनेशन मॉडल्स को विस्तार से समझाइए। किसी थ्री डी ऑब्जेक्ट की सतह पर रोशनी कितनी चमकेगी और किस रंग की दिखेगी, यह कैलकुलेट करने का गणितीय मॉडल ही इल्यूमिनेशन मॉडल कहलाता है। इसमें तीन मुख्य हिस्से जुड़ते हैं — एम्बिएंट, डिफ्यूज और स्पेक्युलर।"
            },
            {
                "title": "Ambient, Diffuse (Lambert) और Specular (Phong) Equations",
                "speech": "एनीमेशन में चारों वेक्टर्स देखिए: एम्बिएंट लाइट कमरे की सामान्य हल्की रोशनी है जो हर जगह बराबर पड़ती है। डिफ्यूज लाइट लैम्बर्ट के नियम से निकलती है, जो सरफेस नॉर्मल एन और लाइट वेक्टर एल के बीच के कोसाइन एंगल पर निर्भर करती है। और स्पेक्युलर लाइट चमकदार सतह पर शीशे जैसी सफेद चमक बनाती है, जो रिफ्लेक्टेड वेक्टर आर और व्यू वेक्टर वी के डॉट प्रोडक्ट की पावर एन एस से निकलती है!"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Illumination Models</strong> (जैसे <em>Phong Illumination Model</em>) तय करते हैं कि light source, surface material और camera angle के हिसाब से किसी 3D point की brightness और color कैसा दिखेगा।</p>
        </div>
        <div class="ans-block">
          <h4>💡 Complete Phong Illumination Equation (8 Marks)</h4>
          <ol>
            <li><strong>Ambient Reflection:</strong> Constant background illumination scattered from surroundings: <code>I_a · k_a</code></li>
            <li><strong>Diffuse Reflection (Lambert's Cosine Law):</strong> Matte scattering equal in all directions: <code>I_l · k_d · (N · L)</code></li>
            <li><strong>Specular Reflection (Phong Model):</strong> Shiny highlight depending on viewer angle: <code>I_l · k_s · (R · V)^{n_s}</code> (where <code>R = 2(N·L)N - L</code> and <code>n_s</code> is shininess factor).</li>
            <li><strong>Distance Attenuation:</strong> Optional light falloff factor <code>f_att = 1 / (a + bd + cd²)</code>.</li>
          </ol>
          <div class="formula-box">I = I_a·k_a + f_att · I_l · [ k_d·(N·L) + k_s·(R·V)^{n_s} ]</div>
        </div>
        """
    },
    {
        "id": "d22_q8a",
        "code": "Q8 (a)",
        "unit": "Unit IV",
        "marks": 8,
        "title": "What is general projection transform? How is it significant? Illustrate.",
        "title_hi": "General Projection Transform (Parallel & Perspective) और इसका महत्व",
        "components": ["3D Cube / House Object", "Parallel Rays (Orthographic / Oblique)", "Perspective Converging Rays (PRP)", "View Plane Projection"],
        "segments": [
            {
                "title": "General Projection Transform क्या है?",
                "speech": "यूनिट फोर का प्रश्न आठ ए है — जनरल प्रोजेक्शन ट्रांसफॉर्म क्या है, यह क्यों महत्वपूर्ण है, उदाहरण से समझाइए। थ्री डी दुनिया के एक्स कॉमा वाई कॉमा जेड कोऑर्डिनेट्स को टू डी स्क्रीन प्लेन पर बदलने वाले ट्रांसफॉर्मेशन को ही प्रोजेक्शन ट्रांसफॉर्म कहते हैं।"
            },
            {
                "title": "Parallel vs Perspective और इसका Significance",
                "speech": "स्क्रीन पर दोनों मुख्य प्रकार देखिए: बाईं तरफ पैरेलल प्रोजेक्शन है, जिसमें सभी किरणें समानांतर चलती हैं — इसलिए दूर या पास होने से ऑब्जेक्ट का असली माप नहीं बदलता, जो इंजीनियरिंग और आर्किटेक्चर कैड में बेहद जरूरी है। दाईं तरफ पर्सपेक्टिव प्रोजेक्शन है, जिसमें सारी किरणें कैमरे के एक बिंदु पी आर पी पर मिलती हैं, जिससे दूर की वस्तुएं छोटी और पास की बड़ी दिखती हैं — जो गेम्स और फिल्मों में असली गहराई यानी डेप्थ पैदा करता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>General Projection Transform</strong> 3D objects को 2D view plane (screen) पर project करने का unified mathematical framework है, जो <strong>Parallel</strong> और <strong>Perspective</strong> दोनों projections को 4×4 matrices में दर्शाता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Types &amp; Significance (8 Marks)</h4>
          <ul>
            <li><strong>1. Parallel Projection:</strong> Center of Projection (PRP) is at infinity; rays are parallel.
              <ul><li><em>Orthographic:</em> Rays perpendicular to view plane (Front, Top, Side, Isometric).</li>
              <li><em>Oblique:</em> Rays at an angle (Cavalier 45°, Cabinet 63.4°).</li></ul>
            </li>
            <li><strong>2. Perspective Projection:</strong> PRP is at a finite distance <code>d</code>; rays converge at PRP.
              <div class="formula-box">x_p = x · (d / z),   y_p = y · (d / z)  (Perspective foreshortening)</div>
            </li>
            <li><strong>Significance:</strong> Allows converting 3D worlds onto 2D screens; Parallel preserves exact dimensions for CAD/engineering blueprints, while Perspective gives realistic depth cues for VR, games, and photography.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "d22_q8b",
        "code": "Q8 (b)",
        "unit": "Unit IV",
        "marks": 8,
        "title": "What is meant by viewing pipeline? Illustrate.",
        "title_hi": "Viewing Pipeline (2D & 3D Stages: MC → WC → VC → PC → DC)",
        "components": ["Modeling Coords (MC)", "World Coords (WC)", "Viewing Coords (VC)", "Projection & Clipping (PC)", "Monitor Viewport (DC)"],
        "segments": [
            {
                "title": "Viewing Pipeline क्या होता है?",
                "speech": "प्रश्न आठ बी है — व्यूइंग पाइपलाइन से क्या आशय है, चित्र सहित समझाइए। व्यूइंग पाइपलाइन एक क्रमबद्ध स्टेप-बाय-स्टेप प्रक्रिया है, जिसके जरिए किसी थ्री डी या टू डी वर्चुअल मॉडल को कैमरे के एंगल से देखकर, क्लिप करके, और प्रोजेक्ट करके मॉनिटर की स्क्रीन पर दिखाया जाता है।"
            },
            {
                "title": "सभी 5 Stages का Illustration",
                "speech": "एनीमेशन में पांचों स्टेप्स देखिए: पहला मॉडलिंग कोऑर्डिनेट्स जहां ऑब्जेक्ट बनता है, दूसरा वर्ल्ड कोऑर्डिनेट्स जहां पूरा सीन रखा जाता है, तीसरा व्यूइंग कोऑर्डिनेट्स जो कैमरे की नजर सेट करता है, चौथा प्रोजेक्शन व क्लिपिंग जहां फालतू हिस्सा कटता है, और पांचवां डिवाइस कोऑर्डिनेट्स जहां मॉनिटर के पिक्सेल्स पर तस्वीर चमकती है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Viewing Pipeline</strong> उन sequential coordinate transformations की श्रृंखला है जो एक 3D/2D model को screen के pixels तक पहुंचाती है।</p>
        </div>
        <div class="ans-block">
          <h4>🔄 5 Stages of Viewing Pipeline (8 Marks)</h4>
          <div class="formula-box">MC (Modeling) → WC (World) → VC (Viewing) → PC / NVC (Projection &amp; Clipping) → DC (Device Viewport)</div>
          <ol>
            <li><strong>Modeling Coordinates (MC):</strong> Each object is created in its own local coordinate space.</li>
            <li><strong>World Coordinates (WC):</strong> All objects are assembled into one common 3D/2D scene using modeling transforms.</li>
            <li><strong>Viewing Coordinates (VC):</strong> Scene is transformed into the virtual camera's coordinate frame (<code>u, v, n</code>).</li>
            <li><strong>Projection &amp; Clipping (PC / NVC):</strong> 3D scene is projected onto 2D view plane; parts outside the View Volume are clipped away.</li>
            <li><strong>Device Coordinates (DC):</strong> Normalized coordinates are mapped onto actual monitor viewport pixels.</li>
          </ol>
        </div>
        """
    },
    {
        "id": "d22_q9a",
        "code": "Q9 (a)",
        "unit": "Unit IV",
        "marks": 8,
        "title": "Explain 3D Composite Transformations in detail.",
        "title_hi": "3D Composite Transformations (4×4 Matrix Chaining & Arbitrary Pivot/Axis)",
        "components": ["3D House / Cube Object", "Step 1: Translate to Origin", "Step 2: Rotate / Scale", "Step 3: Translate Back", "Combined 4×4 Matrix M"],
        "segments": [
            {
                "title": "3D Composite Transformations का Concept",
                "speech": "अंतिम प्रश्न नौ ए है — थ्री डी कम्पोजिट ट्रांसफॉर्मेशन को विस्तार से समझाइए। जब हमें किसी थ्री डी ऑब्जेक्ट पर लगातार कई ट्रांसफॉर्मेशन लगाने हों, जैसे ट्रांसलेशन, रोटेशन और स्केलिंग, तो हर वर्टेक्स को तीन बार गुणा करने के बजाय हम उन तीनों चार गुणा चार मैट्रिक्स को पहले ही गुणा करके एक सिंगल कम्पोजिट मैट्रिक्स बना लेते हैं।"
            },
            {
                "title": "उदाहरण: Arbitrary Fixed Point के चारों ओर 3D Scaling/Rotation",
                "speech": "एनीमेशन में देखिए: हमें इस थ्री डी घर को इसके खुद के सेंटर पॉइंट एक्स एफ, वाई एफ, जेड एफ के चारों ओर स्केल या रोटेट करना है। पहले सेंटर को ओरिजिन पर ट्रांसलेट करेंगे, फिर स्केल या रोटेट करेंगे, और वापस पुरानी जगह ट्रांसलेट करेंगे। तीनों मैट्रिक्स के गुणनफल से एक ही मैट्रिक्स एम बन जाती है, जो रेंडरिंग को कई गुना तेज बना देती है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>3D Composite Transformation</strong> में 2 या अधिक 4×4 transformation matrices को multiply करके एक single matrix बनाई जाती है: <code>M = Mₙ · ... · M₂ · M₁</code>।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Example &amp; Properties (8 Marks)</h4>
          <p><strong>Example — 3D Scaling about an Arbitrary Fixed Point <code>(x_f, y_f, z_f)</code>:</strong></p>
          <div class="formula-box">M = T(x_f, y_f, z_f) · S(s_x, s_y, s_z) · T(-x_f, -y_f, -z_f)</div>
          <div class="matrix-box">M = [ s_x  0  0  x_f(1-s_x) ;  0  s_y  0  y_f(1-s_y) ;  0  0  s_z  z_f(1-s_z) ;  0  0  0  1 ]</div>
          <p><strong>Example — 3D Rotation about Arbitrary Axis:</strong> Translate axis to origin → Rotate into XZ plane → Align onto Z-axis → Rotate by θ → Apply inverse rotations &amp; inverse translation.</p>
          <p><strong>Key Property:</strong> Associative <code>(A·B)·C = A·(B·C)</code>, but <em>not commutative</em> (<code>T·R ≠ R·T</code>).</p>
        </div>
        """
    },
    {
        "id": "d22_q9b",
        "code": "Q9 (b)",
        "unit": "Unit IV",
        "marks": 8,
        "title": "Explain 3D Reflection in detail.",
        "title_hi": "3D Reflection (XY, YZ & XZ Mirror Planes + 4×4 Matrices)",
        "components": ["3D Original House", "Glowing 3D Mirror Plane (XY / YZ / XZ)", "Reflected Mirror Image House", "4×4 Reflection Matrices"],
        "segments": [
            {
                "title": "3D Reflection क्या होता है?",
                "speech": "प्रश्न नौ बी है — थ्री डी रिफ्लेक्शन को विस्तार से समझाइए। टू डी में रिफ्लेक्शन किसी लाइन के सापेक्ष होता है, जबकि थ्री डी में रिफ्लेक्शन किसी पूरे टू डी प्लेन यानी दर्पण के सापेक्ष होता है — जैसे एक्स वाई प्लेन, वाई जेड प्लेन या एक्स जेड प्लेन।"
            },
            {
                "title": "तीनों Coordinate Planes पर 3D Reflection और Matrices",
                "speech": "स्क्रीन पर असली थ्री डी शीशे जैसा प्लेन और घर की मिरर इमेज देखिए। जब हम एक्स वाई प्लेन के सापेक्ष रिफ्लेक्शन करते हैं, तो एक्स और वाई वही रहते हैं, केवल जेड का चिह्न बदलकर माइनस जेड हो जाता है। जब वाई जेड प्लेन के सापेक्ष रिफ्लेक्शन करते हैं, तो एक्स का चिह्न माइनस एक्स हो जाता है। और जब एक्स जेड प्लेन पर रिफ्लेक्शन करते हैं, तो वाई का चिह्न माइनस वाई हो जाता है। किसी आर्बिट्रेरी प्लेन के लिए पहले उसे कोऑर्डिनेट प्लेन पर लाते हैं, रिफ्लेक्ट करते हैं और वापस ले जाते हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>3D Reflection</strong> किसी 3D object की <strong>mirror image</strong> बनाता है। यह किसी <strong>plane</strong> (जैसे XY-plane, YZ-plane, या XZ-plane) के across होता है — जिस coordinate की तरफ mirror के पार जाते हैं, सिर्फ उसका sign बदलता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 4×4 Reflection Matrices (8 Marks)</h4>
          <ul>
            <li><strong>1. Reflection relative to XY-Plane (<code>z = 0</code>):</strong> <code>(x, y, z) → (x, y, -z)</code>
              <div class="matrix-box">RF_xy = [ 1  0  0  0 ;  0  1  0  0 ;  0  0 -1  0 ;  0  0  0  1 ]</div></li>
            <li><strong>2. Reflection relative to YZ-Plane (<code>x = 0</code>):</strong> <code>(x, y, z) → (-x, y, z)</code>
              <div class="matrix-box">RF_yz = [ -1  0  0  0 ;  0  1  0  0 ;  0  0  1  0 ;  0  0  0  1 ]</div></li>
            <li><strong>3. Reflection relative to XZ-Plane (<code>y = 0</code>):</strong> <code>(x, y, z) → (x, -y, z)</code>
              <div class="matrix-box">RF_xz = [ 1  0  0  0 ;  0 -1  0  0 ;  0  0  1  0 ;  0  0  0  1 ]</div></li>
            <li><strong>4. Arbitrary Plane Reflection:</strong> Translate plane to origin → Rotate plane normal to Z-axis → Apply <code>RF_xy</code> → Inverse rotate &amp; inverse translate.</li>
          </ul>
        </div>
        """
    }
]
