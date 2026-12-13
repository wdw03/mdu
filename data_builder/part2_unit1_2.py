# Unit I & Unit II — Q2(a), Q2(b), Q3(a), Q3(b), Q4(a), Q4(b), Q5(a), Q5(b) (8 Marks each)

QUESTIONS_PART2 = [
    {
        "id": "q2a",
        "code": "Q2 (a)",
        "unit": "Unit I",
        "marks": 8,
        "title": "What is Computer Graphics? Explain the Applications area of Computer Graphics in detail.",
        "title_hi": "Computer Graphics क्या है और इसके प्रमुख Applications (विस्तार से)",
        "components": [
            "CPU & Geometry Pipeline",
            "Frame Buffer (Pixel Memory)",
            "Display Controller & Monitor",
            "CAD 3D Wireframe Gear & Car",
            "3D Medical MRI / Flight Simulator / Charts"
        ],
        "segments": [
            {
                "title": "Computer Graphics की परिभाषा और Working Pipeline",
                "speech": "नमस्ते! यूनिट वन का प्रश्न दो ए है — कंप्यूटर ग्राफिक्स क्या है और इसके उपयोग क्षेत्र क्या हैं। आसान शब्दों में, कंप्यूटर की मदद से स्क्रीन पर चित्र, डायग्राम, थ्री डी मॉडल और एनीमेशन बनाना, उन्हें स्टोर करना और एडिट करना ही कंप्यूटर ग्राफिक्स कहलाता है।"
            },
            {
                "title": "कंप्यूटर के अंदर Image कैसे बनती है?",
                "speech": "एनीमेशन में देखिए: सबसे पहले सी पी यू और ग्राफिक्स कार्ड किसी ऑब्जेक्ट की ज्योमेट्री कैलकुलेट करते हैं। फिर वह इमेज पिक्सेल्स के रूप में फ्रेम बफर मेमोरी में सेव होती है। वहां से डिस्प्ले कंट्रोलर सिग्नल भेजकर मॉनिटर पर हमें सुंदर तस्वीर दिखाता है।"
            },
            {
                "title": "Applications: CAD/CAM, Entertainment और Medical",
                "speech": "अब इसके प्रमुख एप्लीकेशन एरिया देखिए। पहला, कैड और कैम यानी कंप्यूटर एडेड डिजाइन — जिसमें इंजीनियर कार, हवाई जहाज, बिल्डिंग और मशीन के पुर्जे कंप्यूटर पर बनाते हैं। दूसरा, एंटरटेनमेंट, मूवी वी एफ एक्स और थ्री डी गेम्स। तीसरा, मेडिकल इमेजिंग — जहां एम आर आई और सी टी स्कैन से शरीर के अंदर का थ्री डी व्यू डॉक्टर को दिखता है।"
            },
            {
                "title": "Applications: Simulators, Data Visualization, GUI और VR",
                "speech": "चौथा, ट्रेनिंग और सिमुलेटर्स — जैसे पायलट को बिना असली प्लेन उड़ाए फ्लाइट सिमुलेटर पर ट्रेनिंग देना। पांचवां, डेटा विजुअलाइजेशन और चार्ट्स। छठा, ग्राफिकल यूजर इंटरफेस यानी विंडोज, आइकॉन और मेन्यू। और सातवां, वर्चुअल रियलिटी व इमेज प्रोसेसिंग। ये सभी क्षेत्र आज कंप्यूटर ग्राफिक्स की वजह से ही संभव हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Computer Graphics</strong> वह तकनीक है जिससे कंप्यूटर की मदद से 2D और 3D images, diagrams, animations और visual models बनाए, modify और display किए जाते हैं।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Detailed Exam Answer (8 Marks)</h4>
          <p><strong>Definition:</strong> Computer Graphics refers to the creation, storage, manipulation, and rendering of pictures and visual content using computers. A graphics system converts geometric models into pixels stored in a <strong>Frame Buffer</strong> and displays them on a monitor.</p>
          <h4>Major Application Areas:</h4>
          <ol>
            <li><strong>Computer-Aided Design (CAD / CAM):</strong> Used in mechanical, automobile, aerospace, and architectural engineering to design 2D blueprints and 3D wireframe/solid models before manufacturing.</li>
            <li><strong>Entertainment, Movies &amp; Gaming:</strong> Creating 3D animated movies, CGI/VFX effects, realistic video games, and character modeling.</li>
            <li><strong>Medical Imaging &amp; Diagnostics:</strong> Visualizing CT scans, MRI slices, ultrasound, and 3D surgical simulations for accurate diagnosis.</li>
            <li><strong>Education &amp; Training Simulators:</strong> Flight simulators for pilots, driving simulators, and interactive virtual science labs.</li>
            <li><strong>Presentation &amp; Data Visualization:</strong> Generating bar charts, pie charts, line graphs, weather maps, and scientific plots to understand large datasets.</li>
            <li><strong>Graphical User Interfaces (GUI):</strong> Desktop windows, icons, menus, pointers, and mobile touch interfaces.</li>
            <li><strong>Image Processing &amp; Virtual Reality (VR/AR):</strong> Photo enhancement, satellite image analysis, medical restoration, and immersive 3D VR headsets.</li>
          </ol>
        </div>
        """
    },
    {
        "id": "q2b",
        "code": "Q2 (b)",
        "unit": "Unit I",
        "marks": 8,
        "title": "Differentiate the Raster Scan System and Random Scan System in detail.",
        "title_hi": "Raster Scan और Random Scan System में पूरा अंतर (Live Dual CRT)",
        "components": [
            "Raster CRT + Frame Buffer (Bitmap)",
            "Horizontal & Vertical Retrace Beam",
            "Random / Vector CRT + Display File",
            "Direct Vertex-to-Vertex Vector Beam"
        ],
        "segments": [
            {
                "title": "Raster Scan और Random Scan की मुख्य परिभाषा",
                "speech": "प्रश्न दो बी बहुत ही इम्पोर्टेन्ट है — रास्टर स्कैन सिस्टम और रैंडम स्कैन सिस्टम में अंतर। दोनों ही सी आर टी पर इमेज बनाते हैं, लेकिन दोनों के इलेक्ट्रॉन बीम चलाने का तरीका बिल्कुल अलग है।"
            },
            {
                "title": "बाएं तरफ देखें: Raster Scan System की Working",
                "speech": "लेफ्ट साइड के मॉनिटर को ध्यान से देखिए। रास्टर स्कैन में इलेक्ट्रॉन बीम ऊपर से नीचे हर एक हॉरिजॉन्टल लाइन यानी स्कैन लाइन पर बाएं से दाएं चलती है। जब एक लाइन पूरी होती है, तो बीम बंद होकर अगली लाइन पर वापस आती है — इसे हॉरिजॉन्टल रिट्रेस कहते हैं। पूरी स्क्रीन भरने के बाद नीचे से ऊपर वापस जाने को वर्टिकल रिट्रेस कहते हैं। इसमें पूरी इमेज फ्रेम बफर मेमोरी में पिक्सेल्स के रूप में स्टोर होती है।"
            },
            {
                "title": "दाएं तरफ देखें: Random (Vector) Scan System की Working",
                "speech": "अब राइट साइड के मॉनिटर को देखिए। रैंडम स्कैन को वेक्टर डिस्प्ले भी कहते हैं। इसमें बीम पूरी स्क्रीन पर नहीं घूमती, बल्कि सीधे उन्हीं पॉइंट्स और लाइन्स पर जाती है जहां तस्वीर बनानी है — बिल्कुल पेन से ड्रॉ करने जैसा। इसके निर्देश रिफ्रेश डिस्प्ले फाइल में स्टोर होते हैं।"
            },
            {
                "title": "दोनों के बीच Exam के मुख्य Differences",
                "speech": "अंतर याद रखिए: रास्टर स्कैन का रेजोल्यूशन कम होता है और तिरछी लाइन में सीढ़ी जैसा इफेक्ट आता है, लेकिन यह सस्ता है और असली जैसी रंगीन छाया यानी रियलिस्टिक शेडिंग दिखा सकता है — जैसे हमारा टीवी और मॉनिटर। वहीं रैंडम स्कैन में बहुत शार्प और स्मूद लाइनें बनती हैं, लेकिन यह महंगा है और रियलिस्टिक कलर शेडिंग नहीं दिखा सकता, इसलिए यह केवल कैड और ऑसिलोस्कोप में इस्तेमाल होता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Raster Scan</strong> में electron beam पूरी screen को line-by-line (ऊपर से नीचे) scan करती है (जैसे TV/Monitor), जबकि <strong>Random (Vector) Scan</strong> में beam सीधे object की lines/vertices पर चलती है (जैसे Pen से drawing करना)।</p>
        </div>
        <div class="ans-block">
          <h4>📊 Detailed Comparison Table (8 Marks)</h4>
          <table class="exam-table">
            <thead>
              <tr><th>Basis</th><th>Raster Scan System</th><th>Random Scan (Vector) System</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Electron Beam Path</strong></td><td>Sweeps top-to-bottom across every horizontal scan line, one row at a time.</td><td>Directed directly to the parts of the screen where the picture is to be drawn.</td></tr>
              <tr><td><strong>Resolution</strong></td><td>Lower; slanted lines show staircase (aliasing) effect.</td><td>Very High; produces smooth, crisp straight lines without aliasing.</td></tr>
              <tr><td><strong>Picture Definition</strong></td><td>Stored as a pixel intensity grid in a <strong>Frame Buffer (Bitmap)</strong>.</td><td>Stored as line-drawing commands in a <strong>Refresh Display File</strong>.</td></tr>
              <tr><td><strong>Realism &amp; Shading</strong></td><td>Excellent for realistic shaded scenes, photos, and filled polygons.</td><td>Poor for shading; best suited only for wireframe and line drawings.</td></tr>
              <tr><td><strong>Refresh Rate</strong></td><td>Constant (typically 60–120 Hz) regardless of scene complexity.</td><td>Depends on the number of lines (30–60 Hz); flickers if too many lines.</td></tr>
              <tr><td><strong>Retrace</strong></td><td>Uses Horizontal Retrace and Vertical Retrace.</td><td>No systematic scanline retrace needed; jumps between endpoints.</td></tr>
              <tr><td><strong>Cost</strong></td><td>Inexpensive and widely used.</td><td>Expensive hardware.</td></tr>
              <tr><td><strong>Applications</strong></td><td>TVs, PC Monitors, Games, Movies, Web.</td><td>CAD/CAM plotters, Oscilloscopes, Radar displays.</td></tr>
            </tbody>
          </table>
        </div>
        """
    },
    {
        "id": "q3a",
        "code": "Q3 (a)",
        "unit": "Unit I",
        "marks": 8,
        "title": "Explain Boundary fill and flood-fill algorithms in detail.",
        "title_hi": "Boundary Fill और Flood-Fill Algorithms (4-Connected & 8-Connected)",
        "components": [
            "Closed Polygon Boundary Pixels",
            "Seed Pixel & Paint Bucket Tool",
            "4-Connected vs 8-Connected Neighbors",
            "Recursion Stack & Fill Propagation"
        ],
        "segments": [
            {
                "title": "Polygon Filling क्या है और दोनों में क्या फर्क है?",
                "speech": "प्रश्न तीन ए है — बाउंड्री फिल और फ्लड फिल एल्गोरिद्म। जब हम किसी बंद आकृति के अंदर रंग भरना चाहते हैं, जैसे एम एस पेंट का बकेट टूल करता है, तो ये दोनों एल्गोरिद्म काम आते हैं।"
            },
            {
                "title": "Boundary Fill Algorithm (4-Connected और 8-Connected)",
                "speech": "पहले बाउंड्री फिल देखिए। इसमें पूरे पॉलीगॉन की बाहरी बॉर्डर एक सिंगल रंग यानी बाउंड्री कलर की होती है। हम अंदर किसी सीड पिक्सेल से शुरू करते हैं। अगर पिक्सेल का रंग बाउंड्री कलर और फिल कलर से अलग है, तो हम उसे रंग देते हैं और उसके पड़ोसियों को चेक करते हैं। फोर कनेक्टेड में केवल ऊपर, नीचे, बाएं और दाएं चार पड़ोसी देखते हैं। वहीं एट कनेक्टेड में चारों तिरछे कोने भी जुड़ जाते हैं, जिससे कभी-कभी रंग पतली कोने वाली बाउंड्री से बाहर लीक भी हो सकता है।"
            },
            {
                "title": "Flood-Fill Algorithm (Multi-color Boundary)",
                "speech": "अब फ्लड फिल देखिए। कई बार किसी शेप की बाउंड्री एक रंग की न होकर अलग-अलग रंगों की होती है। ऐसी स्थिति में बाउंड्री फिल काम नहीं करता। फ्लड फिल में हम बाउंड्री कलर देखने की बजाय अंदर के पुराने रंग यानी ओल्ड कलर को देखते हैं। जहां-जहां पुराना रंग मिलता है, उसे नए फिल कलर से बदल दिया जाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Boundary Fill</strong> तब काम करता है जब पूरे polygon की border एक ही <em>boundary color</em> की हो। <strong>Flood Fill</strong> तब काम आता है जब border कई colors की हो — यह अंदर के पुराने <em>oldColor</em> को नए <em>fillColor</em> से बदलता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 1. Boundary Fill Algorithm (4-Connected &amp; 8-Connected)</h4>
          <p>Starts from an interior seed point <code>(x, y)</code> and fills outward until it hits the fixed <code>boundaryColor</code>.</p>
<pre class="code-box">void boundaryFill4(int x, int y, int fillColor, int boundaryColor) {
    int current = getPixel(x, y);
    if (current != boundaryColor && current != fillColor) {
        setPixel(x, y, fillColor);
        boundaryFill4(x + 1, y, fillColor, boundaryColor);
        boundaryFill4(x - 1, y, fillColor, boundaryColor);
        boundaryFill4(x, y + 1, fillColor, boundaryColor);
        boundaryFill4(x, y - 1, fillColor, boundaryColor);
    }
}</pre>
          <p><strong>8-Connected:</strong> Also checks diagonal neighbors <code>(x+1,y+1), (x-1,y+1), (x+1,y-1), (x-1,y-1)</code>. <em>Warning:</em> 8-connected may leak outside if the boundary has diagonal gaps.</p>
          <h4>📝 2. Flood-Fill Algorithm</h4>
          <p>Used when the region interior has a uniform <code>oldColor</code> but the boundary has multiple colors.</p>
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
        "id": "q3b",
        "code": "Q3 (b)",
        "unit": "Unit I",
        "marks": 8,
        "title": "Explain Mid-point circle and ellipse algorithms in detail.",
        "title_hi": "Mid-Point Circle और Mid-Point Ellipse Algorithms (8-Way & 4-Way Symmetry)",
        "components": [
            "Pixel Grid & Ideal Circle/Ellipse Curve",
            "Midpoint Decision Parameter Pk",
            "8-Way Circle Symmetry (Octants)",
            "Region 1 & Region 2 Ellipse Transition"
        ],
        "segments": [
            {
                "title": "Mid-Point Circle Algorithm और 8-Way Symmetry",
                "speech": "प्रश्न तीन बी है — मिड पॉइंट सर्कल और एलिप्स एल्गोरिद्म। स्क्रीन पर गोल सर्कल बनाने के लिए हमें हर पिक्सेल पर कठिन स्क्वायर रूट नहीं निकालना पड़ता। हम आठ भागों की सिमेट्री का फायदा उठाकर केवल एक ऑक्टेंट यानी पैंतालीस डिग्री का हिस्सा कैलकुलेट करते हैं और बाकी सात हिस्से अपने आप मिल जाते हैं।"
            },
            {
                "title": "Circle में Midpoint Test और Decision Parameter",
                "speech": "ग्रिड पर देखिए: हम जीरो कॉमा आर से शुरू करते हैं। अगले कदम पर हमारे पास दो विकल्प होते हैं — सीधा ईस्ट पिक्सेल या नीचे तिरछा साउथ ईस्ट पिक्सेल। दोनों के ठीक बीच वाले मिड पॉइंट को सर्कल के समीकरण में रखकर डिसीजन पैरामीटर पी के निकाला जाता है। शुरुआती मान वन माइनस आर होता है। अगर पी के जीरो से छोटा है तो ईस्ट पिक्सेल चुनते हैं, वरना साउथ ईस्ट पिक्सेल चुनते हैं।"
            },
            {
                "title": "Mid-Point Ellipse Algorithm: Region 1 और Region 2",
                "speech": "अब एलिप्स देखिए। एलिप्स में एक्स और वाई रेडियस अलग होने के कारण केवल चार क्वाड्रेंट की सिमेट्री होती है। इसलिए पहले क्वाड्रेंट को दो हिस्सों में बांटते हैं — रीजन वन और रीजन टू। रीजन वन में कर्व ज्यादा फ्लैट होता है, इसलिए एक्स एक कदम बढ़ता है और वाई का फैसला होता है। जहां स्लोप माइनस वन होता है, वहां से रीजन टू शुरू होता है, जिसमें वाई एक कदम घटता है और एक्स का फैसला होता है। इस तरह बिल्कुल स्मूद और सटीक अंडाकार एलिप्स बनता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Mid-Point Circle &amp; Ellipse Algorithms</strong> केवल integer arithmetic (जोड़/घटाव) का उपयोग करके fast और accurate curved pixels चुनते हैं, बिना floating-point square roots के।</p>
        </div>
        <div class="ans-block">
          <h4>⭕ 1. Mid-Point Circle Algorithm (8-Way Symmetry)</h4>
          <p>Circle function: <code>f(x, y) = x² + y² - r²</code>. Compute first octant from <code>(0, r)</code> until <code>x ≥ y</code>, then mirror to all 8 symmetric points <code>(±x, ±y), (±y, ±x)</code>.</p>
          <ul>
            <li><strong>Initial point:</strong> <code>(x₀, y₀) = (0, r)</code>, <strong>Initial decision parameter:</strong> <code>p₀ = 1 - r</code></li>
            <li><strong>If p_k &lt; 0</strong> (Midpoint is inside circle → choose East pixel <code>(x_k+1, y_k)</code>):
              <br><code>p_{k+1} = p_k + 2x_{k+1} + 1</code></li>
            <li><strong>If p_k ≥ 0</strong> (Midpoint is on/outside → choose South-East pixel <code>(x_k+1, y_k-1)</code>):
              <br><code>p_{k+1} = p_k + 2x_{k+1} + 1 - 2y_{k+1}</code></li>
          </ul>
          <p><strong>Solved Example (r = 10):</strong> Start <code>(0, 10)</code>, <code>p₀ = 1 - 10 = -9</code>. Step 1: <code>p₀&lt;0 → (1,10)</code>, <code>p₁ = -9 + 2(1) + 1 = -6</code>. Step 2: <code>(2,10)</code>, <code>p₂ = -6 + 4 + 1 = -1</code>. Step 3: <code>(3,10)</code>, <code>p₃ = -1 + 6 + 1 = +6</code>. Step 4: <code>p₃≥0 → (4,9)</code>...</p>
        </div>
        <div class="ans-block">
          <h4>🥚 2. Mid-Point Ellipse Algorithm (4-Way Symmetry)</h4>
          <p>Ellipse function: <code>f(x, y) = r_y² x² + r_x² y² - r_x² r_y²</code>. First quadrant is divided at slope <code>dy/dx = -1</code> into two regions:</p>
          <ul>
            <li><strong>Region 1 (2r_y² x &lt; 2r_x² y):</strong> Start at <code>(0, r_y)</code>, <code>p1₀ = r_y² - r_x² r_y + 0.25 r_x²</code>. Increment <code>x</code> by 1 each step; decrement <code>y</code> only if <code>p1_k ≥ 0</code>.</li>
            <li><strong>Region 2 (2r_y² x ≥ 2r_x² y):</strong> Decrement <code>y</code> by 1 each step until <code>y = 0</code>; increment <code>x</code> only if <code>p2_k ≤ 0</code>.</li>
            <li>Plot 4 symmetric points: <code>(x_c ± x, y_c ± y)</code>.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q4a",
        "code": "Q4 (a)",
        "unit": "Unit II",
        "marks": 8,
        "title": "What is 2D viewing? Explain viewing pipeline and viewing coordinate reference frame in detail.",
        "title_hi": "2D Viewing, Viewing Pipeline और Viewing Coordinate Reference Frame",
        "components": [
            "World Coordinate Scene (House, Sun, Mountains)",
            "Tilted 2D Viewing Window",
            "Viewing Coordinate Axes (u, v) & View-Up Vector",
            "Clipped Window → Monitor Viewport"
        ],
        "segments": [
            {
                "title": "2D Viewing क्या है? (Window से Viewport तक)",
                "speech": "यूनिट टू का प्रश्न चार ए है — टू डी व्यूइंग क्या है, व्यूइंग पाइपलाइन और व्यूइंग कोऑर्डिनेट रेफरेंस फ्रेम समझाइए। जब हमारे पास एक बहुत बड़ा टू डी वर्ल्ड सीन होता है और हम उसका केवल एक चुना हुआ हिस्सा मॉनिटर के किसी छोटे बॉक्स में दिखाना चाहते हैं, तो इस पूरी प्रक्रिया को टू डी व्यूइंग कहते हैं।"
            },
            {
                "title": "2D Viewing Pipeline के पांच Steps",
                "speech": "पाइपलाइन एनीमेशन देखिए: पहले मॉडलिंग कोऑर्डिनेट्स से ऑब्जेक्ट बनते हैं, फिर वर्ल्ड कोऑर्डिनेट्स में पूरा सीन सजता है। तीसरे स्टेप में वर्ल्ड सीन को व्यूइंग कोऑर्डिनेट्स में बदला जाता है। चौथे स्टेप में नॉर्मलाइज्ड कोऑर्डिनेट्स और क्लिपिंग होती है। और आखिरी पांचवें स्टेप में विंडो का हिस्सा मॉनिटर के व्यूपोर्ट यानी डिवाइस कोऑर्डिनेट्स में मैप हो जाता है।"
            },
            {
                "title": "Viewing Coordinate Reference Frame (VCRF)",
                "speech": "अगर हमारी व्यूइंग विंडो सीधी न होकर किसी एंगल पर झुकी हुई हो, तो हमें एक नया कोऑर्डिनेट फ्रेम बनाना पड़ता है — इसे ही व्यूइंग कोऑर्डिनेट रेफरेंस फ्रेम कहते हैं। इसमें एक ओरिजिन एक्स जीरो कॉमा वाई जीरो चुनते हैं और एक व्यू-अप वेक्टर वी लेते हैं, जो विंडो की ऊपर की दिशा यानी वाई-व्यू एक्सिस तय करता है। फिर ट्रांसलेशन और रोटेशन मैट्रिक्स लगाकर पूरे वर्ल्ड सीन को इस विंडो के सीधे एलाइन कर दिया जाता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>2D Viewing</strong> वह process है जिससे हम बड़े 2D World Scene का एक selected portion (<strong>Window</strong>) चुनकर उसे screen के किसी specific area (<strong>Viewport</strong>) पर display करते हैं।</p>
        </div>
        <div class="ans-block">
          <h4>🔄 1. 2D Viewing Pipeline</h4>
          <div class="formula-box">MC (Modeling) → WC (World) → VC (Viewing) → NVC (Normalized + Clipping) → DC (Device Viewport)</div>
          <p><strong>Window-to-Viewport Mapping Formula:</strong></p>
          <div class="formula-box">x_v = x_vmin + (x_w - x_wmin) · (x_vmax - x_vmin) / (x_wmax - x_wmin)<br>y_v = y_vmin + (y_w - y_wmin) · (y_vmax - y_vmin) / (y_wmax - y_wmin)</div>
          <h4>📐 2. Viewing Coordinate Reference Frame (VCRF)</h4>
          <ul>
            <li>Used when the viewing window is rotated at an angle θ relative to World Coordinates.</li>
            <li><strong>Step 1:</strong> Choose a Viewing Origin <code>P₀ = (x₀, y₀)</code> in World Coordinates.</li>
            <li><strong>Step 2:</strong> Specify a <strong>View-Up Vector V</strong> defining the positive <code>y_v</code> axis direction. Unit vectors <code>v = V/|V|</code> and perpendicular <code>u</code> are formed.</li>
            <li><strong>Step 3:</strong> Construct composite transform <code>M_WC,VC = R(-θ) · T(-x₀, -y₀)</code> to align the viewing frame with world axes before clipping.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q4b",
        "code": "Q4 (b)",
        "unit": "Unit II",
        "marks": 8,
        "title": "Explain the Sutherland-Hodgeman polygon clipping algorithm in detail.",
        "title_hi": "Sutherland-Hodgeman Polygon Clipping Algorithm (4 Edges & 4 Cases)",
        "components": [
            "Input Polygon Vertices",
            "Rectangular Clip Window (L, R, B, T)",
            "4 Edge-Clipping Rules (In-In, In-Out, Out-In, Out-Out)",
            "Sequential 4-Stage Pipeline Output"
        ],
        "segments": [
            {
                "title": "Sutherland-Hodgeman Algorithm का मूल विचार",
                "speech": "प्रश्न चार बी है — सदरलैंड हॉजमैन पॉलीगॉन क्लिपिंग एल्गोरिद्म। एक सिंगल लाइन को क्लिप करना आसान है, लेकिन जब पूरा पॉलीगॉन विंडो के बाहर निकल रहा हो, तो उसे काटकर एक नया बंद पॉलीगॉन बनाना पड़ता है। सदरलैंड हॉजमैन इसे चार आसान स्टेप्स में बांटकर करता है।"
            },
            {
                "title": "4 Edge Clippers की Pipeline (Left → Right → Bottom → Top)",
                "speech": "एनीमेशन में देखिए: सबसे पहले पूरा पॉलीगॉन लेफ्ट क्लिपर से गुजरता है और बाईं बाउंड्री के बाहर का हिस्सा कट जाता है। उस आउटपुट को राइट क्लिपर में भेजते हैं। फिर बॉटम क्लिपर और अंत में टॉप क्लिपर। चार स्टेज से गुजरते ही हमें बिल्कुल सटीक क्लिप किया हुआ पॉलीगॉन मिल जाता है।"
            },
            {
                "title": "हर Edge पर 4 Cases (In-In, In-Out, Out-In, Out-Out)",
                "speech": "हर बॉर्डर पर पॉलीगॉन की हर भुजा यानी वर्टेक्स वी वन से वी टू के चार केस चेक होते हैं। पहला केस इन टू इन: दोनों अंदर हैं तो केवल वी टू सेव होगा। दूसरा इन टू आउट: अंदर से बाहर जा रहे हैं तो केवल इंटरसेक्शन पॉइंट सेव होगा। तीसरा आउट टू आउट: दोनों बाहर हैं तो कुछ सेव नहीं होगा। चौथा आउट टू इन: बाहर से अंदर आ रहे हैं तो इंटरसेक्शन पॉइंट और वी टू दोनों सेव होंगे। ध्यान रहे, यह एल्गोरिद्म कॉनकेव पॉलीगॉन में कभी-कभी एक्स्ट्रा लाइन बना सकता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Sutherland-Hodgeman Algorithm</strong> पूरे polygon को एक साथ clip करने के बजाय उसे 4 clippers की pipeline (<strong>Left → Right → Bottom → Top</strong>) से एक-एक edge करके clip करता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 4 Output Rules for Each Polygon Edge (V₁ → V₂)</h4>
          <table class="exam-table">
            <thead><tr><th>Case</th><th>V₁ (Start)</th><th>V₂ (End)</th><th>Vertices Added to Output List</th></tr></thead>
            <tbody>
              <tr><td><strong>Case 1 (In → In)</strong></td><td>Inside</td><td>Inside</td><td>Save <code>V₂</code> only</td></tr>
              <tr><td><strong>Case 2 (In → Out)</strong></td><td>Inside</td><td>Outside</td><td>Save intersection point <code>I</code> only</td></tr>
              <tr><td><strong>Case 3 (Out → Out)</strong></td><td>Outside</td><td>Outside</td><td>Save <strong>nothing</strong></td></tr>
              <tr><td><strong>Case 4 (Out → In)</strong></td><td>Outside</td><td>Inside</td><td>Save intersection point <code>I</code> and <code>V₂</code></td></tr>
            </tbody>
          </table>
          <p><strong>Pipeline Flow:</strong> <code>Input Vertices → Left Clipper → Right Clipper → Bottom Clipper → Top Clipper → Final Clipped Polygon</code>.</p>
          <p><strong>Limitation:</strong> Works cleanly for all convex polygons, but for concave polygons with multiple disconnected parts inside the window, it may introduce extraneous connecting edges along the border.</p>
        </div>
        """
    },
    {
        "id": "q5a",
        "code": "Q5 (a)",
        "unit": "Unit II",
        "marks": 8,
        "title": "Explain the Cohen-Sutherland and Cyrus-beck line clipping algorithms in detail.",
        "title_hi": "Cohen-Sutherland (4-Bit Outcode) और Cyrus-Beck Line Clipping",
        "components": [
            "9-Region Grid & 4-Bit TBRL Outcodes",
            "Trivial Accept / Reject / Clip Lines",
            "Arbitrary Convex Polygon Clip Window",
            "Inward Normal Vectors Nᵢ & Parametric tE, tL"
        ],
        "segments": [
            {
                "title": "1. Cohen-Sutherland Algorithm और 4-Bit Region Code",
                "speech": "प्रश्न पांच ए में दो इम्पोर्टेन्ट लाइन क्लिपिंग एल्गोरिद्म पूछे गए हैं — कोहेन सदरलैंड और सायरस बेक। पहले कोहेन सदरलैंड देखिए। यह स्क्रीन को नौ हिस्सों में बांटता है और हर हिस्से को चार बिट का रीजन कोड यानी टी बी आर एल आउटकोड देता है — टॉप, बॉटम, राइट और लेफ्ट। बीच वाली असली विंडो का कोड जीरो जीरो जीरो जीरो होता है।"
            },
            {
                "title": "Trivial Accept, Reject और Intersection Clipping",
                "speech": "एनीमेशन में तीन लाइनें देखिए। अगर दोनों सिरों का लॉजिकल और करने पर जीरो जीरो जीरो जीरो मिले, तो लाइन पूरी तरह अंदर है यानी ट्रिवियल एक्सेप्ट। अगर दोनों सिरों का लॉजिकल एंड जीरो न हो, तो लाइन पूरी तरह बाहर है और तुरंत रिजेक्ट हो जाती है। अगर एंड जीरो आए पर कोड अलग हों, तो लाइन बॉर्डर को काट रही है, तब हम फार्मूला लगाकर इंटरसेक्शन पॉइंट निकालते हैं और बाहर वाला हिस्सा काट देते हैं।"
            },
            {
                "title": "2. Cyrus-Beck Parametric Line Clipping (Convex Polygon)",
                "speech": "अब सायरस बेक एल्गोरिद्म देखिए। कोहेन सदरलैंड केवल आयताकार विंडो के लिए काम करता है, जबकि सायरस बेक किसी भी तिरछे या बहुभुज यानी कॉन्वेक्स पॉलीगॉन के अंदर लाइन क्लिप कर सकता है। यह लाइन को पैरामेट्रिक इक्वेशन पी ऑफ टी से लिखता है और पॉलीगॉन की हर भुजा पर अंदर की तरफ झुकता हुआ नॉर्मल वेक्टर एन आई लेकर डॉट प्रोडक्ट से एंट्री टी ई और एग्जिट टी एल मान निकालता है। सबसे बड़ा टी ई और सबसे छोटा टी एल हमें सटीक क्लिप की हुई लाइन दे देता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>Cohen-Sutherland</strong> rectangular window के लिए 4-bit outcodes (<code>TBRL</code>) का उपयोग करके तेज़ी से lines को accept/reject/clip करता है, जबकि <strong>Cyrus-Beck</strong> parametric line equation और inward normals की मदद से किसी भी <strong>convex polygon</strong> पर line clip कर सकता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 1. Cohen-Sutherland Algorithm (4-Bit Outcode: T-B-R-L)</h4>
          <ul>
            <li><strong>Bit 4 (T):</strong> 1 if <code>y &gt; y_max</code> | <strong>Bit 3 (B):</strong> 1 if <code>y &lt; y_min</code> | <strong>Bit 2 (R):</strong> 1 if <code>x &gt; x_max</code> | <strong>Bit 1 (L):</strong> 1 if <code>x &lt; x_min</code></li>
            <li><strong>Case 1 — Trivially Accepted:</strong> <code>code1 == 0000 AND code2 == 0000</code> (both endpoints inside).</li>
            <li><strong>Case 2 — Trivially Rejected:</strong> <code>(code1 &amp; code2) != 0000</code> (both endpoints on same outside side).</li>
            <li><strong>Case 3 — Partial Clipping:</strong> <code>(code1 &amp; code2) == 0000</code> but at least one is non-zero. Compute boundary intersection using slope <code>m = (y₂-y₁)/(x₂-x₁)</code>:
              <code>y = y₁ + m(x_edge - x₁)</code> or <code>x = x₁ + (y_edge - y₁)/m</code>.</li>
          </ul>
          <h4>📝 2. Cyrus-Beck Parametric Algorithm</h4>
          <ul>
            <li>Line equation: <code>P(t) = P₀ + t·D</code>, where <code>D = P₁ - P₀</code> and <code>0 ≤ t ≤ 1</code>.</li>
            <li>For each polygon edge <em>i</em> with boundary point <code>P_Ei</code> and inward normal <code>N_i</code>:
              <div class="formula-box">t_i = [N_i · (P₀ - P_Ei)] / (-N_i · D)</div></li>
            <li>If <code>N_i · D &gt; 0</code> → Potentially Entering (<strong>PE</strong>, update <code>t_E = max(t_E, t_i)</code>).</li>
            <li>If <code>N_i · D &lt; 0</code> → Potentially Leaving (<strong>PL</strong>, update <code>t_L = min(t_L, t_i)</code>).</li>
            <li>Final clipped segment exists for <code>t ∈ [t_E, t_L]</code> if <code>t_E ≤ t_L</code>.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "q5b",
        "code": "Q5 (b)",
        "unit": "Unit II",
        "marks": 8,
        "title": "What is 2-D Geometrical Transforms? Explain the terms Translation, Scaling, Rotation and Reflection in detail.",
        "title_hi": "2-D Geometrical Transforms: Translation, Scaling, Rotation और Reflection",
        "components": [
            "2D House / Rocket Object on XY Plane",
            "3x3 Homogeneous Transformation Matrices",
            "Pivot Rotation & Scaling Vectors",
            "Mirror Reflection Axes (X, Y, Origin, y=x)"
        ],
        "segments": [
            {
                "title": "2-D Geometrical Transformations क्या होती हैं?",
                "speech": "प्रश्न पांच बी है — टू डी ज्योमेट्रिकल ट्रांसफॉर्म्स क्या हैं, तथा ट्रांसलेशन, स्केलिंग, रोटेशन और रिफ्लेक्शन को विस्तार से समझाइए। किसी टू डी ऑब्जेक्ट की स्थिति, आकार या कोण बदलने के लिए जो गणितीय नियम और मैट्रिक्स उपयोग होते हैं, उन्हें टू डी ट्रांसफॉर्मेशन कहते हैं।"
            },
            {
                "title": "1. Translation और 2. Scaling",
                "speech": "स्क्रीन पर हमारा टू डी ऑब्जेक्ट देखिए। पहला है ट्रांसलेशन — यानी बिना आकार या कोण बदले ऑब्जेक्ट को एक्स दिशा में टी एक्स और वाई दिशा में टी वाई खिसकाना। दूसरा है स्केलिंग — जिसमें एस एक्स और एस वाई फैक्टर से गुणा करके ऑब्जेक्ट को बड़ा या छोटा किया जाता है। इन्हें होमोजीनियस तीन गुणा तीन मैट्रिक्स में लिखा जाता है।"
            },
            {
                "title": "3. Rotation और 4. Reflection",
                "speech": "तीसरा है रोटेशन — जिसमें ऑब्जेक्ट को ओरिजिन के चारों ओर थीटा एंगल पर घुमाया जाता है, जिसमें कॉस थीटा और साइन थीटा मैट्रिक्स का उपयोग होता है। चौथा है रिफ्लेक्शन यानी मिरर इमेज बनाना। एक्स एक्सिस पर रिफ्लेक्शन करने से वाई निगेटिव हो जाता है, वाई एक्सिस पर करने से एक्स निगेटिव हो जाता है, और वाई बराबर एक्स लाइन पर करने से एक्स और वाई आपस में बदल जाते हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block">
          <h4>📌 सरल हिंदी में समझें</h4>
          <p><strong>2-D Geometrical Transformations</strong> किसी 2D object की position, size या orientation बदलने के लिए use होती हैं। सभी को एक uniform <strong>3×3 Homogeneous Matrix</strong> से represent किया जाता है: <code>[x' y' 1]ᵀ = M · [x y 1]ᵀ</code>।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Four Basic 2D Transformations (with 3×3 Matrices)</h4>
          <ol>
            <li><strong>Translation:</strong> Shifts object by distances <code>(t_x, t_y)</code>:
              <code>x' = x + t_x, y' = y + t_y</code>
              <div class="matrix-box">T = [ 1  0  t_x ;  0  1  t_y ;  0  0  1 ]</div></li>
            <li><strong>Scaling:</strong> Resizes object by factors <code>(s_x, s_y)</code>:
              <code>x' = x · s_x, y' = y · s_y</code> (Uniform if <code>s_x = s_y</code>, Differential if <code>s_x ≠ s_y</code>).
              <div class="matrix-box">S = [ s_x  0  0 ;  0  s_y  0 ;  0  0  1 ]</div></li>
            <li><strong>Rotation (Counterclockwise by θ about origin):</strong>
              <code>x' = x cosθ - y sinθ, y' = x sinθ + y cosθ</code>
              <div class="matrix-box">R(θ) = [ cosθ  -sinθ  0 ;  sinθ  cosθ  0 ;  0  0  1 ]</div></li>
            <li><strong>Reflection (180° rotation in 3D about mirror axis):</strong>
              <ul>
                <li>About X-axis: <code>(x, -y)</code> → diag<code>(1, -1, 1)</code></li>
                <li>About Y-axis: <code>(-x, y)</code> → diag<code>(-1, 1, 1)</code></li>
                <li>About Origin: <code>(-x, -y)</code> → diag<code>(-1, -1, 1)</code></li>
                <li>About line <code>y = x</code>: <code>(y, x)</code> → swaps x &amp; y</li>
              </ul>
            </li>
          </ol>
        </div>
        """
    }
]
