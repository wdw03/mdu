# Unit III & Unit IV — Q6(a), Q6(b), Q7(a) [12M], Q7(b) [4M], Q8(a), Q8(b), Q9 [16M]

QUESTIONS_PART3 = [
    {
        "id": "q6a",
        "code": "Q6 (a)",
        "unit": "Unit III",
        "marks": 8,
        "title": "Explain Bezier and B-Spline surface in detail.",
        "title_hi": "Bezier Surface और B-Spline Surface (3D Control Mesh, Local vs Global Control)",
        "components": [
            "4×4 3D Control Point Net (Cage)",
            "Bezier Tensor-Product Curved Patch",
            "B-Spline Knot Vector & Local Patch Control",
            "Surface Normals & Wireframe Mesh"
        ],
        "segments": [
            {
                "title": "3D Parametric Surfaces क्या होती हैं?",
                "speech": "यूनिट थ्री का प्रश्न छह ए है — बेज़ियर और बी स्प्लाइन सरफेस। कार की बॉडी, हवाई जहाज के पंख या कैरेक्टर के चेहरे जैसी घुमावदार थ्री डी सतहें बनाने के लिए हमें दो पैरामीटर यू और वी का उपयोग करके पैरामेट्रिक सरफेस बनानी पड़ती हैं।"
            },
            {
                "title": "1. Bezier Surface और Global Control",
                "speech": "पहले बेज़ियर सरफेस देखिए। इसमें कंट्रोल पॉइंट्स का एक टू डी ग्रिड यानी मेश होता है, जैसे चार गुणा चार के सोलह पॉइंट्स। बेज़ियर सरफेस दो बेज़ियर कर्व्स के टेंसर प्रोडक्ट से बनती है, जिसमें बर्नस्टीन पॉलिनॉमियल इस्तेमाल होते हैं। इसकी खास बात यह है कि यह केवल चारों कोनों के पॉइंट्स से गुजरती है और पूरे कंट्रोल ग्रिड के कॉन्वेक्स हल के अंदर रहती है। लेकिन इसकी कमी यह है कि एक कंट्रोल पॉइंट हिलाने पर पूरी की पूरी सरफेस बदल जाती है — इसे ग्लोबल कंट्रोल कहते हैं।"
            },
            {
                "title": "2. B-Spline Surface और Local Control का फायदा",
                "speech": "अब बी स्प्लाइन सरफेस देखिए। इसमें बर्नस्टीन की जगह बी स्प्लाइन बेसिस फंक्शन और नॉट वेक्टर्स का उपयोग होता है। इसकी सबसे बड़ी ताकत है लोकल कंट्रोल! एनीमेशन में देखिए — जब हम एक कंट्रोल पॉइंट को ऊपर खींचते हैं, तो केवल उसके आसपास का छोटा हिस्सा मुड़ता है, बाकी सरफेस वैसी ही रहती है। इसलिए जटिल थ्री डी मॉडलिंग और कैड में बी स्प्लाइन सरफेस को सबसे बेहतर माना जाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Bezier Surface</strong> में 1 control point हिलाने पर पूरी surface का shape बदल जाता है (<em>Global Control</em>), जबकि <strong>B-Spline Surface</strong> में केवल आसपास का area बदलता है (<em>Local Control</em>), जिससे complex 3D CAD models बनाना बहुत आसान होता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 1. Bezier Surface (Tensor Product)</h4>
          <div class="formula-box">P(u, v) = Σ_{i=0}^{n} Σ_{j=0}^{m} P_{i,j} · B_{i,n}(u) · B_{j,m}(v),  u, v ∈ [0, 1]</div>
          <ul>
            <li>Defined by a <code>(n+1) × (m+1)</code> control point mesh <code>P_{i,j}</code> (commonly 4×4 bicubic patch).</li>
            <li>Interpolates only the 4 corner points; stays inside the Convex Hull of control points.</li>
            <li>Degree depends strictly on the number of control points; exhibits <strong>Global Control</strong>.</li>
          </ul>
          <h4>📝 2. B-Spline Surface</h4>
          <div class="formula-box">P(u, v) = Σ_{i=0}^{n} Σ_{j=0}^{m} P_{i,j} · N_{i,k}(u) · N_{j,l}(v)</div>
          <ul>
            <li>Uses Cox–de Boor basis functions <code>N_{i,k}(u)</code> and <strong>Knot Vectors</strong>.</li>
            <li><strong>Local Control:</strong> Moving a control point affects only a localized region.</li>
            <li>Degree <code>(k-1, l-1)</code> is independent of the total number of control points, giving high <em>C² continuity</em>.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q6b",
        "code": "Q6 (b)",
        "unit": "Unit III",
        "marks": 8,
        "title": "Explain Polygon-rendering methods in detail.",
        "title_hi": "Polygon-Rendering Methods: Constant (Flat), Gouraud & Phong Shading",
        "components": [
            "3D Faceted Sphere / Polyhedron",
            "Constant (Flat) Shading Model",
            "Gouraud Intensity-Interpolated Sphere",
            "Phong Normal-Interpolated Glossy Sphere"
        ],
        "segments": [
            {
                "title": "Polygon Rendering (Surface Shading) क्या है?",
                "speech": "प्रश्न छह बी है — पॉलीगॉन रेंडरिंग मेथड्स। कंप्यूटर में कोई भी गोल थ्री डी ऑब्जेक्ट सैकड़ों छोटे-छोटे पॉलीगॉन यानी त्रिभुजों से बना होता है। उन पॉलीगॉन्स पर रोशनी और रंग भरकर ऑब्जेक्ट को असली और स्मूद दिखाने के तीन मुख्य तरीके हैं — कॉन्स्टैंट शेडिंग, गौराउड शेडिंग और फॉन्ग शेडिंग।"
            },
            {
                "title": "1. Constant (Flat) Shading और 2. Gouraud Shading",
                "speech": "स्क्रीन पर तीनों गोले एक साथ देखिए। बायां गोला कॉन्स्टैंट या फ्लैट शेडिंग का है। इसमें हर पॉलीगॉन के लिए सिर्फ एक बार रोशनी निकाली जाती है और पूरा पॉलीगॉन एक ही रंग से भर दिया जाता है — इसलिए यह अलग-अलग टुकड़ों जैसा दिखता है। बीच वाला गोला गौराउड शेडिंग का है। इसमें हर कोने यानी वर्टेक्स पर लाइट इंटेंसिटी निकालकर बीच में लीनियर इंटरपोलेशन किया जाता है। इससे किनारियां स्मूद हो जाती हैं, लेकिन चमकदार स्पॉट यानी स्पेक्युलर हाइलाइट ठीक से नहीं दिखता।"
            },
            {
                "title": "3. Phong Shading (सबसे Realistic Method)",
                "speech": "अब दाहिना गोला देखिए — यह फॉन्ग शेडिंग है! इसमें लाइट की चमक को नहीं, बल्कि सरफेस नॉर्मल वेक्टर को हर पिक्सेल पर इंटरपोलेट किया जाता है, और फिर हर पिक्सेल पर इल्यूमिनेशन मॉडल लागू होता है। नतीजा देखिए: गोले पर बिल्कुल कांच या धातु जैसा असली चमकदार स्पॉट यानी स्पेक्युलर हाइलाइट बन रहा है। हालांकि इसमें कैलकुलेशन ज्यादा लगती है, पर क्वालिटी सबसे बेस्ट होती है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Polygon Rendering Methods</strong> तय करते हैं कि किसी 3D mesh के polygons पर light और color कैसे भरना है ताकि object real दिखे: <strong>Flat (तेज़ पर faceted)</strong>, <strong>Gouraud (smooth पर highlight कमजोर)</strong>, और <strong>Phong (सबसे realistic और glossy)</strong>।</p>
        </div>
        <div class="ans-block">
          <h4>📊 Comparison of Three Polygon Shading Methods (8 Marks)</h4>
          <table class="exam-table">
            <thead><tr><th>Method</th><th>How It Works</th><th>Pros &amp; Cons</th></tr></thead>
            <tbody>
              <tr><td><strong>1. Constant (Flat) Shading</strong></td><td>Computes illumination once per polygon using the single face normal and fills the entire polygon with one uniform intensity.</td><td>Fastest, simple; looks blocky/faceted on curved surfaces (Mach-band effect).</td></tr>
              <tr><td><strong>2. Gouraud Shading (Intensity Interpolation)</strong></td><td>1) Compute average normal at each vertex.<br>2) Calculate vertex intensities.<br>3) Linearly interpolate intensities across scanlines.</td><td>Removes polygon edges smoothly; fails to capture sharp specular highlights inside polygons.</td></tr>
              <tr><td><strong>3. Phong Shading (Normal-Vector Interpolation)</strong></td><td>1) Compute vertex normals.<br>2) Linearly interpolate the <strong>normal vector N</strong> at every pixel.<br>3) Apply illumination model per pixel.</td><td>Highest realism &amp; accurate glossy specular highlights; slower (high computation).</td></tr>
            </tbody>
          </table>
        </div>
        """
    },
    {
        "id": "q7a",
        "code": "Q7 (a)",
        "unit": "Unit III",
        "marks": 12,
        "title": "What is Bezier curve? What does the shape of a Bezier curve depend upon? Also explain the relation between a Bezier curve and the number of corresponding control points.",
        "title_hi": "Bezier Curve, Shape के Factors और Control Points से इसका पूरा Relation (12 Marks)",
        "components": [
            "Control Points P₀, P₁, P₂, P₃ & Control Polygon",
            "de Casteljau Animated Tangent Subdivisions",
            "Bernstein Blending Function Graph Bᵢ,ₙ(t)",
            "Convex Hull Shaded Region"
        ],
        "segments": [
            {
                "title": "1. Bezier Curve क्या है और de Casteljau Construction",
                "speech": "प्रश्न सात ए बारह नंबर का बहुत इम्पोर्टेन्ट सवाल है — बेज़ियर कर्व क्या है, इसका आकार किस पर निर्भर करता है, और इसके कंट्रोल पॉइंट्स की संख्या के साथ क्या संबंध है। बेज़ियर कर्व एक पैरामेट्रिक स्मूद कर्व है जिसे फ्रांसीसी इंजीनियर पियरे बेज़ियर ने कार डिजाइन करने के लिए बनाया था। स्क्रीन पर देखिए कैसे डी कास्टेल्जौ तरीके से टी की वैल्यू जीरो से वन चलने पर पॉइंट्स के बीच की लाइनें आपस में जुड़कर स्मूद कर्व बनाती हैं।"
            },
            {
                "title": "2. Bezier Curve का Shape किन बातों पर निर्भर करता है?",
                "speech": "बेज़ियर कर्व का आकार मुख्य रूप से चार बातों पर निर्भर करता है: पहला, कंट्रोल पॉइंट्स की पोजीशन — अगर आप किसी एक पॉइंट को खींचें तो पूरा कर्व उसकी तरफ खिंचता है। दूसरा, कंट्रोल पॉइंट्स के क्रम यानी ऑर्डर पर। तीसरा, बर्नस्टीन ब्लेंडिंग फंक्शन्स के वेट्स पर, जिनका ग्राफ नीचे चल रहा है। और चौथा, कॉन्वेक्स हल प्रॉपर्टी — यानी कर्व हमेशा अपने कंट्रोल पॉइंट्स से बने बहुभुज के अंदर ही रहता है।"
            },
            {
                "title": "3. Control Points की संख्या (N) और Curve में Relation",
                "speech": "अब सबसे अहम हिस्सा: कंट्रोल पॉइंट्स की संख्या एन और कर्व के बीच का रिलेशन। यदि हमारे पास एन प्लस वन कंट्रोल पॉइंट्स हैं, तो कर्व की डिग्री एन होगी। उदाहरण के लिए: दो पॉइंट्स से लीनियर सीधी लाइन बनती है, तीन पॉइंट्स से क्वाड्रेटिक कर्व, और चार पॉइंट्स से क्यूबिक बेज़ियर कर्व बनता है। कर्व हमेशा पहले पॉइंट पी जीरो और आखिरी पॉइंट पी एन से होकर गुजरता है, और बीच के पॉइंट्स के केवल पास से मुड़ता है। साथ ही, कंट्रोल पॉइंट्स बढ़ाने पर कर्व ज्यादा लचीला तो होता है, लेकिन डिग्री बढ़ने से कैलकुलेशन कठिन हो जाती है और एक पॉइंट बदलने पर पूरा कर्व हिल जाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Bezier Curve</strong> control points द्वारा guide होने वाला एक smooth parametric curve है। यह पहले और आखिरी control point को touch करता है और बाकी points इसे अपनी तरफ खींचते (approximate) हैं।</p>
        </div>
        <div class="ans-block">
          <h4>📝 1. Definition &amp; Mathematical Equation (12 Marks)</h4>
          <div class="formula-box">P(t) = Σ_{i=0}^{n} P_i · B_{i,n}(t),  where  B_{i,n}(t) = C(n, i) · t^i · (1 - t)^{n-i},   0 ≤ t ≤ 1</div>
          <p>For a <strong>Cubic Bezier Curve</strong> (4 control points P₀, P₁, P₂, P₃):</p>
          <div class="formula-box">P(t) = (1-t)³P₀ + 3t(1-t)²P₁ + 3t²(1-t)P₂ + t³P₃</div>
          <h4>📝 2. What Does the Shape of a Bezier Curve Depend Upon?</h4>
          <ul>
            <li><strong>Positions of Control Points:</strong> Moving any control point pulls the curve toward that point.</li>
            <li><strong>Order / Sequence of Control Points:</strong> Changing the order (e.g., swapping P₁ and P₂) completely changes the curve's trajectory.</li>
            <li><strong>Bernstein Blending Polynomials:</strong> Weights <code>B_{i,n}(t)</code> control how strongly each point influences the curve at parameter <code>t</code>.</li>
            <li><strong>Boundary Tangents:</strong> Initial direction follows vector <code>(P₁ - P₀)</code> and ending direction follows <code>(P_n - P_{n-1})</code>.</li>
          </ul>
          <h4>📝 3. Relation Between Bezier Curve &amp; Number of Control Points (N = n + 1)</h4>
          <ul>
            <li><strong>Degree = N - 1:</strong> With <code>N</code> control points, the curve is always a polynomial of degree <code>n = N - 1</code>:
              <ul>
                <li>2 points → Degree 1 (Linear straight line)</li>
                <li>3 points → Degree 2 (Quadratic curve)</li>
                <li>4 points → Degree 3 (Cubic curve — most common)</li>
              </ul>
            </li>
            <li><strong>Interpolation vs Approximation:</strong> Always passes through the 1st (<code>P₀</code>) and last (<code>P_n</code>) points; approximates intermediate points.</li>
            <li><strong>Convex Hull Property:</strong> The entire curve strictly lies inside the convex polygon formed by its <code>N</code> control points.</li>
            <li><strong>Global Control &amp; Cost:</strong> Adding more control points increases degree, raises computational complexity, and propagates any single point edit globally across the entire curve (solved by joining piecewise cubic curves or using B-Splines).</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q7b",
        "code": "Q7 (b)",
        "unit": "Unit III",
        "marks": 4,
        "title": "Explain the concepts of Basic illumination models in detail.",
        "title_hi": "Basic Illumination Models (Ambient, Diffuse & Specular Light)",
        "components": [
            "3D Glossy Sphere Surface",
            "Point Light Source (L) & View Eye (V)",
            "Surface Normal (N) & Reflected Ray (R)",
            "Ambient + Lambertian Diffuse + Phong Specular"
        ],
        "segments": [
            {
                "title": "Illumination Model क्या है?",
                "speech": "प्रश्न सात बी है — बेसिक इल्यूमिनेशन मॉडल्स। जब किसी थ्री डी ऑब्जेक्ट पर रोशनी पड़ती है, तो उसकी सतह का कौन सा हिस्सा चमकदार दिखेगा और कौन सा धुंधला, इसकी गणना करने के फॉर्मूले को इल्यूमिनेशन मॉडल कहते हैं। इसमें तीन मुख्य प्रकार की रोशनी होती है।"
            },
            {
                "title": "Ambient, Diffuse और Specular Reflection",
                "speech": "स्क्रीन पर देखिए: पहला है एम्बिएंट लाइट, यानी कमरे में चारों तरफ फैली हुई धीमी रोशनी जो हर सतह को बराबर हल्का उजाला देती है। दूसरा है डिफ्यूज रिफ्लेक्शन यानी लैम्बर्ट का नियम — जब रोशनी खुरदरी सतह पर पड़कर हर दिशा में बराबर फैलती है, यह सरफेस नॉर्मल एन और लाइट वेक्टर एल के बीच के डॉट प्रोडक्ट पर निर्भर करती है। तीसरा है स्पेक्युलर रिफ्लेक्शन — जो चिकनी या प्लास्टिक सतह पर दिखने वाला चमकीला सफेद स्पॉट बनाता है, जो रिफ्लेक्टेड वेक्टर आर और व्यू वेक्टर वी के कोण पर निर्भर करता है। इन तीनों को जोड़कर असली थ्री डी रोशनी बनती है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Basic Illumination Models</strong> किसी 3D surface के point पर light की brightness (intensity) calculate करते हैं। इसमें 3 components जुड़ते हैं: <strong>Ambient</strong> (आसपास की हल्की रोशनी), <strong>Diffuse</strong> (matte shading), और <strong>Specular</strong> (चमकदार highlight)।</p>
        </div>
        <div class="ans-block">
          <h4>💡 Three Components of Basic Illumination (4 Marks)</h4>
          <ol>
            <li><strong>Ambient Light:</strong> Uniform background light reflected equally in all directions regardless of viewer or light angle:
              <code>I_amb = I_a · k_a</code></li>
            <li><strong>Diffuse Reflection (Lambertian Model):</strong> Light scattered equally in all directions from rough/matte surfaces. Depends on angle θ between Surface Normal <code>N</code> and Light Vector <code>L</code>:
              <code>I_diff = I_l · k_d · (N · L)</code></li>
            <li><strong>Specular Reflection (Phong Model):</strong> Bright mirror-like highlight on shiny surfaces seen when View Vector <code>V</code> aligns with Reflected Vector <code>R</code>:
              <code>I_spec = I_l · k_s · (R · V)^{n_s}</code> (where <code>n_s</code> is shininess exponent).</li>
          </ol>
          <div class="formula-box">Total Intensity: I = I_a·k_a + I_l · [ k_d·(N·L) + k_s·(R·V)^{n_s} ]</div>
        </div>
        """
    },
    {
        "id": "q8a",
        "code": "Q8 (a)",
        "unit": "Unit IV",
        "marks": 8,
        "title": "Explain 3D scaling, translation and rotation through suitable example.",
        "title_hi": "3D Translation, 3D Scaling और 3D Rotation (4×4 Matrices + Example)",
        "components": [
            "3D Shaded Cube in XYZ Space",
            "4×4 Homogeneous Matrices",
            "3D X, Y, Z Rotation Rings",
            "Live Solved Vertex Numerical Example"
        ],
        "segments": [
            {
                "title": "3D Transformations और 4×4 Homogeneous Coordinates",
                "speech": "यूनिट फोर का प्रश्न आठ ए है — थ्री डी स्केलिंग, ट्रांसलेशन और रोटेशन को उपयुक्त उदाहरण सहित समझाइए। थ्री डी स्पेस में हर पॉइंट एक्स कॉमा वाई कॉमा जेड होता है, और सभी ट्रांसफॉर्मेशन को मैट्रिक्स गुणा में बदलने के लिए हम चार गुणा चार की होमोजीनियस मैट्रिक्स का उपयोग करते हैं।"
            },
            {
                "title": "1. 3D Translation और 2. 3D Scaling (Example सहित)",
                "speech": "स्क्रीन पर हमारा थ्री डी क्यूब देखिए जिसका एक कोना एक कॉमा दो कॉमा एक पर है। पहला, थ्री डी ट्रांसलेशन में हम टी एक्स, टी वाई और टी जेड जोड़कर क्यूब को नई जगह खिसकाते हैं। मान लीजिए टी वेक्टर दो कॉमा तीन कॉमा एक है, तो पॉइंट एक कॉमा दो कॉमा एक बदलकर तीन कॉमा पांच कॉमा दो हो जाएगा। दूसरा, थ्री डी स्केलिंग में एस एक्स, एस वाई और एस जेड से गुणा करके क्यूब को तीनों एक्सिस पर बड़ा या छोटा करते हैं।"
            },
            {
                "title": "3. 3D Rotation (X, Y और Z Axis के चारों ओर)",
                "speech": "तीसरा, थ्री डी रोटेशन तीन अलग-अलग एक्सिस के चारों ओर हो सकता है। जेड एक्सिस पर घुमाने से केवल एक्स और वाई बदलते हैं, जेड स्थिर रहता है। एक्स एक्सिस पर घुमाने से वाई और जेड बदलते हैं, एक्स स्थिर रहता है। और वाई एक्सिस पर घुमाने से एक्स और जेड बदलते हैं, वाई स्थिर रहता है। उदाहरण के लिए, नब्बे डिग्री जेड रोटेशन करने पर पॉइंट एक कॉमा जीरो कॉमा एक घूमकर जीरो कॉमा एक कॉमा एक पर आ जाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p>3D space में किसी object को move, resize या rotate करने के लिए <code>[x y z 1]ᵀ</code> के साथ <strong>4×4 Homogeneous Matrices</strong> का उपयोग होता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 1. 3D Translation</h4>
          <p>Moves point <code>(x, y, z)</code> by <code>(t_x, t_y, t_z)</code>: <code>x'=x+t_x, y'=y+t_y, z'=z+t_z</code>.</p>
          <div class="matrix-box">T = [ 1 0 0 t_x ; 0 1 0 t_y ; 0 0 1 t_z ; 0 0 0 1 ]</div>
          <p><strong>Example:</strong> Translate <code>P(1, 2, 1)</code> by <code>(2, 3, 1)</code> → <code>P'(3, 5, 2)</code>.</p>

          <h4>📝 2. 3D Scaling (about origin)</h4>
          <p>Scales point by factors <code>(s_x, s_y, s_z)</code>: <code>x'=x·s_x, y'=y·s_y, z'=z·s_z</code>.</p>
          <div class="matrix-box">S = [ s_x 0 0 0 ; 0 s_y 0 0 ; 0 0 s_z 0 ; 0 0 0 1 ]</div>
          <p><strong>Example:</strong> Scale <code>P(1, 2, 1)</code> by <code>(2, 1.5, 2)</code> → <code>P'(2, 3, 2)</code>.</p>

          <h4>📝 3. 3D Rotation (about X, Y, Z axes by θ)</h4>
          <ul>
            <li><strong>Z-axis Rotation:</strong> <code>x'=x cosθ - y sinθ, y'=x sinθ + y cosθ, z'=z</code></li>
            <li><strong>X-axis Rotation:</strong> <code>x'=x, y'=y cosθ - z sinθ, z'=y sinθ + z cosθ</code></li>
            <li><strong>Y-axis Rotation:</strong> <code>x'=x cosθ + z sinθ, y'=y, z'=-x sinθ + z cosθ</code></li>
          </ul>
          <p><strong>Example:</strong> Rotate <code>P(1, 0, 1)</code> by <code>θ = 90°</code> about Z-axis → <code>x'=0, y'=1, z'=1</code> ⇒ <code>P'(0, 1, 1)</code>.</p>
        </div>
        """
    },
    {
        "id": "q8b",
        "code": "Q8 (b)",
        "unit": "Unit IV",
        "marks": 8,
        "title": "Explain Shear transformation and composite transformation in detail.",
        "title_hi": "Shear Transformation (2D/3D) और Composite Transformation (Arbitrary Axis/Pivot)",
        "components": [
            "2D Square & 3D Cube Shearing Deformation",
            "X-Shear, Y-Shear & Z-Shear Matrices",
            "Multi-Step Composite Pipeline Animation",
            "Combined 4×4 Matrix Multiplication"
        ],
        "segments": [
            {
                "title": "1. Shear Transformation क्या होता है?",
                "speech": "प्रश्न आठ बी है — शियर ट्रांसफॉर्मेशन और कम्पोजिट ट्रांसफॉर्मेशन को विस्तार से समझाइए। शियर एक ऐसा ट्रांसफॉर्मेशन है जो किसी ऑब्जेक्ट के आकार को तिरछा यानी टेढ़ा कर देता है, जैसे ताश के पत्तों की गड्डी को साइड से धक्का देने पर पत्ते फिसलकर तिरछे हो जाते हैं।"
            },
            {
                "title": "2D और 3D Shear की Matrices",
                "speech": "एनीमेशन में देखिए: एक्स शियर में वाई कोऑर्डिनेट वही रहता है, लेकिन एक्स में एस एच एक्स गुणा वाई जुड़ जाता है जिससे ऊपर वाला सिरा दाएं खिसकता है। इसी तरह वाई शियर में वाई में बदलाव होता है। थ्री डी क्यूब में हम जेड के सापेक्ष एक्स और वाई दोनों को शियर कर सकते हैं, जिससे पूरा क्यूब तिरछा दिखता है।"
            },
            {
                "title": "2. Composite Transformation (एक साथ कई Transforms)",
                "speech": "अब कम्पोजिट ट्रांसफॉर्मेशन देखिए। जब हम किसी थ्री डी ऑब्जेक्ट को उसके खुद के सेंटर के चारों ओर स्केल या रोटेट करना चाहते हैं, तो तीन स्टेप्स लगते हैं: पहला, ऑब्जेक्ट के सेंटर को ओरिजिन पर ट्रांसलेट करें। दूसरा, रोटेशन या स्केलिंग करें। तीसरा, वापस पुरानी जगह पर ट्रांसलेट करें। इन तीनों चार गुणा चार मैट्रिक्स को गुणा करके एक सिंगल कम्पोजिट मैट्रिक्स एम बन जाती है, जिससे लाखों वर्टिसेस को एक ही स्टेप में तेजी से प्रोसेस किया जाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Shear</strong> किसी object के shape को slant/tilt कर देता है (जैसे ताश की गड्डी को तिरछा खिसकाना)। <strong>Composite Transformation</strong> में multiple transformation matrices को multiply करके एक single matrix बनाई जाती है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 1. Shear Transformation (2D &amp; 3D)</h4>
          <ul>
            <li><strong>2D X-Shear:</strong> Shifts <code>x</code> proportionally to <code>y</code>: <code>x' = x + sh_x · y, y' = y</code></li>
            <li><strong>2D Y-Shear:</strong> Shifts <code>y</code> proportionally to <code>x</code>: <code>x' = x, y' = y + sh_y · x</code></li>
            <li><strong>3D Z-Axis Shear:</strong> Leaves <code>z</code> unchanged and shifts <code>x, y</code>:
              <code>x' = x + sh_{xz}·z, y' = y + sh_{yz}·z, z' = z</code>
              <div class="matrix-box">SH_z = [ 1 0 sh_{xz} 0 ; 0 1 sh_{yz} 0 ; 0 0 1 0 ; 0 0 0 1 ]</div>
            </li>
          </ul>
          <h4>📝 2. Composite Transformation</h4>
          <p>Combining sequential transforms <code>M₁, M₂, M₃</code> into one matrix: <code>M = M₃ · M₂ · M₁</code>.</p>
          <p><strong>Example — 3D Fixed-Point Scaling about <code>(x_f, y_f, z_f)</code>:</strong></p>
          <div class="formula-box">M = T(x_f, y_f, z_f) · S(s_x, s_y, s_z) · T(-x_f, -y_f, -z_f)</div>
          <p><strong>Example — 3D Rotation about Arbitrary Axis:</strong> Translate axis to origin → Rotate onto Z-axis (α, β) → Rotate by θ → Inverse rotations → Inverse translate back.</p>
        </div>
        """
    },
    {
        "id": "q9",
        "code": "Q9",
        "unit": "Unit IV",
        "marks": 16,
        "title": "What do you mean by 3-D viewing? Also explain the concept of viewing coordinates, general projection transforms and clipping through suitable example in detail.",
        "title_hi": "3-D Viewing Masterclass: Viewing Coordinates (UVN), Projections & 3-D Clipping (16 Marks)",
        "components": [
            "3D World Scene + Virtual Camera Eye",
            "UVN Viewing Coordinate System (VRP, N, V)",
            "Orthographic & Oblique Parallel Projections",
            "Perspective Projection (Vanishing Point + z-divide)",
            "3D Frustum & 6-Bit Outcode Clipping"
        ],
        "segments": [
            {
                "title": "1. 3-D Viewing क्या है? (Virtual Camera Analogy)",
                "speech": "प्रश्न नौ पूरे सोलह नंबर का सबसे बड़ा प्रश्न है — थ्री डी व्यूइंग से आप क्या समझते हैं, व्यूइंग कोऑर्डिनेट्स, जनरल प्रोजेक्शन ट्रांसफॉर्म्स और थ्री डी क्लिपिंग को उदाहरण सहित विस्तार से समझाइए। थ्री डी व्यूइंग बिल्कुल एक असली कैमरे से थ्री डी दुनिया की टू डी फोटो खींचने जैसा है, जिसमें हम तय करते हैं कि कैमरा कहां रखा है, किधर देख रहा है और लेंस कितना चौड़ा है।"
            },
            {
                "title": "2. 3D Viewing Coordinates (UVN Coordinate System)",
                "speech": "दूसरा भाग है व्यूइंग कोऑर्डिनेट्स यानी यू वी एन सिस्टम। इसमें सबसे पहले कैमरे की स्थिति तय करने के लिए व्यू रेफरेंस पॉइंट यानी वी आर पी चुनते हैं। फिर कैमरे की देखने की दिशा में व्यू प्लेन नॉर्मल वेक्टर एन लेते हैं। इसके बाद कैमरे का ऊपर वाला हिस्सा तय करने के लिए व्यू-अप वेक्टर वी लेते हैं। इनसे तीन आपस में लंबवत यूनिट वेक्टर्स यू, वी और एन बनते हैं, और ट्रांसलेशन व रोटेशन मैट्रिक्स से पूरा वर्ल्ड सीन कैमरे के कोऑर्डिनेट्स में बदल जाता है।"
            },
            {
                "title": "3. General Projection Transforms (Parallel और Perspective)",
                "speech": "तीसरा भाग है जनरल प्रोजेक्शन ट्रांसफॉर्म्स, जो थ्री डी सीन को टू डी व्यू प्लेन पर प्रोजेक्ट करते हैं। इसके दो प्रकार हैं: पहला, पैरेलल प्रोजेक्शन — जिसमें प्रोजेक्शन किरणें समानांतर होती हैं और ऑब्जेक्ट का असली साइज नहीं बदलता, जैसे इंजीनियरिंग ड्राइंग में ऑर्थोग्राफिक और ऑब्लिक प्रोजेक्शन। दूसरा, पर्सपेक्टिव प्रोजेक्शन — जिसमें सभी किरणें एक सेंटर ऑफ प्रोजेक्शन पर मिलती हैं, जिससे दूर की चीजें छोटी और पास की बड़ी दिखती हैं, जैसे हमारी आंख या कैमरा देखता है। इसके लिए एक्स और वाई को जेड से भाग दिया जाता है।"
            },
            {
                "title": "4. 3-D Clipping (6-Plane Frustum & 6-Bit Outcode Example)",
                "speech": "चौथा भाग है थ्री डी क्लिपिंग। थ्री डी में टू डी के चार की बजाय छह क्लिपिंग प्लेन होते हैं — लेफ्ट, राइट, बॉटम, टॉप, नियर और फार। इसलिए यहां छह बिट का आउटकोड उपयोग होता है। उदाहरण के लिए, अगर कोई पॉइंट टू कॉमा दो कॉमा बीस पर है और प्रोजेक्शन प्लेन डिस्टेंस डी बराबर दस है, तो पर्सपेक्टिव प्रोजेक्शन के बाद स्क्रीन पर एक्स डैश बराबर वन और वाई डैश बराबर वन मिलेगा। और अगर कोई पॉइंट फ्रस्टम की छह सीमाओं से बाहर है, तो क्लिपिंग से वह कट जाएगा।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>3-D Viewing</strong> एक virtual camera से 3D scene की 2D image बनाने की पूरी प्रक्रिया है। इसमें 3 मुख्य चरण आते हैं: (1) <strong>UVN Viewing Coordinates</strong> सेट करना, (2) <strong>Parallel या Perspective Projection</strong> लगाना, और (3) <strong>6-Plane 3D Clipping</strong> करना।</p>
        </div>
        <div class="ans-block">
          <h4>📷 1. Concept of 3-D Viewing &amp; Viewing Coordinates (UVN System)</h4>
          <ul>
            <li><strong>VRP (View Reference Point):</strong> Origin of the viewing system (where camera looks/anchors).</li>
            <li><strong>View Plane Normal (N):</strong> Vector perpendicular to view plane (defines the viewing <code>n</code>-axis: <code>n = N / |N|</code>).</li>
            <li><strong>View-Up Vector (V):</strong> Defines the camera's upward orientation. Orthogonal <code>u</code> and <code>v</code> axes are computed using cross products:
              <code>u = (V × n) / |V × n|</code> and <code>v = n × u</code>.</li>
            <li><strong>WC → VC Matrix:</strong> <code>M_{WC,VC} = R · T(-VRP)</code> where rows of <code>R</code> are unit vectors <code>u, v, n</code>.</li>
          </ul>
          <h4>🎥 2. General Projection Transforms</h4>
          <ul>
            <li><strong>(A) Parallel Projection:</strong> Projection rays are parallel; preserves true sizes &amp; parallel lines (used in CAD/Architecture).
              <ul>
                <li><em>Orthographic:</em> Rays perpendicular to view plane (Front, Top, Side, Isometric).</li>
                <li><em>Oblique:</em> Rays hit view plane at an angle (Cavalier 45°, Cabinet 63.4°).</li>
              </ul>
            </li>
            <li><strong>(B) Perspective Projection:</strong> Projection rays converge at a finite <strong>Center of Projection (PRP)</strong>; produces realistic depth &amp; foreshortening (distant objects look smaller).
              <div class="formula-box">x_p = x · (d / z),   y_p = y · (d / z)   (where d = distance to view plane)</div>
            </li>
          </ul>
          <h4>✂️ 3. 3-D Clipping &amp; Worked Example</h4>
          <ul>
            <li>Clips against <strong>6 planes</strong> of the View Volume (Left, Right, Bottom, Top, Near, Far) using a <strong>6-bit Region Outcode</strong> (<code>Far-Near-Top-Bottom-Right-Left</code>) in normalized canonical coordinates (<code>[-1, 1]³</code>).</li>
            <li><strong>Solved Numerical Example:</strong> Suppose camera is at origin looking along <code>+z</code>, view plane is at <code>d = 10</code>, Near = <code>5</code>, Far = <code>50</code>.
              <ul>
                <li>Point <code>A = (4, 6, 20)</code>: Inside <code>[5, 50]</code> depth → Projected coordinates: <code>x_p = 4×(10/20) = 2</code>, <code>y_p = 6×(10/20) = 3</code>.</li>
                <li>Point <code>B = (10, 5, 80)</code>: Since <code>z = 80 &gt; Far(50)</code>, bit 6 (Far) = 1 → clipped/rejected against Far plane!</li>
              </ul>
            </li>
          </ul>
        </div>
        """
    }
]
