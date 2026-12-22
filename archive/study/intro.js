// Intro to Computers (Dr. Elham Hamza decks). Added to the subject list at load time.
(function () {
  var r = String.raw;
  var L = [];
  var NOTE = "النص الإنجليزي في الصناديق الخضرا منقول من سلايدات المحاضرة (ملفات الدكتورة إلهام حمزة، مقدمة في الحاسبات) زي ما هو. الترجمة والشرح والامتحانات مكتوبين عشانك.";
  function P(a) { return a.map(function (x) { return { t: "p", x: x }; }); }
  function H(x) { return { t: "h", x: x }; }
  function S(en, ar) { return { t: "src", ar: ar }; }   /* English side dropped: Arabic only, with a short source line */
  function Ex(k, a) { return { t: "ex", k: k, x: P(a) }; }
  function Rc(a) { return { t: "ex", k: "r", x: [{ t: "ul", x: a }] }; }
  function G(rows) { return { t: "gl", rows: rows }; }
  function TB(h, rows) { return { t: "tb", h: h, rows: rows, l: h.map(function (_, i) { return i; }) }; }
  function Q(q, o, a, why) { return { q: q, o: o, a: a, why: why }; }

L.push({ id: 1, title: "المحاضرة 1: الحاسب إيه وأنواعه", video: "none", mine: "assets/intro/l1.mp4", mineVtt: "assets/intro/l1.vtt", minePoster: "assets/intro/l1.jpg", mine2: "assets/intro/l1b.mp4", mineVtt2: "assets/intro/l1b.vtt", minePoster2: "assets/intro/l1b.jpg", note: NOTE,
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
  Ex("d", ["السلايد بتقول إن السوبر كومبيوتر بيعمل حسابات معقدة جدا وبيسخدم في البحث العلمي والتطبيقات المتخصصة، ومش للاستخدام الشخصي.", "والمينيكومبيوتر كان متوسط الحجم للشركات، واتبدل بأنظمة حديثة زي السيرفرات."]),
  Rc(["ميكرو للفرد", "مينفريم وسوبر للمنظمات", "الترتيب: ميكرو ← ميني ← مينفريم ← سوبر"]),

  H("بيانات ومعلومات وبرنامج (Data, Information, Program)"),
  S(["Computers accept instructions and data, perform arithmetic and logical operations and produce information.", "Data is defined as an unprocessed collection of raw facts in a manner suitable for communication, interpretation or processing.", "Information is a collection of facts from which conclusions may be drawn.", "Algorithm is defined as a step-by-step procedure or formula for solving a problem.", "A computer program (or set of programs) is designed to systematically solve a problem.", "The programmer must decide the program requirements, develop logic and write instructions for the computer in a programming language."],
    ["الحاسبات بتاخد تعليمات وبيانات، وبتعمل عمليات حسابية ومنطقية، وبتطلع معلومات.", "البيانات (Data): مجموعة حقائق خام لسه ما اتعالجتش، بشكل يسمح بالتواصل أو التفسير أو المعالجة.", "المعلومات (Information): مجموعة حقائق ممكن نستنتج منها نتايج.", "الخوارزمية (Algorithm): إجراء أو صيغة خطوة بخطوة لحل مشكلة.", "برنامج الحاسب: مصمم إنه يحل مشكلة بشكل منظم.", "المبرمج لازم يحدد متطلبات البرنامج، ويطور المنطق، ويكتب التعليمات بلغة برمجة."]),
  Ex("s", ["البيانات خام، والمعلومات بعد المعالجة. مثال: أرقام مبيعات الشهر بيانات، ومتوسط المبيعات معلومات.", "الخوارزمية هي الخطوات، والبرنامج هو الخوارزمية مكتوبة بلغة يفهمها الحاسب."]),
  Ex("d", ["الفرق بين البيانات والمعلومات هو المعالجة. \"35، 40، 30\" بيانات. \"المتوسط 35\" معلومة.", "المبرمج بيكتب بلغة برمجة، والكمبيوتر بيترجمها للغة الآلة (0 و 1) وينفذها."]),
  Rc(["Data = خام، Information = بعد المعالجة", "Algorithm = خطوات، Program = الخطوات بلغة", "المبرمج بيحدد المتطلبات ويكتب"]),
  H("تاريخ الحاسبات واستخداماتها (History of Computers)"),
  S(["Computer is an electronic device that processes data according to instructions provided by software programs. It is widely used in fields such as education, business, communication, and entertainment for efficient and accurate operations."],
    ["الحاسب جهاز إلكتروني بيعالج البيانات حسب تعليمات بتيجي من برامج السوفتوير. وبيستخدم في مجالات كتير زي التعليم والشغل والاتصالات والترفيه، عشان يخلي العمليات أدق وأسرع."]),
  Ex("s", ["يعني الحاسب مش أداة واحدة: نفس الجهاز بيشتغل في المستشفى وفي المدرسة وفي البنك وفي البيت، واللي بيتغير هو البرنامج اللي شغال عليه.",
    "السبب إنه انتشر في كل المجالات: دقة عالية وسرعة كبيرة، مش إنه بيفهم لوحده."]),
  Ex("d", ["لاحظ الفرق بين «الجهاز» و«الاستخدام»: الجهاز هو الهاردوير، والاستخدام بيتحدد بالسوفتوير اللي بيتشغل عليه. نفس اللابتوب ممكن يكون جهاز محاسبة أو جهاز رسم.",
    "ولو سألك الامتحان: إيه اللي يخلي الحاسب مفيد في مجال معين؟ الإجابة: إن فيه برنامج متخصص للمجال ده."]),
  Rc(["الحاسب بيستخدم في التعليم والشغل والاتصالات والترفيه", "سبب الانتشار: الدقة والسرعة", "الاستخدام بيتحدد بالبرنامج مش بالجهاز"]),

  H("تصنيف الحاسبات بالقدرة وبالوظيفة (Processing Power & Functionality)"),
  S(["2. Computers Based on Processing Power: Personal computers (PCs) are the most common type of computer and are designed for personal use. Servers are designed to manage and distribute resources and data to multiple users or devices. Mainframes are large, powerful machines designed to handle massive amounts of data. Supercomputers process data at extremely high speeds and are used for scientific research. Embedded systems are small computers built into other devices, such as appliances, cars, and medical devices, designed to perform specific functions and operate without human intervention. Wearable computers are small, portable devices worn on the body, such as smartwatches or fitness trackers.",
    "3. Computers Based on Functionality: Analog computers store data using continuous physical quantities (a mechanical integrator is an example). Digital computers process data using discrete values (a smartphone is a common example). Hybrid computers are a combination of both analogue and digital computers, such as complex medical equipment."],
    ["٢. تصنيف بالقدرة: الحاسبات الشخصية (PCs) هي الأشهر ومصممة للاستخدام الشخصي، والسيرفرات بتدير وتوزع الموارد والبيانات على مستخدمين وأجهزة كتير، والـ Mainframes أجهزة كبيرة وقوية للبيانات الضخمة، والسوبر كومبيوتر بيعالج البيانات بسرعة فائقة وبيسخدم في البحث العلمي، والأنظمة المدمجة (Embedded) حواسيب صغيرة جوه أجهزة تانية زي الأجهزة المنزلية والعربيات والأجهزة الطبية وبتشتغل من غير تدخل إنسان، والحاسبات القابلة للارتداء (Wearable) أجهزة صغيرة بتتلبس على الجسم زي الساعة الذكية.",
      "٣. تصنيف بالوظيفة: الحاسب التماثلي (Analog) بيخزن البيانات بقيم فيزيائية متصلة، والحاسب الرقمي (Digital) بيشتغل بقيم منفصلة زي الموبايل، والهجين (Hybrid) خليط من الاتنين زي أجهزة طبية معقدة."]),
  Ex("s", ["التلات تصنيفات (الحجم / القدرة / الوظيفة) بيتكلموا عن نفس الأجهزة من زوايا مختلفة. الموبايل مثلا: ميكروكومبيوتر بالحجم، personal computer بالقدرة، ورقمي بالوظيفة.",
    "أي جهاز بيدير موارد شبكة لآخرين اسمه سيرفر، وأي جهاز جوه جهاز تاني ومش محتاج إنسان اسمه embedded."]),
  Ex("d", ["الفرق العملي بين الـ Mainframe والسوبر كومبيوتر: المينفريم بيعالج كميات بيانات ضخمة لعدد كبير من المستخدمين في نفس الوقت، والسوبر بيعمل حسابات معقدة جدا بسرعة عالية (زي التنبؤ بالطقس).",
    "التماثلي مش بيخزن أصفار وآحاد، بيخزن مقدار متصل زي الجهد أو الدوران، عشان كده دقته بتتأثر بأي تشويش، والرقمي بيحول كل حاجة لأرقام فيبقى أدق."]),
  Rc(["بالقدرة: PC / Server / Mainframe / Supercomputer / Embedded / Wearable", "بالوظيفة: Analog / Digital / Hybrid", "الموبايل = ميكرو + شخصي + رقمي"]),

  H("مكونات الحاسب الرقمي: هاردوير وسوفتوير (Components of a Digital Computer)"),
  S(["A computer system is the integration of physical entities called hardware and non-physical entities called software. The hardware components include input devices, processor, storage devices and output devices. The software items are programs and operating systems so that the computer can process data."],
    ["نظام الحاسب هو دمج حاجات مادية اسمها الهاردوير وحاجات غير مادية اسمها السوفتوير. الهاردوير فيه أجهزة الإدخال، والمعالج، وأجهزة التخزين، وأجهزة الإخراج. والسوفتوير فيه البرامج وأنظمة التشغيل عشان الحاسب يقدر يعالج البيانات."]),
  Ex("s", ["هاردوير = اللي بتلمسه. سوفتوير = اللي بتشغله. من غير التاني مفيش حاسب.",
    "أربع قطع هاردوير أساسية: تدخل البيانات، تعالجها، تخزنها، وتطلعها."]),
  Ex("d", ["نفس الفكرة موجودة في السلايد بتاعة Computer Organization: Input and Output Devices + CPU + Memory Unit. لو حفظت الأربعة دول بالترتيب، بتقدر تحل أي سؤال تصنيف.",
    "الملفات والبرامج كلها في الآخر أصفار وآحاد على الهاردوير، والسوفتوير هو اللي بيترجمها لكلمات وصور."]),
  Rc(["هاردوير + سوفتوير = نظام حاسب", "الهاردوير: إدخال، معالج، تخزين، إخراج", "السوفتوير: برامج + أنظمة تشغيل"]),

  H("أجهزة الإدخال (Input Devices)"),
  S(["Input devices allow the user to enter the program and data and send it to the processing unit. The common input devices are keyboard, mouse and scanners. The keyboard detects the key pressed and generates the corresponding ASCII codes. A scanner allows information such as an image or text to be input into a computer. A bar-code reader scans the information on the barcodes. A touch sensitive screen enables the user to interact with the computer by touching the screen. A light pen is a pointing device shaped like a pen connected to a monitor. A magnetic reader reads a magnetic strip on a card. A microphone serves as a voice input device."],
    ["أجهزة الإدخال بتخلي المستخدم يدخل البرنامج والبيانات ويبعتها لوحدة المعالجة. الأشهر: الكيبورد والماوس والسكانر. الكيبورد بيكتشف الزرار اللي اتضغط ويطلع كود ASCII المقابل له. السكانر بيدخل صورة أو نص جوه الحاسب. قارئ الباركود بيقرأ الباركود وبيبعت البيانات للمعالجة. شاشة اللمس بتخليك تتفاعل بلمس الشاشة. القلم الضوئي زي قلم متوصل بالشاشة. القارئ المغناطيسي بيقرأ الشريط المغناطيسي اللي على الكروت. والمايك بيدخل الصوت."]),
  Ex("s", ["أي جهاز بيبعت بيانات جوه الحاسب = جهاز إدخال. أي جهاز بيطلع بيانات منه = جهاز إخراج.",
    "الكيبورد مش بيبعت حروف، بيبعت أكواد أرقام (ASCII) لكل زرار."]),
  Ex("d", ["الـ OCR تقنية بتخلي الحاسب يقرأ الحروف المطبوعة من الورق ويحولها لنص قابل للتعديل، ودي اللي بتستخدمها برامج تحويل الصور لنصوص.",
    "الماوس في السلايد مشرح بميكانيكا الكورة بس؛ الفكرة إن حركته بتتحول لإشارات تتبعت للحاسب، يعني نفس مبدأ أي جهاز إدخال: تحويل حركة أو صوت أو ضوء لبيانات."]),
  Rc(["إدخال: كيبورد، ماوس، سكانر، باركود، شاشة لمس، قلم ضوئي، قارئ مغناطيسي، مايك", "الكيبورد بيطلع أكواد ASCII", "OCR = قراءة نص مطبوع"]),

  H("أجهزة الإخراج (Output Devices)"),
  S(["Output devices show the processed data - information - the result of processing. The devices are normally a monitor and printers. The number of pixels that can be displayed vertically and horizontally gives the resolution of the monitor, and the resolution determines the quality of the display. Some popular resolutions are 640 x 480, 800 x 600 and 1024 x 768 pixels. A printer is an output device that prints text or images on paper or other media. Speaker serves as a voice output device."],
    ["أجهزة الإخراج بتعرض البيانات بعد المعالجة، يعني المعلومات الناتجة. والأشهر الشاشة والطابعة. عدد البكسلات أفقي ورأسي هو دقة الشاشة (resolution)، والدقة هي اللي بتحدد جودة العرض، ومن الدقات المشهورة 640×480 و 800×600 و 1024×768. الطابعة بتطبع نص أو صور على ورق أو وسط تاني. والسماعة جهاز إخراج صوتي."]),
  Ex("s", ["الشاشة والطابعة والسماعة: كلهم بيطلعوا نتيجة من الحاسب للعالم برة.",
    "الدقة = عدد البكسلات في العرض × الارتفاع. كل ما زادت، الصورة بقت أوضح."]),
  Ex("d", ["مش كل جهاز بيدخل ويطلع في نفس الوقت: شاشة اللمس تعتبر إدخال (بتاخد لمسك)، رغم إنها شاشة. وده سؤال بيتلخبط فيه ناس كتير في الامتحان.",
    "الطابعة نوعين مشهورين: ليزر وإنك جيت، والفرق بينهم في طريقة وضع الحبر على الورق مش في كونهم إخراج."]),
  Rc(["إخراج: شاشة، طابعة، سماعة", "الدقة = عدد البكسلات", "شاشة اللمس = إدخال مش إخراج"]),

  H("الـ CPU: ALU و CU و Registers (The CPU)"),
  S(["A CPU is the brain of a computer. It is responsible for all functions and processes. The CPU is comprised of three main parts: Arithmetic Logic Unit (ALU) executes all arithmetic and logical operations, like addition, subtraction, multiplication, division, and comparing numbers, letters or special characters. Control Unit (CU) controls and co-ordinates computer components: it reads the code for the next instruction, increments the program counter, reads the data the instruction requires from memory, provides the data to the ALU or register, and instructs the hardware to perform the operation. Registers store the data that is to be executed next - a very fast storage area."],
    ["الـ CPU هو مخ الحاسب، وهو المسؤول عن كل الوظايف والعمليات، وأهم عنصر لو بنتكلم عن قوة الحساب. بيتكون من تلات أجزاء أساسية: وحدة الحساب والمنطق (ALU) وبتنفذ كل العمليات الحسابية والمنطقية زي الجمع والطرح والضرب والقسمة ومقارنة الأرقام والحروف والرموز. ووحدة التحكم (CU) وبتتحكم وتنسق مكونات الحاسب: بتقرأ كود التعليمة الجاية، وتزود عدّاد البرنامج، وتقرأ البيانات اللي التعليمة محتاجاها من الذاكرة، وتوصلها للـ ALU أو للـ register، وتأمر الهاردوير ينفذ العملية. والـ Registers بتخزن البيانات اللي هتتنفذ بعد كده، وهي أسرع منطقة تخزين."]),
  Ex("s", ["تقسيم شغل الـ CPU: CU بتنظم وتأمر، ALU بتحسب، Registers بتحفظ المؤقت.",
    "لو السؤال سأل: مين بيعمل الجمع؟ ALU. مين بيقرر ينفذ إيه وبعدين إيه؟ CU. مين بيحفظ القيم لحظيًا؟ Registers."]),
  Ex("d", ["خطوات الـ CU الخمسة بالترتيب: اقرأ كود التعليمة الجاية ← زوّد عدّاد البرنامج ← اقرأ البيانات المطلوبة من الذاكرة ← وصّل البيانات للـ ALU أو register ← أمر الهاردوير ينفذ.",
    "الـ Registers أسرع من الكاش وأسرع بكتير من الـ RAM، وده سبب وجودها: الـ CPU أسرع من إنه يستنى الذاكرة العادية."]),
  Rc(["CPU = مخ الحاسب", "ALU = حساب ومنطق، CU = تحكم وتنسيق، Registers = تخزين لحظي سريع", "خطوات CU: اقرأ ← زوّد العدّاد ← هات البيانات ← وصّل ← نفّذ"]),

  H("الذاكرة وأنواعها (Memory Unit: RAM و ROM و PROM و EPROM و EEPROM)"),
  S(["The term memory usually refers to the main memory of the computer. There are different types of memory: RAM, ROM, PROM, EPROM, EEPROM. RAM is really the main store and is the place where the program gets stored; when the CPU runs a program it fetches the program instructions from the RAM. It is a volatile form of memory. In ROM the information is burnt into the ROM chip at manufacturing time; once data has been written it cannot be erased but you can read it. ROM is non-volatile and stores critical programs such as the program that boots the computer. PROM is memory on which data can be written only once and is non-volatile. In EPROM the information can be erased and reprogrammed using a special PROM programmer, and an ultraviolet light is used to erase the contents. EEPROM is equivalent to EPROM but does not require ultraviolet light to erase its content, and a flash memory is a special type of EEPROM that can be erased and reprogrammed."],
    ["كلمة memory بتشير عادة للذاكرة الرئيسية. وفيه أنواع: RAM و ROM و PROM و EPROM و EEPROM. الـ RAM هي المخزن الرئيسي والبرنامج بيتحمل فيها، ولما الـ CPU يشغل برنامج بيجيب تعليماته من الـ RAM، وهي ذاكرة متطايرة (volatile) بتضيع لما الكهربا تقطع. والـ ROM المعلومات بتتحرق جواها وقت التصنيع، وبعد ما تتكتب مش بتتمسح بس بتتقري، وهي غير متطايرة وبتحفظ برامج حرجة زي برنامج إقلاع الحاسب. والـ PROM تتكتب مرة واحدة بس وغير متطايرة. والـ EPROM بتتمسح وتتكتب تاني بجهاز خاص، والمسح بيحصل بالأشعة فوق البنفسجية. والـ EEPROM زي الـ EPROM بس مش محتاجة أشعة فوق بنفسجية، والفلاش ميموري نوع خاص من الـ EEPROM."]),
  Ex("s", ["الفرق اللي بيسألوا عليه دايمًا: volatile (بيضيع بالقفل) زي RAM، و non-volatile (بيفضل) زي ROM.",
    "ROM فيها برنامج الإقلاع، عشان كده لازم تكون مش بتتمسح."]),
  Ex("d", ["الـ RAM مش بس للبرنامج: الـ CPU بيحط فيها نتايج الحسابات المؤقتة كمان.",
    "ترتيب قدرة المسح: ROM مش بتتمسح خالص ← PROM تتكتب مرة ← EPROM تتمسح بالأشعة ← EEPROM تتمسح كهربائيًا. وكلهم غير متطايرين ما عدا الـ RAM."]),
  TB(["النوع", "بيتكتب", "بيتمسح", "متطاير؟"], [["RAM", "كذا مرة", "بالكهربا (بتروح)", "أيوه"], ["ROM", "وقت التصنيع", "مش بيتمسح", "لأ"], ["PROM", "مرة واحدة", "مش بيتمسح", "لأ"], ["EPROM", "كذا مرة", "بالأشعة فوق البنفسجية", "لأ"], ["EEPROM / Flash", "كذا مرة", "كهربائيًا", "لأ"]]),
  Rc(["RAM = متطايرة، البرنامج بيتحمل فيها", "ROM = برنامج الإقلاع، مش بتتمسح", "PROM مرة، EPROM بالأشعة، EEPROM كهربائيًا"]),

  H("التخزين الثانوي ومصطلحات الزمن (Secondary Storage)"),
  S(["Secondary memory stores data and programs permanently: it is retained after the power is turned off. Hard drive, optical disk (CD, DVD, Blu-ray) and flash disk are examples. The hard disk is a direct-access storage medium, which means you can store and retrieve data randomly. Delays in HDDs: Seek time is the time taken by the R-W head to reach the desired track. Rotational latency is the time taken by the sector to come under the R-W head. Data transfer time is the time taken to transfer the required amount of data. Controller time is the processing time taken by the controller. Average Access time = Seek Time + Average Rotational Latency + Data Transfer Time + Controller Time. Note: Average Rotational latency is mostly 1/2 * (Rotational Latency)."],
    ["التخزين الثانوي بيحفظ البيانات والبرامج بشكل دائم، وبتفضل موجودة بعد ما الكهربا تقطع. أمثلته: الهارد ديسك، الأقراص الضوئية (CD و DVD و Blu-ray)، والفلاش ديسك. والهارد ديسك وسط وصول مباشر، يعني تقدر تخزن وتجيب البيانات عشوائيًا من أي مكان. والتأخيرات في الهارد: زمن البحث (Seek time) هو الوقت اللي بياخده رأس القراءة والكتابة عشان يوصل للمسار المطلوب، والتأخير الدوراني (Rotational latency) هو الوقت اللي بياخده القطاع عشان ييجي تحت الرأس، وزمن نقل البيانات هو وقت نقل الكمية المطلوبة، وزمن المتحكم هو وقت معالجة المتحكم. ومتوسط زمن الوصول = زمن البحث + متوسط التأخير الدوراني + زمن نقل البيانات + زمن المتحكم. وملاحظة: متوسط التأخير الدوراني في الغالب نص التأخير الدوراني."]),
  Ex("s", ["التخزين الثانوي مش زي الـ RAM: أبطأ بكتير بس بيفضل بعد القفل ومساحته أكبر.",
    "متوسط زمن الوصول = مجموع الأربع أزمنة. لو الشرط قال مش معطى، اعتبره صفر."]),
  Ex("d", ["ليه متوسط التأخير الدوراني نص التأخير الكامل؟ لأن الرأس ممكن يكون فوق القطاع المطلوب بالظبط (صفر انتظار) أو محتاج لفة كاملة، فالمتوسط نص اللفة.",
    "لو المسألة مدياك مكان الرأس الحالي، ساعتها متستخدمش النص، احسب التأخير الفعلي من الوضع الحالي."]),
  Rc(["التخزين الثانوي دائم وأكبر وأبطأ من RAM", "متوسط زمن الوصول = بحث + متوسط دوراني + نقل + متحكم", "متوسط الدوراني = نص الدوراني"]),

  H("مثال محلول: سعة الهارد وزمن الوصول (Worked Example)"),
  S(["Consider a hard disk with 4 surfaces, 64 tracks/surface, 128 sectors/track and 256 bytes/sector. Disk capacity = surfaces * tracks/surface * sectors/track * bytes/sector = 4 * 64 * 128 * 256 = 8 MB. The disk is rotating at 3600 RPM; data transfer rate = number of rotations per second * track capacity * number of surfaces = 60 * 128 * 256 * 4 = 7.5 MB/sec. Since seek time, controller time and the amount of data to be transferred are not given, we consider them zero, so average access time = average rotational latency = 8.33 msec."],
    ["عندنا هارد بـ 4 أوجه و64 مسار في الوجه و128 قطاع في المسار و256 بايت في القطاع. سعة القرص = الأوجه × المسارات × القطاعات × البايتات = 4 × 64 × 128 × 256 = 8 ميجابايت. والقرص بيلف 3600 لفة في الدقيقة، فمعدل نقل البيانات = عدد اللفات في الثانية × سعة المسار × عدد الأوجه = 60 × 128 × 256 × 4 = 7.5 ميجابايت في الثانية. وبما إن زمن البحث وزمن المتحكم وكمية البيانات مش معطيين، بنعتبرهم صفر، فمتوسط زمن الوصول = متوسط التأخير الدوراني = 8.33 مللي ثانية."]),
  Ex("s", ["سعة القرص = ضرب الأربعة في بعض. لو نسيت واحد فيهم، الناتج هيطلع غلط.",
    "3600 لفة في الدقيقة = 60 لفة في الثانية (لأن الدقيقة 60 ثانية)."]),
  Ex("d", ["التأخير الدوراني = 1 ÷ 60 ثانية = 16.67 مللي ثانية، ومتوسطه = 8.33 مللي ثانية. لاحظ إننا قسمنا على عدد اللفات في الثانية عشان نطلع زمن لفة واحدة.",
    "معدل النقل بيضرب في عدد الأوجه لأن كل وجه ليه رأس قراءة وكتابة، فكلهم بيقروا في نفس الوقت."]),
  Rc(["السعة = 8MB", "معدل النقل = 7.5MB/s", "متوسط زمن الوصول = 8.33ms"]),

  H("الذاكرة الهرمية (Hierarchical Memory)"),
  S(["The registers (internal memory) are used to hold the instruction and data for the execution of the processor. The memory closest to the processor is known as a cache; it is a high speed memory that is much faster than the main memory. The next is the main memory (RAM). The low end of the hierarchy is the secondary memory (HD, CD, DVD, FD)."],
    ["الـ Registers بتشيل التعليمة والبيانات اللي المعالج بينفذها، وهي أعلى الهرم. والذاكرة الأقرب للمعالج اسمها كاش، وهي ذاكرة عالية السرعة وأسرع بكتير من الذاكرة الرئيسية. وبعدها الذاكرة الرئيسية (RAM). وآخر الهرم هو التخزين الثانوي زي الهارد والسي دي والدي في دي والفلوبي."]),
  Ex("s", ["الهرم من فوق لتحت: Registers ← Cache ← RAM ← تخزين ثانوي.",
    "كل ما نزلت لتحت: المساحة بتكبر والسرعة بتقل والسعر بيقل."]),
  Ex("d", ["السبب في الهرم إن السرعة والمساحة بيتعارضوا: الذاكرة السريعة غالية وصغيرة، فبنحط الصغير السريع قريب من المعالج والكبير البطيء بعيد.",
    "الكاش بيحفظ آخر البيانات المستخدمة عشان الـ CPU يلاقيها بسرعة بدل ما ينزل للـ RAM كل مرة."]),
  Rc(["Registers ← Cache ← RAM ← Secondary", "لفوق: أسرع وأصغر وأغلى", "لتحت: أبطأ وأكبر وأرخص"]),

  H("أنواع السوفتوير (System vs Application Software)"),
  S(["Software refers to a program that makes the computer do something meaningful; it is the planned, step-by-step instructions required to turn data into information. Software is classified into System Software and Application Software. System software is responsible for controlling, integrating and managing the individual hardware components so that other software and users see it as a functional unit. It consists of an operating system and fundamental utilities such as disk formatters, file managers, display managers, text editors, user authentication tools and networking and device control software. Examples: Microsoft Windows, Linux, Unix, Mac OSX, DOS. Application software is used to accomplish specific tasks other than just running the computer system; it may be a single program such as an image viewer, a software package such as a spreadsheet or text processing system, or a software suite such as Microsoft Office. Examples: Opera, Microsoft Word, Excel, MySQL, PowerPoint, Adobe Photoshop."],
    ["السوفتوير هو البرنامج اللي بيخلي الحاسب يعمل حاجة ليها معنى، وهو تعليمات مرتبة خطوة بخطوة بتحول البيانات لمعلومات. وبيتقسم لنوعين: سوفتوير النظام وسوفتوير التطبيقات. سوفتوير النظام مسؤول عن التحكم في مكونات الهاردوير ودمجها وإدارتها عشان باقي البرامج والمستخدم يشوفوا الجهاز كوحدة شغالة من غير ما يشغلوا بالهم بالتفاصيل. وبيتكون من نظام التشغيل وأدوات أساسية زي منسق الأقراص ومدير الملفات ومدير الشاشة ومحرر النصوص وأدوات تسجيل الدخول وإدارة المستخدمين وبرامج الشبكة والتحكم في الأجهزة. أمثلته: ويندوز ولينكس ويونكس وماك ودوس. وسوفتوير التطبيقات بيستخدم لتنفيذ مهام محددة غير تشغيل الجهاز نفسه، وممكن يكون برنامج واحد زي عارض الصور، أو حزمة برامج زي برنامج جداول، أو مجموعة كبيرة زي أوفيس. أمثلته: أوبرا وورد وإكسل وماي إس كيو إل وبوربوينت وفوتوشوب."]),
  Ex("s", ["نظام التشغيل هو اللي بينظم الجهاز. البرامج التانية بتشتغل فوقه.",
    "ويندوز ولينكس وماك = سوفتوير نظام. وورد وإكسل وفوتوشوب = سوفتوير تطبيقات."]),
  Ex("d", ["لو سألوا: برنامج زي مدير الملفات، ده نظام ولا تطبيقات؟ الإجابة نظام، لأنه أداة أساسية لإدارة الهاردوير والملفات.",
    "أوفيس كله بيتسمى software suite لأنه مجموعة برامج شغالة مع بعض بنفس الشكل وبتتبادل نفس صيغ الملفات."]),
  TB(["النوع", "وظيفته", "أمثلة"], [["System software", "يدير الهاردوير ويشغّل باقي البرامج", "Windows, Linux, Unix, DOS"], ["Application software", "ينفذ مهمة محددة للمستخدم", "Word, Excel, Opera, Photoshop"]]),
  Rc(["سوفتوير = تعليمات بتحول البيانات لمعلومات", "System = نظام التشغيل والأدوات", "Application = برامج المهام"]),

  H("وحدات القياس وسرعة المعالج (Units & CPU Speed)"),
  S(["The basic unit used in computer data storage is called a bit (binary digit). A bit is 0 or 1; a byte is 8 bits; a kilobyte (KB) is 1024 bytes; a megabyte (MB) is 1024 kilobytes; a gigabyte (GB) is 1024 megabytes; a terabyte (TB) is 1024 gigabytes. The speed of the CPU is measured by Hertz (Hz), which represents a CPU cycle. 1 Hz = 1 cycle per second, 1 MHz = 1 million cycles per second, 1 GHz = 1 billion cycles per second."],
    ["أصغر وحدة في تخزين البيانات اسمها بت (bit)، والبت إما 0 أو 1. والبايت 8 بت، والكيلوبايت 1024 بايت، والميجابايت 1024 كيلوبايت، والجيجابايت 1024 ميجابايت، والتيرابايت 1024 جيجابايت. وسرعة المعالج بتتقاس بالهرتز، والهرتز بيمثل دورة واحدة في المعالج. 1 هرتز = دورة في الثانية، و1 ميجاهرتز = مليون دورة في الثانية، و1 جيجاهرتز = مليار دورة في الثانية."]),
  Ex("s", ["خد بالك: 1024 مش 1000. دي أكتر غلطة بتتسأل.",
    "السرعة بالهرتز، والمساحة بالبايت. الاتنين مشكلة واحدة."]),
  Ex("d", ["السبب في 1024 إن الحاسب ثنائي، وأقرب قوة للعشرة في الثنائي هي 2 أس 10 = 1024.",
    "1 جيجاهرتز = 1000 ميجاهرتز = مليون كيلوهرتز = مليار هرتز، يعني مليار دورة في الثانية."]),
  TB(["الوحدة", "تساوي"], [["Bit", "0 أو 1"], ["Byte (B)", "8 bit"], ["Kilobyte (KB)", "1024 bytes"], ["Megabyte (MB)", "1024 KB"], ["Gigabyte (GB)", "1024 MB"], ["Terabyte (TB)", "1024 GB"]]),
  Rc(["1 بايت = 8 بت", "كل وحدة = 1024 من اللي تحتها", "سرعة المعالج بالهرتز: MHz = مليون، GHz = مليار"]),

  H("إزاي الـ CPU بينفّذ برنامج (Program Executing Steps)"),
  S(["The control unit begins to execute the program instructions one by one in a sequential manner. It signals the input device to accept the input for the variable a. The control unit routes the data to the pre-defined memory location. The same steps are repeated for b. Before executing the arithmetic instruction, the control unit sends a copy of the values to the internal registers of the ALU and signals the ALU to perform the sum operation. The ALU performs the addition, the result is displayed on the monitor, and the program execution is complete."],
    ["وحدة التحكم بتبدأ تنفذ تعليمات البرنامج واحدة واحدة بالترتيب. وبتأمر جهاز الإدخال ياخد قيمة المتغير a، وبتوصّل البيانات لمكانها في الذاكرة، وبتكرر نفس الخطوات مع b. وقبل تنفيذ تعليمة الجمع، بتبعت نسخة من القيم للـ registers بتاعة الـ ALU وبتأمرها تجمع. الـ ALU بتعمل الجمع، والنتيجة بتتعرض على الشاشة، وكده تنفيذ البرنامج خلص."]),
  Ex("s", ["ترتيب التنفيذ: إدخال ← تخزين في الذاكرة ← نقل للـ ALU ← حساب ← إخراج.",
    "الـ CU هي اللي بتنادي كل خطوة، والـ ALU هي اللي بتحسب بس."]),
  Ex("d", ["مثال السلايد على جمع رقمين: 5 و 8 بيتحطوا في مكانين في الذاكرة، الـ CU بتنقلهم للـ registers، الـ ALU بتجمعهم باستخدام الـ accumulator، الناتج 13 بيتحفظ في memory buffer register، وبعدين الـ CU بتحفظه في المكان اللي المستخدم عايزه.",
    "الـ ALU مش بتعمل جمع بس: بتعمل طرح و AND و OR و shift يمين وشمال، وده اللي بيخليها وحدة حساب ومنطق مش حساب بس."]),
  Rc(["إدخال ← ذاكرة ← ALU ← إخراج", "CU بتنادي، ALU بتحسب", "مثال 5+8 = 13 بيتحفظ في الذاكرة"]),

  G([
    ["Bit", "أصغر وحدة بيانات، قيمتها 0 أو 1", "بت"],
    ["Byte", "8 بت، وبتشيل حرف واحد", "بايت"],
    ["Kilobyte (KB)", "1024 بايت", "كيلو بايت"],
    ["RAM", "الذاكرة الرئيسية اللي البرنامج بيتحمل فيها، وبتضيع بالقفل", "رام"],
    ["ROM", "ذاكرة للقراءة بس، فيها برنامج الإقلاع، مش بتتمسح", "روم"],
    ["PROM", "ذاكرة تتكتب مرة واحدة", "بي روم"],
    ["EPROM", "ذاكرة تتمسح بالأشعة فوق البنفسجية", "إي بروم"],
    ["EEPROM", "ذاكرة تتمسح وتتكتب كهربائيًا", "إي إي بروم"],
    ["Volatile", "متطاير: البيانات بتضيع لما الكهربا تقطع", "فولاتايل"],
    ["Non-volatile", "غير متطاير: البيانات بتفضل محفوظة", "نون فولاتايل"],
    ["CPU", "المعالج المركزي، مخ الحاسب", "سي بي يو"],
    ["ALU", "وحدة الحساب والمنطق جوه المعالج", "إي إل يو"],
    ["CU", "وحدة التحكم اللي بتنظم وتنادي التعليمات", "سي يو"],
    ["Register", "أسرع مكان تخزين جوه المعالج", "ريجستر"],
    ["Cache", "ذاكرة سريعة بين المعالج والرام", "كاش"],
    ["Seek time", "وقت وصول رأس القراءة للمسار المطلوب", "سيك تايم"],
    ["Rotational latency", "وقت وصول القطاع تحت رأس القراءة", "روتيشنال لاتنسي"],
    ["Hertz (Hz)", "وحدة قياس سرعة المعالج، دورة في الثانية", "هرتز"],
    ["System software", "سوفتوير النظام زي ويندوز ولينكس", "سيستم سوفتوير"],
    ["Application software", "برامج المهام زي وورد وإكسل", "أبليكيشن سوفتوير"],
    ["Embedded system", "حاسب صغير جوه جهاز تاني بيشتغل لوحده", "إمبدد سيستم"]
  ]),
 ],
 quiz: { pass: 70, questions: [
  Q("الكمبيوتر بيعالج البيانات باستخدام إيه؟", ["الطابعة", "المعالج CPU", "الكيبورد", "الشاشة"], 1, "المعالج هو اللي بيعمل المعالجة."),
  Q("أنهي جهاز بيستخدم لإدارة موارد الشبكة؟", ["ديسك توب", "سيرفر", "تابلت", "لابتوب"], 1, "السيرفر بيقدم خدمات لباقي الأجهزة."),
  Q("الجيل الأول من الكمبيوترات كان بيستخدم إيه؟", ["الترانزستور", "الصمامات المفرغة (Vacuum tubes)", "المعالجات الدقيقة", "الدوائر المتكاملة"], 1, "الجيل الأول كان بيستخدم الصمامات المفرغة."),
  Q("أنهي نوع كمبيوتر هو الأقوى؟", ["ميكرو كمبيوتر", "ميني كمبيوتر", "مين فريم", "سوبر كمبيوتر"], 3, "السوبر كمبيوتر هو الأقوى في الأنواع."),
  Q("البيانات بعد المعالجة اسمها إيه؟", ["برنامج", "خوارزمية", "معلومة", "هاردوير"], 2, "البيانات بعد ما تتعالج بتبقى معلومة.")
 ] } });
L.push({ id: 2, title: "المحاضرة 2: أنظمة الأعداد والجبر البوليني", video: "none", mine: "assets/intro/l2.mp4", mineVtt: "assets/intro/l2.vtt", minePoster: "assets/intro/l2.jpg", note: NOTE,
 summary: [
  H("البيانات في الحاسب (Data in a Computer)"),
  S(["Numeric, text, date, graphics, image, audio and video. Data must be converted into a format the computer understands.", "Analog data is continuous: any value in a range. Digital data is discrete: a series of binary numbers.", "The ALU does arithmetic and logic. An integer is a whole number; a floating-point number has a fractional part."],
    ["البيانات أنواعها: أرقام، نصوص، تواريخ، رسومات، صور، صوت وفيديو. ولازم تتحول لصيغة الحاسب يفهمها.", "البيانات التماثلية (Analog) متصلة: أي قيمة في مدى. والرقمية (Digital) منفصلة: سلسلة أرقام ثنائية.", "وحدة الحساب والمنطق (ALU) بتعمل الحساب والمنطق. العدد الصحيح (integer) عدد كامل، والعدد العشري (floating point) فيه جزء كسري."]),
  Ex("s", ["أي حاجة بتدخل الحاسب لازم تبقى أصفار وآحاد. الصوت والصورة بيتحولوا لأرقام الأول.", "Analog زي الصوت المستمر، و Digital زي الملف اللي على الكمبيوتر."]),
  Ex("d", ["الـ ALU بتفرق بين نوعين: integer و floating point، لأن دايرة العدد الصحيح أبسط بكتير، فلكل نوع تمثيل مختلف في الذاكرة.", "عشان كده لما تقسم 5/2 في البرمجة بتطلع 2 لو الاتنين integer، لأن الحاسب بيشتغل بمنطق العدد الصحيح."]),
  Rc(["بيانات = أرقام ونصوص وصور وصوت", "Analog متصل / Digital منفصل", "ALU بتعمل حساب ومنطق"]),

  H("البت والبايت وأنظمة الأعداد الأربعة"),
  S(["Decimal: base 10, 0 to 9, example 2345.56", "Binary: base 2, 0 and 1, example (1001.11)2", "Octal: base 8, 0 to 7, example (156.23)8", "Hexadecimal: base 16, 0 to 9 and A to F, example (A2C.A1)16", "1 byte = 8 bits. 256 values, from 0 to 255. ASCII codes (0 to 127). Space = 32, 0 = 48, A to Z = 65 to 90, a to z = 97 to 122."],
    ["عشري: أساس 10، من 0 لـ 9، مثال 2345.56", "ثنائي: أساس 2، 0 و 1، مثال (1001.11)₂", "ثماني: أساس 8، من 0 لـ 7، مثال (156.23)₈", "ستة عشر: أساس 16، من 0 لـ 9 و A لـ F، مثال (A2C.A1)₁₆", "البايت = 8 بت، يعني 256 قيمة من 0 لـ 255. وأكواد ASCII من 0 لـ 127. المسافة = 32، الرقم 0 = 48، الحروف الكبيرة A-Z = 65-90، والصغيرة a-z = 97-122."]),
  Ex("s", ["البايت 8 بت. كل بت بيضاعف الاحتمالات: 2×2×2×2×2×2×2×2 = 256.", "A إلى F في الستة عشر معناها 10 إلى 15، مش حروف عادية."]),
  Ex("d", ["كل نظام له استخدام: الثنائي للحاسب، الثماني والستة عشر للاختصار. الستة عشر أشهر في العناوين والألوان.", "الحرف الكبير والصغير بيفرقوا 32 في ASCII: A=65 و a=97، والفرق 32 بالظبط. والرقم 0 كحرف = 48 مش صفر."]),
  TB(["Decimal", "Binary", "Octal", "Hex"], [["10", "1010", "12", "A"], ["15", "1111", "17", "F"], ["16", "10000", "20", "10"], ["255", "11111111", "377", "FF"]]),
  Rc(["1 بايت = 8 بت = 256 قيمة", "A-F = 10-15", "A=65 و a=97"]),

  H("التحويل من العشري للثنائي"),
  S(["1. Repeated division by 2: 23 / 2, keep each remainder. Read the remainders bottom to top: 23 = 10111.", "2. Sum of powers of 2: 36 = 32 + 4, so put a 1 under each power you use: 36 = 100100."],
    ["طريقة 1: القسمة المتكررة على 2، وبنحتفظ بكل باقي. بنقرأ البواقي من تحت لفوق: 23 = 10111.", "طريقة 2: مجموع قوى 2. 36 = 32 + 4، فبنحط 1 تحت كل قوة استخدمناها: 36 = 100100."]),
  Ex("s", ["الطريقة الأولى أسهل للأرقام الكبيرة، والتانية أسرع لو الرقم قريب من قوة 2.", "قوى 2 اللي محتاجها: 1, 2, 4, 8, 16, 32, 64, 128."]),
  Ex("d", ["في القسمة، آخر باقي هو أعلى بت (MSB) عشان كده بنقرأ من تحت لفوق، ومش من فوق لتحت. دي أشهر غلطة في الامتحان.", "125 مثلا: البواقي ÷2 من تحت لفوق = 1,1,1,1,1,0,1 يعني 1111101."]),
  Rc(["اقسم على 2 واقرأ البواقي من تحت لفوق", "أو اجمع قوى 2 وحط 1 تحت اللي استخدمته"]),

  H("التحويل للعشري ومنه لأنظمة تانية"),
  S(["Binary 101011 = 1 + 2 + 0 + 8 + 0 + 32 = 43", "Octal 724 = 4*1 + 2*8 + 7*64 = 468", "Hex ABC = 12 + 176 + 2560 = 2748", "1234 to octal: remainders 2, 2, 3, 2 bottom up = 2322.", "1234 to hex: remainders 2, 13 = D, 4 = 4D2."],
    ["ثنائي 101011 = 1 + 2 + 0 + 8 + 0 + 32 = 43", "ثماني 724 = 4×1 + 2×8 + 7×64 = 468", "ستة عشر ABC = 12 + 176 + 2560 = 2748", "1234 للثماني: البواقي 2، 2، 3، 2 من تحت لفوق = 2322.", "1234 للستة عشر: البواقي 2، 13 يعني D، 4 = 4D2."]),
  Ex("s", ["من أي نظام للعشري: اضرب كل رقم في أساسه مرفوع لقوته واجمع.", "من العشري لأي نظام: اقسم على الأساس نفسه (8 أو 16) واقرأ البواقي من تحت لفوق."]),
  Ex("d", ["لما الباقي يطلع أكبر من 9 في القسمة على 16، اكتبه بحرف: 10=A، 11=B، 12=C، 13=D، 14=E، 15=F.", "الاختصار: الثماني والستة عشر بيتحولوا للثنائي مباشرة، لأن 8 = 2³ و 16 = 2⁴."]),
  Rc(["للعشري: اضرب في الأساس مرفوع للقوة", "من العشري: اقسم على الأساس"]),

  H("الاختصارات بين الثنائي والثماني والستة عشر"),
  S(["Octal to binary: 3 bits per digit. 705 = 111 000 101 = 111000101.", "Hex to binary: 4 bits per digit. 10AF = 0001 0000 1010 1111.", "Binary to hex: group by 4 from the right. 1010111011 = 10 1011 1011 = 2BB.", "Route: octal or hex to binary first, then regroup. The hub is binary."],
    ["من الثماني للثنائي: 3 بت لكل رقم. 705 = 111 000 101 = 111000101.", "من الستة عشر للثنائي: 4 بت لكل رقم. 10AF = 0001 0000 1010 1111.", "من الثنائي للستة عشر: جمّع 4 بت من اليمين. 1010111011 = 10 1011 1011 = 2BB.", "الطريق: حوّل للثنائي الأول، وبعدين أعد التجميع. الثنائي هو المركز."]),
  Ex("s", ["3 بت للثماني، 4 بت للستة عشر. مش محتاج أي حساب، بس تجميع.", "التجميع دايما من اليمين للشمال، ولو النهاية ناقصة كمّل أصفار."]),
  Ex("d", ["نفس الرقم في كل الأنظمة: 25 = 11001₂ = 31₈ = 19₁₆. لو حولت للثنائي صح، أي حاجة بعد كده سهلة.", "من الثماني للستة عشر مش مباشر: حوّل للثنائي ثم أعد التجميع كل 4."]),
  Rc(["ثماني = 3 بت، ستة عشر = 4 بت", "التجميع من اليمين", "الثنائي هو نقطة التحويل"]),

  H("الحساب الثنائي والـ 2's Complement"),
  S(["0+0 = 0, 0+1 = 1, 1+1 = 10 (sum 0, carry 1).", "1100 + 1011 = 10111. The leading 1 is the carry bit.", "Signed: 2's complement. -7 in 4 bits: 7 = 0111, invert = 1000, add 1 = 1001.", "1001 + 0101 = 1110, which is -2.", "Overflow: 0101 + 0101 = 1010 reads as -6, but 5 + 5 = 10 does not fit in 4 bits (range -8 to 7)."],
    ["0+0=0، 0+1=1، 1+1=10 (الناتج 0 والحمل 1).", "1100 + 1011 = 10111، والـ 1 اللي في الأول هي بت الحمل.", "للأعداد بالإشارة بنستخدم 2's complement. سالب 7 في 4 بت: 7 = 0111، اعكس = 1000، زود 1 = 1001.", "1001 + 0101 = 1110، واللي معناها سالب 2.", "الـ Overflow: 0101 + 0101 = 1010 بتتقرأ سالب 6، لكن 5+5=10 مش بتدخل في 4 بت (المدى من -8 لـ 7)."]),
  Ex("s", ["الجمع الثنائي زي العشري بالظبط: اجمع عمود عمود، ولو الناتج 2 اكتب 0 واحمل 1.", "لسالب رقم: اعكسه (0 يبقى 1 و 1 يبقى 0) وزود 1."]),
  Ex("d", ["في 4 بت: أعلى بت هي بت الإشارة. 0 يعني موجب و 1 يعني سالب، فالمدى من -8 لـ 7.", "الطرح بيبقى جمع: a - b = a + (-b) بالـ 2's complement، وبنرمي الحمل اللي بيطلع برة. مثال 5-3: 0101 + 1101 = 1 0010، نرمي الحمل = 0010 = 2."]),
  Rc(["1+1=10 (0 واحمل 1)", "السالب = اعكس + 1", "المدى في 4 بت: -8 لـ 7"]),

  H("الجبر البوليني والبوابات (Boolean Algebra and Gates)"),
  S(["NAND = NOT(A AND B), NOR = NOT(A OR B), NOT flips 0 and 1.", "AND: door opens only if the card is valid AND the PIN is correct. Y = A*B", "OR: alarm sounds if the door OR the window opens. Y = A+B", "NOT: indicator is lit when the machine is NOT running. Y = A'"],
    ["NAND = عكس (A و B)، و NOR = عكس (A أو B)، و NOT بيقلب 0 و 1.", "AND: الباب بيفتح بس لو الكارت سليم و الـ PIN صح. Y = A·B", "OR: الإنذار بيضرب لو الباب أو الشباك اتفتح. Y = A+B", "NOT: اللمبة بتنور لما الجهاز مش شغال. Y = A′"]),
  Ex("s", ["AND عايز الاتنين مع بعض. OR عايز واحد على الأقل. NOT بيقلب.", "أي دايرة منطقية في الحاسب مبنية من التلاتة دول."]),
  Ex("d", ["NAND و NOR مهمين لأن أي دايرة ممكن تتبني بـ NAND لوحدها، وده أرخص في التصنيع.", "مثال: Y = A·B + C′ وعندنا A=1, B=0, C=0: يعني A·B=0 و C′=1، فـ Y = 0+1 = 1."]),
  Rc(["AND = · ، OR = + ، NOT = ′", "NAND و NOR هما العكس"]),

  H("نظريات بولين (Boolean Theorems)"),
  S(["T1: if A = 0 then A' = 1. T2: if A = 1 then A' = 0. T3: (A')' = A", "T4: A*1 = A. T5: A*0 = 0. T6: A*A = A. T7: A*A' = 0", "T8: A+1 = 1. T9: A+0 = A. T10: A+A = A. T11: A+A' = 1", "A(B+C) = AB+AC and A+BC = (A+B)(A+C)"],
    ["T1: لو A=0 يبقى A′=1. T2: لو A=1 يبقى A′=0. T3: عكس العكس = الأصل.", "T4: A·1 = A. T5: A·0 = 0. T6: A·A = A. T7: A·A′ = 0.", "T8: A+1 = 1. T9: A+0 = A. T10: A+A = A. T11: A+A′ = 1.", "التوزيع: A(B+C) = AB+AC، و A+BC = (A+B)(A+C) (ودي مختلفة عن الجبر العادي)."]),
  Ex("s", ["اللي مع 0 في AND بيموت، واللي مع 1 في OR بيموت. اللي مع 1 في AND بيفضل زي ما هو، واللي مع 0 في OR بيفضل زي ما هو.", "A·A′ = 0 دايما، و A+A′ = 1 دايما. دي أهم اتنين."]),
  Ex("d", ["الهدف من النظريات هو التبسيط: تقليل عدد البوابات وبالتالي تكلفة أقل وسرعة أعلى.", "مثال: AB + AB′ = A(B+B′) = A·1 = A. ومثال تاني: A + AB = A(1+B) = A·1 = A."]),
  TB(["A", "A′", "A·A′", "A+A′"], [["0", "1", "0", "1"], ["1", "0", "0", "1"]]),
  Rc(["A·1=A، A·0=0", "A+1=1، A+0=A", "A·A′=0، A+A′=1"]),

  H("المصطلحات و SOP و POS"),
  S(["Literal: a variable or its complement in an expression.", "Product term: literals joined by AND, like AB, AC, A'C.", "Minterm: a product term with all variables. xyz is one in 3 variables; xy is not.", "SOP: product terms joined by OR, like A + AB + ABC.", "POS: sum terms joined by AND, like (A+B)(A+B')(A'+B)."],
    ["Literal: متغير أو عكسه في التعبير.", "Product term: حروف متوصلة بـ AND، زي AB و AC و A′C.", "Minterm: product term فيه كل المتغيرات. xyz مينتيرم في 3 متغيرات، لكن xy مش مينتيرم.", "SOP: product terms متوصلة بـ OR، زي A + AB + ABC.", "POS: sum terms متوصلة بـ AND، زي (A+B)(A+B′)(A′+B)."]),
  Ex("s", ["SOP يعني مجموع ضربات. POS يعني حاصل ضرب مجموعات.", "المينتيرم لازم يكون فيه كل المتغيرات، ولو ناقص واحد مش مينتيرم."]),
  Ex("d", ["من جدول الحقيقة بنكتب SOP: كل صف ناتجه 1 بيتحول لمنتيرم (المتغير ب 1 و عكسه ب 0) ونجمعهم بـ OR.", "المينيمم SOP هي أبسط صورة ممكنة، مش كل الصفوف."]),
  Rc(["SOP = مجموع ضربات", "POS = ضرب مجموعات", "المينتيرم فيه كل المتغيرات"]),

  H("دي مورجان والتبسيط (De Morgan)"),
  S(["T15: (A+B)' = A'*B'", "T16: (AB)' = A' + B'", "Break the bar, change the sign.", "(A'+B)' = A*B' and (ABC)' = A' + B' + C'"],
    ["T15: (A+B)′ = A′·B′", "T16: (AB)′ = A′ + B′", "القاعدة: اكسر الخط وغيّر الإشارة.", "(A′+B)′ = A·B′، و (ABC)′ = A′ + B′ + C′"]),
  Ex("s", ["لو فيه خط فوق قوس، اكسر القوس وغيّر العملية: AND يبقى OR و OR يبقى AND، وكل متغير ياخد خط.", "دي أسهل طريقة تفتكرها: اكسر وغيّر."]),
  Ex("d", ["بتستخدم في التبسيط وفي تحويل الدواير لـ NAND أو NOR بس، وده اللي بيخلي التصنيع أرخص.", "مثال كامل: (A+B)(A+B′) = A + BB′ = A + 0 = A."]),
  Rc(["(A+B)′ = A′B′", "(AB)′ = A′+B′", "اكسر الخط وغيّر الإشارة"]),

  H("من جدول الحقيقة لـ SOP"),
  S(["Canonical SOP (minterms): f = A'BC + AB'C + ABC' + ABC", "Minimum SOP: f = AB + AC + BC", "f is 1 when at least two inputs are 1."],
    ["SOP الأساسية (كل المينتيرمات): f = A′BC + AB′C + ABC′ + ABC", "أبسط SOP: f = AB + AC + BC", "الدالة بتساوي 1 لما على الأقل اتنين من المدخلات يساوي 1."]),
  Ex("s", ["من الجدول: خد كل صف ناتجه 1، واكتب المتغير ب 1 وعكسه ب 0، واضربهم، واجمع كل الصفوف بـ OR.", "بعد كده بسّط بأي نظرية لحد ما توصل لأقل عدد حدود."]),
  Ex("d", ["AB + AC + BC بتقول: أي اتنين من التلاتة كفاية. وده أوضح من الأربع مينتيرمات.", "التبسيط مش تغيير في الدالة، هو نفس الدالة بشكل أرخص في البوابات."]),
  Rc(["صف بـ 1 = منتيرم", "اجمعهم بـ OR", "بسّط لأقل حدود"])
 ],
 quiz: { pass: 70, questions: [
  Q("البايت الواحد فيه كام بت؟", ["4", "8", "16", "32"], 1, "البايت 8 بت، يعني بيشيل 256 قيمة."),
  Q("نظام الستة عشر (Hexadecimal) أساسه كام؟", ["2", "8", "10", "16"], 3, "الستة عشر أساسه 16، وبيستخدم 0 إلى 9 وبعدها A إلى F."),
  Q("حوّل 23 للنظام الثنائي.", ["10111", "11011", "10011", "11101"], 0, "اقسم على 2 واقرأ البواقي من تحت لفوق: 10111."),
  Q("1 + 1 في النظام الثنائي بيساوي إيه؟", ["0", "1", "10", "11"], 2, "1+1 بيدي 0 مع ترحيل 1، فالنتيجة 10."),
  Q("دي مورجان: (A+B)' بتساوي إيه؟", ["A'+B'", "A'B'", "AB", "A+B"], 1, "اكسر الخط وغيّر الإشارة: (A+B)' = A'B'.")
 ] } });

L.push({ id: 3, title: "المحاضرة 3: مقدمة في جافا وأنواع البيانات", video: "none", mine: "assets/intro/l3.mp4", mineVtt: "assets/intro/l3.vtt", minePoster: "assets/intro/l3.jpg", note: NOTE,
 summary: [
  H("البرامج ولغات البرمجة (Programs and Languages)"),
  S(["Computer programs, known as software, are instructions to the computer. Computers do not understand human languages, so you need to use computer languages to communicate with them.", "Machine language is a set of primitive instructions built into every computer. The instructions are in the form of binary code.", "Since the computer cannot understand assembly language, a program called assembler is used to convert assembly language programs into machine code.", "The high-level languages are English-like and easy to learn and program."],
    ["برامج الكمبيوتر، واللي بنسميها سوفتوير، هي تعليمات للكمبيوتر. والكمبيوتر مش بيفهم لغات البشر، فلازم نتكلم معاه بلغات الكمبيوتر.", "لغة الآلة (Machine Language) هي تعليمات أساسية مبنية جوّه كل كمبيوتر، وبتبقى في صورة كود ثنائي.", "الكمبيوتر مش بيفهم لغة التجميع (Assembly)، ففي برنامج اسمه Assembler بيحولها لكود آلة.", "اللغات عالية المستوى (High-Level) شبه الإنجليزي وسهلة في التعلم والبرمجة."]),
  Ex("s", ["تلات مستويات: لغة آلة (أصفار وآحاد)، Assembly (أوامر قصيرة)، ولغة عالية (زي جافا).", "كل ما طلعت لفوق، الكتابة تبقى أسهل والكمبيوتر محتاج ترجمة أكتر."]),
  Ex("d", ["لغة الآلة صعبة القراءة والتعديل جدا، عشان كده اخترعوا Assembly، وبعدها اللغات العالية اللي بتشبه الإنجليزي.", "مثال: في لغة الآلة جمع رقمين ممكن يبقى 1101101010011010، وفي Assembly سطر زي ADDF3 R1, R2, R3، وفي لغة عالية سطر زي area = 5 * 5 * 3.1415;"]),
  Rc(["آلة ← Assembly ← لغة عالية", "Assembler بيحول Assembly لكود آلة", "اللغة العالية شبه الإنجليزي"]),

  H("المترجم والمفسّر (Compiler and Interpreter)"),
  S(["A program written in a high-level language is called a source program or source code.", "An interpreter reads one statement from the source code, translates it to the machine code or virtual machine code, and then executes it right away.", "A compiler translates the entire source code into a machine-code file, and the machine-code file is then executed."],
    ["البرنامج المكتوب بلغة عالية اسمه برنامج مصدر (Source Program) أو كود مصدر.", "المفسّر (Interpreter) بيقرأ تعليمة واحدة من الكود، يترجمها لكود آلة أو كود آلة افتراضية، وينفذها فورا.", "المترجم (Compiler) بيترجم الكود كله مرة واحدة لملف كود آلة، وبعدين الملف ده بيتنفذ."]),
  Ex("s", ["Interpreter: سطر سطر. Compiler: الملف كله مرة واحدة.", "جافا بتستخدم الاتنين: تجميع لـ bytecode، وبعدين الـ JVM بتفسّرها."]),
  Ex("d", ["المفسّر أبطأ في التنفيذ لكن أسرع في التجربة، لأنك بتشوف النتيجة على طول. المترجم أبطأ في الترجمة وأسرع في التنفيذ.", "عشان كده جافا بتجمع لـ bytecode وبعدين تشتغل على أي جهاز فيه JVM: اكتب مرة، شغّل في أي مكان."]),
  Rc(["Source code = اللي بتكتبه", "Interpreter سطر سطر", "Compiler الملف كله"]),

  H("جافا: تاريخها ومميزاتها"),
  S(["Java enables users to develop and deploy applications on the Internet for servers, desktop computers, and small hand-held devices. Java is a general purpose programming language.", "James Gosling and Sun Microsystems. Java, May 20, 1995, Sun World.", "Java Is Simple, Object-Oriented, Distributed, Interpreted, Robust, Secure, Architecture-Neutral, Portable, Multithreaded, Dynamic."],
    ["جافا بتخلي المستخدم يطور وينشر تطبيقات على الإنترنت للسيرفرات والديسكتوب والأجهزة الصغيرة. وهي لغة برمجة عامة.", "جيمس جوسلينج وشركة صن ميكروسيستمز. جافا ظهرت 20 مايو 1995 في Sun World.", "مميزات جافا: بسيطة، كائنية التوجه، موزعة، مفسّرة، قوية، آمنة، محايدة للمعمارية، محمولة، متعددة المسارات، ديناميكية."]),
  Ex("s", ["احفظ: جوسلينج + صن + 1995.", "أهم ميزة عمليا: محايدة للمعمارية (Architecture-Neutral) ومحمولة، يعني نفس البرنامج بيشتغل على أي جهاز فيه JVM."]),
  Ex("d", ["محايدة للمعمارية معناها إن الكود مش مربوط بنوع المعالج. عشان كده بيتجمع لـ bytecode، والـ JVM هي اللي بتترجمه للجهاز اللي شغال عليه.", "JDK هو طقم التطوير وفيه المترجم javac، و JRE هو بيئة التشغيل. عشان تكتب برنامج محتاج JDK."]),
  TB(["Edition", "الاستخدام"], [["J2SE", "برامج سطح المكتب والتطبيقات المستقلة"], ["J2EE", "تطبيقات السيرفر والويب"], ["J2ME", "أجهزة الموبايل الصغيرة"]]),
  Rc(["جوسلينج، صن، 1995", "J2SE / J2EE / J2ME", "bytecode + JVM = اشتغل في أي مكان"]),

  H("تشريح برنامج جافا (Anatomy of a Java Program)"),
  S(["Every Java program must have at least one class. By convention, class names start with an uppercase letter.", "In order to run a class, the class must contain a method named main. The program is executed from the main method.", "Every statement in Java ends with a semicolon (;).", "Reserved words or keywords are words that have a specific meaning to the compiler and cannot be used for other purposes in the program."],
    ["كل برنامج جافا لازم يكون فيه على الأقل كلاس واحد، والاسم بالعادة بيبدأ بحرف كبير.", "عشان تشغل كلاس لازم يكون فيه method اسمها main، والبرنامج بيبدأ منها.", "كل تعليمة في جافا بتخلص بفاصلة منقوطة (;).", "الكلمات المحجوزة (Reserved Words) كلمات ليها معنى خاص للمترجم ومينفعش تستخدمها كأسماء."]),
  Ex("s", ["التلاتة الأساسية: class، main، System.out.println للطباعة. والفاصلة المنقوطة بعد كل تعليمة.", "تشغيل البرنامج: javac Welcome.java للترجمة، وبعدين java Welcome للتشغيل."]),
  Ex("d", ["الـ {} بيعملوا بلوك بيجمع مكونات البرنامج، والـ () للأقواس اللي فيها الباراميترز، والـ // للتعليق سطر واحد.", "أسماء زي class و public و static و void كلمات محجوزة، مينفعش تسمي متغير class."]),
  Rc(["class + main + ;", "javac للترجمة، java للتشغيل", "الأسماء تبدأ بحرف"]),

  H("أخطاء البرمجة (Programming Errors)"),
  S(["Syntax Errors: Detected by the compiler.", "Runtime Errors: Causes the program to abort.", "Logic Errors: Produces incorrect result.", "System.out.println(1 / 0); causes a runtime error."],
    ["أخطاء الصياغة (Syntax): المترجم بيكتشفها.", "أخطاء وقت التشغيل (Runtime): بتخلي البرنامج يتوقف.", "أخطاء المنطق (Logic): بتطلع نتيجة غلط.", "مثال: القسمة على صفر System.out.println(1 / 0); بتعمل خطأ وقت تشغيل."]),
  Ex("s", ["Syntax = البرنامج مش بيتجمع أصلا. Runtime = بيتجمع وبعدين يقع. Logic = بيشتغل ويطلع نتيجة غلط.", "المترجم بيمسك Syntax بس، مش بيمسك Logic."]),
  Ex("d", ["مثال Logic: حساب التحويل من مئوي لفهرنهايت بـ (9/5)*35+32 بيطلع غلط، لأن 9/5 في جافا = 1 مش 1.8، لأن الاتنين integer.", "عشان كده لازم تكتب 9.0/5 عشان تحصل على قسمة عشرية."]),
  Rc(["Syntax: المترجم", "Runtime: البرنامج يقع", "Logic: نتيجة غلط"]),

  H("أنواع البيانات الأولية (Primitive Data Types)"),
  S(["byte 8 bits, short 16 bits, int 32 bits, long 64 bits, float 32 bits, double 64 bits.", "An identifier is a sequence of characters that consist of letters, digits, underscores, and dollar signs. It cannot start with a digit.", "final double PI = 3.14159; declares a constant."],
    ["byte بـ 8 بت، short بـ 16، int بـ 32، long بـ 64، float بـ 32، double بـ 64.", "الاسم (identifier) بيتكون من حروف وأرقام و _ و $، ومينفعش يبدأ برقم.", "final double PI = 3.14159; بيعرّف ثابت مايتغيرش."]),
  TB(["Type", "Bits", "المدى التقريبي"], [["byte", "8", "من -128 إلى 127"], ["short", "16", "من -32768 إلى 32767"], ["int", "32", "حوالي ±2 مليار"], ["long", "64", "أكبر بكتير"], ["float", "32", "عشري 32 بت"], ["double", "64", "عشري 64 بت"]]),
  Ex("s", ["أربعة صحيحة: byte, short, int, long. واتنين عشرية: float, double.", "الترتيب من الأصغر: byte ثم short ثم int ثم long."]),
  Ex("d", ["كل ما النوع كبر، المدى كبر والذاكرة كبرت. int هو الافتراضي للأرقام الصحيحة، و double هو الافتراضي للعشرية.", "الثابت بـ final، والاتفاق إن اسمه بحروف كبيرة كلها زي PI و SIZE."]),
  Rc(["byte 8، short 16، int 32، long 64", "float 32، double 64", "final = ثابت"]),

  H("العمليات والتحويل بين الأنواع (Operators and Casting)"),
  S(["5 / 2 yields an integer 2. 5.0 / 2 yields a double value 2.5. 5 % 2 yields 1 (the remainder of the division).", "If one of the operands is double, the other is converted into double. Otherwise both operands are converted into int.", "Implicit casting: double d = 3; (type widening). Explicit casting: int i = (int)3.9; (Fraction part is truncated).", "Calculations involving floating-point numbers are approximated because these numbers are not stored with complete accuracy."],
    ["5 / 2 بتطلع 2 (عدد صحيح)، لكن 5.0 / 2 بتطلع 2.5. و 5 % 2 بتطلع 1 (باقي القسمة).", "لو أحد الطرفين double، التاني بيتحول double. وغير كده الاتنين بيتحولوا int.", "التحويل الضمني: double d = 3; (توسيع). والتحويل الصريح: int i = (int)3.9; (بيقطع الكسر).", "حسابات الأعداد العشرية تقريبية، لأنها مش متخزنة بدقة كاملة."]),
  Ex("s", ["قسمة صحيح على صحيح = صحيح. عشان تطلع كسر، لازم واحد منهم يكون عشري.", "% بيدي الباقي: الزوجي % 2 = 0، والفردي % 2 = 1.", "(int) بتقطع الكسر، مش بتقرّب."]),
  Ex("d", ["(int)3.9 بتطلع 3 مش 4، لأنها بتقطع. لو عايز تقريب استخدم Math.round.", "الأرقام العشرية مش دقيقة: 1.0 - 0.9 ممكن تطلع 0.09999999999999998. الأعداد الصحيحة دقيقة تماما."]),
  TB(["Expression", "النتيجة", "ليه"], [["5 / 2", "2", "قسمة صحيحة"], ["5.0 / 2", "2.5", "فيه double"], ["5 % 2", "1", "باقي القسمة"], ["(int)3.9", "3", "قطع الكسر"]]),
  Rc(["int/int = int", "% = الباقي", "(int) بتقطع"]),

  H("النوع المنطقي والنص (boolean and String)"),
  S(["Java provides six comparison operators: <, <=, >, >=, ==, !=. The result of the comparison is a Boolean value: true or false.", "Boolean operators: ! not, && and, || or, ^ exclusive or.", "String is actually a predefined class in the Java library. The String type is not a primitive type."],
    ["جافا فيها 6 معاملات مقارنة: <, <=, >, >=, ==, !=. والنتيجة قيمة منطقية: true أو false.", "المعاملات المنطقية: ! نفي، && و، || أو، ^ أو الحصرية.", "String هي كلاس جاهز في مكتبة جافا، ومش نوع أولي (primitive)."]),
  Ex("s", ["== للمقارنة، و = للتخصيص. دي أشهر غلطة.", "&& معناها الاتنين، || معناها واحد على الأقل، ^ معناها واحد بس من الاتنين."]),
  Ex("d", ["سنة كبيسة: ((year % 4 == 0) && (year % 100 != 0)) || (year % 400 == 0).", "لو حطيت نص + رقم، جافا بتحول الرقم لنص وتلزقه، مش بتجمع."]),
  Rc(["== مقارنة، = تخصيص", "! && || ^", "String مش primitive"]),
  H("قواعد أسماء المتغيرات (Identifiers)"),
  S(["An identifier is a sequence of characters that consists of letters, digits, underscores (_), and dollar signs ($). An identifier must start with a letter, an underscore, or a dollar sign; it cannot start with a digit. An identifier cannot be a reserved word. An identifier cannot be true, false, or null. An identifier can be of any length."],
    ["الـ identifier هو اسم من حروف وأرقام و _ و $، ولازم يبدأ بحرف أو _ أو $، ومينفعش يبدأ برقم، ومينفعش يكون كلمة محجوزة زي class أو int، ومينفعش يكون true أو false أو null، وطوله مفتوح."]),
  Ex("s", ["اسأل نفسك تلات أسئلة على أي اسم: بيبدأ بحرف؟ مش كلمة محجوزة؟ مفيهوش مسافة أو علامة غريبة؟",
    "أمثلة صح: total، _count، $price، x2. أمثلة غلط: 2x (بدأ برقم)، class (كلمة محجوزة)، my name (فيها مسافة)."]),
  Ex("d", ["جافا حساسة لحالة الحرف: total و Total و TOTAL تلات متغيرات مختلفة تمامًا. ده مش تفصيلة، ده سبب أخطاء كتير.",
    "اتفاق المتعارف عليه (مش إلزامي): اسم المتغير camelCase زي radius، واسم الكلاس يبدأ بحرف كبير زي Welcome، والثابت كله حروف كبيرة زي PI."]),
  Rc(["حروف وأرقام و _ و $ بس", "يبدأ بحرف أو _ أو $، مش برقم", "مش كلمة محجوزة ولا true/false/null", "حساس لحالة الحرف"]),

  H("أنواع الأرقام المكتوبة في الكود (Literals)"),
  S(["A literal is a constant value that appears directly in the program, for example 34, 1000000, and 5.0. An integer literal is assumed to be of the int type. To denote an integer literal of the long type, append it with the letter L. Floating-point literals are written with a decimal point and are treated as double by default. You can make a number a float by appending f or F. A compilation error would occur if the literal were too large for the variable to hold, for example byte b = 1000."],
    ["الـ literal هو قيمة ثابتة مكتوبة في الكود على طول، زي 34 و 1000000 و 5.0. الرقم الصحيح بيتعامل افتراضيًا إنه int، ولو عايزه long بتحط بعده L. والرقم العشري بيتكتب بنقطة وبيتعامل افتراضيًا إنه double، ولو عايزه float بتحط بعده f أو F. ولو الرقم أكبر من مقاس المتغير بيطلع خطأ ترجمة، زي byte b = 1000."]),
  Ex("s", ["int هو الافتراضي للأرقام الصحيحة، و double هو الافتراضي للعشري. لو كتبت 5.0 جافا بتفهمه double مش float.",
    "byte بيشيل لحد 127، فـ 1000 فيه أكبر من مقاسه، فالمترجم بيرفض من الأول."]),
  Ex("d", ["الحرف L بيتكتب كابيتال عشان الحرف الصغير l بيتلخبط مع الرقم 1. نفس الفكرة في f/F للـ float.",
    "الفرق بين int و long مش شكلي: int 32 بت و long 64 بت، فالـ long بيشيل أرقام أكبر بكتير."]),
  Rc(["literal = قيمة مكتوبة في الكود", "الصحيح افتراضيًا int، والـ long بيتكتب L", "العشري افتراضيًا double، والـ float بيتكتب f"]),

  H("العمليات المختصرة (Shortcut Assignment Operators)"),
  S(["Operator += example i+=8 is equivalent to i = i+8. -= f-=8.0 is equivalent to f = f-8.0. *= i*=8 is equivalent to i = i*8. /= i/=8 is equivalent to i = i/8. %= i%=8 is equivalent to i = i%8."],
    ["+= معناها زوّد وخزّن: i+=8 زي i=i+8. و-= زي i=i-8. و*= زي i=i*8. و/= زي i=i/8. و%= زي i=i%8. كلهم اختصار لنفس العملية مع التخزين."]),
  Ex("s", ["مش لازم تكتب x = x + 5، اكتب x += 5. نفس النتيجة وكود أقصر.",
    "خد بالك من /= على الأعداد الصحيحة: 7 /= 2 بتطلع 3 لأن القسمة صحيحة."]),
  Ex("d", ["الاختصار مش بيغير ترتيب التنفيذ: i += 8 بتنفذ الجمع الأول وبعدين التخزين، زي i = i + 8 بالظبط.",
    "لو المتغير double، الاختصار بيشتغل على القيمة العشرية زي f -= 8.0."]),
  TB(["الاختصار", "مثال", "يساوي"], [["+=", "i += 8", "i = i + 8"], ["-=", "f -= 8.0", "f = f - 8.0"], ["*=", "i *= 8", "i = i * 8"], ["/=", "i /= 8", "i = i / 8"], ["%=", "i %= 8", "i = i % 8"]]),
  Rc(["+= -= *= /= %=", "كلهم اختصار لعملية + تخزين", "نفس النتيجة بالظبط"]),

  H("الزيادة والنقصان ++ و -- (Increment & Decrement)"),
  S(["++var is preincrement: it increments var by 1 and evaluates to the new value after the increment. var++ is postincrement: it evaluates to the original value in var and then increments var by 1. --var is predecrement and var-- is postdecrement, with the same idea in reverse."],
    ["++ قبل المتغير (++var) اسمها preincrement: بتزوّد واحد الأول وبعدين التعبير بياخد القيمة الجديدة. و++ بعد المتغير (var++) اسمها postincrement: التعبير بياخد القيمة القديمة وبعدين المتغير بيزوّد واحد. ونفس الكلام في -- بس بالنقصان."]),
  Ex("s", ["لو لوحدها في سطر، i++ و ++i نفس الحاجة. الفرق بيظهر لما تستخدم القيمة في نفس التعبير.",
    "مثال: int i = 5; int a = i++; هنا a = 5 و i بقى 6. لكن int b = ++i; هنا b = 6 و i = 6."]),
  Ex("d", ["القاعدة اللي تحفظها: الـ pre بياخد الجديد، والـ post بياخد القديم ويسيب الزيادة للمتغير.",
    "وبتشتغل على char كمان: لو ch = 'a'، فـ ++ch بتخليها 'b'، لأن الحروف مرتبة في جدول Unicode."]),
  TB(["الصيغة", "الاسم", "القيمة اللي التعبير بيرجعها"], [["++i", "preincrement", "القيمة الجديدة بعد الزيادة"], ["i++", "postincrement", "القيمة القديمة قبل الزيادة"], ["--i", "predecrement", "القيمة الجديدة بعد النقصان"], ["i--", "postdecrement", "القيمة القديمة قبل النقصان"]]),
  Rc(["++i بياخد الجديد، i++ بياخد القديم", "لوحدها في سطر مفيش فرق", "بتشتغل على int و char"]),

  H("نوع الحرف char ورموز الهروب (char & Escape Sequences)"),
  S(["char letter = 'A'; (ASCII). char numChar = '4'; (ASCII). char letter = '\\u0041'; (Unicode). Four hexadecimal digits. Escape sequences: \\b backspace, \\t tab, \\n linefeed, \\r carriage return, \\\\ backslash, \\' single quote, \\\" double quote. The increment and decrement operators can also be used on char variables to get the next or preceding Unicode character."],
    ["نوع char بيشيل حرف واحد بين علامتي تنصيص مفردة: 'A' أو '4'. وممكن تكتبه باليونيكود بأربع خانات ست عشر: '\\u0041'. ورموز الهروب بتكتب بيها حاجات مش بتنطبع عادي: \\n سطر جديد، \\t مسافة جدولة، \\b مسح للخلف، \\r رجوع لأول السطر، \\\\ شرطة مائلة، \\' تنصيص مفرد، \\\" تنصيص مزدوج. و++ و -- بيشتغلوا على char وبيرجعوا الحرف اللي بعده أو قبله."]),
  Ex("s", ["'A' حرف، و \"A\" نص (String). الاتنين مش زي بعض في جافا.",
    "عايز تكتب علامة تنصيص جوه نص؟ لازم تسبقها بشرطة: \\\" عشان جافا متفتكرش إن النص خلص."]),
  Ex("d", ["'\\u0041' هو نفسه 'A' لأن 0041 بالستة عشر = 65، و 65 هو كود الحرف A في ASCII. أي حرف ليه رقم، والحرف اللي بعده رقمه +1.",
    "عشان كده ++ch على 'a' بتطلع 'b': الحروف مرتبة ورا بعض في جدول الترميز، والزيادة بتنقلنا للحرف اللي بعده."]),
  TB(["الرمز", "معناه"], [["\\n", "سطر جديد"], ["\\t", "مسافة جدولة (tab)"], ["\\b", "مسح للخلف"], ["\\r", "رجوع لأول السطر"], ["\\\\", "شرطة مائلة واحدة"], ["\\'", "تنصيص مفرد"], ["\\\"", "تنصيص مزدوج"]]),
  Rc(["char = حرف واحد بين ' '", "'\\u0041' = 'A'", "\\n سطر جديد و \\t جدولة", "++ على char بيدي الحرف اللي بعده"]),

  H("التحويل بين الحرف والرقم (Casting char and int)"),
  S(["int i = 'a'; // Same as int i = (int)'a'; char c = 97; // Same as char c = (char)97;"],
    ["لو حطيت حرف في متغير int، جافا بتحوله لرقمه تلقائيًا: int i = 'a' معناها i = 97. ولو حطيت رقم في char، بيبقى الحرف اللي رقمه كده: char c = 97 معناها 'a'."]),
  Ex("s", ["الحرف والرقم هما نفس الحاجة في الذاكرة، اللي بيتغير هو إزاي بنقراه.",
    "'a' = 97، 'A' = 65، '0' = 48. التلاتة دول بيتسألوا كتير."]),
  Ex("d", ["الفرق بين 'A' و 'a' هو 32 بالظبط، عشان كده لو زودت 32 على حرف كبير بيبقى صغير.",
    "لو عايز تحول رقم من نوع char لرقم حقيقي، لازم تطرح '0': int digit = c - '0'. من غير الطرح هتاخد كود ASCII مش القيمة."]),
  Rc(["'a' = 97، 'A' = 65، '0' = 48", "int i = 'a' شغالة", "char c = 97 شغالة", "الفرق بين الكبير والصغير 32"]),

  H("قواعد تحويل الأنواع (Conversion Rules)"),
  S(["When performing a binary operation involving two operands of different types, Java automatically converts the operand based on the following rules: 1) If one of the operands is double, the other is converted into double. 2) Otherwise, if one of the operands is float, the other is converted into float. 3) Otherwise, if one of the operands is long, the other is converted into long. 4) Otherwise, both operands are converted into int."],
    ["لما تعمل عملية بين نوعين مختلفين، جافا بتحول الأصغر للأكبر بالترتيب: لو فيه double يبقى التاني يتحول double، وإلا لو فيه float يبقى float، وإلا لو فيه long يبقى long، وإلا الاتنين يتحولوا int."]),
  Ex("s", ["الترتيب من الأوسع للأضيق: double ثم float ثم long ثم int. العملية بتتم بالنوع الأوسع.",
    "عشان كده 5 / 2 = 2 (الاتنين int)، لكن 5.0 / 2 = 2.5 (فيه double فالتاني بقى double)."]),
  Ex("d", ["التحويل التلقائي بيحصل من الأصغر للأكبر (widening) وده آمن. أما من الأكبر للأصغر (narrowing) لازم انت تكتبه بـ cast زي (int)، وساعتها ممكن تخسر الكسر أو جزء من القيمة.",
    "لو حولت long لـ int من غير ما تتأكد، ممكن القيمة تتقطع وتطلع رقم غلط من غير أي رسالة خطأ."]),
  Rc(["double ← float ← long ← int", "العملية بتتم بالنوع الأوسع", "من الأوسع للأضيق لازم cast"]),

  H("إصدارات JDK وبرامج التطوير (JDK Versions & IDEs)"),
  S(["JDK 1.02 (1995), JDK 1.1 (1996), JDK 1.2 (1998), JDK 1.3 (2000), JDK 1.4 (2002), JDK 1.5 (2004) a.k.a. JDK 5 or Java 5, JDK 1.6 (2006) a.k.a. JDK 6, JDK 1.7 (2011) a.k.a. JDK 7, JDK 1.8 (2014) a.k.a. JDK 8. Popular Java IDEs: NetBeans, Eclipse."],
    ["إصدارات الـ JDK بالسنين: 1.02 في 1995، و1.1 في 1996، و1.2 في 1998، و1.3 في 2000، و1.4 في 2002، و1.5 في 2004 (واتسمى Java 5)، و1.6 في 2006 (Java 6)، و1.7 في 2011 (Java 7)، و1.8 في 2014 (Java 8). وأشهر بيئات التطوير: NetBeans و Eclipse."]),
  Ex("s", ["الـ JDK هو الطقم اللي فيه المترجم والأدوات اللي بتكتب وتشغل بيها جافا.",
    "الـ IDE هو البرنامج اللي بتكتب فيه الكود (محرر + مترجم + أدوات في مكان واحد)، مش هو اللغة."]),
  Ex("d", ["لاحظ إن من إصدار 1.5 بقى اسمه Java 5 مش JDK 1.5، والاتنين بيشيروا لنفس الحاجة. لو السؤال سأل عن اسم الإصدار، الاتنين صح.",
    "الـ NetBeans و Eclipse مش من صنع شركة واحدة، بس الاتنين مجانيين ومشهورين في الجامعات."]),
  Rc(["أول إصدار 1995، وآخر واحد في السلايد 2014 (Java 8)", "JDK = طقم التطوير", "أشهر IDEs: NetBeans و Eclipse"]),

  G([
    ["Identifier", "اسم المتغير أو الكلاس في الكود", "أيدنتيفاير"],
    ["Reserved word", "كلمة محجوزة في اللغة مينفعش تستخدمها كاسم", "ريزيرفد وورد"],
    ["Literal", "قيمة ثابتة مكتوبة في الكود على طول", "ليترال"],
    ["final", "كلمة بتخلي المتغير ثابت مايتغيرش", "فاينال"],
    ["char", "نوع بيشيل حرف واحد", "تشار"],
    ["Escape sequence", "رمز بيمثل حرف خاص زي سطر جديد", "إسكيب سيكوينس"],
    ["ASCII", "جدول بيدي كل حرف رقم", "أسكي"],
    ["Unicode", "ترميز أوسع من ASCII بيشمل كل اللغات", "يونيكود"],
    ["Casting", "تحويل قسري من نوع لنوع", "كاستنج"],
    ["Widening", "تحويل تلقائي من نوع أصغر لأكبر", "وايدنج"],
    ["Narrowing", "تحويل من أكبر لأصغر وممكن تخسر قيمة", "ناروينج"],
    ["Preincrement (++i)", "يزود الأول وبعدين ياخد القيمة الجديدة", "بري إنكريمنت"],
    ["Postincrement (i++)", "ياخد القيمة القديمة وبعدين يزود", "بوست إنكريمنت"],
    ["JDK", "طقم تطوير جافا اللي فيه المترجم والأدوات", "جي دي كي"],
    ["IDE", "بيئة تطوير بتكتب وتشغل منها الكود", "آي دي إي"]
  ]),

 ],
 quiz: { pass: 70, questions: [
  Q("المترجم (compiler) بيعمل إيه؟", ["بيشغّل البرنامج سطر سطر", "بيترجم الكود كله لكود آلة مرة واحدة", "بيكتشف أخطاء المنطق", "بيطبع النتيجة"], 1, "المترجم بيترجم الكود كله لملف كود آلة الأول."),
  Q("كلاس جافا لازم يكون فيه أنهي دالة عشان يشتغل؟", ["start", "run", "main", "print"], 2, "البرنامج بيبدأ من دالة main."),
  Q("حجم النوع int في جافا كام؟", ["8 بت", "16 بت", "32 بت", "64 بت"], 2, "الـ int حجمه 32 بت."),
  Q("5 / 2 بتدي إيه في جافا؟", ["2.5", "2", "3", "1"], 1, "الرقمين صحيحين، فالقسمة قسمة صحيحة وبتدي 2."),
  Q("أنهي نوع أخطاء بيكتشفه المترجم؟", ["خطأ وقت التشغيل", "خطأ منطقي", "خطأ في الصياغة (Syntax)", "ولا واحد فيهم"], 2, "أخطاء الصياغة بيكتشفها المترجم.")
 ] } });

L.push({ id: 4, title: "المحاضرة 4: جمل التحكم (if و switch والحلقات)", video: "none", mine: "assets/intro/l4.mp4", mineVtt: "assets/intro/l4.vtt", minePoster: "assets/intro/l4.jpg", note: NOTE,
 summary: [
  H("جمل الاختيار (Selection Statements)"),
  S(["Selection statements: if Statements, switch Statements, Conditional Operators.", "if (booleanExpression) { statement(s); }", "if (booleanExpression) { statement(s)-for-the-true-case; } else { statement(s)-for-the-false-case; }", "The else clause matches the most recent if clause in the same block."],
    ["جمل الاختيار: if و switch والمعامل الشرطي.", "الشكل: if (شرط) { التعليمات }", "لو الشرط صح نفّذ الحالة الأولى، ولو غلط نفّذ الـ else.", "الـ else بترتبط بأقرب if قبلها في نفس البلوك."]),
  Ex("s", ["if = اختيار بين طريقين. else if = اختيار بين كذا طريق.", "شرط الـ if لازم يطلع true أو false، مفيش تالت."]),
  Ex("d", ["لو كتبت else ومش عارف هي مربوطة بأنهي if، حط أقواس {} عشان تحدد. الأقواس هي اللي بتحمي من الغلطة دي.", "الـ else بتشتغل لما كل الـ if اللي قبلها تبقى غلط، عشان كده else if بيعمل سلسلة قرار."]),
  Rc(["if (شرط) { } else { }", "else لأقرب if", "الأقواس بتمنع اللبس"]),

  H("أشهر غلطة: الفاصلة المنقوطة بعد الشرط"),
  S(["Adding a semicolon at the end of an if clause is a common mistake. This mistake is hard to find, because it is not a compilation error or a runtime error, it is a logic error."],
    ["حط فاصلة منقوطة بعد شرط الـ if غلطة شائعة. وصعب تكتشفها، لأنها مش خطأ صياغة ولا خطأ وقت تشغيل، هي خطأ منطقي."]),
  Ex("s", ["if (x > 0); معناها: لو الشرط صح اعمل ولا حاجة. والبلوك اللي بعدها بيتنفذ دايما.", "نفس الغلطة في while و for: الفاصلة المنقوطة بتخلي الحلقة تلف على الفاضي."]),
  Ex("d", ["المترجم مش بيقولك حاجة، لأن الصياغة سليمة. البرنامج بيشتغل، بس النتيجة غلط، وده أصعب نوع أخطاء تلقاه.", "الحل: بعد شرط الـ if مفيش ; خالص، على طول {"])  ,
  Rc(["if (شرط) بدون ;", "الغلطة دي logic error", "المترجم مش هيساعدك"]),

  H("switch والمعامل الشرطي (switch and ? :)"),
  S(["switch (status) { case 0: ...; break; case 1: ...; break; default: ...; }", "The keyword break is optional, but it should be used at the end of each case in order to terminate the remainder of the switch statement. If the break statement is not present, the next case statement will be executed.", "y = (x > 0) ? 1 : -1; is equivalent to if (x > 0) y = 1; else y = -1;"],
    ["الـ switch بتقارن قيمة واحدة بحالات: case 0، case 1، و default لو مفيش حالة اتطابقت.", "كلمة break اختيارية، لكن لازم تستخدمها في آخر كل case عشان توقف باقي الـ switch. لو مش موجودة، الحالة اللي بعدها بتتنفذ.", "y = (x > 0) ? 1 : -1; نفس معنى if (x > 0) y = 1; else y = -1;"]),
  Ex("s", ["switch للحالات الثابتة (0،1،2)، و if لأي شرط معقد.", "من غير break الحالات بتكمل على بعض (fall through).", "المعامل الشرطي ? : اختصار لـ if/else بسيطة."]),
  Ex("d", ["switch بتشتغل مع int و char و String، مش مع double ولا مع شروط زي x > 5.", "الـ ternary مفيد في التخصيص في سطر واحد: (num % 2 == 0) ? \"even\" : \"odd\"."]),
  TB(["الموقف", "استخدم"], [["حالات ثابتة متعددة", "switch"], ["شرط واحد أو معقد", "if / else if"], ["تخصيص بسيط في سطر", "? :"]]),
  Rc(["switch + case + break", "من غير break بيكمل", "? : = if مختصرة"]),

  H("الحلقات: while و do-while و for"),
  S(["while (loop-continuation-condition) { // loop-body; Statement(s); }", "do { // Loop body; } while (loop-continuation-condition);", "for (initial-action; loop-continuation-condition; action-after-each-iteration) { // loop body; }", "The three forms of loop statements, while, do-while, and for, are expressively equivalent."],
    ["الـ while: طالما الشرط صح، نفّذ جسم الحلقة.", "الـ do-while: نفّذ الأول، وبعدين اسأل على الشرط.", "الـ for: تهيئة، شرط، وخطوة بعد كل لفة، كلهم في سطر واحد.", "التلاتة بيعملوا نفس الحاجة، وأي واحدة فيهم ممكن تتحول للتانية."]),
  Ex("s", ["do-while بتنفذ مرة واحدة على الأقل، حتى لو الشرط غلط من الأول.", "for لما تعرف عدد اللفات، و while لما متعرفوش."]),
  Ex("d", ["الفرق العملي الوحيد بين while و do-while: لو الشرط غلط من البداية، while بتنفذ صفر مرة، و do-while بتنفذ مرة.", "مثال for: for (int i = 0; i < 100; i++) بيطبع 100 مرة. ومثال while: اقرأ أرقام واجمعهم لحد ما يدخل 0، لأنك مش عارف عددهم."]),
  TB(["Loop", "عدد اللفات", "متى تستخدمها"], [["for", "معروف", "طباعة 100 رسالة"], ["while", "غير معروف", "اقرأ لحد ما يدخل 0"], ["do-while", "مرة على الأقل", "اعرض قائمة وبعدين اسأل"]]),
  Rc(["for لعدد معروف", "while لعدد غير معروف", "do-while مرة على الأقل"]),

  H("أخطاء الحلقات والمقارنة بالأعداد العشرية"),
  S(["Don't use floating-point values for equality checking in a loop control. Since floating-point values are approximations, using them could result in imprecise counter values and inaccurate results.", "If the loop-continuation-condition in a for loop is omitted, it is implicitly true.", "Adding a semicolon at the end of the for clause before the loop body is a common mistake."],
    ["متستخدمش الأعداد العشرية في مقارنة التساوي كشرط حلقة. لأن الأعداد العشرية تقريبية، ممكن تحصل على قيم غير دقيقة ونتايج غلط.", "لو شرط الـ for مش مكتوب، يبقى true ضمنيا، يعني حلقة لا نهائية.", "حط فاصلة منقوطة بعد شرط الـ for قبل جسم الحلقة غلطة شائعة."]),
  Ex("s", ["قارن بـ int مش double. الأعداد العشرية مش بتتخزن بالظبط.", "أي حلقة شرطها غلط ومفيش تغيير جوه الحلقة = حلقة لا نهائية."]),
  Ex("d", ["مثال: Math.pow(Math.sqrt(2), 2) - 2 ممكن تطلع قيمة صغيرة جدا مش صفر بالظبط، فالمقارنة == 0 تفشل.", "الحلقات المتداخلة: for جوه for، زي جدول الضرب. كل لفة من الخارجي بتلف الداخلي كله."]),
  Rc(["مفيش == على double", "شرط فاضي = حلقة لا نهائية", "; بعد for غلطة"]),

  H("break و continue والمدخلات"),
  S(["break: terminate the loop. continue: skip the rest of this iteration and go to the next one.", "The Scanner class is used to get user input, and it is found in the java.util package.", "Scanner myObj = new Scanner(System.in); String userName = myObj.nextLine();"],
    ["break: تخرج من الحلقة كلها. continue: تتخطى باقي اللفة الحالية وتكمل اللي بعدها.", "كلاس Scanner بيستخدم لقراءة مدخلات المستخدم، وهو موجود في حزمة java.util.", "Scanner myObj = new Scanner(System.in); وبعدين myObj.nextLine() بتقرأ سطر."]),
  Ex("s", ["break = اطلع برة. continue = كمّل من اللي بعدها.", "Scanner محتاج import java.util.Scanner الأول."]),
  Ex("d", ["break في switch بتوقف الحالة، وفي الحلقة بتخرج منها. continue مش بتنفع في switch بنفس المعنى.", "nextInt() بتقرأ رقم صحيح، و nextLine() بتقرأ نص كامل، و nextDouble() بتقرأ عشري."]),
  Rc(["break = خروج", "continue = تخطي اللفة", "Scanner للقراءة"]),
  H("مثال 3.1 حساب الضرايب (Computing Taxes)"),
  S(["Example 3.1: The US federal personal income tax is calculated based on the filing status and taxable income. There are four filing statuses: single filers, married filing jointly, married filing separately, and head of household. The program uses if (status == 0) ... else if (status == 1) ... else if (status == 2) ... else if (status == 3) ... else display wrong status."],
    ["مثال 3.1: ضريبة الدخل الفيدرالية الأمريكية بتتحسب على حسب حالة التقديم والدخل الخاضع للضريبة. وفيه أربع حالات: أعزب، متجوز بيقدم مع شريكه، متجوز بيقدم لوحده، ورب أسرة. والبرنامج بيسأل عن الحالة ويقارنها بـ if و else if لحد ما يلاقي الحالة الصح، ولو مفيش حالة مطابقة بيطلع رسالة إن الحالة غلط."]),
  Ex("s", ["الفكرة مش في الضرايب نفسها، الفكرة في سلسلة الـ else if: كل شرط بيتجرب بالترتيب، وأول شرط صح بيتنفذ والباقي بيتخطى.",
    "آخر else مالوش شرط: ده اللي بيمسك أي حالة مش متوقعة، وده اللي بيحمي البرنامج من المدخلات الغلط."]),
  Ex("d", ["نفس المثال ممكن يتكتب بـ switch لأن الحالة قيمة ثابتة (0 أو 1 أو 2 أو 3). الـ switch أقصر وأوضح في الحالة دي، والـ if أنسب لو الشروط مش قيم ثابتة.",
    "لو نسيت آخر else، أي حالة غلط هتعدي من غير أي رسالة، والبرنامج هيطلع ناتج فاضي — وده أسوأ من رسالة خطأ."]),
  Rc(["أربع حالات = أربع شروط else if + else أخير", "أول شرط صح بيتنفذ والباقي بيتخطى", "نفس المنطق ممكن بـ switch"]),

  H("قراءة المدخلات: JOptionPane و Scanner (Getting Input)"),
  S(["The Scanner class is used to get user input, and it is found in the java.util package. import java.util.Scanner; Scanner myObj = new Scanner(System.in); JOptionPane example: import javax.swing.JOptionPane; String name = JOptionPane.showInputDialog(\"Enter your Article Name:\"); JOptionPane.showMessageDialog(null, \"GFG \" + name + \"!\");"],
    ["الـ Scanner بتقرأ مدخلات المستخدم من الكيبورد، ومكانها في باكدج java.util، ولازم تعمل import وتعمل منها أوبجكت. والـ JOptionPane بديل بيطلع نافذة رسالة تسأل المستخدم وتاخد منه نص، وبعدين تعرض له رسالة تانية."]),
  Ex("s", ["Scanner = قراءة من الكيبورد في الكونسول. JOptionPane = نافذة منبثقة تسأل وتاخد الإجابة.",
    "الاتنين بيرجعوا نص لو استخدمت nextLine، ورقم لو استخدمت nextInt."]),
  Ex("d", ["الـ JOptionPane جزء من مكتبة Swing وبيحتاج import javax.swing.JOptionPane، وده مختلف عن import java.util.Scanner.",
    "nextInt() بتقرأ رقم صحيح، و nextLine() بتقرأ السطر كله كنص، ولو خلطت بينهم لازم تاخد بالك من سطر فاضي بيرجع بعد الرقم."]),
  Rc(["Scanner من java.util", "JOptionPane من javax.swing", "showInputDialog للسؤال و showMessageDialog للعرض"]),

  H("أمثلة السلايدات: 3.2 و3.3 و3.4 (Worked Examples)"),
  S(["Example 3.2: Write a program that reads and calculates the sum of an unspecified number of integers; the input 0 signifies the end of the input. Example 3.3: Write a program that sums a series that starts with 0.01 and ends with 1.0, incrementing by 0.01. Example 3.4: Write a program that uses nested for loops to print a multiplication table."],
    ["مثال 3.2: برنامج بيقرأ ويجمع عدد غير محدد من الأرقام الصحيحة، والرقم 0 معناه إن الإدخال خلص. مثال 3.3: برنامج بيجمع سلسلة بتبدأ من 0.01 وتنتهي عند 1.0 وبتزيد 0.01 كل مرة. مثال 3.4: برنامج بيستخدم for متداخلة عشان يطبع جدول ضرب."]),
  Ex("s", ["مثال 3.2 هو الحالة الكلاسيكية لـ while: عدد اللفات مش معروف من الأول، والشرط هو اللي بيوقف الحلقة.",
    "مثال 3.3 لاحظ إن الزيادة 0.01 عشرية، فبتتكتب float أو double، وده اللي بيخلي العد الدقيق صعب."]),
  Ex("d", ["مثال 3.4: الـ for الخارجية للصفوف والداخلية للأعمدة. الناتج شبكة أرقام، وده أهم مثال على الحلقات المتداخلة في الامتحان.",
    "لو شرط الإيقاف بيجي من المدخل نفسه (زي 0)، متقدرش تستخدم for لأنك مش عارف عدد اللفات، وده الفرق العملي بينهم."]),
  Rc(["3.2 = while بعدد لفات غير معروف", "3.3 = جمع كسور بزيادة 0.01", "3.4 = for متداخلة لجدول الضرب"]),

  H("مهمة 2: هرم الأرقام (Pyramid of Numbers)"),
  S(["Task 2: Write a program that prompts the user to enter an integer from 1 to 15 and displays a pyramid. For example, if the input integer is 12, the output is a pyramid of numbers."],
    ["المهمة 2: برنامج بيطلب من المستخدم رقم من 1 لـ15 ويعرض هرم أرقام. لو المستخدم دخل 12، الهرم بيطلع بـ12 صف."]),
  Ex("s", ["الهرم بيتحل بـ for متداخلة: حلقة للصفوف، وحلقة للمسافات قبل الأرقام، وحلقة للأرقام نفسها.",
    "عدد الصفوف = الرقم اللي المستخدم دخله، وكل صف بيزيد رقم عن اللي قبله."]),
  Ex("d", ["الفكرة إنك بتبص على كل صف لوحده: عندك مسافات على الشمال، وبعدين أرقام تنازلية لحد 1، وبعدين أرقام تصاعدية. تلات حلقات جوه حلقة الصفوف.",
    "أشهر غلطة: تنسى تزوّد أو تنقص عداد الحلقة، فتطلع حلقة لا نهائية."]),
  Rc(["مدخل من 1 لـ15", "حلقات متداخلة: صفوف + مسافات + أرقام", "كل صف بيزيد رقم"]),

  H("مهمة 3: الأعداد الأولية (Prime Numbers)"),
  S(["Task 3: Write a program that displays the first 50 prime numbers in five lines, each of which contains 10 numbers. An integer greater than 1 is prime if its only positive divisor is 1 or itself. For example 2, 3, 5 and 7 are prime, but 4, 6, 8 and 9 are not. Solution: for number = 2, 3, 4, 5, ... test whether the number is prime; determine whether a given number is prime."],
    ["المهمة 3: برنامج بيعرض أول 50 عدد أولي في خمس سطور، كل سطر فيه 10 أرقام. والعدد الأكبر من 1 يبقى أولي لو مفيش قاسم موجب ليه غير 1 ونفسه. زي 2 و3 و5 و7 أولية، لكن 4 و6 و8 و9 مش أولية. والحل: تختبر الأرقام 2 و3 و4 و5... واحد واحد وتشوف كل واحد أولي ولا لأ."]),
  Ex("s", ["العدد الأولي لازم يكون أكبر من 1، وميقبلش القسمة غير على 1 ونفسه.",
    "2 هو أصغر عدد أولي، وهو الوحيد الزوجي الأولي."]),
  Ex("d", ["طريقة الاختبار: جرب تقسم على الأرقام من 2 لحد جذر العدد. لو مفيش قاسم، يبقى أولي. وده أسرع بكتير من إنك تجرب لحد العدد نفسه.",
    "الطباعة في خمس سطور: عداد للعدد اللي طلع، وكل 10 أرقام اطبع سطر جديد."]),
  Rc(["أولي = أكبر من 1 وميقبلش القسمة غير على 1 ونفسه", "2 و3 و5 و7 أولية، 4 و6 و8 و9 لأ", "الاختبار لحد جذر العدد"]),

  H("قواعد switch بالتفصيل (Switch Rules)"),
  S(["switch (switch-expression) { case value1: statement(s)1; break; case value2: statement(s)2; break; default: statement(s)-for-default; }. The keyword break is optional, but it should be used at the end of each case in order to terminate the remainder of the switch statement. If the break statement is not present, the next case statement will be executed."],
    ["شكل الـ switch: تعبير في القوس، وبعده case لكل قيمة، وكل case بيخلص بـ break، وفي الآخر default. كلمة break اختيارية في اللغة بس لازم تستخدمها عشان توقف تنفيذ باقي الحالات، ولو مش موجودة الحالة اللي بعدها بتتنفذ."]),
  Ex("s", ["الحالات لازم تكون قيم ثابتة (أرقام أو حروف أو نصوص)، مينفعش شرط زي x > 5.",
    "مينفعش تتكرر نفس القيمة في أكتر من case، و default اختياري وبيتكتب في الآخر."]),
  Ex("d", ["الـ fall through (إن الحالة تكمل للي بعدها) مش دايماً غلط: ممكن تستخدمه عن قصد لو أكتر من حالة ليهم نفس الكود، بس ساعتها بتكتب break مرة واحدة في الآخر.",
    "لو نسيت break في حالة، البرنامج هينفذ الحالة اللي بعدها كمان، وده أشهر خطأ في الـ switch."]),
  Rc(["case + break + default", "الحالات قيم ثابتة بس", "من غير break الحالة اللي بعدها بتتنفذ"]),

  G([
    ["Selection statement", "جملة اختيار زي if و switch", "سيليكشن ستايتمنت"],
    ["fall through", "إن الحالة تكمل للي بعدها في switch", "فول ثرو"],
    ["default", "الحالة الافتراضية لما مفيش case مطابق", "ديفولت"],
    ["Ternary operator", "المعامل الشرطي ? :", "تيرناري أوبريتور"],
    ["Scanner", "كلاس لقراءة مدخلات المستخدم", "سكانر"],
    ["JOptionPane", "كلاس بيعرض نوافذ إدخال ورسائل", "جيه أوبشن بان"],
    ["while", "حلقة بتتكرر طول ما الشرط صح", "وايل"],
    ["do-while", "حلقة بتتنفذ مرة على الأقل قبل اختبار الشرط", "دو وايل"],
    ["for", "حلقة بعدد لفات معروف", "فور"],
    ["break", "بيخرج من الحلقة أو من الـ switch", "بريك"],
    ["continue", "بيتخطى باقي اللفة ويكمل اللي بعدها", "كونتينيو"],
    ["Nested loop", "حلقة جوه حلقة", "نيستد لوب"],
    ["Prime number", "عدد أكبر من 1 ميقبلش القسمة غير على 1 ونفسه", "برايم نمبر"]
  ]),

 ],
 quiz: { pass: 70, questions: [
  Q("حلقة do-while بتعمل إيه؟", ["بتشتغل صفر مرة لو الشرط غلط", "بتنفذ الجسم الأول وبعدين تفحص الشرط", "مبتخلصش أبدًا", "بتفحص الشرط قبل الجسم"], 1, "do-while بتنفذ الجسم مرة قبل ما تفحص الشرط."),
  Q("ليه بنكتب break في آخر كل case في switch؟", ["عشان نوقف البرنامج كله", "عشان نروح للـ case اللي بعده", "عشان ننهي الـ case دي بس", "مش محتاجة"], 2, "من غير break الـ case اللي بعدها بتنفذ كمان."),
  Q("y = (x > 0) ? 1 : -1; بتساوي إيه؟", ["if (x > 0) y = 1; else y = -1;", "y = 1 دايمًا", "y = -1 دايمًا", "حلقة تكرار"], 0, "المعامل ? : هو if/else مختصرة."),
  Q("أنهي حلقة أفضل لما نعرف عدد التكرار؟", ["while", "do-while", "for", "ولا واحدة"], 2, "استخدم for لما تعرف عدد المرات."),
  Q("الـ else بتروح لمين لما مفيش أقواس؟", ["لأول if", "لأقرب if قبلها", "لآخر if في الملف", "لمكان محدد"], 1, "الـ else بتتبع أقرب if في نفس البلوك.")
 ] } });

L.push({ id: 5, title: "المحاضرة 5: الشبكات والاتصالات", video: "none", mine: "assets/intro/l5.mp4", mineVtt: "assets/intro/l5.vtt", minePoster: "assets/intro/l5.jpg", note: NOTE,
 summary: [
  H("الشبكة إيه؟ (Computer Networking)"),
  S(["Computer networking is the process of inter connecting two or more computers so that the users can communicate with each other, share resources, overcome other limitations of stand-alone systems."],
    ["شبكة الكمبيوتر هي عملية ربط جهازين أو أكتر ببعض، عشان المستخدمين يقدروا يتواصلوا مع بعض، ويتشاركوا الموارد، ويتغلبوا على حدود الأجهزة المستقلة (stand-alone)."]),
  Ex("s", ["الشبكة = ربط أجهزة + مشاركة موارد + تواصل.", "الجهاز المستقل (stand-alone) شغال لوحده، ومش بيشارك حاجة."]),
  Ex("d", ["ليه بنعمل شبكة؟ لأن الموارد الغالية زي الطابعة والسيرفر مش منطقي كل واحد يشتريها لوحده.", "الشبكة بتخلي المستخدم في مكان والمورد في مكان تاني، وده اللي بيفتح باب التجارة الإلكترونية والشغل عن بعد."]),
  Rc(["شبكة = ربط + مشاركة + تواصل", "بتحل مشكلة الأجهزة المستقلة"]),

  H("هدف الشبكة (Goal of Networking)"),
  S(["1- Resource sharing: Network enables sharing of expensive resources such as processor, storage space and peripherals like modem, fax, and laser printer.", "2- Sharing of Data files: The network permits concurrent access to the same data file by many users in the network.", "3- Sharing of Software: Any user in a network can load and use the software installed on any of the computer or fileserver in the network.", "4- Communication: via E-mail, voicemail, instant messaging, video conferencing.", "5- Electronic commerce. 6- Implementation of enterprise application systems like ERP."],
    ["1- مشاركة الموارد: الشبكة بتخلي الموارد الغالية زي المعالج ومساحة التخزين والملحقات (مودم، فاكس، طابعة ليزر) مشتركة.", "2- مشاركة ملفات البيانات: الشبكة بتسمح لأكتر من مستخدم يدخلوا على نفس الملف في نفس الوقت.", "3- مشاركة البرامج: أي مستخدم يقدر يشغّل برنامج متثبت على أي جهاز أو file server في الشبكة.", "4- التواصل: إيميل، رسائل صوتية، محادثة فورية، فيديو كونفرنس.", "5- التجارة الإلكترونية. 6- تطبيق أنظمة المؤسسات زي ERP."]),
  Ex("s", ["ستة أهداف: موارد، ملفات، برامج، تواصل، تجارة إلكترونية، أنظمة المؤسسات.", "الأنظمة زي ERP محتاجة شبكة كبنية أساسية، مش اختيار."]),
  Ex("d", ["مشاركة الملفات معناها concurrent access: كذا واحد يقرأ ويعدل نفس الملف، وده اللي بيخلق الحاجة لتنظيم الصلاحيات.", "مشاركة البرامج مختلف عن تثبيت نسخة على كل جهاز: البرنامج في مكان واحد والكل بيستخدمه."]),
  Rc(["موارد، ملفات، برامج", "تواصل وتجارة إلكترونية", "ERP محتاج شبكة"]),

  H("أنواع معمارية الشبكة (Architecture)"),
  S(["Client-Server Architecture: nodes function as servers or clients, where the server manages client behavior.", "Peer-to-Peer Architecture: operates without any central server, allowing each device to act as either a client or a server, known as P2P."],
    ["Client-Server: العُقد بتبقى سيرفرات أو كلاينتس، والسيرفر هو اللي بيدير سلوك الكلاينت.", "Peer-to-Peer: بتشتغل من غير سيرفر مركزي، وكل جهاز يقدر يبقى كلاينت أو سيرفر (P2P)."]),
  Ex("s", ["Client-Server فيها مركز. P2P مفيش مركز، كل الأجهزة متساوية.", "الإنترنت نفسه client-server، لكن تورنت (Torrent) مثال P2P."]),
  Ex("d", ["Client-Server أسهل في الإدارة والأمان، لكن السيرفر لو وقع كل حاجة تقف. P2P أقوى في الاستمرارية لكن أصعب في التحكم.", "في P2P كل جهاز بيقدم ويطلب في نفس الوقت، فمفيش نقطة فشل واحدة."]),
  TB(["المعمارية", "المركز", "الميزة"], [["Client-Server", "سيرفر مركزي", "إدارة وأمان أسهل"], ["Peer-to-Peer", "مفيش", "مفيش نقطة فشل واحدة"]]),
  Rc(["Client-Server = مركز", "P2P = كل جهاز بيكفي نفسه"]),

  H("أجهزة الشبكة (Network Devices)"),
  S(["Router: connects multiple networks and directs data between them. Connects local networks to the internet, determines the best path for data packets, uses IP addresses.", "Switch: connects devices within the same network. Sends data only to the intended device.", "Hub: broadcasts data to all connected devices. Does not filter or manage traffic. Less secure and less efficient than a switch.", "Bridge: connects two network segments, works using MAC addresses.", "Gateway: connects two different networks that use different protocols, translates data between them.", "Access Point: provides wireless connectivity, extends a wired network into Wi-Fi.", "Modem: converts digital data into signals suitable for transmission and vice versa.", "Firewall: monitors and controls network traffic, blocks unauthorized access."],
    ["الراوتر: بيوصل أكتر من شبكة ويوجه البيانات بينهم. بيوصل الشبكات المحلية بالإنترنت، ويحدد أفضل مسار للحزم، وبيستخدم عناوين IP.", "السويتش: بيوصل الأجهزة داخل نفس الشبكة، وبيبعت البيانات للجهاز المقصود بس.", "الهَب: بيبعت البيانات لكل الأجهزة الموصولة. مش بيفلتر ولا بيدير الترافيك، وأقل أمان وكفاءة من السويتش.", "البريدج: بيوصل مقطعين شبكة، وبيشتغل بعناوين MAC.", "الجيت واي: بيوصل شبكتين مختلفتين في البروتوكول، وبيترجم البيانات بينهم.", "الـ Access Point: بيوفر اتصال لاسلكي، وبيحوّل الشبكة السلكية لواي فاي.", "المودم: بيحول البيانات الرقمية لإشارات مناسبة للنقل والعكس.", "الفايروول: بيراقب ويتحكم في ترافيك الشبكة، وبيمنع الدخول غير المصرح بيه."]),
  Ex("s", ["الفرق الأهم في الامتحان: Hub بيبعت للكل، Switch بيبعت للمقصود بس.", "الراوتر بيوصل شبكات ببعض، والسويتش بيوصل أجهزة جوه شبكة واحدة."]),
  Ex("d", ["الراوتر بيشتغل بعناوين IP (منطقية)، والبريدج بيشتغل بعناوين MAC (فيزيكية).", "الجيت واي مهم لما النظامين مختلفين في البروتوكول، لأنه بيترجم بينهم. والفايروول أمن مش توصيل."]),
  TB(["الجهاز", "وظيفته", "بيشتغل بـ"], [["Router", "يوصل شبكات ويوجه الحزم", "IP"], ["Switch", "يوصل أجهزة في شبكة واحدة", "MAC"], ["Hub", "يبعت للكل", "بدون تمييز"], ["Bridge", "يوصل مقطعين", "MAC"], ["Gateway", "يترجم بين بروتوكولات", "بروتوكولات"], ["Modem", "يحول رقمي/تناظري", "إشارات"]]),
  Rc(["Hub للكل، Switch للمقصود", "Router بين الشبكات", "Firewall أمان"]),

  H("أنواع الشبكات حسب المساحة (LAN, MAN, WAN)"),
  S(["LAN is a network system in which computers interconnected in a limited geographical area. The size of LAN is limited to a few kilometers (typically it is 1 km). High transmission capability, low error rate.", "MAN is a network system that covers area of a single city. Usually, MAN connects more than one LANs in a city or town.", "WAN is a network system that covers a large geographical area such as different cities of country or different countries of the world. Most telephone companies are WANs."],
    ["الـ LAN شبكة أجهزتها مربوطة في مساحة جغرافية محدودة، وحجمها محدود بكام كيلومتر (حوالي 1 كم عادة). سرعة نقل عالية ومعدل أخطاء قليل.", "الـ MAN بتغطي مدينة واحدة، وعادة بتربط أكتر من LAN في مدينة.", "الـ WAN بتغطي مساحة كبيرة زي مدن مختلفة في نفس البلد أو بلاد مختلفة. معظم شركات التليفونات شبكات WAN."]),
  Ex("s", ["LAN صغيرة (مبنى أو معمل)، MAN مدينة، WAN بلد أو العالم.", "الإنترنت نفسه أكبر WAN."]),
  Ex("d", ["كل ما المساحة كبرت، السرعة بتقل ومعدل الأخطاء بيزيد، عشان كده LAN أعلى سرعة وأقل أخطاء.", "الشبكة اللي شركة واحدة بتملكها بالكامل اسمها enterprise network."]),
  TB(["النوع", "المساحة", "مثال"], [["LAN", "مبنى أو معمل، حتى 1 كم", "شبكة معمل الكلية"], ["MAN", "مدينة", "ربط فروع في نفس المدينة"], ["WAN", "بلد أو العالم", "الإنترنت، شبكات التليفون"]]),
  Rc(["LAN محلية، MAN مدينة، WAN واسعة", "LAN أسرع وأقل أخطاء"]),

  H("تصنيفات تانية والبروتوكولات (Protocols)"),
  S(["Classification Based on Transmission Medium: Broadcast Network, Point-to-Point Network. Based on Ownership: Private, Public, Hybrid.", "Rules to send and receive data are called protocols. These rules are defined in the network software.", "The TCP breaks message into small packets and each packet carries source and destination addresses and sequence number. The IP is the physical address of the computer on the Net.", "Functions of Communication Protocol: Data Sequencing, Data Routing, Flow Control, Error Control."],
    ["تصنيف حسب وسط النقل: شبكة بث (Broadcast) وشبكة نقطة لنقطة (Point-to-Point). وحسب الملكية: خاصة، عامة، هجينة.", "القواعد اللي بتحكم إرسال واستقبال البيانات اسمها بروتوكولات، وهي معرّفة في سوفتوير الشبكة.", "TCP بتقسم الرسالة لحزم صغيرة، وكل حزمة فيها عنوان المصدر والمقصد ورقم تسلسلي. و IP هو العنوان الفيزيائي للجهاز على الشبكة.", "وظايف البروتوكول: تقسيم البيانات (Sequencing)، التوجيه (Routing)، التحكم في التدفق (Flow Control)، التحكم في الأخطاء (Error Control)."]),
  Ex("s", ["TCP = التقسيم والتأكد من الوصول. IP = العنوان والتوجيه.", "أربع وظايف للبروتوكول: تقسيم، توجيه، تدفق، أخطاء."]),
  Ex("d", ["TCP بتحط رقم تسلسلي في كل حزمة عشان تعيد ترتيبها عند الوصول، ولو حزمة ضاعت تطلبها تاني.", "IP مش بيعرف اسم الجهاز، بيعرف عنوانه الرقمي، وده اللي بيخلي التوجيه ممكن."]),
  TB(["البروتوكول", "وظيفته"], [["TCP", "يقسم الرسالة لحزم ويتأكد من الوصول"], ["IP", "عنوان الجهاز وتوجيه الحزم"], ["HTTP", "كيف تقدم صفحات HTML"], ["HTML", "شكل النص والصور والصوت"], ["SMTP", "إرسال البريد الإلكتروني"], ["FTP", "نقل الملفات"]]),
  Rc(["TCP يقسم ويتابع، IP يعنون ويوجه", "HTTP/HTML/SMTP/FTP خدمات"]),

  H("الإنترنت والإنترانت والإكسترانت"),
  S(["Services available on the Internet: World Wide Web, Electronic Mail, Usenet/News groups, FTP, Telnet, Internet Relay Chat.", "Intranet is a local area network that uses Internet technologies for communication within an organization. It is not accessible for outsiders.", "When an organization allows its intranet resources to be accessed by its business partners, like suppliers and customers, the intranet becomes an extranet.", "A client/server system is a distributed system with a server and one or more clients. The server is a powerful computer, usually a mainframe or a minicomputer. The clients are usually small computers."],
    ["خدمات الإنترنت: الويب، البريد الإلكتروني، مجموعات الأخبار، FTP، Telnet، المحادثة (IRC).", "الإنترانت شبكة محلية بتستخدم تقنيات الإنترنت للتواصل جوه المؤسسة، ومش متاحة للناس من برة.", "لما المؤسسة تسمح لشركائها (موردين وعملاء) يدخلوا على موارد الإنترانت، بتبقى إكسترانت.", "نظام Client/Server هو نظام موزع فيه سيرفر وكلاينت أو أكتر. السيرفر جهاز قوي (mainframe أو mini)، والكلاينتس أجهزة صغيرة."]),
  Ex("s", ["إنترانت = جوه المؤسسة. إكسترانت = جوه + شركاء. إنترنت = للعالم كله.", "الإنترنت مش ملك حد، الإنترانت ملك المؤسسة."]),
  Ex("d", ["الإنترانت محتاج: شبكة، TCP/IP على السيرفرات والكلاينتس، متصفحات، هاردوير وسوفتوير لاستضافة الخدمات.", "النظام الموزع (distributed system) بيربط مواقع كمبيوتر ببعض، وكل موقع اسمه node، وده اللي بيخلي شركة بفروع في العالم تشتغل كشبكة واحدة."]),
  TB(["النوع", "مين يدخل"], [["Internet", "الجميع"], ["Intranet", "المؤسسة بس"], ["Extranet", "المؤسسة والشركاء"]]),
  Rc(["إنترانت داخلي، إكسترانت مع الشركاء", "الإنترنت للجميع", "Client/Server = سيرفر قوي + كلاينتس"]),

  H("أشكال الشبكة (Network Topology)"),
  S(["Network topology is the structure of the communication channels that connect the computers on the network. Each computer on the network is called a node.", "The suitable topology depends on: the type of nodes, the expected performance, the type of wiring used, and the cost.", "Star topology: all computers and devices are connected to a central hub or switch, usually by Unshielded Twisted Pair (UTP) cables.", "Ring topology: devices are connected in a continuous loop. Data passes in one direction, and each node acts as a repeater until the data reaches its destination. There is no central server.", "Bus topology: all devices are connected to one common cable called the bus. There is no central computer, and transmission is bidirectional.", "Hybrid topology: a combination of the topologies above, suited to the need.", "FDDI (Fiber Distributed Data Interface): a ring network that uses fiber optic cable, so it is fast and covers longer distances."],
    ["شكل الشبكة (Topology) هو تركيب قنوات الاتصال اللي بتربط الأجهزة ببعض. كل جهاز في الشبكة اسمه عقدة (node).", "الشكل المناسب بيعتمد على: نوع العُقد، والأداء المتوقع، ونوع الكابلات، والتكلفة.", "شكل النجمة (Star): كل الأجهزة متوصلة بـ hub أو switch مركزي، وغالبا بكابل UTP.", "شكل الحلقة (Ring): الأجهزة متوصلة في حلقة مقفولة، والبيانات بتمشي في اتجاه واحد، وكل عقدة بتعيد الإرسال (repeater) لحد ما توصل لهدفها. مفيش سيرفر مركزي.", "شكل الخط (Bus): كل الأجهزة على كابل واحد اسمه bus. مفيش جهاز مركزي، والإرسال في الاتجاهين.", "الهجين (Hybrid): خليط من الأشكال اللي فوق حسب الحاجة.", "FDDI: شبكة حلقة بكابل فايبر بصري، فبتبقى سريعة وبتغطي مسافات أطول."]),
  Ex("s", ["خمسة أشكال: نجمة، حلقة، خط، هجين، FDDI.", "النجمة ليها مركز. الحلقة والخط مالهمش مركز."]),
  Ex("d", ["النجمة أسهل في الصيانة: لو كابل جهاز اتقطع، الباقي شغال. لكن لو الـ hub وقع، الشبكة كلها تقف.", "الحلقة لو عقدة وقعت، الحلقة كلها ممكن تقف. والخط لو الكابل الرئيسي اتقطع، الشبكة كلها تقف. عشان كده النجمة هي الشائعة."]),
  TB(["الشكل", "المركز", "لو حاجة وقعت"], [["Star", "Hub أو Switch", "جهاز واحد بس يقف"], ["Ring", "مفيش", "الحلقة كلها تتأثر"], ["Bus", "مفيش", "الكابل الرئيسي يوقف الكل"], ["Hybrid", "حسب التركيب", "حسب الجزء"], ["FDDI", "حلقة فايبر", "سريعة ومسافات أطول"]]),
  Rc(["نجمة، حلقة، خط، هجين، FDDI", "النجمة ليها مركز", "الحلقة والخط مالهمش مركز"]),

  H("مكونات الشبكة الأساسية (Basic Network Elements)"),
  S(["Network services: services provided by combinations of hardware and software. Depending on the task, they need data, input/output resources and processing power.", "Transmission media: the pathway that connects each computer to the others. It includes cables and wireless links.", "Network Interface Card (NIC): the device fixed inside the computer that coordinates the data transfer. The communication channel is connected to it, for example Ethernet.", "Protocol: the rules that specify how to establish, maintain and terminate data transfer.", "In 1978 the International Standards Organization proposed the OSI model, which divides network functions into layers."],
    ["خدمات الشبكة: خدمات بتقدمها تركيبات من الهاردوير والسوفتوير، وبتحتاج بيانات وموارد إدخال/إخراج وقدرة معالجة حسب المهمة.", "وسط النقل (Transmission media): المسار اللي بيربط الأجهزة ببعض، سواء كابلات أو لاسلكي.", "كارت الشبكة (NIC): الجهاز المتثبت جوه الكمبيوتر واللي بينظم نقل البيانات، وقناة الاتصال بتتوصل بيه، زي Ethernet.", "البروتوكول (Protocol): قواعد بتحدد إزاي نبدأ الاتصال ونحافظ عليه وننهيه.", "في 1978 منظمة المعايير العالمية اقترحت نموذج OSI اللي بيقسم وظايف الشبكة لطبقات."]),
  Ex("s", ["أربعة عناصر: خدمات، وسط نقل، NIC، بروتوكول.", "من غير NIC الجهاز مش بيتوصل بالشبكة أصلا."]),
  Ex("d", ["الوسط بيحدد السرعة والمسافة: الفايبر أسرع وأبعد من الكابل النحاس، واللاسلكي أسهل لكن أقل استقرار.", "البروتوكول زي اللغة المشتركة: لو الجهازين مش متفقين على نفس البروتوكول، البيانات توصل ومحدش يفهمها."]),
  TB(["العنصر", "وظيفته"], [["Network services", "خدمات الهاردوير والسوفتوير"], ["Transmission media", "الكابلات واللاسلكي"], ["NIC", "ينظم نقل البيانات"], ["Protocol", "قواعد الاتصال"]]),
  Rc(["خدمات + وسط نقل + NIC + بروتوكول", "OSI قسّم الشبكة لطبقات", "NIC جوه الجهاز"]),

  H("خدمات الشبكة (Network Services)"),
  S(["File services: improve the storage and retrieval of data. They include file transfer (moving files quickly regardless of size or distance), file storage and data migration, and file update synchronization.", "Print services: control and manage access to printers and fax. They allow many users to share one printer, print from a different place, and queue simultaneous requests.", "Application services: run software for network clients. They differ from file services because they share processing power, not only data.", "Data communication is the process of sending data electronically from one location to another, and it makes updating and sharing data possible."],
    ["خدمات الملفات (File services): بتحسن تخزين واسترجاع البيانات، وبتشمل نقل الملفات بسرعة مهما كان حجمها أو بعد المسافة، وتخزين الملفات ونقل البيانات، ومزامنة التحديثات.", "خدمات الطباعة (Print services): بتنظم الوصول للطابعات والفاكس، وبتخلي كذا مستخدم يتشاركوا طابعة واحدة، وتطبع من مكان تاني، وترتب الطلبات اللي بتيجي في نفس الوقت.", "خدمات التطبيقات (Application services): بتشغل برامج للكلاينتس. الفرق عنها وبين خدمات الملفات إنها بتشارك قدرة المعالجة، مش البيانات بس.", "الاتصال البياني (Data communication) هو إرسال البيانات إلكترونيا من مكان لمكان، وهو اللي بيخلي تحديث ومشاركة البيانات ممكن."]),
  Ex("s", ["ثلاث خدمات: ملفات، طباعة، تطبيقات.", "خدمات الملفات بتشارك بيانات، خدمات التطبيقات بتشارك معالجة."]),
  Ex("d", ["طابعة واحدة لكذا مستخدم = توفير فلوس، وده أوضح مثال على مشاركة الموارد.", "خدمات التطبيقات زي سيرفر بيشغل برنامج تقيل والكلاينت بيستخدمه من غير ما يثبته."]),
  TB(["الخدمة", "بتشارك إيه"], [["File services", "الملفات والبيانات"], ["Print services", "الطابعات والفاكس"], ["Application services", "قدرة المعالجة"]]),
  Rc(["ملفات، طباعة، تطبيقات", "الملفات = بيانات، التطبيقات = معالجة"]),

  H("أشكال نقل البيانات (Forms of Data Transmission)"),
  S(["Analog data transmission sends data as a continuous waveform. The telephone system is designed for analog transmission, and analog signals are sometimes modulated to represent binary data.", "Digital data transmission is the most used communication system today. Data is sent as discrete values (0 and 1).", "The transmission can be simplex (one direction only), half duplex (both directions but not at the same time), or full duplex (both directions at the same time)."],
    ["النقل التماثلي (Analog): البيانات بتتبعت في موجة متصلة. نظام التليفون مبني على النقل التماثلي، وأحيانا بيتم تعديل الموجة (modulation) عشان تمثل بيانات ثنائية.", "النقل الرقمي (Digital): الأشهر دلوقتي، والبيانات بتتبعت كقيم منفصلة (0 و 1).", "الإرسال ممكن يكون في اتجاه واحد (simplex)، أو في الاتجاهين بس مش في نفس الوقت (half duplex)، أو في الاتجاهين في نفس الوقت (full duplex)."]),
  Ex("s", ["Analog موجة متصلة، Digital أصفار وآحاد.", "اتجاه واحد = simplex، الاتنين بالتبادل = half duplex، الاتنين مع بعض = full duplex."]),
  Ex("d", ["التليفون القديم تماثلي، والإنترنت رقمي. عشان كده المودم كان بيحول بين الاتنين.", "المشي في اتجاه واحد زي الراديو = simplex. جهاز اللاسلكي (walkie talkie) = half duplex. التليفون = full duplex."]),
  TB(["النوع", "الاتجاه"], [["Simplex", "اتجاه واحد بس"], ["Half duplex", "الاتجاهين بالتبادل"], ["Full duplex", "الاتجاهين في نفس الوقت"]]),
  Rc(["Analog = موجة، Digital = 0 و 1", "simplex / half duplex / full duplex"]),

  H("تطبيقات الشبكة والإنترنت (Network Applications)"),
  S(["Network applications include: electronic data interchange, tele-conferencing, cellular telephone, cable television, financial services, marketing and sales, reservation of airlines, trains, theatres and buses, telemedicine, ATM, and internet banking.", "Benefits of a network: effective handling of personal communications, several users accessing the same programs and data at the same time, keeping critical data on shared storage, and sharing costly equipment.", "Computer communication should be safe (the data received is the same as the data sent) and secure (no one else can read it)."],
    ["تطبيقات الشبكة: تبادل البيانات الإلكتروني (EDI)، المؤتمرات عن بعد، التليفون المحمول، تلفزيون الكابل، الخدمات المالية والتسويق والمبيعات، حجز الطيران والقطارات والمسارح والأتوبيسات، الطب عن بعد، ماكينات ATM، والبنوك على الإنترنت.", "فوائد الشبكة: التعامل الفعال مع الاتصالات الشخصية، وكذا مستخدم يدخلوا على نفس البرامج والبيانات في نفس الوقت، وحفظ البيانات المهمة على تخزين مشترك، ومشاركة الأجهزة الغالية.", "الاتصال لازم يكون آمن بمعنيين: البيانات اللي وصلت هي نفس اللي اتبعتت (safe)، ومحدش تاني يقدر يقراها (secure)."]),
  Ex("s", ["تطبيقات: EDI، كونفرنس، ATM، بنوك، حجوزات، طب عن بعد.", "آمن = وصلت زي ما اتبعتت. سيكيور = محدش قراها."]),
  Ex("d", ["حجز الطيران مثال واضح: كذا فرع بيشوف نفس المقاعد في نفس اللحظة، وده مستحيل من غير شبكة.", "Safe و Secure مش نفس الحاجة: ممكن البيانات توصل سليمة لكن أي حد يقدر يقراها، ودي مش سيكيور."]),
  TB(["المصطلح", "معناه"], [["Safe", "البيانات وصلت زي ما اتبعتت"], ["Secure", "محدش غير المخوّل يقدر يقراها"], ["EDI", "تبادل بيانات إلكتروني بين الشركات"]]),
  Rc(["EDI، حجوزات، بنوك، طب عن بعد", "Safe = سليمة، Secure = محمية"])
 ],
 quiz: { pass: 70, questions: [
  Q("الفرق الأساسي بين الـ hub والـ switch إيه؟", ["الـ hub أسرع", "الـ switch بيبعت البيانات للجهاز المقصود بس", "الـ hub بيستخدم عناوين IP", "مفيش فرق"], 1, "الـ hub بيبعت لكل الأجهزة، والـ switch بيبعت للهدف بس."),
  Q("أنهي شبكة بتغطي مدينة واحدة؟", ["LAN", "MAN", "WAN", "PAN"], 1, "الـ MAN بتغطي مدينة وبتوصل أكتر من LAN."),
  Q("الراوتر بيستخدم إيه عشان يوجّه البيانات؟", ["عناوين MAC بس", "عناوين IP", "كلمات السر", "أرقام المنافذ"], 1, "الراوتر بيستخدم عناوين IP عشان يختار أفضل مسار."),
  Q("الإكسترانت (Extranet) إيه؟", ["شبكة عامة للكل", "إنترانت مفتوحة لشركاء العمل", "نوع كابل LAN", "جدار حماية"], 1, "الإكسترانت إنترانت بيقدر الشركاء يدخلوها."),
  Q("الـ TCP بيعمل إيه مع الرسالة الطويلة؟", ["بيبعتاها كتلة واحدة", "بيقسمها لحزم صغيرة", "بيمسحها", "بيضغطها"], 1, "TCP بيقسم الرسالة لحزم فيها عناوين وأرقام ترتيب.")
 ] } });

L.push({ id: 6, title: "المحاضرة 6: حل المشكلات والخوارزميات", video: "none", mine: "assets/intro/l6.mp4", mineVtt: "assets/intro/l6.vtt", minePoster: "assets/intro/l6.jpg", note: NOTE,
 summary: [
  H("حل المشكلات إيه؟ (What Is Problem Solving?)"),
  S(["Problem solving is the process of finding a solution to a problem using logical thinking and organized steps.", "Understand what the problem asks. Identify the available information. Plan a sequence of steps. Apply the solution and check the result."],
    ["حل المشكلات هو إنك توصل لحل باستخدام تفكير منطقي وخطوات منظمة.", "افهم المشكلة عايزة إيه، وحدد المعلومات المتاحة، وخطّط خطوات مرتبة، وطبّق الحل واتأكد من النتيجة."]),
  Ex("s", ["أربع خطوات: افهم، حدد المعلومات، خطط، طبّق واتأكد.", "نفس التفكير المنظم بتاع حل مشكلة في الحياة اليومية هو اللي بنستخدمه في البرمجة."]),
  Ex("d", ["الفرق بين الإنسان والكمبيوتر هنا: الكمبيوتر بينفذ، لكنه مش بيفهم المشكلة لوحده. الفهم والتنظيم شغلك أنت.", "مثال: تحسب تكلفة تلات كتب. نفس الخطوات بالظبط بتتحول لبرنامج بعد كده."]),
  Rc(["حل المشكلات = تفكير منطقي + خطوات", "افهم ← حدد ← خطط ← طبّق"]),

  H("خطوات حل المشكلة (Main Steps)"),
  S(["1. Problem Definition: Understand exactly what must be solved.", "2. Problem Analysis: Identify inputs, processing, and outputs.", "3. Solution Design: Prepare an algorithm or flowchart.", "4. Implementation: Write the program using a programming language.", "5. Testing and Debugging: Check results and correct errors."],
    ["1- تعريف المشكلة: افهم بالظبط المطلوب حلّه.", "2- تحليل المشكلة: حدد المدخلات (inputs) والمعالجة (processing) والمخرجات (outputs).", "3- تصميم الحل: اعمل خوارزمية أو فلو تشارت.", "4- التنفيذ: اكتب البرنامج بلغة برمجة.", "5- الاختبار والتصحيح: اتأكد من النتايج وصحح الأخطاء."]),
  Ex("s", ["خمس خطوات بالترتيب: تعريف، تحليل، تصميم، تنفيذ، اختبار.", "التصميم قبل التنفيذ دايما. مش بتكتب كود قبل ما تعرف الخطوات."]),
  Ex("d", ["لو اختصرت التعريف والتحليل، هتكتب كود صح لكن بيحل مشكلة غلط. وده أغلى نوع أخطاء.", "التصميم ممكن يكون خوارزمية مكتوبة أو فلو تشارت مرسوم، والاتنين قبل الكود."]),
  TB(["الخطوة", "المطلوب فيها"], [["1 تعريف", "إيه المطلوب بالظبط"], ["2 تحليل", "Input و Process و Output"], ["3 تصميم", "خوارزمية أو فلو تشارت"], ["4 تنفيذ", "كتابة الكود"], ["5 اختبار", "تصحيح الأخطاء"]]),
  Rc(["تعريف، تحليل، تصميم، تنفيذ، اختبار", "التصميم قبل الكود"]),

  H("مثال محلول: موجب ولا سالب (Flowchart Example)"),
  S(["Problem: read a number from the user and print whether it is positive or negative.", "Steps: start → read the number N → check N >= 0 → if yes print \"Positive\" → if no print \"Negative\" → end.", "The check is a decision, so it is drawn as a diamond with two exits: Yes and No.", "Pseudocode: START / READ N / IF N >= 0 THEN PRINT \"Positive\" ELSE PRINT \"Negative\" / END IF / END"],
    ["المشكلة: اقرأ رقم من المستخدم واطبع هل هو موجب ولا سالب.", "الخطوات: ابدأ → اقرأ الرقم N → اسأل هل N أكبر من أو يساوي صفر → لو آه اطبع Positive → لو لأ اطبع Negative → انتهي.", "السؤال قرار، فبيترسم معيّن (diamond) وله خرجين: Yes و No.", "الـ Pseudocode: ابدأ / اقرأ N / لو N ≥ 0 اطبع Positive وإلا اطبع Negative / انتهي."]),
  Ex("s", ["القرار في الفلو تشارت دايمًا معيّن، والعمليات مستطيل، والبداية والنهاية بيضاوي.", "الشرط هنا N ≥ 0 عشان الصفر يعتبر موجب في المثال ده."]),
  Ex("d", ["لو غيّرت الشرط لـ N > 0، الصفر هيبقى سالب، وده غلط منطقي مش خطأ في الكود. عشان كده بنكتب الشرط بدقة قبل ما نرسم.", "نفس الخطوات بالظبط بتتكتب بـ pseudocode أو بلغة برمجة، والنتيجة واحدة."]),
  TB(["الرمز", "معناه", "في المثال"], [["بيضاوي", "بداية أو نهاية", "Start / End"], ["متوازي أضلاع", "إدخال أو إخراج", "Read N / Print"], ["مستطيل", "عملية", "حساب أو تعيين"], ["معيّن", "قرار", "N ≥ 0 ؟"]]),
  Rc(["اقرأ N ← اسأل N ≥ 0 ← اطبع موجب أو سالب", "القرار = معيّن بخروجين", "الصفر موجب في المثال"]),

  H("نموذج IPO والتحليل"),
  S(["The IPO model organizes a problem into three basic parts: INPUT (data entered into the program), PROCESS (operations performed on the data), OUTPUT (result produced by the program).", "Example: Average of three numbers. Input: A, B, C. Process: Average = (A + B + C) / 3. Output: Average.", "Ask three questions: What information do we have? What must we do? What result is required?"],
    ["نموذج IPO بيقسم المشكلة لتلات أجزاء: المدخلات (البيانات اللي بتدخل البرنامج)، المعالجة (العمليات على البيانات)، المخرجات (النتيجة اللي البرنامج بيطلعها).", "مثال: متوسط تلات أرقام. المدخلات A و B و C، والمعالجة Average = (A+B+C)/3، والمخرج هو المتوسط.", "اسأل تلات أسئلة: إيه المعلومات اللي عندنا؟ إيه اللي لازم نعمله؟ إيه النتيجة المطلوبة؟"]),
  Ex("s", ["IPO = Input و Process و Output. أي مشكلة برمجية بتتقسم كده.", "قبل ما تكتب سطر كود، اكتب التلاتة دول."]),
  Ex("d", ["لما تحدد الـ IPO صح، الكود بيبقى ترجمة مباشرة. ولو غلطت في الـ Process، النتيجة كلها غلط.", "مثال مستطيل: المدخلات الطول والعرض، المعالجة الضرب، والمخرج المساحة. 8 × 5 = 40."]),
  Rc(["IPO: مدخلات، معالجة، مخرجات", "تلات أسئلة قبل الكود"]),

  H("الخوارزمية (Algorithm)"),
  S(["An algorithm is a finite sequence of clear and ordered steps used to solve a problem.", "Input: accepts zero or more inputs. Output: produces at least one result. Definiteness: every step is clear. Finiteness: finishes after a limited number of steps. Effectiveness: each step is simple and executable.", "Example: 1. Start, 2. Read A and B, 3. Sum = A + B, 4. Display Sum, 5. Stop."],
    ["الخوارزمية سلسلة محدودة من الخطوات الواضحة والمرتبة لحل مشكلة.", "خصائصها: المدخلات (صفر أو أكتر)، المخرجات (نتيجة واحدة على الأقل)، الوضوح (كل خطوة محددة)، الانتهاء (بتخلص بعد عدد محدود من الخطوات)، الفعالية (كل خطوة بسيطة وقابلة للتنفيذ).", "مثال: ابدأ، اقرأ A و B، اجمعهم في Sum، اطبع Sum، توقف."]),
  Ex("s", ["خمس خصائص: Input، Output، Definiteness، Finiteness، Effectiveness.", "Finiteness يعني لازم تخلص، مفيش خوارزمية بتلف للأبد."]),
  Ex("d", ["الوضوح (Definiteness) مهم: خطوة زي \"اعمل حاجة مناسبة\" مش خوارزمية، لأنها مش محددة.", "الفعالية (Effectiveness) معناها إن كل خطوة ممكن تتنفذ فعلا، مش خيالية."]),
  Rc(["خوارزمية = خطوات محدودة وواضحة", "Input، Output، Definiteness، Finiteness، Effectiveness"]),

  H("الـ Pseudocode والفلو تشارت"),
  S(["Pseudocode is a simple, English-like way to describe the steps of an algorithm. START, INPUT A, B, SET Sum = A + B, PRINT Sum, STOP.", "A flowchart is a graphical representation of an algorithm using standard symbols.", "Flowchart symbols: Start/Stop = Oval, Input/Output = Parallelogram, Process = Rectangle, Decision = Diamond, Arrow = flow line."],
    ["الـ Pseudocode طريقة بسيطة شبه الإنجليزي لوصف خطوات الخوارزمية. START، INPUT A و B، SET Sum = A + B، PRINT Sum، STOP.", "الفلو تشارت تمثيل رسومي للخوارزمية برموز قياسية.", "رموز الفلو تشارت: البداية/النهاية = شكل بيضاوي، الإدخال/الإخراج = متوازي أضلاع، العملية = مستطيل، القرار = معيّن (diamond)، السهم = اتجاه التنفيذ."]),
  Ex("s", ["الخوارزمية كلام، الـ Pseudocode كلام شبه كود، والفلو تشارت رسم.", "احفظ الرموز: بيضاوي للبداية، متوازي أضلاع للـ IO، مستطيل للعملية، معيّن للقرار."]),
  Ex("d", ["الفلو تشارت بيساعدك تكتشف خطوة ناقصة أو غلط، لأنك بترسم المسار كله قدامك.", "الـ Pseudocode مش بيتنفذ على الكمبيوتر، هو وسيلة تصميم بس. لكنه أقرب للكود من الكلام العادي."]),
  TB(["الرمز", "الشكل", "الاستخدام"], [["Start / Stop", "بيضاوي", "بداية ونهاية"], ["Input / Output", "متوازي أضلاع", "قراءة أو طباعة"], ["Process", "مستطيل", "عملية حسابية"], ["Decision", "معيّن", "شرط نعم/لا"], ["Arrow", "سهم", "اتجاه التنفيذ"]]),
  Rc(["Pseudocode شبه كود", "الفلو تشارت رسم", "معيّن = قرار"]),

  H("القرار والتكرار (Decisions and Loops)"),
  S(["IF condition THEN statements when condition is true ELSE statements when condition is false END IF", "A loop repeats a group of instructions. FOR i = 1 TO 5 PRINT i END FOR", "Divide and Conquer: break a large problem into smaller problems. Brute Force: try all possible solutions. Top-Down: start with the main problem and divide it. Step-by-Step: solve in a clear, ordered sequence."],
    ["القرار: IF شرط THEN نفّذ لو صح ELSE نفّذ لو غلط.", "الحلقة بتكرر مجموعة تعليمات: FOR i = 1 TO 5 اطبع i.", "أساليب حل المشكلات: التقسيم (Divide and Conquer) بتقسم المشكلة الكبيرة لأصغر، القوة الغاشمة (Brute Force) بتجرب كل الحلول، من فوق لتحت (Top-Down) بتبدأ بالكل وتقسمه، والخطوة بخطوة بتحل بترتيب واضح."]),
  Ex("s", ["القرار = اختيار. الحلقة = تكرار.", "أربع أساليب: تقسيم، قوة غاشمة، من فوق لتحت، خطوة بخطوة."]),
  Ex("d", ["Brute Force مضمونة لو الوقت يسمح، لأنها بتجرب كل حاجة. Divide and Conquer أسرع بكتير في المشاكل الكبيرة.", "في الفلو تشارت، القرار هو المعيّن اللي بيطلع منه فرعين: نعم و لا."]),
  Rc(["IF للقرار، FOR للتكرار", "Divide and Conquer / Brute Force"]),

  H("الاختبار والتصحيح (Testing and Debugging)"),
  S(["Testing helps verify that the program produces the expected result.", "Types of Programming Errors: syntax, runtime, logic.", "After designing the solution, implement it in a programming language."],
    ["الاختبار بيتأكد إن البرنامج بيطلع النتيجة المتوقعة.", "أنواع أخطاء البرمجة: صياغة (syntax)، وقت تشغيل (runtime)، منطق (logic).", "بعد تصميم الحل، بتنفذه بلغة برمجة."]),
  Ex("s", ["اختبار = اتأكد إن النتيجة صح. تصحيح (debugging) = صلّح الغلط.", "التلات أخطاء: syntax (المترجم)، runtime (البرنامج يقع)، logic (نتيجة غلط)."]),
  Ex("d", ["اختبار البرنامج مش رفاهية: ممكن يشتغل من غير أخطاء ويطلع نتيجة غلط، وده أخطر نوع لأنه بيعدي.", "لما تختبر، جرّب حالات عادية وحالات على الحدود زي صفر وسالب وأرقام كبيرة."]),
  Rc(["Testing و Debugging", "syntax، runtime، logic", "اختبر الحالات الحدية"])
 ],
 quiz: { pass: 70, questions: [
  Q("نموذج IPO بيتكون من إيه؟", ["إدخال، معالجة، إخراج", "بداية، نهاية، طباعة", "قراءة، كتابة، حفظ", "if، else، end"], 0, "IPO يعني إدخال ومعالجة وإخراج."),
  Q("أنهي خاصية بتقول إن الخوارزمية لازم تخلص بعد عدد خطوات محدود؟", ["الإدخال", "الإخراج", "الانتهائية (Finiteness)", "الفاعلية"], 2, "الانتهائية معناها إنها بتخلص بعد عدد خطوات محدود."),
  Q("أنهي شكل في الفلو تشارت بنستخدمه للقرار؟", ["الشكل البيضاوي", "المستطيل", "المعيّن", "متوازي الأضلاع"], 2, "القرار بيتاخد شكل معيّن (Diamond)."),
  Q("الـ pseudocode إيه؟", ["لغة برمجة حقيقية", "طريقة شبه الإنجليزي لوصف الخوارزمية", "شكل في الفلو تشارت", "نوع من الأخطاء"], 1, "الـ pseudocode بيوصف الخطوات بشكل بسيط شبه الإنجليزي."),
  Q("أول خطوة في حل المشكلة إيه؟", ["كتابة الكود", "الاختبار", "تحديد المشكلة", "التصحيح"], 2, "الأول لازم تفهم بالظبط المطلوب حلّه.")
 ] } });


  /* 2026-12-11: نفصل محاضرة ٢ لقسمين (أنظمة الأعداد + الجبر البوليني) ونعيد ترقيم الباقي لـ٨ محاضرات */
  (function () {
    var byId = {}; L.forEach(function (x) { byId[x.id] = x; });
    if (!byId[2] || byId[8]) return;
    var groups = [], cur = null;
    byId[2].summary.forEach(function (b) { if (b.t === "h") { cur = []; groups.push(cur); } if (cur) cur.push(b); });
    var A = [], B = [];
    groups.forEach(function (g, i) { (i < 6 ? A : B).push.apply(i < 6 ? A : B, g); });
    var QZ = (byId[2].quiz && byId[2].quiz.questions) || [];
    var l2 = byId[2];
    l2.title = "المحاضرة 2: أنظمة الأعداد (Number Systems)";
    l2.summary = A;
    l2.quiz = { pass: 70, questions: QZ.slice(0, 4).concat([
      Q("الـ 2's complement للرقم 0101 إيه؟", ["1010", "1011", "0101", "1101"], 1, "اقلب البتات تطلع 1010، وزوّد 1 فتبقى 1011."),
      Q("الرقم الثماني 17 بيساوي كام في النظام العشري؟", ["15", "17", "23", "16"], 0, "1×8 + 7 = 15.")
    ]) };
    var l3 = {
      id: 3, title: "المحاضرة 3: الجبر البوليني (Boolean Algebra)",
      video: "none", mine: "", mineVtt: "", minePoster: "", note: NOTE,
      summary: B,
      quiz: { pass: 70, questions: [QZ[4]].concat([
        Q("بوابة NAND بتطلع 1 إمتى؟", ["لما المدخلين الاتنين 1", "لما المدخلين الاتنين 0", "لما أي مدخل يكون 0", "لما المدخلين يختلفوا"], 2, "NAND هي NOT(AND): بتطلع 0 بس لما المدخلين 1."),
        Q("أنهي نظرية بنستخدمها لتبسيط A + A·B؟", ["A·B", "A", "B", "A + B"], 1, "نظرية الامتصاص: A + A·B = A."),
        Q("SOP معناها إيه؟", ["مجموع حاصلات الضرب (Sum of Products)", "نظام الأجزاء", "تسلسل العمليات", "مجموعة الأزواج"], 0, "SOP = Sum of Products، وبتتبني من الصفوف اللي الخرج فيها 1."),
        Q("جدول حقيقة فيه 3 مدخلات فيه كام صف؟", ["6", "8", "9", "16"], 1, "2 أس 3 = 8 احتمالات.")
      ]) }
    };
    var out = [byId[1], l2, l3];
    [3, 4, 5, 6].forEach(function (old) {
      var x = byId[old]; if (!x) return;
      x.id = old + 1;
      x.title = String(x.title).replace(/^المحاضرة\s*\d+\s*:/, "المحاضرة " + (old + 1) + ":");
      out.push(x);
    });
    out.push({
      id: 8, title: "المحاضرة 8: الذكاء الاصطناعي (Artificial Intelligence)",
      video: "none", mine: "", mineVtt: "", minePoster: "", note: NOTE,
      summary: [
        H("المحاضرة لسه بتتكتب (Content Coming)"),
        S(["The written summary of the AI lecture is not here yet. The video below is the full lecture.", "Artificial Intelligence is the field that makes computers do tasks that used to need human thinking, such as learning, understanding language and making decisions."],
          ["المحتوى المكتوب لمحاضرة الذكاء الاصطناعي لسه بيتكتب. الفيديو اللي تحت هو المحاضرة كاملة.", "الذكاء الاصطناعي هو المجال اللي بيخلي الحاسب يعمل مهام كانت محتاجة تفكير إنسان، زي التعلم وفهم اللغة واتخاذ القرار."]),
        Rc(["الفيديو موجود، والمحتوى المكتوب جاي", "AI = تعلم + فهم لغة + قرار"])
      ],
      quiz: { pass: 70, questions: [] }
    });
    out.forEach(function (x) {
      if (x.id >= 2 && x.id <= 8) {
        x.mine = "assets/intro/l" + x.id + ".mp4";
        x.mineVtt = "assets/intro/l" + x.id + ".vtt";
        x.minePoster = "assets/intro/l" + x.id + ".jpg";
        x.soon = false;
        delete x.soonMsg;
      }
    });
    L.length = 0;
    out.forEach(function (x) { L.push(x); });
  })();

window.STUDY.subjects.splice(3, 0, {
  id: "intro", title: "Intro to Computers", ar: "مقدمة في الحاسب",
  active: true, lectures: L
});

  // كورس «العملي — جافا»: ٣ سكاشن عملية، نفس التمبليت (فيديو + ملخص PDF + أسئلة + MCQ)، مفتوح على طول
  var JF = [
    {id:1, t:"العملي — جافا (١): Loops — الحلقات", d:"while · do-while · for · break و continue", f:"l9"},
    {id:2, t:"العملي — جافا (٢): Increment & Decrement", d:"++ و -- · قبل وبعد · أخطاء شائعة", f:"l10"},
    {id:3, t:"العملي — جافا (٣): Arrays — المصفوفات", d:"تعريف · الفهرسة · المرور على العناصر · أمثلة", f:"l11"}
  ].map(function(x){
    return { id:x.id, title:x.t, video:"", mine:"assets/intro/"+x.f+".mp4", mineVtt:"assets/intro/"+x.f+".vtt",
             minePoster:"assets/intro/"+x.f+".jpg", notes:"assets/intro/"+x.f+"_notes.pdf",
             summary:null, quiz:null, prac:true, note:x.d };
  });

window.STUDY.subjects.splice(4, 0, {
  id: "java", title: "Java Practical", ar: "العملي — جافا",
  active: true, lectures: JF
});
})();
