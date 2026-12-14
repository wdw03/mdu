# Java (BCA-307, Code 97692, Dec 2022) — Part 2: Unit III & IV (Q6, Q7a, Q7b, Q8, Q9a, Q9b)

JAVA2022_PART2 = [
    {
        "id": "j22_q6",
        "code": "Q6",
        "unit": "Unit III",
        "marks": 16,
        "title": "What is Exception? List common types of exception in Java. Explain how to deal with exception.",
        "title_hi": "Exception Handling (Checked vs Unchecked + try, catch, finally, throw, throws) (16 Marks)",
        "components": ["Throwable Hierarchy Tree", "Checked vs Unchecked Exceptions", "try-catch-finally Safety Net", "throw & throws Keywords"],
        "segments": [
            {
                "title": "Exception क्या है? (Unexpected Runtime Error)",
                "speech": "यूनिट थ्री का सोलह नंबर का प्रश्न छह है — एक्सेप्शन क्या है, जावा में आने वाले सामान्य एक्सेप्शन कौन से हैं, और उनसे कैसे निपटते हैं। एक्सेप्शन एक अनचाही रनटाइम गड़बड़ी है जो प्रोग्राम के सामान्य प्रवाह को बीच में तोड़ देती है, जैसे किसी संख्या को जीरो से भाग देना या नल वैल्यू पर काम करना।"
            },
            {
                "title": "Common Types of Exceptions (Checked vs Unchecked)",
                "speech": "स्क्रीन पर एक्सेप्शन हायरार्की देखिए। सबसे ऊपर थ्रोएबल क्लास है। सामान्य अनचेक्ड यानी रनटाइम एक्सेप्शन्स में अर्थमैटिक एक्सेप्शन, नलपॉइंटर एक्सेप्शन, ऐरे-इंडेक्स-आउट-ऑफ-बाउंड्स और नंबरफॉर्मेट एक्सेप्शन आते हैं। वहीं चेक्ड एक्सेप्शन्स में आई ओ एक्सेप्शन, फाइल-नॉट-फाउंड और एस क्यू एल एक्सेप्शन आते हैं जिन्हें कम्पाइलर पहले ही चेक कर लेता है।"
            },
            {
                "title": "Exception Handling: try, catch, finally, throw & throws",
                "speech": "अब सुरक्षा जाल यानी ट्राई कैच फाइनली देखिए। संदिग्ध कोड को ट्राई ब्लॉक में रखते हैं। जैसे ही एरर आता है, कैच ब्लॉक पैराशूट की तरह उसे पकड़ लेता है और प्रोग्राम क्रैश नहीं होता। फाइनली ब्लॉक चाहे एरर आए या न आए, हर हाल में चलता है! इसके अलावा कस्टम एरर फेंकने के लिए थ्रो और चेतावनी देने के लिए थ्रोज़ कीवर्ड इस्तेमाल होता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🪂 सर्कस का Safety Net (try-catch)</h4>
          <p>अगर कलाकार हवा में फिसल जाए (Error) तो नीचे लगा <strong>Safety Net (<code>catch</code> block)</strong> उसे बचा लेता है और शो बंद (Crash) नहीं होता! और <code>finally</code> वह काम है जो शो खत्म होते ही हमेशा होता है (जैसे लाइट बंद करना)।</p>
        </div>
        <div class="ans-block">
          <h4>📝 1. Common Types of Exceptions in Java (16 Marks)</h4>
          <ul>
            <li><strong>Checked Exceptions (Compile-time):</strong> <code>IOException</code>, <code>FileNotFoundException</code>, <code>SQLException</code>, <code>ClassNotFoundException</code>.</li>
            <li><strong>Unchecked Exceptions (Runtime):</strong> <code>ArithmeticException</code> (divide by 0), <code>NullPointerException</code>, <code>ArrayIndexOutOfBoundsException</code>, <code>NumberFormatException</code>.</li>
          </ul>
          <h4>📝 2. Five Keywords to Handle Exceptions</h4>
          <ul>
            <li><strong><code>try</code>:</strong> Encloses risky code that might throw an exception.</li>
            <li><strong><code>catch</code>:</strong> Catches and handles the thrown exception gracefully.</li>
            <li><strong><code>finally</code>:</strong> Always executes (exception or not) — used for closing files/DB.</li>
            <li><strong><code>throw</code>:</strong> Explicitly throws a single exception object.</li>
            <li><strong><code>throws</code>:</strong> Declares exceptions a method may pass to its caller.</li>
          </ul>
<pre class="code-box">try {
    int x = 10 / 0; // Throws ArithmeticException
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero: " + e.getMessage());
} finally {
    System.out.println("Cleanup always runs!");
}</pre>
        </div>
        """
    },
    {
        "id": "j22_q7a",
        "code": "Q7 (a)",
        "unit": "Unit III",
        "marks": 8,
        "title": "What do you mean by Package? How to access the content of package?",
        "title_hi": "Java Package क्या है और इसके Contents को Access करने के 3 तरीके",
        "components": ["Built-in & User-Defined Packages", "Folder Hierarchy (com.college)", "import pkg.*;", "import pkg.ClassName;", "Fully Qualified Name"],
        "segments": [
            {
                "title": "Package क्या है और क्यों जरूरी है?",
                "speech": "प्रश्न सात ए है — पैकेज से आप क्या समझते हैं और पैकेज की सामग्री को कैसे एक्सेस करते हैं। पैकेज एक फोल्डर या कंटेनर जैसा है जो आपस में जुड़ी हुई क्लासेस, इंटरफेसेस और सब-पैकेजेस को एक साथ व्यवस्थित रखता है। जैसे कंप्यूटर में गाने, फोटो और डॉक्यूमेंट अलग फोल्डर में रखते हैं, वैसे ही जावा में जावा डॉट यूटिल या जावा डॉट आई ओ पैकेज होते हैं। यह नाम के टकराव को रोकता है।"
            },
            {
                "title": "Package को Access करने के 3 तरीके",
                "speech": "एनीमेशन में तीनों तरीके देखिए। पहला, इम्पोर्ट पैकेज डॉट स्टार लिखकर पैकेज की सारी क्लासेस एक साथ लाना। दूसरा, इम्पोर्ट पैकेज डॉट क्लासनेम लिखकर केवल एक जरूरी क्लास लाना — यह सबसे बेहतर तरीका है। तीसरा, बिना इम्पोर्ट किए सीधे पैकेज डॉट क्लासनेम यानी फुल्ली क्वालिफाइड नाम लिखकर उपयोग करना।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🗂️ कंप्यूटर के अलग-अलग Folders</h4>
          <p>जैसे आप Movies, Photos और College Notes अलग-अलग folders में रखते हैं ताकि फाइलें आपस में मिक्स न हों, वैसे ही Java में <strong>Package</strong> related classes का folder है (जैसे <code>java.util</code>, <code>java.io</code>)।</p>
        </div>
        <div class="ans-block">
          <h4>📝 Three Ways to Access Package Contents (8 Marks)</h4>
          <ol>
            <li><strong><code>import package.*;</code></strong> — Imports all public classes/interfaces of that package (e.g., <code>import java.util.*;</code>).</li>
            <li><strong><code>import package.ClassName;</code></strong> — Imports only a specific class (recommended, e.g., <code>import java.util.Scanner;</code>).</li>
            <li><strong>Fully Qualified Name (no import):</strong> Access directly using full path (e.g., <code>java.util.Date d = new java.util.Date();</code>) — avoids name conflicts.</li>
          </ol>
<pre class="code-box">// Creating a user-defined package:
package mypack;
public class Helper { public void show() { System.out.println("Hi!"); } }</pre>
        </div>
        """
    },
    {
        "id": "j22_q7b",
        "code": "Q7 (b)",
        "unit": "Unit III",
        "marks": 8,
        "title": "What is Interface? How to Implement Interface? Explain.",
        "title_hi": "Java Interface क्या है और इसे Implement कैसे करते हैं? (Multiple Inheritance)",
        "components": ["interface Contract Socket", "implements Keyword", "Multiple Inheritance (A, B)", "100% Abstraction"],
        "segments": [
            {
                "title": "Interface क्या है? (100% Blueprint Contract)",
                "speech": "प्रश्न सात बी है — इंटरफेस क्या है और इसे कैसे इम्प्लीमेंट करते हैं। इंटरफेस एक बिल्कुल प्योर ब्लूप्रिंट या नियम-पुस्तिका है जिसमें केवल मेथड्स के नाम यानी एब्सट्रैक्ट मेथड्स और कॉन्स्टैंट वेरिएबल्स होते हैं। जैसे एक यूनिवर्सल यू एस बी सॉकेट नियम तय करता है कि हर कंपनी का चार्जर उसी में फिट होगा।"
            },
            {
                "title": "Interface को Implement कैसे करते हैं और Multiple Inheritance",
                "speech": "स्क्रीन पर देखिए: किसी इंटरफेस को लागू करने के लिए क्लास इम्प्लीमेंट्स कीवर्ड का उपयोग करती है और उसके सारे मेथड्स की बॉडी लिखती है। जावा में एक क्लास दो क्लासेस को एक्सटेंड नहीं कर सकती, लेकिन एक क्लास कॉमा लगाकर एक साथ कई इंटरफेस इम्प्लीमेंट कर सकती है — यही जावा में मल्टीपल इनहेरिटेंस देता है!"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🔌 Universal USB-C पोर्ट / बिजली का सॉकेट</h4>
          <p>बिजली का सॉकेट एक <strong>Interface (नियम)</strong> है — कोई भी कंपनी (TV, Fridge, Mobile Charger) उस नियम को <code>implements</code> करके उसी प्लग में जुड़ सकती है!</p>
        </div>
        <div class="ans-block">
          <h4>📝 How to Define &amp; Implement Interface (8 Marks)</h4>
          <ul>
            <li>Declared with <code>interface</code> keyword; variables are implicitly <code>public static final</code> and methods are <code>public abstract</code> (Java 8+ also allows <code>default</code> and <code>static</code> methods).</li>
            <li>Achieves <strong>100% abstraction</strong> and <strong>Multiple Inheritance</strong> in Java (a class can implement multiple interfaces separated by commas).</li>
          </ul>
<pre class="code-box">interface Printable { void print(); }
interface Scannable { void scan(); }

class Printer implements Printable, Scannable {
    public void print() { System.out.println("Printing..."); }
    public void scan()  { System.out.println("Scanning..."); }
}</pre>
        </div>
        """
    },
    {
        "id": "j22_q8",
        "code": "Q8",
        "unit": "Unit IV",
        "marks": 16,
        "title": "What is multithreading? Explain life cycle of a thread with java code example. Also explain inter-thread communication.",
        "title_hi": "Multithreading, 5-State Thread Life Cycle और Inter-Thread Communication (16 Marks)",
        "components": ["Concurrent Thread Lanes", "5 States: NEW → RUNNABLE → RUNNING → WAITING → DEAD", "Thread Code (extends Thread)", "wait(), notify(), notifyAll()"],
        "segments": [
            {
                "title": "Multithreading क्या है? (एक साथ कई काम करना)",
                "speech": "यूनिट फोर का सोलह नंबर का बड़ा प्रश्न आठ है — मल्टीथ्रेडिंग क्या है, थ्रेड का लाइफ साइकिल जावा कोड सहित समझाइए, और इंटर-थ्रेड कम्युनिकेशन बताइए। एक ही प्रोग्राम के अंदर एक साथ कई छोटे-छोटे स्वतंत्र काम यानी थ्रेड्स को चलाना मल्टीथ्रेडिंग कहलाता है — जैसे वर्ड में टाइप करते समय बैकग्राउंड में ऑटो-सेव और स्पेलिंग चेक भी चलते रहना।"
            },
            {
                "title": "Thread Life Cycle की 5 अवस्थाएं (States)",
                "speech": "एनीमेशन में पांच अवस्थाएं ध्यान से देखिए। पहला, न्यू स्टेट — जब थ्रेड ऑब्जेक्ट बनता है। स्टार्ट कॉल करने पर वह रनेबल यानी कतार में आ जाता है। जब सी पी यू उसे चुनता है तो वह रनिंग स्टेट में आकर रन मेथड चलाता है। अगर स्लीप या वेट कॉल हो जाए तो वह ब्लॉक्ड या वेटिंग स्टेट में चला जाता है। और काम पूरा होते ही वह टर्मिनेटेड यानी डेड स्टेट में समाप्त हो जाता है।"
            },
            {
                "title": "Inter-Thread Communication: wait(), notify(), notifyAll()",
                "speech": "अब इंटर-थ्रेड कम्युनिकेशन देखिए। जब दो सिंक्रोनाइज्ड थ्रेड्स जैसे प्रोड्यूसर और कंज्यूमर एक साझा बफर पर काम करते हैं, तो कंज्यूमर खाली बफर देखकर वेट मेथड से सो जाता है और लॉक छोड़ देता है। जैसे ही प्रोड्यूसर डेटा भरता है, वह नोटिफाई मेथड से सोए हुए कंज्यूमर को जगा देता है! यही वेट, नोटिफाई और नोटिफाई-ऑल से तालमेल बनता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🍳 किचन में एक साथ 3 काम + 🛎️ वेटर-शेफ की घंटी (wait/notify)</h4>
          <p><strong>Multithreading</strong> = एक साथ चाय उबालना, रोटी सेंकना और सब्जी काटना। <strong>Inter-Thread Communication</strong> = जब खाना खाली हो तो वेटर (Consumer) <code>wait()</code> करता है, और शेफ (Producer) खाना बनाकर घंटी (<code>notify()</code>) बजाकर वेटर को बुला लेता है!</p>
        </div>
        <div class="ans-block">
          <h4>🔄 1. Thread Life Cycle (5 States)</h4>
          <div class="formula-box">NEW ──(start())──▶ RUNNABLE ⇄ RUNNING ──(complete)──▶ TERMINATED (DEAD)<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;│ ↑ (sleep / wait / notify)<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;BLOCKED / WAITING</div>
<pre class="code-box">class MyThread extends Thread {
    public void run() {
        System.out.println("Thread running: " + Thread.currentThread().getName());
    }
    public static void main(String[] args) {
        MyThread t1 = new MyThread(); // NEW state
        t1.start();                   // Moves to RUNNABLE → RUNNING
    }
}</pre>
          <h4>🔔 2. Inter-Thread Communication (<code>wait</code>, <code>notify</code>, <code>notifyAll</code>)</h4>
          <ul>
            <li>Always called inside a <code>synchronized</code> block/method on the shared monitor object.</li>
            <li><strong><code>wait()</code>:</strong> Releases the lock and pauses current thread until another thread calls <code>notify()</code>.</li>
            <li><strong><code>notify()</code> / <code>notifyAll()</code>:</strong> Wakes up one (or all) waiting threads on that object (used in Producer–Consumer problem).</li>
          </ul>
        </div>
        """
    },
    {
        "id": "j22_q9a",
        "code": "Q9 (a)",
        "unit": "Unit IV",
        "marks": 8,
        "title": "How does String class differ from the String Buffer class? Explain with example.",
        "title_hi": "String (Immutable) बनाम StringBuffer (Mutable & Thread-Safe) + Example",
        "components": ["String Constant Pool (New Object)", "StringBuffer In-Place Heap Buffer", "Immutability vs Mutability", "Thread-Safety & Speed"],
        "segments": [
            {
                "title": "String (Immutable) और StringBuffer (Mutable) में मुख्य अंतर",
                "speech": "प्रश्न नौ ए है — स्ट्रिंग क्लास, स्ट्रिंगबफर क्लास से कैसे अलग है, उदाहरण सहित समझाइए। सबसे बड़ा अंतर यह है कि स्ट्रिंग क्लास इम्यूटेबल यानी अपरिवर्तनीय होती है, जबकि स्ट्रिंगबफर म्यूटेबल यानी परिवर्तनशील होती है।"
            },
            {
                "title": "Heap Memory में Live Comparison और Example",
                "speech": "मेमोरी एनीमेशन में देखिए! ऊपर जब आप स्ट्रिंग एस वन में कॉनकैट करते हैं, तो पुराना हेलो नहीं बदलता — बल्कि मेमोरी में एक बिल्कुल नया हेलो वर्ल्ड ऑब्जेक्ट बन जाता है, जिससे बार-बार बदलाव करने पर रैम खर्च होती है। नीचे स्ट्रिंगबफर में जब आप अपेंड कॉल करते हैं, तो उसी मेमोरी ब्लॉक के अंदर शब्द जुड़ जाता है, कोई नया ऑब्जेक्ट नहीं बनता! साथ ही स्ट्रिंगबफर सिंक्रोनाइज्ड और थ्रेड-सेफ भी होता है।"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🪨 पत्थर पर खुदाई (String) बनाम 📝 व्हाइटबोर्ड (StringBuffer)</h4>
          <p><strong>String</strong> पत्थर पर लिखी लकीर है — बदलने के लिए नया पत्थर लाना पड़ता है (Immutable)! <strong>StringBuffer</strong> व्हाइटबोर्ड है — उसी बोर्ड पर बार-बार मिटाकर नया लिख (append) सकते हैं (Mutable)!</p>
        </div>
        <div class="ans-block">
          <h4>📊 String vs StringBuffer Comparison (8 Marks)</h4>
          <table class="exam-table">
            <thead><tr><th>Feature</th><th>String Class</th><th>StringBuffer Class</th></tr></thead>
            <tbody>
              <tr><td><strong>Mutability</strong></td><td><strong>Immutable</strong> (cannot be changed after creation)</td><td><strong>Mutable</strong> (modified in-place)</td></tr>
              <tr><td><strong>Memory Storage</strong></td><td>String Constant Pool + Heap</td><td>Heap memory only</td></tr>
              <tr><td><strong>Performance</strong></td><td>Slow for many concatenations (creates new objects)</td><td>Fast for frequent edits (<code>append</code>, <code>insert</code>)</td></tr>
              <tr><td><strong>Thread-Safety</strong></td><td>Immutable (safe for reading)</td><td><strong>Synchronized</strong> (thread-safe for editing)</td></tr>
            </tbody>
          </table>
<pre class="code-box">String s = "Hello";
s.concat(" World");           // Still "Hello"! Needs s = s.concat(...)

StringBuffer sb = new StringBuffer("Hello");
sb.append(" World");          // Directly becomes "Hello World"!</pre>
        </div>
        """
    },
    {
        "id": "j22_q9b",
        "code": "Q9 (b)",
        "unit": "Unit IV",
        "marks": 8,
        "title": "What is stream? How is the concept of stream used in JAVA?",
        "title_hi": "Java I/O Streams (Byte Stream vs Character Stream + Standard Streams)",
        "components": ["Byte Stream (8-bit FileInputStream)", "Character Stream (16-bit FileReader)", "System.in / System.out / System.err", "Disk File ⇄ Java RAM Pipeline"],
        "segments": [
            {
                "title": "Java में Stream क्या है और यह कैसे काम करता है?",
                "speech": "आखिरी प्रश्न नौ बी है — स्ट्रीम क्या है और जावा में स्ट्रीम का कॉन्सेप्ट कैसे उपयोग होता है। जावा में स्ट्रीम डेटा का एक लॉजिकल पाइप है जिसके रास्ते से बाइट्स या कैरेक्टर्स एक छोर यानी सोर्स से दूसरे छोर यानी डेस्टिनेशन तक बहते हैं।"
            },
            {
                "title": "Byte Streams, Character Streams और Standard I/O Streams",
                "speech": "एनीमेशन में दोनों पाइपलाइन्स देखिए। पहली बाइट स्ट्रीम है, जो आठ बिट बाइट्स में इमेज, ऑडियो और बाइनरी फाइल्स पढ़ती-लिखती है — जैसे फाइलइनपुटस्ट्रीम और फाइलआउटपुटस्ट्रीम। दूसरी कैरेक्टर स्ट्रीम है, जो सोलह बिट यूनिकोड अक्षरों यानी टेक्स्ट फाइल्स के लिए बनी है — जैसे फाइलरीडर और फाइलराइटर। इसके अलावा जावा हमें तीन तैयार स्ट्रीम्स भी देता है: सिस्टम डॉट इन कीबोर्ड के लिए, सिस्टम डॉट आउट स्क्रीन के लिए, और सिस्टम डॉट एरर एरर दिखाने के लिए!"
            }
        ],
        "answer_html": """
        <div class="ans-block easy-example-box">
          <h4>🌍 Real-Life Example — 🚚 कन्वेयर बेल्ट (Conveyor Belt)</h4>
          <p>जैसे फैक्ट्री में एक Conveyor Belt कच्चा माल (Input) लाती है और दूसरी तैयार सामान (Output) बाहर ले जाती है, वैसे ही Java में <strong>InputStream/Reader</strong> डेटा अंदर लाते हैं और <strong>OutputStream/Writer</strong> डेटा बाहर भेजते हैं!</p>
        </div>
        <div class="ans-block">
          <h4>📝 How Streams Are Used in Java (8 Marks)</h4>
          <ul>
            <li><strong>1. Byte Streams (8-bit raw bytes):</strong> <code>FileInputStream</code>, <code>FileOutputStream</code>, <code>BufferedInputStream</code> — best for images, audio, PDFs.</li>
            <li><strong>2. Character Streams (16-bit Unicode):</strong> <code>FileReader</code>, <code>FileWriter</code>, <code>BufferedReader</code> — best for text &amp; regional languages.</li>
            <li><strong>3. Three Standard Predefined Streams:</strong> <code>System.in</code> (Keyboard), <code>System.out</code> (Console), <code>System.err</code> (Error output).</li>
          </ul>
<pre class="code-box">FileInputStream fin = new FileInputStream("input.txt");
int b;
while ((b = fin.read()) != -1) {
    System.out.print((char) b);
}
fin.close();</pre>
        </div>
        """
    }
]
