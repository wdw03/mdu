# Java (BCA-307, Code 97692, Dec 2022) — Part 1: Q1(a-h), Q2, Q3(a,b), Q4(a,b), Q5(a,b)

JAVA2022_PART1 = [
    {
        "id": "j22_q1a",
        "code": "Q1 (a)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is Encapsulation?",
        "title_hi": "Encapsulation क्या है? (Data Hiding + Capsule Analogy)",
        "components": ["Private Data Members", "Public Getter/Setter Methods", "Protective Capsule Shield", "Data Security"],
        "segments": [
            {
                "title": "Encapsulation की परिभाषा और Capsule Analogy",
                "speech": "नमस्ते दोस्तों! जावा पेपर का पहला प्रश्न है एनकैप्सुलेशन क्या है। आसान शब्दों में, किसी क्लास के डेटा यानी वेरिएबल्स और उस पर काम करने वाले मेथड्स को एक सिंगल यूनिट यानी कैप्सूल में बांध देना ही एनकैप्सुलेशन कहलाता है।"
            },
            {
                "title": "Private Data Protection और Real-Life Example",
                "speech": "स्क्रीन पर देखिए: जैसे दवा के कैप्सूल के अंदर दवाई सुरक्षित बंद रहती है, वैसे ही बैंक अकाउंट का बैलेंस प्राइवेट रखा जाता है ताकि बाहर से कोई सीधे छेड़छाड़ न कर सके। केवल पब्लिक डिपॉजिट या गेटबैलेंस मेथड के जरिए ही सुरक्षित तरीके से डेटा बदला जा सकता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 💊 दवा का Capsule और 🏦 बैंक लॉकर</h4>
          <p>जैसे एक Capsule के अंदर दवाई सुरक्षित बंद होती है, वैसे ही Java में <code>private</code> variables को <code>public</code> getter/setter methods के अंदर बंद करना <strong>Encapsulation</strong> कहलाता है ताकि कोई बाहर से सीधे data न बिगाड़ सके।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Exam-Ready Answer (2 Marks)</h4>
          <ul>
            <li><strong>Definition:</strong> Wrapping of data (variables) and code (methods) together into a single unit (a Class) while restricting direct access from outside.</li>
            <li><strong>How achieved in Java:</strong> Declare variables as <code>private</code> and provide <code>public</code> <code>get()</code> and <code>set()</code> methods.</li>
            <li><strong>Benefits:</strong> Data hiding, security, validation before updating data, and better maintainability.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "j22_q1b",
        "code": "Q1 (b)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is Inheritance?",
        "title_hi": "Inheritance क्या है? (Parent Class → Child Class)",
        "components": ["Superclass (Parent)", "Subclass (Child)", "extends Keyword", "Code Reusability"],
        "segments": [
            {
                "title": "Inheritance का Concept और Real Example",
                "speech": "प्रश्न एक बी है — इनहेरिटेंस क्या है। जब एक नई चाइल्ड क्लास किसी पुरानी पेरेंट क्लास के गुण और मेथड्स को अपने आप प्राप्त कर लेती है, तो इसे इनहेरिटेंस कहते हैं। जैसे एक सामान्य कार के गुण इंजन और पहिए, स्पोर्ट्स कार और इलेक्ट्रिक कार दोनों को एक्सटेंड्स कीवर्ड से मिल जाते हैं। इससे कोड दोबारा नहीं लिखना पड़ता!"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 👨‍👦 माता-पिता के गुण बच्चों में आना</h4>
          <p>जैसे माता-पिता के गुण बच्चों को मिलते हैं, वैसे ही Java में Child Class (Subclass) <code>extends</code> keyword से Parent Class (Superclass) के variables और methods को inherit कर लेती है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Exam-Ready Answer (2 Marks)</h4>
          <ul>
            <li><strong>Definition:</strong> Mechanism in Java by which one class acquires the properties and behaviors of another class (<strong>IS-A relationship</strong>).</li>
            <li><strong>Syntax:</strong> <code>class SportsCar extends Car { ... }</code></li>
            <li><strong>Types in Java:</strong> Single, Multilevel, Hierarchical (Multiple inheritance via Classes is not supported; achieved via Interfaces).</li>
          </ul>
        </div>
        """
    },
    {
        "id": "j22_q1c",
        "code": "Q1 (c)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is JVM?",
        "title_hi": "JVM (Java Virtual Machine) और WORA Architecture",
        "components": [".java → .class Bytecode", "Class Loader", "Bytecode Verifier & JIT", "Windows / Mac / Linux Portability"],
        "segments": [
            {
                "title": "JVM क्या है और Bytecode कैसे चलता है?",
                "speech": "प्रश्न एक सी है — जे वी एम यानी जावा वर्चुअल मशीन क्या है। जे वी एम एक वर्चुअल कंप्यूटर इंजन है जो जावा के बाइटकोड यानी डॉट क्लास फाइल को किसी भी ऑपरेटिंग सिस्टम की असली मशीन भाषा में बदलकर चलाता है।"
            },
            {
                "title": "Write Once, Run Anywhere (WORA)",
                "speech": "एनीमेशन में देखिए: जब हम डॉट जावा कोड को कम्पाइल करते हैं, तो डॉट क्लास बाइटकोड बनता है। फिर जे वी एम के अंदर क्लास लोडर, बाइटकोड वेरिफायर और जिट कम्पाइलर मिलकर इसे विंडोज, मैक या लिनक्स कहीं भी चला देते हैं। इसी वजह से जावा प्लेटफॉर्म इंडिपेंडेंट है।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🔌 यूनिवर्सल ट्रैवल अडैप्टर</h4>
          <p>जैसे एक Universal Adapter किसी भी देश (India, US, UK) के सॉकेट में आपका चार्जर चला देता है, वैसे ही <strong>JVM</strong> आपके एक ही Java Bytecode (<code>.class</code>) को Windows, Mac और Linux पर चला देता है!</p>
        </div>
        <div class="ans-block">
          <h4>📝 Exam-Ready Answer (2 Marks)</h4>
          <ul>
            <li><strong>Definition:</strong> JVM (Java Virtual Machine) is an abstract runtime engine that executes Java Bytecode (<code>.class</code>) and makes Java <strong>Platform Independent</strong> (<em>Write Once, Run Anywhere</em>).</li>
            <li><strong>Main Subsystems:</strong> Class Loader, Runtime Memory Areas (Heap, Stack, Method Area), Bytecode Verifier, Interpreter &amp; JIT (Just-In-Time) Compiler.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "j22_q1d",
        "code": "Q1 (d)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is Final Keyword?",
        "title_hi": "Final Keyword के 3 उपयोग (Variable, Method, Class)",
        "components": ["final Variable (Constant)", "final Method (No Override)", "final Class (No Inheritance)"],
        "segments": [
            {
                "title": "Final Keyword: 3 जगह ताले (Lock) लगाने वाला Keyword",
                "speech": "प्रश्न एक डी है — फाइनल कीवर्ड क्या है। जावा में फाइनल कीवर्ड किसी चीज़ को लॉक या फिक्स करने के काम आता है और यह तीन जगह लगता है। पहला, फाइनल वेरिएबल यानी कॉन्स्टैंट — इसकी वैल्यू एक बार सेट होने के बाद बदली नहीं जा सकती। दूसरा, फाइनल मेथड — इसे चाइल्ड क्लास ओवरराइड नहीं कर सकती। और तीसरा, फाइनल क्लास — इसे कोई दूसरी क्लास इनहेरिट या एक्सटेंड नहीं कर सकती, जैसे स्ट्रिंग क्लास!"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🔒 पक्का ताला (Permanent Lock)</h4>
          <p><code>final</code> keyword किसी चीज़ पर पक्का ताला लगा देता है: <strong>Variable</strong> पर लगे तो value बदली नहीं जा सकती, <strong>Method</strong> पर लगे तो override नहीं हो सकता, और <strong>Class</strong> पर लगे तो कोई inherit नहीं कर सकता!</p>
        </div>
        <div class="ans-block">
          <h4>📝 Three Uses of <code>final</code> (2 Marks)</h4>
          <ul>
            <li><strong>1. <code>final</code> Variable:</strong> Acts as a constant; value cannot be modified (e.g. <code>final double PI = 3.14;</code>).</li>
            <li><strong>2. <code>final</code> Method:</strong> Cannot be overridden by any subclass.</li>
            <li><strong>3. <code>final</code> Class:</strong> Cannot be inherited/extended (e.g., <code>java.lang.String</code>).</li>
          </ul>
        </div>
        """
    },
    {
        "id": "j22_q1e",
        "code": "Q1 (e)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is Abstract Class?",
        "title_hi": "Abstract Class क्या है? (Incomplete Blueprint + Subclass)",
        "components": ["abstract Class Blueprint", "Abstract Methods (No Body)", "Concrete Methods", "Subclass Implementation"],
        "segments": [
            {
                "title": "Abstract Class का Concept और Working",
                "speech": "प्रश्न एक ई है — एब्सट्रैक्ट क्लास क्या है। जावा में ऐसी क्लास जिसे एब्सट्रैक्ट कीवर्ड से बनाया जाता है और जिसका सीधा ऑब्जेक्ट नहीं बन सकता, एब्सट्रैक्ट क्लास कहलाती है। इसमें अधूरे एब्सट्रैक्ट मेथड भी हो सकते हैं जिनकी बॉडी नहीं होती, और सामान्य कंक्रीट मेथड भी। इसकी चाइल्ड क्लास उन अधूरे मेथड्स को पूरा करती है।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 📋 अधूरा फॉर्म टेम्पलेट</h4>
          <p>जैसे एक अधूरे ब्लूप्रिंट से आप सीधे गाड़ी नहीं चला सकते — पहले किसी कंपनी (Subclass) को उसके खाली हिस्से भरने पड़ते हैं — वैसे ही <code>abstract class</code> का सीधे object नहीं बनता, Subclass इसे complete करती है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Exam-Ready Answer (2 Marks)</h4>
          <ul>
            <li>Declared using <code>abstract</code> keyword; <strong>cannot be instantiated</strong> directly with <code>new</code>.</li>
            <li>Can contain both <strong>abstract methods</strong> (without body) and <strong>concrete methods</strong> (with body) — achieves 0% to 100% abstraction.</li>
            <li>Example: <code>abstract class Shape { abstract void draw(); }</code></li>
          </ul>
        </div>
        """
    },
    {
        "id": "j22_q1f",
        "code": "Q1 (f)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is CLASSPATH?",
        "title_hi": "CLASSPATH क्या है? (JVM Search Path for .class & .jar)",
        "components": ["CLASSPATH Environment Variable", "Directory Search Radar", ".class & .jar Files", "JVM Class Loader"],
        "segments": [
            {
                "title": "CLASSPATH क्या होता है और क्यों जरूरी है?",
                "speech": "प्रश्न एक एफ है — क्लासपाथ क्या है। क्लासपाथ एक एनवायरनमेंट वेरिएबल या कमांड-लाइन ऑप्शन है जो जावा कम्पाइलर और जे वी एम को बताता है कि आपके प्रोग्राम द्वारा इस्तेमाल की जाने वाली डॉट क्लास और डॉट जार फाइल्स कंप्यूटर के किस फोल्डर में ढूंढनी हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 📍 Google Maps का पता (Address List)</h4>
          <p>जैसे मेहमान को घर का पता बताना पड़ता है कि किस गली/शहर में आना है, वैसे ही <strong>CLASSPATH</strong> JVM को folders और <code>.jar</code> files की list बताता है कि उसे <code>.class</code> files कहां से ढूंढकर load करनी हैं।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Exam-Ready Answer (2 Marks)</h4>
          <ul>
            <li><strong>Definition:</strong> An environment variable (or <code>-cp</code> flag) specifying directories and JAR archives where <code>javac</code> and <code>java</code> (JVM) search for user-defined classes and external libraries.</li>
            <li><strong>Example:</strong> <code>set CLASSPATH=.;C:\myjars\db.jar</code> (where <code>.</code> means current working folder).</li>
          </ul>
        </div>
        """
    },
    {
        "id": "j22_q1g",
        "code": "Q1 (g)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is stream class?",
        "title_hi": "Java में Stream Class क्या है? (InputStream / OutputStream)",
        "components": ["Data Source (File / Keyboard)", "Stream Pipe (Bytes / Chars)", "Java Program", "Destination (File / Console)"],
        "segments": [
            {
                "title": "Java I/O में Stream Class का Concept",
                "speech": "प्रश्न एक जी है — स्ट्रीम क्लास क्या है। जावा में डेटा के लगातार प्रवाह यानी फ्लो को स्ट्रीम कहते हैं। जे ए वी ए डॉट आई ओ पैकेज की स्ट्रीम क्लासेस जैसे इनपुटस्ट्रीम, आउटपुटस्ट्रीम, रीडर और राइटर किसी फाइल या कीबोर्ड से डेटा पढ़ने और स्क्रीन या फाइल में लिखने का पाइपलाइन काम करती हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🚰 पानी का पाइप (Data Pipeline)</h4>
          <p>जैसे टंकी से नल तक पानी पाइप से बहकर आता है, वैसे ही Keyboard या File से Java program तक data एक लगातार flow में <strong>Stream Class</strong> के जरिए बहकर आता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Exam-Ready Answer (2 Marks)</h4>
          <ul>
            <li>A <strong>Stream</strong> in <code>java.io</code> represents a continuous sequence of data flowing from a source to a destination.</li>
            <li><strong>Two main Stream Class hierarchies:</strong>
              <ul>
                <li><strong>Byte Streams (8-bit):</strong> <code>InputStream</code> &amp; <code>OutputStream</code> (for binary/images/audio).</li>
                <li><strong>Character Streams (16-bit Unicode):</strong> <code>Reader</code> &amp; <code>Writer</code> (for text files).</li>
              </ul>
            </li>
          </ul>
        </div>
        """
    },
    {
        "id": "j22_q1h",
        "code": "Q1 (h)",
        "unit": "Compulsory (Q1)",
        "marks": 2,
        "title": "What is modifiers?",
        "title_hi": "Java Modifiers (Access & Non-Access Modifiers)",
        "components": ["private 🔒", "default 🏠", "protected 👨‍👧", "public 🌍", "static / final / abstract"],
        "segments": [
            {
                "title": "Java में Modifiers क्या होते हैं?",
                "speech": "प्रश्न एक एच है — मॉडिफायर्स क्या हैं। मॉडिफायर्स वे कीवर्ड्स हैं जिन्हें हम क्लास, वेरिएबल या मेथड के आगे लगाकर उनकी पहुंच और व्यवहार तय करते हैं। इनके दो प्रकार हैं: एक्सेस मॉडिफायर्स जैसे पब्लिक, प्राइवेट, प्रोटेक्टेड व डिफॉल्ट; और नॉन-एक्सेस मॉडिफायर्स जैसे स्टैटिक, फाइनल, एब्सट्रैक्ट और सिंक्रोनाइज्ड।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🚪 कमरे के ताले और Permission Badges</h4>
          <p><strong>Access Modifiers</strong> तय करते हैं कि किस कमरे में कौन जा सकता है (<code>private</code> = सिर्फ खुद, <code>public</code> = सबके लिए), और <strong>Non-Access Modifiers</strong> (<code>static, final</code>) उसका behavior बदलते हैं।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Two Categories of Modifiers (2 Marks)</h4>
          <ul>
            <li><strong>1. Access Modifiers:</strong> Control visibility — <code>private</code> (same class), <code>default</code> (same package), <code>protected</code> (package + subclasses), <code>public</code> (everywhere).</li>
            <li><strong>2. Non-Access Modifiers:</strong> Control behavior — <code>static</code>, <code>final</code>, <code>abstract</code>, <code>synchronized</code>, <code>transient</code>.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "j22_q2",
        "code": "Q2",
        "unit": "Unit I",
        "marks": 16,
        "title": "What is object oriented programming? How is it differ from procedure oriented programming? Also discuss various applications of OOPs.",
        "title_hi": "OOP क्या है? POP से अंतर और OOP के प्रमुख Applications (16 Marks)",
        "components": ["POP Global Data Spaghetti", "OOP Encapsulated Objects", "Bottom-Up vs Top-Down", "6 Real-World OOP Applications"],
        "segments": [
            {
                "title": "Object-Oriented Programming (OOP) क्या है?",
                "speech": "यूनिट वन का सोलह नंबर का बड़ा प्रश्न दो है — ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग क्या है, यह प्रोसीजर ओरिएंटेड प्रोग्रामिंग से कैसे अलग है, और इसके एप्लीकेशन्स बताइए। ओ ओ पी एक प्रोग्रामिंग तरीका है जिसमें पूरे सॉफ्टवेयर को असली दुनिया के ऑब्जेक्ट्स और क्लासेस के रूप में डिजाइन किया जाता है, जहां डेटा और कोड एक साथ सुरक्षित रहते हैं।"
            },
            {
                "title": "POP (C) बनाम OOP (Java) में मुख्य अंतर",
                "speech": "स्क्रीन पर दोनों का फर्क देखिए। बाईं तरफ प्रोसीजर ओरिएंटेड प्रोग्रामिंग जैसे सी लैंग्वेज है, जो टॉप-डाउन अप्रोच पर चलती है और सारा डेटा ग्लोबल होता है — जिससे कोई भी फंक्शन डेटा को गलती से बदल सकता है। दाईं तरफ ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग है, जो बॉटम-अप अप्रोच पर चलती है और हर ऑब्जेक्ट का डेटा एनकैप्सुलेशन के अंदर सुरक्षित रहता है।"
            },
            {
                "title": "OOP के प्रमुख Real-World Applications",
                "speech": "अब इसके छह प्रमुख उपयोग देखिए: पहला, एंड्रॉइड मोबाइल ऐप्स व जावा वेब सर्वर। दूसरा, रीयल-टाइम सिमुलेशन और थ्री डी गेम्स। तीसरा, बैंकिंग और ई-कॉमर्स सिस्टम। चौथा, ऑब्जेक्ट ओरिएंटेड डेटाबेस। पांचवां, आर्टिफिशियल इंटेलिजेंस व एक्सपर्ट सिस्टम। और छठा, कैड और कैम इंजीनियरिंग सॉफ्टवेयर।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🍲 खिचड़ी बनाम 🍱 टिफिन बॉक्स (POP vs OOP)</h4>
          <p><strong>POP (C)</strong> एक बड़े बर्तन की तरह है जिसमें सारा global data खुला पड़ा है — कोई भी function उसे बिगाड़ सकता है। <strong>OOP (Java)</strong> अलग-अलग बंद <strong>Tiffin Boxes (Objects)</strong> की तरह है — हर box में उसका खुद का data और काम सुरक्षित रहता है!</p>
        </div>
        <div class="ans-block">
          <h4>📊 POP vs OOP Comparison Table (16 Marks)</h4>
          <table class="exam-table">
            <thead><tr><th>Basis</th><th>Procedure-Oriented (POP)</th><th>Object-Oriented (OOP)</th></tr></thead>
            <tbody>
              <tr><td><strong>Focus</strong></td><td>Divided into functions / procedures</td><td>Divided into Objects &amp; Classes</td></tr>
              <tr><td><strong>Approach</strong></td><td>Top-Down approach</td><td>Bottom-Up approach</td></tr>
              <tr><td><strong>Data Security</strong></td><td>Less secure; global data moves freely</td><td>Highly secure via <code>private</code> encapsulation</td></tr>
              <tr><td><strong>Features</strong></td><td>No inheritance or polymorphism</td><td>Supports Inheritance, Polymorphism, Abstraction</td></tr>
              <tr><td><strong>Code Reuse</strong></td><td>Limited reusability</td><td>High reusability via Inheritance &amp; Packages</td></tr>
              <tr><td><strong>Examples</strong></td><td>C, Pascal, Fortran</td><td>Java, C++, Python, C#</td></tr>
            </tbody>
          </table>
          <h4>🚀 Applications of OOPs</h4>
          <ul>
            <li><strong>1. Enterprise &amp; Web Apps:</strong> Banking, E-commerce, Spring Boot &amp; Android apps.</li>
            <li><strong>2. Real-Time Systems &amp; Games:</strong> 3D game engines, flight/traffic simulators.</li>
            <li><strong>3. GUI &amp; Desktop Software:</strong> Windows, IDEs, CAD/CAM modeling tools.</li>
            <li><strong>4. AI, Expert Systems &amp; OODBMS:</strong> Object databases, neural simulation models.</li>
          </ul>
        </div>
        """
    },
    {
        "id": "j22_q3a",
        "code": "Q3 (a)",
        "unit": "Unit I",
        "marks": 8,
        "title": "Describe Class, Object and Abstraction as applied in OOP with example.",
        "title_hi": "Class (Blueprint), Object (Real Instance) और Abstraction (ATM / Car)",
        "components": ["Class Blueprint", "Multiple Car Objects", "Abstraction Frosted Wall", "Java Code Example"],
        "segments": [
            {
                "title": "Class (Blueprint) और Object (Asli Cheez)",
                "speech": "प्रश्न तीन ए है — उदाहरण सहित क्लास, ऑब्जेक्ट और एब्सट्रैक्शन समझाइए। क्लास एक नक्शा या ब्लूप्रिंट है जो मेमोरी नहीं घेरता, जबकि ऑब्जेक्ट उस ब्लूप्रिंट से बनी असली चीज़ है जो हीप मेमोरी में जगह घेरती है। स्क्रीन पर देखिए: एक कार क्लास ब्लूप्रिंट से तीन असली रंग-बिरंगी कार ऑब्जेक्ट्स बन रही हैं!"
            },
            {
                "title": "Abstraction (जरूरी दिखाना, अंदर का जटिल काम छिपाना)",
                "speech": "अब एब्सट्रैक्शन देखिए। जैसे कार चलाते समय आप केवल स्टीयरिंग और ब्रेक देखते हैं, अंदर इंजन के पिस्टन कैसे चल रहे हैं यह छिपा रहता है — या ए टी एम पर सिर्फ पिन डालकर पैसे निकालते हैं, अंदर का सर्वर कोड नहीं दिखता। यही एब्सट्रैक्शन है, जिसे जावा में एब्सट्रैक्ट क्लास और इंटरफेस से हासिल करते हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🏗️ घर का नक्शा (Class), असली घर (Object), और 🏧 ATM (Abstraction)</h4>
          <p><strong>Class</strong> = घर का कागज़ी नक्शा; <strong>Object</strong> = उस नक्शे से बने 3 असली घर; <strong>Abstraction</strong> = ATM मशीन के बाहर सिर्फ "Withdraw Cash" बटन दिखना और अंदर की जटिल बैंकिंग मशीनरी छिपी रहना!</p>
        </div>
        <div class="ans-block">
          <h4>📝 Exam-Ready Notes + Java Example (8 Marks)</h4>
          <ul>
            <li><strong>Class:</strong> Logical blueprint/template defining properties (fields) and behaviors (methods). Consumes no runtime memory.</li>
            <li><strong>Object:</strong> Physical runtime instance of a class created with <code>new</code> keyword; occupies Heap memory and has Identity, State, Behavior.</li>
            <li><strong>Abstraction:</strong> Showing only essential features to the user while hiding internal implementation details (via <code>abstract class</code> and <code>interface</code>).</li>
          </ul>
<pre class="code-box">abstract class Car {
    String color;
    abstract void drive(); // Hides engine complexity
}
class Sedan extends Car {
    void drive() { System.out.println(color + " Sedan driving!"); }
}
// Creating Objects:
Car c1 = new Sedan(); c1.color = "Red"; c1.drive();</pre>
        </div>
        """
    },
    {
        "id": "j22_q3b",
        "code": "Q3 (b)",
        "unit": "Unit I",
        "marks": 8,
        "title": "Discuss Evolution of OO Methodology.",
        "title_hi": "Evolution of OO Methodology (1960s Simula से Modern UML & Java तक)",
        "components": ["1967 Simula-67", "1970s Smalltalk", "1980s C++ / Booch / OMT", "1995 Java & 1997 UML"],
        "segments": [
            {
                "title": "Object-Oriented Methodology का इतिहास और Evolution",
                "speech": "प्रश्न तीन बी है — ऑब्जेक्ट ओरिएंटेड मेथडोलॉजी के विकास पर चर्चा कीजिए। सॉफ्टवेयर जैसे-जैसे बड़े हुए, प्रोसीजरल कोड को संभालना मुश्किल हो गया। इसलिए उन्नीस सौ साठ के दशक में सिमुला सिक्सटी सेवन ने पहली बार क्लास और ऑब्जेक्ट का विचार दिया।"
            },
            {
                "title": "Smalltalk, C++, Booch/OMT और Java + UML तक का सफर",
                "speech": "टाइमलाइन में देखिए: उन्नीस सौ सत्तर में स्मॉलटॉक पहली प्योर ओ ओ भाषा बनी। अस्सी के दशक में सी प्लस प्लस आई और ग्रेडी बूच, रंबॉघ की ओ एम टी व जैकबसन की ओ ओ एस ई मेथडोलॉजी ने सॉफ्टवेयर डिजाइन बदला। फिर उन्नीस सौ पचानवे में जावा ने इंटरनेट और प्लेटफॉर्म इंडिपेंडेंस दिया, और उन्नीस सौ सत्तानवे में तीनों मेथड को मिलाकर यू एम एल यानी यूनिफाइड मॉडलिंग लैंग्वेज बनी!"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🚗 बैलगाड़ी से 🚀 रॉकेट तक का सफर</h4>
          <p>जैसे सफर करने के तरीके साइकिल से कार और फिर इलेक्ट्रिक कार तक बदले, वैसे ही software design <strong>Simula → Smalltalk → C++ → Booch/OMT/OOSE → Java &amp; UML</strong> तक विकसित हुआ!</p>
        </div>
        <div class="ans-block">
          <h4>📝 Key Milestones in OO Evolution (8 Marks)</h4>
          <ol>
            <li><strong>1960s — Simula-67:</strong> First language to introduce classes, objects, and inheritance for simulations.</li>
            <li><strong>1970s — Smalltalk (Xerox PARC):</strong> First pure OOP language; popularized message passing and GUI.</li>
            <li><strong>1980s — C++ &amp; Early OO Methods:</strong> Bjarne Stroustrup added OOP to C; Booch Method, OMT (Rumbaugh), and OOSE (Jacobson) emerged.</li>
            <li><strong>1995 — Java (Sun Microsystems):</strong> Brought pure OOP, garbage collection, security, and platform independence (JVM).</li>
            <li><strong>1997–Present — UML &amp; Design Patterns:</strong> Booch, Rumbaugh &amp; Jacobson merged their methods into <strong>UML (Unified Modeling Language)</strong> alongside Agile &amp; Microservices.</li>
          </ol>
        </div>
        """
    },
    {
        "id": "j22_q4a",
        "code": "Q4 (a)",
        "unit": "Unit II",
        "marks": 8,
        "title": "What are constructor? How are these useful and used? Explain with example.",
        "title_hi": "Constructor क्या है? Default & Parameterized Constructor + Example",
        "components": ["new Keyword Trigger", "Default Constructor", "Parameterized Constructor", "Object Heap Initialization"],
        "segments": [
            {
                "title": "Constructor क्या है और इसके Rules",
                "speech": "यूनिट टू का प्रश्न चार ए है — कंस्ट्रक्टर क्या होते हैं, ये कैसे उपयोगी हैं, उदाहरण सहित समझाइए। कंस्ट्रक्टर एक खास मेथड जैसा ब्लॉक है जिसका नाम बिल्कुल क्लास के नाम जैसा होता है और इसका कोई रिटर्न टाइप यानी वॉयड भी नहीं होता। जैसे ही आप न्यू कीवर्ड से ऑब्जेक्ट बनाते हैं, कंस्ट्रक्टर अपने आप चल पड़ता है।"
            },
            {
                "title": "Default और Parameterized Constructor का उपयोग",
                "speech": "एनीमेशन में देखिए: फैक्ट्री की मशीन नए बने ऑब्जेक्ट में तुरंत शुरुआती वैल्यू भर रही है! अगर आप कोई वैल्यू न दें तो डिफॉल्ट कंस्ट्रक्टर चलता है, और अगर न्यू स्टूडेंट अमन कॉमा इक्कीस लिखें तो पैरामिटराइज्ड कंस्ट्रक्टर ऑब्जेक्ट बनते ही नाम और उम्र सेट कर देता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 📱 नया फोन ऑन करते ही Initial Setup</h4>
          <p>जैसे नया मोबाइल खरीदकर On करते ही उसका initial setup अपने आप शुरू हो जाता है, वैसे ही <code>new Student()</code> लिखते ही <strong>Constructor</strong> अपने आप call होकर object की starting values set कर देता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Rules, Uses &amp; Example (8 Marks)</h4>
          <ul>
            <li><strong>Rules:</strong> Same name as Class; NO return type (not even <code>void</code>); automatically invoked on <code>new</code>.</li>
            <li><strong>Usefulness:</strong> Initializes object state immediately, prevents uninitialized garbage values, supports Constructor Overloading.</li>
            <li><strong>Types:</strong> Default (no-arg) Constructor &amp; Parameterized Constructor.</li>
          </ul>
<pre class="code-box">class Student {
    String name; int age;
    Student() { name = "Guest"; age = 18; }              // Default
    Student(String n, int a) { name = n; age = a; }      // Parameterized
}
Student s1 = new Student();
Student s2 = new Student("Aman", 20);</pre>
        </div>
        """
    },
    {
        "id": "j22_q4b",
        "code": "Q4 (b)",
        "unit": "Unit II",
        "marks": 8,
        "title": "Explain: (i) Method Overriding (ii) Polymorphism.",
        "title_hi": "Method Overriding और Polymorphism (Compile-Time vs Runtime)",
        "components": ["Parent vs Child Method Overriding", "Dynamic Method Dispatch", "Method Overloading (Compile-Time)", "1 Interface → Many Forms"],
        "segments": [
            {
                "title": "(i) Method Overriding (Parent Method को Child में बदलना)",
                "speech": "प्रश्न चार बी में दो भाग हैं — मेथड ओवरराइडिंग और पॉलीमॉर्फिज्म। पहले मेथड ओवरराइडिंग देखिए: जब चाइल्ड क्लास अपने पेरेंट क्लास के किसी मेथड को बिल्कुल उसी नाम और पैरामीटर के साथ दोबारा लिखती है ताकि अपना नया काम कर सके, तो उसे मेथड ओवरराइडिंग कहते हैं — जैसे एनिमल की साउंड मेथड को डॉग वूफ और कैट म्याऊं में बदल दे।"
            },
            {
                "title": "(ii) Polymorphism (एक नाम, अनेक रूप)",
                "speech": "अब पॉलीमॉर्फिज्म देखिए — पॉली यानी अनेक और मॉर्फ यानी रूप। इसके दो प्रकार हैं: कम्पाइल-टाइम पॉलीमॉर्फिज्म जो मेथड ओवरलोडिंग से होता है, और रनटाइम पॉलीमॉर्फिज्म जो मेथड ओवरराइडिंग और डायनामिक डिस्पैच से होता है। एक ही ड्रॉ बटन से सर्कल, स्क्वायर और ट्रायंगल अलग-अलग बन जाते हैं!"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 📲 एक Smartphone का Share Button / 👨‍👧 एक ही इंसान के कई रूप</h4>
          <p><strong>Polymorphism</strong> = एक ही इंसान घर में बेटा, कॉलेज में छात्र और क्रिकेट में खिलाड़ी होता है! <strong>Overriding</strong> = पिताजी की पुरानी दुकान को बेटा अपने नए स्टाइल से चलाए।</p>
        </div>
        <div class="ans-block">
          <h4>📝 (i) Method Overriding (4 Marks)</h4>
          <p>When a Subclass provides its own specific implementation of a method already defined in its Superclass with the <strong>exact same name, return type, and parameters</strong>.</p>
<pre class="code-box">class Animal { void sound() { System.out.println("Sound"); } }
class Dog extends Animal { @Override void sound() { System.out.println("Bark"); } }</pre>
          <h4>📝 (ii) Polymorphism (4 Marks)</h4>
          <ul>
            <li><strong>Compile-Time (Static):</strong> Achieved via <strong>Method Overloading</strong> (same method name, different parameter lists).</li>
            <li><strong>Runtime (Dynamic):</strong> Achieved via <strong>Method Overriding</strong> using a Parent reference holding a Child object: <code>Animal a = new Dog(); a.sound();</code></li>
          </ul>
        </div>
        """
    },
    {
        "id": "j22_q5a",
        "code": "Q5 (a)",
        "unit": "Unit II",
        "marks": 8,
        "title": "Explain various operators available in Java.",
        "title_hi": "Java के सभी Operators (Arithmetic, Relational, Logical, Bitwise, Ternary)",
        "components": ["Arithmetic (+ - * / %)", "Relational (== != > <)", "Logical (&& || !)", "Bitwise Binary Bits (& | ^ << >>)", "Ternary (? :)"],
        "segments": [
            {
                "title": "Java में Operators के मुख्य प्रकार",
                "speech": "प्रश्न पांच ए है — जावा में उपलब्ध विभिन्न ऑपरेटर्स को समझाइए। ऑपरेटर्स वे विशेष चिह्न हैं जो वेरिएबल्स पर गणित, तुलना या लॉजिकल ऑपरेशन करते हैं। जावा में कुल सात मुख्य श्रेणियां हैं।"
            },
            {
                "title": "Arithmetic, Relational, Logical, Bitwise और Ternary Operators",
                "speech": "स्क्रीन पर देखिए: पहला अर्थमैटिक ऑपरेटर्स जैसे प्लस, माइनस, गुणा, भाग, मॉड्यूलो और इंक्रीमेंट। दूसरा रिलेशनल जैसे बराबर या बड़ा-छोटा जांचना। तीसरा लॉजिकल यानी एंड, ऑर, नॉट। चौथा बिटवाइज ऑपरेटर्स जो सीधे जीरो और वन बिट्स पर काम करते हैं। पांचवां असाइनमेंट, छठा टर्नरी ऑपरेटर क्वेश्चनमार्क कोलन जो इफ-एल्स का शॉर्टकट है, और सातवां इंस्टेंस-ऑफ ऑपरेटर!"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🧮 कैलकुलेटर और 🚦 ट्रैफिक सिग्नल लॉजिक</h4>
          <p>जोड़ना-घटाना (<code>+ - * /</code>) कैलकुलेटर जैसा है, और शर्त जांचना (<code>age &gt;= 18 ? "Vote" : "Wait"</code>) decision लेने जैसा है!</p>
        </div>
        <div class="ans-block">
          <h4>📝 Major Operators in Java (8 Marks)</h4>
          <ol>
            <li><strong>Arithmetic Operators:</strong> <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code> (Modulus remainder)</li>
            <li><strong>Unary Operators:</strong> <code>++</code> (increment), <code>--</code> (decrement), <code>!</code></li>
            <li><strong>Relational Operators:</strong> <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code> (return boolean)</li>
            <li><strong>Logical Operators:</strong> <code>&amp;&amp;</code> (AND), <code>||</code> (OR), <code>!</code> (NOT)</li>
            <li><strong>Bitwise Operators:</strong> <code>&amp;</code>, <code>|</code>, <code>^</code> (XOR), <code>~</code>, <code>&lt;&lt;</code>, <code>&gt;&gt;</code> (operate on binary bits)</li>
            <li><strong>Assignment Operators:</strong> <code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code></li>
            <li><strong>Ternary Operator:</strong> <code>(condition) ? expr1 : expr2</code> (short form of if-else)</li>
          </ol>
        </div>
        """
    },
    {
        "id": "j22_q5b",
        "code": "Q5 (b)",
        "unit": "Unit II",
        "marks": 8,
        "title": "Explain: (i) Garbage Collection (ii) The Finalize Method.",
        "title_hi": "Garbage Collection (Automatic Heap Cleanup) और finalize() Method",
        "components": ["Heap Memory Objects", "Stack References", "Unreachable Orphan Objects", "Robotic Garbage Collector + finalize()"],
        "segments": [
            {
                "title": "(i) Garbage Collection (JVM का Auto Memory Cleaner)",
                "speech": "प्रश्न पांच बी में दो भाग हैं — गार्बेज कलेक्शन और फाइनलाइज मेथड। सी और सी प्लस प्लस में प्रोग्रामर को खुद मेमोरी फ्री करनी पड़ती है, लेकिन जावा में जे वी एम का गार्बेज कलेक्टर हीप मेमोरी की खुद सफाई करता है। जिन ऑब्जेक्ट्स की ओर कोई रेफरेंस पॉइंट नहीं कर रहा होता, गार्बेज कलेक्टर उन्हें हटाकर रैम खाली कर देता है।"
            },
            {
                "title": "(ii) The finalize() Method और System.gc()",
                "speech": "एनीमेशन में देखिए: जब कोई ऑब्जेक्ट अनरीचेबल होकर कचरे में जाता है, तो उसे मिटाने से ठीक पहले जे वी एम उसका फाइनलाइज मेथड एक बार चलाता है ताकि खुली हुई फाइल या डेटाबेस कनेक्शन बंद हो सके। आप सिस्टम डॉट जी सी कॉल करके जे वी एम से सफाई का अनुरोध भी कर सकते हैं।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🧹 घर की अपने आप सफाई करने वाला रोबोट वैक्यूम</h4>
          <p>जैसे कमरे में बेकार पड़े कचरे को रोबोट वैक्यूम खुद साफ कर देता है, वैसे ही <strong>Garbage Collector</strong> Heap में बेकार (unreferenced) objects को खुद हटाता है, और हटाने से ठीक पहले <code>finalize()</code> एक आखिरी अलविदा cleanup करता है।</p>
        </div>
        <div class="ans-block">
          <h4>📝 (i) Garbage Collection (4 Marks)</h4>
          <ul>
            <li>Automatic memory management process in JVM that destroys unreachable objects in Heap memory to prevent memory leaks.</li>
            <li>An object becomes eligible when its reference is set to <code>null</code>, reassigned, or goes out of scope. Trigger request: <code>System.gc();</code></li>
          </ul>
          <h4>📝 (ii) The <code>finalize()</code> Method (4 Marks)</h4>
          <ul>
            <li>A <code>protected</code> method of <code>java.lang.Object</code> called by the Garbage Collector <strong>just once before destroying an object</strong> to release non-memory resources (files, sockets, DB connections).</li>
            <li>Syntax: <code>protected void finalize() throws Throwable { /* cleanup */ }</code></li>
          </ul>
        </div>
        """
    }
]
