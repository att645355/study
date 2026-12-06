// Intro to Computers (Dr. Elham Hamza decks). Added to the subject list at load time.
(function () {
  var r = String.raw;
  var L = [];
  var NOTE = "النص الإنجليزي في الصناديق الخضرا منقول من سلايدات المحاضرة (ملفات الدكتورة إلهام حمزة، مقدمة في الحاسبات) زي ما هو. الترجمة والشرح والامتحانات مكتوبين عشانك.";
  function P(a) { return a.map(function (x) { return { t: "p", x: x }; }); }
  function H(x) { return { t: "h", x: x }; }
  function S(en, ar) { return { t: "src", en: en, ar: ar }; }
  function Ex(k, a) { return { t: "ex", k: k, x: P(a) }; }
  function Rc(a) { return { t: "ex", k: "r", x: [{ t: "ul", x: a }] }; }
  function G(rows) { return { t: "gl", rows: rows }; }
  function TB(h, rows) { return { t: "tb", h: h, rows: rows, l: h.map(function (_, i) { return i; }) }; }
  function Q(q, o, a, why) { return { q: q, o: o, a: a, why: why }; }

L.push({ id: 1, title: "المحاضرة 1: الحاسب إيه وأنواعه", video: "", note: NOTE,
 summary: [
  H("الحاسب إيه؟ (What is a computer)"),
  S(["Computer is an electronic device that processes data according to instructions provided by software programs. It takes input (data), processes it using a central processing unit (CPU), stores information, and produces output (results) to perform various tasks.", "It can process millions of instructions in a few seconds and at the same time with high accuracy.", "Computers are very accurate and save time by performing the assigned task very fast."],
    ["الحاسب جهاز إلكتروني بيعالج البيانات حسب تعليمات بتقدمها برامج السوفتوير. بياخد دخل (بيانات)، ويعالجه باستخدام وحدة المعالجة المركزية (CPU)، ويخزن المعلومات، ويطلع خرج (نتايج) عشان يعمل مهام مختلفة.", "بيقدر يعالج ملايين التعليمات في كام ثانية وبنفس الوقت بدقة عالية.", "الحاسبات دقيقة جدا وبتوفر وقت لأنها بتعمل المهمة بسرعة كبيرة."]),
  Ex("s", ["أبسط تعريف: حاسب = جهاز بياخد بيانات، بيعالجها، وبيطلع نتيجة. أي جهاز بيعمل كده (موبايل، لابتوب، سيرفر) هو حاسب.", "الفرق بينه وبين الإنسان إنه أسرع بكتير وأدق، بس هو مش بيفكر لوحده — لازم تعليمات."]),
  Ex("d", ["دورة العمل أربع خطوات: input ← process ← store ← output. لو عايز تفتكرها في الامتحان، دي هي.", "الدقة والسرعة هما أهم ميزتين. الحاسب مش بيهمل ولا بيتعب، لكنه بينفذ اللي اتكتبله بالظبط، حتى لو كان غلط."]),
  Rc(["حاسب = جهاز إلكتروني بيعالج البيانات", "input → process → store → output", "ميزته: سرعة ودقة"]),

  H("أنواع الحاسبات (Types of Computers)"),
  S(["Desktop: Desktops are mainly used for regular use, and they have separate components mounted together, like the monitor, keyboard, mouse, CPU, etc.", "Laptop: Laptops are a portable version of desktops, with all the components integrated into a single unit thus providing mobility to the system", "Servers: Servers are special types of computers that are used to manage network resources. They provide services to other systems and computers.", "Tablets: Tablets are even more portable than laptops. They are smaller than laptops but are larger than smartphones.", "Other devices: Other devices include smartphones, game consoles, Smart TVs etc."],
    ["الديسكتوب: بيستخدم للاستخدام العادي، ومكوناته منفصلة ومتركبة مع بعض: شاشة، كيبورد، ماوس، CPU.", "اللابتوب: نسخة محمولة من الديسكتوب، كل المكونات في وحدة واحدة، فبيتحرك بسهولة.", "السيرفر: نوع خاص بيدير موارد الشبكة، وبيقدم خدمات لأجهزة وأنظمة تانية.", "التابلت: أكتر قابلية للتنقل من اللابتوب. أصغر من اللابتوب وأكبر من الموبايل.", "أجهزة تانية: الموبايلات وأجهزة الألعاب والتلفزيونات الذكية."]),
  Ex("s", ["الفرق الأساسي: التجميع والتنقل. الديسكتوب ثابت وقوي، اللابتوب محمول، التابلت أخف، والموبايل أصغر.", "السيرفر مش للاستخدام الشخصي: بيخدم أجهزة تانية زي مواقع الإنترنت."]),
  Ex("d", ["نفس المكونات تقريبا في كل الأجهزة، اللي بيتغير الحجم والشكل. عشان كده بنقدر نقول إن كلهم حاسبات.", "السيرفر بيفضل شغال 24 ساعة وبيخدم مئات المستخدمين، وده اللي بيفرقه عن الديسكتوب."]),
  Rc(["ديسكتوب / لابتوب / سيرفر / تابلت", "السيرفر بيخدم غيره", "التابلت بين الموبايل واللابتوب"]),

  H("أجيال الحاسبات (Generations of Computers)"),
  S(["First Generation -1940-1956: Vacuum Tubes", "Second Generation -1956-1963: Transistors", "Third Generation -1964-1971: Integrated Circuits", "Fourth Generation -1971-Present: Microprocessors", "Fifth Generation -: Artificial Intelligence"],
    ["الجيل الأول 1940-1956: الصمامات المفرغة (Vacuum Tubes)", "الجيل التاني 1956-1963: الترانزستورات (Transistors)", "الجيل التالت 1964-1971: الدواير المتكاملة (Integrated Circuits)", "الجيل الرابع 1971-لحد دلوقتي: المعالجات الدقيقة (Microprocessors)", "الجيل الخامس: الذكاء الاصطناعي (Artificial Intelligence)"]),
  Ex("s", ["كل جيل صغر حجمه وزود سرعته. الجيل الأول كان غرف كبيرة، والرابع بقى معالج صغير.", "احفظ الترتيب: صمام ← ترانزستور ← دايرة متكاملة ← معالج دقيق ← ذكاء اصطناعي."]),
  Ex("d", ["الصمام المفرغ كان بيسخن وبيتحرق كتير. الترانزستور أصغر وأبرد وأرخص، والدايرة المتكاملة حطت ملايين الترانزستورات على شريحة واحدة.", "الجيل الخامس مش عن جهاز جديد قد ما هو عن قدرة: الحاسب بيتعلم ويفهم اللغة."]),
  Rc(["1 صمام، 2 ترانزستور، 3 دايرة متكاملة", "4 معالج دقيق، 5 ذكاء اصطناعي"]),

  H("تصنيف الحاسبات بالحجم (Classification by Size)"),
  S(["Microcomputers: These are designed for individual use. They are small, compact systems, such as smartphones and desktop computers.", "Minicomputers: Minicomputers were mid-sized computers used by businesses, more powerful than microcomputers, and are now replaced by modern systems like servers.", "Mainframe computers: These are used by large organizations. They help in the processing of bulk data.", "Supercomputers: These are extremely powerful computers that help in carrying out complex calculations. They aren't meant for personal use."],
    ["الميكروكومبيوتر: مصمم للاستخدام الفردي. أنظمة صغيرة ومضغوطة، زي الموبايلات والديسكتوب.", "المينيكومبيوتر: حاسبات متوسطة الحجم كانت بتستخدمها الشركات، أقوى من الميكرو، واتبدلت دلوقتي بأنظمة زي السيرفرات.", "الـ Mainframe: بتستخدمها المنظمات الكبيرة، وبتساعد في معالجة البيانات الضخمة.", "السوبر كومبيوتر: أقوى الحاسبات، بتعمل حسابات معقدة جدا، ومش للاستخدام الشخصي."]),
  Ex("s", ["من الأصغر للأكبر: ميكرو ← ميني ← مينفريم ← سوبر.", "الميكرو للفرد، والباقي للشركات والمنظمات."]),
  Ex("d", ["السوبر كومبيوتر بيستخدم في الطقس والفيزياء والأبحاث العسكرية، لأنه بيعمل مليارات العمليات في الثانية.", "المينيكومبيوتر انقرض تقريبا، واتبدل بالسيرفرات الحديثة."]),
  Rc(["ميكرو للفرد", "مينفريم وسوبر للمنظمات", "الترتيب: ميكرو ← ميني ← مينفريم ← سوبر"]),

  H("بيانات ومعلومات وبرنامج (Data, Information, Program)"),
  S(["Computers accept instructions and data, perform arithmetic and logical operations and produce information.", "Data is defined as an unprocessed collection of raw facts in a manner suitable for communication, interpretation or processing.", "Information is a collection of facts from which conclusions may be drawn.", "Algorithm is defined as a step-by-step procedure or formula for solving a problem.", "A computer program (or set of programs) is designed to systematically solve a problem.", "The programmer must decide the program requirements, develop logic and write instructions for the computer in a programming language."],
    ["الحاسبات بتاخد تعليمات وبيانات، وبتعمل عمليات حسابية ومنطقية، وبتطلع معلومات.", "البيانات (Data): مجموعة حقائق خام لسه ما اتعالجتش، بشكل يسمح بالتواصل أو التفسير أو المعالجة.", "المعلومات (Information): مجموعة حقائق ممكن نستنتج منها نتايج.", "الخوارزمية (Algorithm): إجراء أو صيغة خطوة بخطوة لحل مشكلة.", "برنامج الحاسب: مصمم إنه يحل مشكلة بشكل منظم.", "المبرمج لازم يحدد متطلبات البرنامج، ويطور المنطق، ويكتب التعليمات بلغة برمجة."]),
  Ex("s", ["البيانات خام، والمعلومات بعد المعالجة. مثال: أرقام مبيعات الشهر بيانات، ومتوسط المبيعات معلومات.", "الخوارزمية هي الخطوات، والبرنامج هو الخوارزمية مكتوبة بلغة يفهمها الحاسب."]),
  Ex("d", ["الفرق بين البيانات والمعلومات هو المعالجة. \"35، 40، 30\" بيانات. \"المتوسط 35\" معلومة.", "المبرمج بيكتب بلغة برمجة، والكمبيوتر بيترجمها للغة الآلة (0 و 1) وينفذها."]),
  Rc(["Data = خام، Information = بعد المعالجة", "Algorithm = خطوات، Program = الخطوات بلغة", "المبرمج بيحدد المتطلبات ويكتب"])
 ],
 quiz: { pass: 70, questions: [
  Q("A computer processes data using the:", ["Printer", "CPU", "Keyboard", "Monitor"], 1, "The CPU does the processing."),
  Q("Which device is used to manage network resources?", ["Desktop", "Server", "Tablet", "Laptop"], 1, "A server provides services to other computers."),
  Q("The first generation of computers used:", ["Transistors", "Vacuum tubes", "Microprocessors", "Integrated circuits"], 1, "The first generation used vacuum tubes."),
  Q("Which type of computer is the most powerful?", ["Microcomputer", "Minicomputer", "Mainframe", "Supercomputer"], 3, "Supercomputers are the most powerful."),
  Q("Data after processing is called:", ["A program", "An algorithm", "Information", "Hardware"], 2, "Processed data becomes information.")
 ] } });
window.STUDY.subjects.splice(3, 0, {
  id: "intro", title: "Intro to Computers", ar: "مقدمة في الحاسب",
  active: true, lectures: L
});
})();
