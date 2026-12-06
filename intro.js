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

L.push({ id: 1, title: "المحاضرة 1: الحاسب إيه وأنواعه", video: "none", note: NOTE,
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
L.push({ id: 2, title: "المحاضرة 2: أنظمة الأعداد والجبر البوليني", video: "none", note: NOTE,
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
  Q("How many bits are in one byte?", ["4", "8", "16", "32"], 1, "One byte has 8 bits, so it can hold 256 values."),
  Q("What is the base of the hexadecimal system?", ["2", "8", "10", "16"], 3, "Hexadecimal is base 16, using 0 to 9 and A to F."),
  Q("Convert 23 to binary.", ["10111", "11011", "10011", "11101"], 0, "Divide by 2 and read the remainders bottom to top: 10111."),
  Q("What is 1 + 1 in binary?", ["0", "1", "10", "11"], 2, "1+1 gives sum 0 and carry 1, so the answer is 10."),
  Q("De Morgan: what is (A+B)' equal to?", ["A'+B'", "A'B'", "AB", "A+B"], 1, "Break the bar and change the sign: (A+B)' = A'B'.")
 ] } });

L.push({ id: 3, title: "المحاضرة 3: مقدمة في جافا وأنواع البيانات", video: "none", note: NOTE,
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
  Rc(["== مقارنة، = تخصيص", "! && || ^", "String مش primitive"])
 ],
 quiz: { pass: 70, questions: [
  Q("What does a compiler do?", ["Runs the program line by line", "Translates the whole source code into machine code", "Finds logic errors", "Prints the output"], 1, "A compiler translates all the source code into a machine-code file first."),
  Q("Which method must a Java class have so it can run?", ["start", "run", "main", "print"], 2, "The program starts from the main method."),
  Q("What is the size of an int in Java?", ["8 bits", "16 bits", "32 bits", "64 bits"], 2, "int is 32 bits."),
  Q("What does 5 / 2 give in Java?", ["2.5", "2", "3", "1"], 1, "Both numbers are integers, so the division is integer division and gives 2."),
  Q("Which error does the compiler find?", ["Runtime error", "Logic error", "Syntax error", "None of them"], 2, "Syntax errors are detected by the compiler.")
 ] } });

window.STUDY.subjects.splice(3, 0, {
  id: "intro", title: "Intro to Computers", ar: "مقدمة في الحاسب",
  active: true, lectures: L
});
})();
