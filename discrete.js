// Discrete Mathematics (CS 441 slides, Class1..Class9). Added to the subject list at load time.
(function () {
  var r = String.raw;
  var L = [];
  var NOTE = "النص الإنجليزي في الصناديق الخضرا منقول من سلايدات المحاضرة (ملف Class رقم المحاضرة، سلايدات CS 441 للدكتور Hauskrecht جامعة بيتسبرج) زي ما هو. الرموز اللي ما اتنسختش في الملف اتكتبت تاني. الترجمة والشرح مكتوبين عشانك.";
  function P(a) { return a.map(function (x) { return { t: "p", x: x }; }); }
  function H(x) { return { t: "h", x: x }; }
  function S(en, ar) { return { t: "src", en: en, ar: ar }; }
  function Ex(k, a) { return { t: "ex", k: k, x: P(a) }; }
  function Rc(a) { return { t: "ex", k: "r", x: [{ t: "ul", x: a }] }; }
  function G(rows) { return { t: "gl", rows: rows }; }
  function TB(h, rows) { return { t: "tb", h: h, rows: rows, l: h.map(function (_, i) { return i; }) }; }
  function Q(q, o, a, why) { return { q: q, o: o, a: a, why: why }; }
L.push({ id: 1, title: "Class 1: المنطق والقضايا (Propositional Logic)", video: "", ytfull: ["dOZ6Bam4Bks"], note: NOTE,
 summary: [
  H("المنطق والقضية (Logic and Proposition)"),
  S(["Logic:", "• defines a formal language for representing knowledge and for making logical inferences", "• It helps us to understand how to construct a valid argument", "Propositional logic", "• Definition: A proposition is a statement that is either true or false."],
    ["المنطق (Logic):", "• بيحدد لغة رسمية لتمثيل المعرفة ولعمل استنتاجات منطقية.", "• بيساعدنا نفهم إزاي نبني حجة صحيحة.", "منطق القضايا (Propositional logic)", "• التعريف: القضية (proposition) هي جملة تبقى إما صح (True) أو غلط (False)."]),
  S(["Examples:", "– Pitt is located in the Oakland section of Pittsburgh. (T)", "– 5 + 2 = 8. (F)", "– It is raining today. (either T or F)", "– How are you?  a question is not a proposition", "– x+5=3  since x is not specified, neither true nor false", "– 2 is a prime number. (T)"],
    ["أمثلة:", "– جامعة بيت موجودة في منطقة أوكلاند في بيتسبرج. (صح)", "– 5 + 2 = 8. (غلط)", "– النهارده بتمطر. (يا صح يا غلط)", "– إزيك؟ السؤال مش قضية.", "– x+5=3 لأن x مش محددة، فمش صح ومش غلط.", "– 2 عدد أولي. (صح)"]),
  Ex("s", ["القضية جملة تقدر تقول عنها \"دي صح\" أو \"دي غلط\". الجملة اللي مينفعش تحكم عليها مش قضية.", "يعني: \"2 + 2 = 4\" قضية (صح). \"2 + 2 = 5\" قضية (غلط). \"إيه ده؟\" سؤال، مش قضية. \"x + 5 = 3\" مش قضية لأن x مجهولة."]),
  Ex("d", ["القضية لازم يبقى ليها قيمة صدق واحدة بالظبط. \"النهارده بتمطر\" قضية لأن في الواقع هي يا صح يا غلط، حتى لو إنت متعرفش دلوقتي.", "الأوامر والأسئلة والتعجب مش قضايا. والجمل اللي فيها متغير مش محدد (زي x أو \"هي\") مش قضايا لأن مفيش حاجة محددة نحكم عليها."]),
  Rc(["قضية = جملة صح أو غلط", "السؤال والأمر مش قضايا", "جملة فيها متغير مجهول مش قضية"]),

  H("النفي (Negation)"),
  S(["Definition: Let p be a proposition. The statement It is not the case that p. is another proposition, called the negation of p. The negation of p is denoted by ¬ p and read as not p.", "A truth table displays the relationships between truth values (T or F) of different propositions.", "p  ¬p", "T  F", "F  T"],
    ["التعريف: لو p قضية، فالجملة \"ليس صحيحا أن p\" هي قضية تانية اسمها نفي p (negation). بنرمز لها ¬p وبتتقرأ not p.", "جدول الصدق (truth table) بيعرض العلاقة بين قيم الصدق (T أو F) لقضايا مختلفة.", "p  ¬p", "T  F", "F  T"]),
  Ex("s", ["النفي بيقلب القيمة: لو p صح، يبقى ¬p غلط. ولو p غلط، يبقى ¬p صح.", "مثال: p = \"10 عدد أولي\" (غلط). يبقى ¬p = \"10 مش عدد أولي\" (صح)."]),
  Ex("d", ["عند النفي بنقول \"مش صحيح إن...\" قدام الجملة كلها. مثال: الجملة It is raining today — نفيها يبقى It is not raining today، يعني النهارده مش بتمطر.", "مثال تاني من السلايد: الجملة There are other life forms on other planets — نفيها يبقى It is not the case that there are other life forms on other planets، وده معناه إنه مش صحيح إن فيه كائنات حية على كواكب تانية."]),
  Rc(["¬p عكس قيمة p", "جدول النفي: T تبقى F وF تبقى T"]),

  H("الربط: and و or و xor (Conjunction, Disjunction, Exclusive or)"),
  S(["Conjunction: Let p and q be propositions. The proposition p and q denoted by p ∧ q, is true when both p and q are true and is false otherwise.", "Disjunction: The proposition p or q denoted by p ∨ q, is false when both p and q are false and is true otherwise.", "NB: p ∨ q (the or is used inclusively, i.e., p ∨ q is true when either p or q or both are true).", "Exclusive or: The proposition p exclusive or q denoted by p ⊕ q, is true when exactly one of p and q is true and it is false otherwise."],
    ["العطف (Conjunction): القضية \"p و q\" ورمزها p ∧ q، بتبقى صح لما p و q الاتنين صح، وغلط غير كده.", "الفصل (Disjunction): القضية \"p أو q\" ورمزها p ∨ q، بتبقى غلط لما الاتنين غلط، وصح غير كده.", "ملحوظة: الـ or هنا شاملة (inclusive)، يعني p ∨ q صح لما p أو q أو الاتنين صح.", "الـ XOR (exclusive or): القضية p xor q ورمزها p ⊕ q، بتبقى صح لما واحدة بس بالظبط من p و q صح، وغلط غير كده."]),
  TB(["p", "q", "p ∧ q", "p ∨ q", "p ⊕ q"], [["T", "T", "T", "T", "F"], ["T", "F", "F", "T", "T"], ["F", "T", "F", "T", "T"], ["F", "F", "F", "F", "F"]]),
  Ex("s", ["∧ يعني \"و\": لازم الاتنين صح. ∨ يعني \"أو\": يكفي واحد صح. ⊕ يعني \"واحد بس\": لو الاتنين صح بتبقى غلط.", "ركز في الفرق بين ∨ و ⊕: لما p و q الاتنين T، الـ ∨ بتدي T لكن الـ ⊕ بتدي F."]),
  Ex("d", ["مثال: p = \"2 عدد أولي\" (T)، q = \"6 عدد أولي\" (F). يبقى p ∧ q = F (لأن q غلط)، و p ∨ q = T (لأن p صح)، و p ⊕ q = T (واحدة بس صح).", "لو عدد الصفوف في الجدول: لقضيتين p و q في 4 صفوف. لو في n قضية بسيطة، عدد الصفوف 2^n."]),
  Rc(["∧: كلهم صح", "∨: واحد على الأقل صح", "⊕: واحد بس بالظبط صح"]),

  H("الاستلزام (Implication)"),
  S(["Definition: Let p and q be propositions. The proposition p implies q denoted by p → q is called implication. It is false when p is true and q is false and is true otherwise.", "In p → q, p is called the hypothesis and q is called the conclusion.", "p → q is read in a variety of equivalent ways: if p then q; p only if q; p is sufficient for q; q whenever p"],
    ["التعريف: القضية \"p تستلزم q\" ورمزها p → q بتسمى implication. بتبقى غلط لما p صح و q غلط، وصح في باقي الحالات.", "في p → q، الـ p بتسمى الفرض (hypothesis) و q بتسمى النتيجة (conclusion).", "p → q بتتقرأ بطرق متعددة متكافئة: if p then q (لو p يبقى q)؛ p only if q (p فقط لو q)؛ p is sufficient for q (p كافية لـ q)؛ q whenever p (q كل ما p)."]),
  TB(["p", "q", "p → q"], [["T", "T", "T"], ["T", "F", "F"], ["F", "T", "T"], ["F", "F", "T"]]),
  S(["Examples:", "– if Steelers win the Super Bowl in 2013 then 2 is a prime. (F then T) → T", "– if today is Tuesday then 2 * 3 = 8. (T then F) → F"],
    ["أمثلة:", "– لو فريق Steelers كسب Super Bowl سنة 2013 يبقى 2 عدد أولي. (غلط ثم صح) ← صح", "– لو النهارده تلات يبقى 2 × 3 = 8. (صح ثم غلط) ← غلط"]),
  Ex("s", ["فكر فيها كوعد: \"لو p يحصل، أنا هعمل q\". الوعد بيتكسر بس في حالة واحدة: p حصل و q ماحصلش. وده الصف الوحيد اللي فيه F.", "لو p ماحصلش (غلط)، الوعد ما اتكسرش، فالنتيجة T."]),
  Ex("d", ["الحالة المحيرة: p غلط. بنقول إن p → q صح تلقائيا. مثال: \"لو الشمس بتطلع من الغرب، يبقى 2 + 2 = 5\" صح لأن الفرض غلط.", "الحالة العملية: لو عندك p → q وعايز تعرف قيمتها، اسأل: هل p صح و q غلط؟ لو أيوه يبقى F، غير كده T."]),
  Rc(["p → q غلط في حالة واحدة بس: T ثم F", "p هي الفرض وq هي النتيجة"]),

  H("العكس والمعاكس والمعكوس (Converse, Contrapositive, Inverse)"),
  S(["The converse of p → q is q → p.", "The contrapositive of p → q is ¬q → ¬p", "The inverse of p → q is ¬p → ¬q", "Examples: If it snows, the traffic moves slowly. p: it snows, q: traffic moves slowly.", "The converse: If the traffic moves slowly then it snows.", "The contrapositive: If the traffic does not move slowly then it does not snow.", "The inverse: If it does not snow the traffic moves quickly."],
    ["الـ converse (العكس) لـ p → q هو q → p.", "الـ contrapositive (المعاكس الإيجابي) لـ p → q هو ¬q → ¬p.", "الـ inverse (المعكوس) لـ p → q هو ¬p → ¬q.", "مثال: لو تلجت، المرور بيمشي ببطء. p: تلجت، q: المرور بطيء.", "العكس: لو المرور بطيء يبقى تلجت.", "المعاكس الإيجابي: لو المرور مش بطيء يبقى ما تلجتش.", "المعكوس: لو ما تلجتش المرور بيمشي بسرعة."]),
  Ex("s", ["من p → q بتطلع تلات جمل: العكس q → p، والمعاكس ¬q → ¬p، والمعكوس ¬p → ¬q.", "المهم: المعاكس (contrapositive) له نفس قيمة الصدق بتاعة الجملة الأصلية دايما. أما العكس والمعكوس فلأ."]),
  Ex("d", ["أسهل طريقة تحفظ: المعاكس = اقلب مكان الطرفين واعمل نفي للاتنين. العكس = اقلب بس. المعكوس = نفي بس.", "مثال يوضح ليه العكس مش مكافئ: \"لو الحيوان كلب فهو حيوان\" صح. عكسها \"لو حيوان فهو كلب\" غلط."]),
  Rc(["Contrapositive ≡ الأصلية", "Converse و inverse مش بالضرورة مكافئين للأصلية"]),

  H("الاستلزام الثنائي وبناء جدول الصدق (Biconditional and Truth Tables)"),
  S(["Definition: Let p and q be propositions. The biconditional p ↔ q (read p if and only if q), is true when p and q have the same truth values and is false otherwise.", "Constructing the truth table. Example: Construct a truth table for (p ∨ q) ∧ (¬p ∨ q)", "Simpler if we decompose the sentence to elementary and intermediate propositions", "Rows: all possible combinations of values for elementary propositions: 2^n values"],
    ["التعريف: الـ biconditional p ↔ q (بتتقرأ p لو وبس لو q) بتبقى صح لما p و q ليهم نفس قيمة الصدق، وغلط غير كده.", "بناء جدول الصدق. مثال: ابني جدول صدق لـ (p ∨ q) ∧ (¬p ∨ q)", "الأسهل إننا نقسم الجملة لقضايا بسيطة وقضايا وسيطة.", "الصفوف: كل التركيبات الممكنة لقيم القضايا البسيطة: عددها 2^n."]),
  TB(["p", "q", "¬p", "p ∨ q", "¬p ∨ q", "(p ∨ q) ∧ (¬p ∨ q)"], [["T", "T", "F", "T", "T", "T"], ["T", "F", "F", "T", "F", "F"], ["F", "T", "T", "T", "T", "T"], ["F", "F", "T", "F", "T", "F"]]),
  Ex("s", ["p ↔ q صح لما الاتنين متفقين (الاتنين T أو الاتنين F).", "لعمل جدول: اكتب كل الصفوف الممكنة للقضايا البسيطة، وبعدين اعمل عمود لكل جزء صغير، وآخر عمود للجملة الكاملة."]),
  Ex("d", ["الجدول اللي فوق: العمود الأخير طلع زي q بالظبط (T F T F? لاحظ: الصف 1 T، الصف 2 F، الصف 3 T، الصف 4 F). يعني (p ∨ q) ∧ (¬p ∨ q) ≡ q.", "نصيحة: ابدأ بالأعمدة الصغيرة (¬p) وبعدين الأقواس وبعدين الجملة الكاملة. وخلي بالك من ترتيب الصفوف T T، T F، F T، F F."]),
  Rc(["↔ صح لما القيمتين متفقتين", "عدد الصفوف = 2^n", "جزّء الجملة لأعمدة صغيرة"]),

  H("Glossary (قاموس المصطلحات)"),
  G([["Logic", "المنطق", "لوجيك"], ["Proposition", "قضية", "بروبوزيشن"], ["Truth value", "قيمة الصدق", "ترووث فاليو"], ["Truth table", "جدول الصدق", "ترووث تيبل"], ["Negation (¬)", "النفي", "نيجيشن"], ["Conjunction (∧)", "العطف (و)", "كونجانكشن"], ["Disjunction (∨)", "الفصل (أو)", "ديسجانكشن"], ["Exclusive or (⊕)", "أو الحصرية", "إكسكلوسيف أور"], ["Implication (→)", "الاستلزام", "إمبليكيشن"], ["Hypothesis", "الفرض", "هايبوثيسيس"], ["Conclusion", "النتيجة", "كونكلوجن"], ["Converse", "العكس", "كونفرس"], ["Contrapositive", "المعاكس الإيجابي", "كونتراپوزتيف"], ["Inverse", "المعكوس", "إنفرس"], ["Biconditional (↔)", "الاستلزام الثنائي", "بايكونديشنال"], ["Compound proposition", "قضية مركبة", "كومباوند بروبوزيشن"]])
 ],
 quiz: { pass: 70, questions: [
  Q("Which one is a proposition?", ["How are you?", "x + 5 = 3", "5 + 2 = 8", "Close the door."], 2, "A proposition is true or false. 5 + 2 = 8 is false, so it is a proposition."),
  Q(r`p is true and q is false. What is $p\wedge q$?`, ["True", "False", "It depends", "Not defined"], 1, "A conjunction is true only when both parts are true."),
  Q(r`p is true and q is true. What is $p\oplus q$ (exclusive or)?`, ["True", "False", "It depends", "Not defined"], 1, "Exclusive or is true when exactly one of p and q is true."),
  Q(r`When is $p\rightarrow q$ false?`, ["p is false and q is true", "p is true and q is false", "p and q are both false", "p and q are both true"], 1, "An implication is false only when p is true and q is false."),
  Q(r`Which statement is the contrapositive of $p\rightarrow q$?`, [r`$q\rightarrow p$`, r`$\neg p\rightarrow\neg q$`, r`$\neg q\rightarrow\neg p$`, r`$\neg p\rightarrow q$`], 2, "The contrapositive reverses the order and negates both parts.")
 ] } });
L.push({ id: 2, title: "Class 2: قوانين التكافؤ وتمثيل الصدق في الكمبيوتر (Propositional Logic)", video: "assets/videos/disc-l2.mp4", ytfull: ["-BxvBFJaN6E", "xCDQHgDQEUk", "MipjqNYp3T4"], note: NOTE,
 summary: [
  H("مراجعة سريعة وحساب قيمة قضية مركبة"),
  S(["Let p: 2 is a prime ….. T", "q: 6 is a prime ….. F", "Determine the truth value of the following statements:", "¬ p: F", "p ∧ q: F", "p ∧ ¬q: T", "p ∨ q: T", "p ⊕ q: T", "p → q: F", "q → p: T"],
    ["نفترض p: 2 عدد أولي ← T", "q: 6 عدد أولي ← F", "احسب قيمة القضايا اللي جاية:", "¬p: F", "p ∧ q: F", "p ∧ ¬q: T", "p ∨ q: T", "p ⊕ q: T", "p → q: F", "q → p: T"]),
  Ex("s", ["لما p = T و q = F: النفي بتاع p بيبقى F، والـ and بتطلع F لأن واحدة غلط، والـ or بتطلع T لأن واحدة صح، والـ implication p → q بتطلع F لأن p صح و q غلط.", "خد بالك من p ∧ ¬q: q غلط، فـ ¬q صح، والاتنين مع بعض (p صح و ¬q صح) يبقى T."]),
  Ex("d", ["q → p بتطلع T، مع إن p → q كانت F. السبب إن ترتيب الطرفين بيفرق في الاستلزام: هنا الفرض (q) غلط، والفرض الغلط بيخلي الاستلزام صح تلقائيا.", "ده أوضح مثال على إن p → q مش زي q → p."]),
  Rc(["عوّض بقيم p و q وطبّق تعريف كل رابطة", "p → q مش زي q → p"]),

  H("تمثيل True و False في الكمبيوتر (Bits and Bitwise Operations)"),
  S(["We need to encode two values True and False:", "Computers represents data and programs using 0s and 1s", "A bit is sufficient to represent two possible values: 0 (False) or 1(True)", "A variable that takes on values 0 or 1 is called a Boolean variable.", "Definition: A bit string is a sequence of zero or more bits. The length of this string is the number of bits in the string.", "Examples:", "1011 0011 ∨ 0110 1010 = 1111 1011", "1011 0011 ∧ 0110 1010 = 0010 0010", "1011 0011 ⊕ 0110 1010 = 1101 1001"],
    ["محتاجين نمثل قيمتين: صح وغلط.", "الكمبيوتر بيمثل البيانات والبرامج بـ 0 و 1.", "بت واحد (bit) كفاية لتمثيل قيمتين: 0 (غلط) أو 1 (صح).", "المتغير اللي بياخد 0 أو 1 اسمه متغير بولياني (Boolean variable).", "التعريف: سلسلة البتات (bit string) هي سلسلة من صفر بت أو أكتر. طول السلسلة = عدد البتات فيها.", "أمثلة:", "1011 0011 ∨ 0110 1010 = 1111 1011", "1011 0011 ∧ 0110 1010 = 0010 0010", "1011 0011 ⊕ 0110 1010 = 1101 1001"]),
  TB(["p", "q", "p ∨ q", "p ∧ q"], [["1", "1", "1", "1"], ["1", "0", "1", "0"], ["0", "1", "1", "0"], ["0", "0", "0", "0"]]),
  Ex("s", ["الـ OR في الكمبيوتر (bitwise or) بتحط 1 لو أي بت من الاتنين 1. والـ AND بتحط 1 بس لو الاتنين 1. والـ XOR بتحط 1 لو البتات مختلفة.", "شوف المثال: 1011 0011 مع 0110 1010، أول بت: 1 و 0 ← OR بتدي 1، AND بتدي 0، XOR بتدي 1."]),
  Ex("d", ["دي نفس جداول الصدق بالظبط، بس T بقت 1 و F بقت 0. يعني منطق القضايا هو أساس الدواير المنطقية (logic circuits) في المعالجات.", "الـ XOR مهم جدا في الكمبيوتر: بيستخدم في الجمع (adder) وفي التشفير."]),
  Rc(["bit = 0 أو 1", "OR = لو أي واحد 1، AND = لو الاتنين 1، XOR = لو مختلفين", "المتغير اللي بياخد 0/1 اسمه Boolean"]),

  H("تطبيقات منطق القضايا (Translation and Inference)"),
  S(["If you are older than 13 or you are with your parents then you can attend a PG-13 movie.", "Atomic (elementary) propositions:", "A = you are older than 13", "B = you are with your parents", "C = you can attend a PG-13 movie", "Translation: (A ∨ B) → C", "General rule for translation: Look for patterns corresponding to logical connectives in the sentence and use them to define elementary propositions.", "You can have free coffee if you are senior citizen and it is a Tuesday", "Step 3 rewrite the sentence in propositional logic: (b ∧ c) → a"],
    ["مثال: لو إنت أكبر من 13 سنة أو إنت مع والديك، يبقى تقدر تدخل فيلم PG-13.", "القضايا البسيطة:", "A = إنت أكبر من 13 سنة", "B = إنت مع والديك", "C = تقدر تدخل فيلم PG-13", "الترجمة: (A ∨ B) → C", "القاعدة العامة للترجمة: دوّر على الأنماط اللي بتقابل الروابط المنطقية، واستخدمها لتحديد القضايا البسيطة.", "مثال: تقدر تاخد قهوة مجانية لو إنت مسن وفوق كده يوم الثلاثاء.", "الخطوة 3: أعد كتابة الجملة بمنطق القضايا: (b ∧ c) → a"]),
  S(["Assume two elementary statements: p: you drive over 65 mph ; q: you get a speeding ticket", "you do not drive over 65 mph. (¬p)", "you drive over 65 mph, but you don't get a speeding ticket. (p ∧ ¬q)", "you will get a speeding ticket if you drive over 65 mph. (p → q)", "if you do not drive over 65 mph then you will not get a speeding ticket. (¬p → ¬q)", "driving over 65 mph is sufficient for getting a speeding ticket. (p → q)"],
    ["نفترض قضيتين: p: إنت بتسوق أسرع من 65 ميل/ساعة ؛ q: هتاخد مخالفة سرعة.", "إنت مش بتسوق أسرع من 65. (¬p)", "إنت بتسوق أسرع من 65، بس مش هتاخد مخالفة. (p ∧ ¬q)", "هتاخد مخالفة لو سقت أسرع من 65. (p → q)", "لو مش سقت أسرع من 65 يبقى مش هتاخد مخالفة. (¬p → ¬q)", "السواقة أسرع من 65 كافية إنك تاخد مخالفة. (p → q)"]),
  Ex("s", ["الترجمة مش صعبة: كل رابطة في الكلام ليها رمز. \"و\" = ∧، \"أو\" = ∨، \"لو ... يبقى\" = →، \"مش\" = ¬.", "خد بالك من but و sufficient for لأنهم مش واضحين زي if/then: but معناها and، و sufficient for معناها إن الحاجة الأولى هي الفرض."]),
  Ex("d", ["مثال inference: عندنا (A ∨ B) → C، وعندنا A (إنت أكبر من 13). نستنتج إن C صح، لأن A لوحدها كفاية عشان الجزء الأول من الشرط يتحقق.", "التطبيقات دي مستخدمة في الذكاء الاصطناعي: الأنظمة الخبيرة (expert systems) زي MYCIN اللي بيشخص العدوى البكتيرية بقواعد منطقية، وأدوات إثبات النظريات (theorem provers)."]),
  Rc(["(A ∨ B) → C هي ترجمة \"لو A أو B يبقى C\"", "but = and", "لو عندك A و (A ∨ B) → C يبقى C صح"]),

  H("التوتولوجي والتناقض (Tautology and Contradiction)"),
  S(["A compound proposition that is always true for all possible truth values of the propositions is called a tautology.", "A compound proposition that is always false is called a contradiction.", "A proposition that is neither a tautology nor contradiction is called a contingency.", "Example: p ∨ ¬p is a tautology.", "Example: p ∧ ¬p is a contradiction."],
    ["القضية المركبة اللي بتبقى صح دايما لكل القيم الممكنة اسمها tautology (حشو صحيح).", "القضية المركبة اللي بتبقى غلط دايما اسمها contradiction (تناقض).", "القضية اللي مش tautology ومش contradiction اسمها contingency.", "مثال: p ∨ ¬p هي tautology.", "مثال: p ∧ ¬p هي contradiction."]),
  TB(["p", "¬p", "p ∨ ¬p", "p ∧ ¬p"], [["T", "F", "T", "F"], ["F", "T", "T", "F"]]),
  Ex("s", ["p ∨ ¬p صح دايما: لو p صح يبقى الجملة صح، ولو p غلط يبقى ¬p صح والجملة برضه صح.", "p ∧ ¬p غلط دايما: مستحيل p تبقى صح وغلط في نفس الوقت."]),
  Ex("d", ["الـ tautology أهم فكرة في الإثبات: لما نقول إن قضيتين متكافئين، معناها إن p ↔ q عبارة عن tautology.", "الـ contingency هي الحالة العادية: قيمة الجملة بتعتمد على قيم p و q."]),
  Rc(["tautology = صح دايما", "contradiction = غلط دايما", "contingency = بتعتمد على القيم"]),

  H("التكافؤ المنطقي وقوانين دي مورجان (Logical Equivalence)"),
  S(["Definition: The propositions p and q are called logically equivalent if p ↔ q is a tautology (alternately, if they have the same truth table). The notation p <=> q denotes p and q are logically equivalent.", "DeMorgan's Laws:", "1) ¬( p ∨ q ) <=> ¬p ∧ ¬q", "2) ¬( p ∧ q ) <=> ¬p ∨ ¬q", "Example: Negate The summer in Mexico is cold and sunny with DeMorgan's Laws", "Solution: The summer in Mexico is not cold or not sunny."],
    ["التعريف: p و q متكافئين منطقيا لو p ↔ q عبارة عن tautology (أو لو ليهم نفس جدول الصدق). الرمز p <=> q معناه إن p و q متكافئين.", "قوانين دي مورجان:", "1) ¬(p ∨ q) <=> ¬p ∧ ¬q", "2) ¬(p ∧ q) <=> ¬p ∨ ¬q", "مثال: انفي جملة \"الصيف في المكسيك بارد ومشمس\" بقوانين دي مورجان.", "الحل: \"الصيف في المكسيك مش بارد أو مش مشمس.\""]),
  Ex("s", ["دي مورجان بتقول: لما تنفي \"أو\"، بتقلبها \"و\" وتنفي كل جزء. ولما تنفي \"و\"، بتقلبها \"أو\" وتنفي كل جزء.", "المثال: \"بارد ومشمس\" نفيها \"مش بارد أو مش مشمس\" (مش \"مش بارد ومش مشمس\")."]),
  Ex("d", ["فكر فيها كده: عشان الجملة \"p أو q\" تبقى غلط، لازم الاتنين يبقوا غلط، يعني ¬p ∧ ¬q.", "التكافؤ مهم في الإثبات لأننا بنستبدل جزء من الجملة بجزء مكافئ ليه وبنكمل، زي ما بنعمل في الجبر بالظبط."]),
  Rc(["¬(p ∨ q) = ¬p ∧ ¬q", "¬(p ∧ q) = ¬p ∨ ¬q", "النفي بيقلب الرابطة"]),

  H("أهم قوانين التكافؤ (Important Logical Equivalences)"),
  S(["Identity: p ∧ T <=> p ; p ∨ F <=> p", "Domination: p ∨ T <=> T ; p ∧ F <=> F", "Idempotent: p ∨ p <=> p ; p ∧ p <=> p", "Double negation: ¬(¬p) <=> p", "Commutative: p ∨ q <=> q ∨ p ; p ∧ q <=> q ∧ p", "Associative: (p ∨ q) ∨ r <=> p ∨ (q ∨ r)", "Distributive: p ∨ (q ∧ r) <=> (p ∨ q) ∧ (p ∨ r)", "De Morgan: ¬( p ∨ q ) <=> ¬p ∧ ¬q", "Other useful: p ∨ ¬p <=> T ; p ∧ ¬p <=> F ; p → q <=> (¬p ∨ q)"],
    ["المحايدة (Identity): p ∧ T = p ؛ p ∨ F = p", "السيطرة (Domination): p ∨ T = T ؛ p ∧ F = F", "التكرار (Idempotent): p ∨ p = p ؛ p ∧ p = p", "النفي المزدوج: ¬(¬p) = p", "الإبدال (Commutative): p ∨ q = q ∨ p ؛ p ∧ q = q ∧ p", "التجميع (Associative): (p ∨ q) ∨ r = p ∨ (q ∨ r)", "التوزيع (Distributive): p ∨ (q ∧ r) = (p ∨ q) ∧ (p ∨ r)", "دي مورجان: ¬(p ∨ q) = ¬p ∧ ¬q", "قوانين مفيدة: p ∨ ¬p = T ؛ p ∧ ¬p = F ؛ p → q = (¬p ∨ q)"]),
  Ex("s", ["القوانين دي شبه قوانين الجبر: جمع وضرب وطرح. بدل ما تعمل جدول صدق طويل، تستخدمهم تحول الجملة لحد ما توصل لنتيجة.", "أهم قانون فيهم عمليا: p → q = ¬p ∨ q. ده اللي بيحول أي implication لـ or ونفي."]),
  Ex("d", ["مثال توزيع: p ∨ (q ∧ r) = (p ∨ q) ∧ (p ∨ r). بره زي جوه الجبر: a × (b + c) = a×b + a×c، بس هنا ∨ و ∧.", "قانون p → q = ¬p ∨ q هو اللي بيخلي كل الإثباتات بالاستلزام ممكنة، لأنه بيحول الاستلزام لصيغة أسهل في التحويل."]),
  Rc(["p → q = ¬p ∨ q", "¬(¬p) = p", "القوانين بتوفر عليك جدول الصدق"]),

  H("إثبات باستخدام قوانين التكافؤ"),
  S(["Example: Show (p ∧ q) → p is a tautology.", "Proof: (we must show (p ∧ q) → p <=> T)", "(p ∧ q) → p <=> ¬(p ∧ q) ∨ p     Useful", "<=> [¬p ∨ ¬q] ∨ p     DeMorgan", "<=> [¬q ∨ ¬p] ∨ p     Commutative", "<=> ¬q ∨ [ ¬p ∨ p ]     Associative", "<=> ¬q ∨ [ T ]     Useful", "<=> T     Domination"],
    ["مثال: أثبت إن (p ∧ q) → p هي tautology.", "الإثبات: (لازم نورّي إن (p ∧ q) → p = T)", "(p ∧ q) → p = ¬(p ∧ q) ∨ p     (قانون مفيد)", "= [¬p ∨ ¬q] ∨ p     (دي مورجان)", "= [¬q ∨ ¬p] ∨ p     (إبدال)", "= ¬q ∨ [¬p ∨ p]     (تجميع)", "= ¬q ∨ [T]     (قانون مفيد)", "= T     (سيطرة)"]),
  Ex("s", ["الإثبات ده مجرد سلسلة تحويلات: كل سطر بنستبدل جزء بقانون مكافئ، لحد ما نوصل لـ T.", "الخطوة المهمة هي ¬p ∨ p = T، لأن أي حاجة أو نفيها صح دايما."]),
  Ex("d", ["بديل: تعمل جدول صدق لـ (p ∧ q) → p وتلاقيه T في كل الصفوف الأربعة. الطريقتين صح، بس التحويل بقوانين التكافؤ أسرع لو الجملة كبيرة.", "السلايد بتثبت كمان (p → q) <=> (¬q → ¬p) بنفس الطريقة: حوّل الاتنين لـ ¬p ∨ q."]),
  Rc(["الإثبات = تحويلات بقوانين لحد T", "أو جدول صدق", "(p ∧ q) → p هي tautology"]),

  H("Glossary (قاموس المصطلحات)"),
  G([["Boolean variable", "متغير بولياني", "بوليان ڤاريابل"], ["Bit string", "سلسلة بتات", "بت سترينج"], ["Bitwise operation", "عملية على البتات", "بتوايز أوبريشن"], ["Inference", "الاستنتاج", "إنفيرنس"], ["Expert system", "نظام خبير", "إكسبرت سيستم"], ["Tautology", "حشو صحيح (صح دايما)", "توتولوجي"], ["Contradiction", "تناقض (غلط دايما)", "كونتراديكشن"], ["Contingency", "قضية احتمالية", "كونتينجنسي"], ["Logical equivalence", "التكافؤ المنطقي", "لوجيكال إيكويڤالنس"], ["DeMorgan's Laws", "قوانين دي مورجان", "دي مورجان لوز"], ["Identity law", "قانون المحايد", "أيدنتيتي لو"], ["Domination law", "قانون السيطرة", "دومينيشن لو"], ["Distributive law", "قانون التوزيع", "ديستريبيوتيف لو"]])
 ],
 quiz: { pass: 70, questions: [
  Q("What does 1 (True) mean in a Boolean variable?", ["False", "True", "Unknown", "Not a value"], 1, "In computer representation, 1 means True and 0 means False."),
  Q(r`What is $1010 \vee 0101$ (bitwise or)?`, ["0000", "1010", "1111", "0101"], 2, "Bitwise or gives 1 when at least one bit is 1."),
  Q(r`What is $1010 \oplus 0101$ (bitwise exclusive or)?`, ["0000", "1010", "1111", "0101"], 2, "The bits are different in every position, so the result is 1111."),
  Q("A proposition that is always false is called:", ["A tautology", "A contradiction", "A contingency", "A proposition"], 1, "A contradiction is false for all truth values."),
  Q(r`Which one is DeMorgan's law?`, [r`$\neg(p\vee q) \equiv \neg p \wedge \neg q$`, r`$\neg(p\vee q) \equiv \neg p \vee \neg q$`, r`$p\rightarrow q \equiv q\rightarrow p$`, r`$\neg(\neg p) \equiv \neg p$`], 0, "DeMorgan: the negation of or becomes and with both parts negated.")
 ] } });
L.push({ id: 3, title: "Class 3: منطق المحمولات (Predicate Logic)", video: "assets/videos/disc-l3.mp4", ytfull: ["nYtOiEtcYIs"], note: NOTE,
 summary: [
  H("ليه منطق القضايا مش كفاية؟ (Limitations of Propositional Logic)"),
  S(["Propositional logic: the world is described in terms of elementary propositions and their logical combinations", "Elementary statements typically refer to objects, their properties and relations. But these are not explicitly represented in the propositional logic", "Example: John is a UPitt student.  John = object, a Upitt student = a property", "Objects and properties are hidden in the statement, it is not possible to reason about them", "(1) Statements that must be repeated for many objects must be exhaustively enumerated", "Solution: make statements with variables — If x is a CS Upitt graduate then x has passed cs441", "(2) Statements that define the property of the group of objects: All new cars must be registered. Some of the CS graduates graduate with honors.", "Solution: make statements with quantifiers"],
    ["منطق القضايا بيوصف العالم بقضايا بسيطة وتركيباتها المنطقية.", "القضايا البسيطة عادة بتشير لأشياء وخصائصها وعلاقاتها، بس ده مش ممثل بشكل صريح في منطق القضايا.", "مثال: \"جون طالب في جامعة بيت\". جون = شيء (object)، وطالب في بيت = خاصية (property).", "الأشياء والخصائص مخفية جوه الجملة، فمش ممكن نستنتج عنها.", "(1) الجمل اللي لازم تتكرر لأشياء كتير لازم تتكتب كلها واحدة واحدة.", "الحل: نكتب الجمل بمتغيرات — لو x متخرج من قسم الحاسب في بيت يبقى x عدّى cs441.", "(2) الجمل اللي بتحدد خاصية لمجموعة أشياء: كل العربيات الجديدة لازم تتسجل. بعض خريجي الحاسب بيتخرجوا بمرتبة شرف.", "الحل: نكتب الجمل بمكممات (quantifiers)."]),
  Ex("s", ["المشكلة إن منطق القضايا بيعامل الجملة كوحدة واحدة، زي \"جون طالب\". مش عارف إن جون ده شيء وإن \"طالب\" خاصية، فمش قادر يستنتج أي حاجة عن جون.", "ومش عارف يقول \"كل الطلبة\" أو \"بعض الطلبة\" من غير ما يكتب جملة لكل طالب بالاسم."]),
  Ex("d", ["التكرار مشكلة حقيقية: لو عندك 500 طالب، هتكتب 500 جملة. الحل: x متغير بدل الاسم، فيبقى عندك جملة واحدة.", "المجموعات (all / some) هي المشكلة التانية، وحلها المكممات: ∀ معناها \"لكل\"، و ∃ معناها \"يوجد\"."]),
  Rc(["منطق القضايا بيخفي الأشياء والخصائص", "الحل: متغيرات ومكممات"]),

  H("مكونات منطق المحمولات (Building Blocks)"),
  S(["Predicate logic remedies the limitations of the propositional logic: explicitly models objects and their properties, allows to make statements with variables and quantify them", "Constant – models a specific object. Examples: John, France, \"7\"", "Variable – represents object of specific type (defined by the universe of discourse). Examples: x, y (universe of discourse can be people, students, numbers)", "Predicate – over one, two or many variables or constants. Represents properties or relations among objects. Examples: Red(car23), student(x), married(John,Ann)"],
    ["منطق المحمولات بيعالج قصور منطق القضايا: بيمثل الأشياء وخصائصها بشكل صريح، وبيسمح بجمل فيها متغيرات وبتكميم.", "الثابت (Constant): بيمثل شيء محدد. أمثلة: John، France، \"7\".", "المتغير (Variable): بيمثل شيء من نوع معين (بيحدده عالم الخطاب universe of discourse). أمثلة: x، y (عالم الخطاب ممكن يكون ناس أو طلبة أو أرقام).", "المحمول (Predicate): على متغير واحد أو اتنين أو أكتر، أو على ثوابت. بيمثل خصائص أو علاقات بين الأشياء. أمثلة: Red(car23)، student(x)، married(John,Ann)."]),
  Ex("s", ["الثابت زي الاسم: \"جون\". المتغير زي الحرف x اللي ممكن يبقى أي حد. المحمول زي \"طالب(x)\" — دالة بترجع صح أو غلط حسب اللي بتحطه فيها.", "المحمول ممكن ياخد أكتر من متغير: Older(John, Peter) معناها جون أكبر من بيتر."]),
  Ex("d", ["عالم الخطاب مهم جدا: student(x) معناها حاجة مختلفة لو x من الناس أو من الأرقام. لازم نحدد العالم قبل ما نحكم على الجملة.", "المحمولات بتدينا قوة تعبير أكتر من القضايا: بنقدر نكتب علاقات بين الأشياء، مش بس جمل جاهزة."]),
  Rc(["Constant = شيء محدد", "Variable = شيء من نوع", "Predicate = خاصية أو علاقة بترجع صح/غلط"]),

  H("المحمولات (Predicates)"),
  S(["A predicate P(x) assigns a value true or false to each x depending on whether the property holds or not for x.", "Assume Student(x) where the universe of discourse are people: Student(John) …. T, Student(Ann) …. T, Student(Jane) ….. F", "Assume a predicate P(x) that represents the statement: x is a prime number", "P(2) T ; P(3) T ; P(4) F ; P(5) T ; P(6) F ; P(7) T", "All statements P(2), P(3), P(4), P(5), P(6), P(7) are propositions. Is P(x) a proposition? No. Many possible substitutions are possible.", "Older(John, Peter) denotes ‘John is older than Peter’ — this is a proposition because it is either true or false", "Let Q(x,y) denote ‘x+5 > y’: Q(3,7) T ; Q(1,6) F ; Q(2,2) T ; Is Q(3,y) a proposition? No!"],
    ["المحمول P(x) بيدي قيمة صح أو غلط لكل x حسب ما الخاصية بتنطبق عليه ولا لأ.", "نفترض Student(x) وعالم الخطاب ناس: Student(John) ← T، Student(Ann) ← T، Student(Jane) ← F.", "نفترض محمول P(x) معناه: x عدد أولي.", "P(2) T ؛ P(3) T ؛ P(4) F ؛ P(5) T ؛ P(6) F ؛ P(7) T.", "كل الجمل P(2)، P(3)، P(4)... قضايا. لكن هل P(x) قضية؟ لأ، لأن في بدائل كتير ممكنة.", "Older(John, Peter) معناها \"جون أكبر من بيتر\" — دي قضية لأنها يا صح يا غلط.", "لو Q(x,y) معناها \"x+5 > y\": Q(3,7) T ؛ Q(1,6) F ؛ Q(2,2) T ؛ لكن Q(3,y) قضية؟ لأ!"]),
  Ex("s", ["لما تحط قيمة مكان المتغير، المحمول بيبقى قضية. P(4) معناها \"4 عدد أولي\" ودي غلط.", "لكن P(x) لوحدها مش قضية، لأن x مش محددة، فمش نقدر نقول صح ولا غلط."]),
  Ex("d", ["Q(3,y): عارفين أول رقم بس، والتاني مجهول. عشان كده مش قضية. لو حطينا y = 7 يبقى Q(3,7) = 3+5 > 7 = 8 > 7 ← صح.", "خد بالك: المحمول اللي فيه متغير حر (مش متعين) مش قضية. ولما كل المتغيرات تتعين أو تتكمم، يبقى قضية."]),
  Rc(["P(x) لوحدها مش قضية", "P(2) قضية", "المتغير الحر بيمنع الجملة تبقى قضية"]),

  H("جمل مركبة في منطق المحمولات (Compound Statements)"),
  S(["Compound statements are obtained via logical connectives", "Student(Ann) ∧ Student(Jane) — Translation: “Both Ann and Jane are students” — Proposition: yes.", "Country(Sienna) ∨ River(Sienna) — Translation: “Sienna is a country or a river”", "CS-major(x) → Student(x) — Translation: “if x is a CS-major then x is a student” — Proposition: no.", "Predicate logic allows us to explicitly manipulate and substitute for the objects; predicate logic permits quantified sentences where variables are substituted for statements about the group of objects"],
    ["الجمل المركبة بتتكون بروابط منطقية.", "Student(Ann) ∧ Student(Jane) — الترجمة: \"آن وجين الاتنين طلبة\" — قضية: أيوه.", "Country(Sienna) ∨ River(Sienna) — الترجمة: \"سيينا دولة أو نهر\".", "CS-major(x) → Student(x) — الترجمة: \"لو x متخصص حاسب يبقى x طالب\" — قضية: لأ.", "منطق المحمولات بيسمح بالتعامل مع الأشياء والتعويض عنها بشكل صريح، وبيسمح بجمل مكممة فيها متغيرات بتتحول لجمل عن مجموعة أشياء."]),
  Ex("s", ["نفس الروابط (∧ ∨ → ¬) بس دلوقتي جواها محمولات. لو كل المتغيرات متعينة، الجملة بتبقى قضية.", "CS-major(x) → Student(x) فيها x حر، فمش قضية."]),
  Ex("d", ["الفرق الحقيقي بين منطق القضايا ومنطق المحمولات: هنا نقدر نستبدل قيم في x ونشوف النتيجة، ونقدر نكمم الجملة عشان تبقى قضية كاملة."]),
  Rc(["نفس الروابط + محمولات", "متغير حر = مش قضية"]),

  H("المكمم الشامل (Universal Quantifier ∀)"),
  S(["Definition: The universal quantification of P(x) is the proposition: P(x) is true for all values of x in the domain of discourse. The notation ∀x P(x) denotes the universal quantification of P(x), and is expressed as for every x, P(x).", "Let P(x) denote x > x - 1. Assume the universe of discourse of x is all real numbers. Since every number x is greater than itself minus 1, therefore ∀x P(x) is true.", "Quantification converts a propositional function into a proposition by binding a variable to a set of values from the universe of discourse.", "∀x CS-major(x) → Student(x) — Translation: “(For all people it holds that) if a person is a CS-major then she is a student.” — Proposition: yes."],
    ["التعريف: التكميم الشامل لـ P(x) هو القضية: \"P(x) صح لكل قيم x في عالم الخطاب\". الرمز ∀x P(x) وبيتقرأ \"لكل x، P(x)\".", "لو P(x) معناها x > x - 1، وعالم الخطاب كل الأعداد الحقيقية: كل عدد أكبر من نفسه ناقص 1، يبقى ∀x P(x) صح.", "التكميم بيحول دالة قضية (propositional function) لقضية، بربط المتغير بمجموعة قيم من عالم الخطاب.", "∀x CS-major(x) → Student(x) — الترجمة: \"(لكل الناس) لو الشخص متخصص حاسب يبقى طالب\" — قضية: أيوه."]),
  Ex("s", ["∀ معناها \"لكل\". الجملة بتفضل صح طول ما كل عناصر عالم الخطاب بتحقق الشرط.", "عشان ∀x P(x) تبقى غلط، يكفي مثال واحد بس بيخالفها (counterexample)."]),
  Ex("d", ["∀x (x > x - 1) صح للأعداد الحقيقية. لكن ∀x (x > 5) غلط، لأن x = 2 مش أكبر من 5.", "التكميم هو اللي بيحول P(x) من \"دالة\" لقضية ليها قيمة صدق واحدة."]),
  Rc(["∀ = لكل", "مثال واحد مخالف يكفي يخليها غلط"]),

  H("المكمم الوجودي (Existential Quantifier ∃)"),
  S(["Definition: The existential quantification of P(x) is the proposition \"There exists an element in the domain (universe) of discourse such that P(x) is true.\" The notation ∃x P(x) is expressed as there is an x such that P(x) is true.", "Example 1: Let T(x) denote x > 5 and x is from Real numbers. Since 10 > 5 is true. Therefore, it is true that ∃x T(x).", "Example 2: Let Q(x) denote x = x + 2 where x is real numbers. Since no real number is 2 larger than itself, the truth value of ∃x Q(x) is false.", "∃x CS-Upitt-graduate(x) ∧ Honor-student(x) — “There is a person who is a CS-Upitt-graduate and who is also an honor student.”"],
    ["التعريف: التكميم الوجودي لـ P(x) هو القضية \"يوجد عنصر في عالم الخطاب بحيث P(x) صح\". الرمز ∃x P(x) وبيتقرأ \"يوجد x بحيث P(x) صح\".", "مثال 1: لو T(x) معناها x > 5 والأعداد حقيقية: بما إن 10 > 5 صح، يبقى ∃x T(x) صح.", "مثال 2: لو Q(x) معناها x = x + 2 والأعداد حقيقية: مفيش عدد حقيقي أكبر من نفسه بـ 2، يبقى ∃x Q(x) غلط.", "∃x CS-Upitt-graduate(x) ∧ Honor-student(x) — \"يوجد شخص متخرج من قسم الحاسب في بيت وهو كمان طالب شرف\"."]),
  Ex("s", ["∃ معناها \"يوجد على الأقل واحد\". عشان تبقى صح، محتاج مثال واحد بس بيحقق الشرط.", "عشان تبقى غلط، لازم مفيش ولا عنصر بيحقق الشرط."]),
  Ex("d", ["∃x T(x) صح لأن 10 بتحقق الشرط. ∃x Q(x) غلط لأن مفيش عدد حقيقي x = x + 2 (ده معناه 0 = 2، مستحيل).", "لاحظ: ∃x (x > 5) صح، لكن ∀x (x > 5) غلط. المكمم بيغير معنى الجملة تماما."]),
  Rc(["∃ = يوجد واحد على الأقل", "مثال واحد يكفي تصححها", "مفيش ولا مثال = غلط"]),

  H("ملخص الجمل المكممة"),
  S(["Statement ∀x P(x): When true? P(x) true for all x. When false? There is an x where P(x) is false.", "Statement ∃x P(x): When true? There is some x for which P(x) is true. When false? P(x) is false for all x.", "Suppose the elements in the universe of discourse can be enumerated as x1, x2, ..., xN then: ∀x P(x) is true whenever P(x1) ∧ P(x2) ∧ ... ∧ P(xN) is true; ∃x P(x) is true whenever P(x1) ∨ P(x2) ∨ ... ∨ P(xN) is true."],
    ["الجملة ∀x P(x): بتصح لما P(x) صح لكل x. وبتغلط لما يوجد x بحيث P(x) غلط.", "الجملة ∃x P(x): بتصح لما يوجد x بحيث P(x) صح. وبتغلط لما P(x) غلط لكل x.", "لو عناصر عالم الخطاب ممكن نعدها x1, x2, ..., xN: يبقى ∀x P(x) صح لما P(x1) ∧ P(x2) ∧ ... ∧ P(xN) صح؛ و ∃x P(x) صح لما P(x1) ∨ P(x2) ∨ ... ∨ P(xN) صح."]),
  Ex("s", ["∀ زي AND طويلة على كل العناصر، و ∃ زي OR طويلة على كل العناصر. دي أسهل طريقة تفتكر الفرق.", "∀x P(x) غلط بمثال واحد. ∃x P(x) صح بمثال واحد."]),
  Ex("d", ["لو عالم الخطاب فاضي، ∀ بتبقى صح تلقائيا (مفيش حاجة تخالفها) و ∃ بتبقى غلط (مفيش حاجة تحققها).", "المكممات هي أساس كتابة التعريفات الرياضية: \"لكل epsilon يوجد delta\" وهكذا."]),
  Rc(["∀ = AND على الكل", "∃ = OR على الكل", "∀ بتغلط بمثال، ∃ بتصح بمثال"]),
  H("Glossary (قاموس المصطلحات)"),
  G([["Predicate logic", "منطق المحمولات", "بريديكيت لوجيك"], ["Constant", "ثابت", "كونستنت"], ["Variable", "متغير", "ڤاريابل"], ["Universe of discourse", "عالم الخطاب", "يونيڤيرس أوف ديسكورس"], ["Predicate", "محمول", "بريديكيت"], ["Quantifier", "مكمم", "كوانتيفاير"], ["Universal quantifier ∀", "المكمم الشامل", "يونيڤيرسال كوانتيفاير"], ["Existential quantifier ∃", "المكمم الوجودي", "إجزيسْتِنشال كوانتيفاير"], ["Propositional function", "دالة قضية", "بروبوزيشنال فانكشن"], ["Counterexample", "مثال مضاد", "كاونتر إجزامبل"]])
 ],
 quiz: { pass: 70, questions: [
  Q("What does P(x) mean alone?", ["A proposition", "A predicate with a free variable", "A constant", "A quantifier"], 1, "P(x) has a free variable, so it is not a proposition."),
  Q(r`What does $\forall x\,P(x)$ mean?`, ["P(x) is true for all x", "P(x) is true for one x", "P(x) is false for all x", "P(x) is never true"], 0, "The universal quantifier means P(x) holds for every x in the domain."),
  Q(r`What does $\exists x\,P(x)$ mean?`, ["P(x) is true for all x", "P(x) is true for at least one x", "P(x) is false for all x", "P(x) has no value"], 1, "The existential quantifier means there is at least one x that makes P(x) true."),
  Q("A constant models:", ["A specific object", "A property", "A relation", "A truth value"], 0, "A constant is a specific object like John or 7."),
  Q(r`$\forall x\,P(x)$ is false when:`, ["P(x) is true for all x", "There is an x where P(x) is false", "There is an x where P(x) is true", "P(x) is never true"], 1, "One counterexample is enough to make a universal statement false.")
 ] } });
L.push({ id: 4, title: "Class 4: الترجمة بالمكممات والمكممات المتداخلة", video: "assets/videos/disc-l4.mp4", ytfull: ["mk0krQZNzoE"], note: NOTE,
 summary: [
  H("ترجمة الجمل بالمكممات (Translation with Quantifiers)"),
  S(["Sentence: All Upitt students are smart.", "Assume: the domain of discourse of x are Upitt students — Translation: ∀x Smart(x)", "Assume: the universe of discourse are students (all students): ∀x at(x,Upitt) → Smart(x)", "Assume: the universe of discourse are people: ∀x student(x) ∧ at(x,Upitt) → Smart(x)", "Someone at CMU is smart. Assume: the domain of discourse are all CMU affiliates — ∃ x Smart(x)", "∃ x at(x,CMU) ∧ Smart(x)"],
    ["الجملة: كل طلبة جامعة بيت أذكياء.", "لو عالم الخطاب هو طلبة بيت بس ← الترجمة: ∀x Smart(x)", "لو عالم الخطاب كل الطلبة: ∀x at(x,Upitt) → Smart(x)", "لو عالم الخطاب كل الناس: ∀x student(x) ∧ at(x,Upitt) → Smart(x)", "شخص في CMU ذكي. لو عالم الخطاب كل المنتسبين لـ CMU ← ∃x Smart(x)", "∃x at(x,CMU) ∧ Smart(x)"]),
  Ex("s", ["الترجمة بتتغير حسب عالم الخطاب. لو عالم الخطاب هو طلبة بيت بس، مش محتاج تحط شرط \"طالب في بيت\" لأن كله كده.", "لو عالم الخطاب كل الناس، لازم تحط الشرط student(x) ∧ at(x,Upitt) عشان تحدد مين المقصود."]),
  Ex("d", ["لاحظ إن جملة All Upitt students are smart بقت كده: ∀x (student(x) ∧ at(x,Upitt) → Smart(x)). يعني: لكل شخص، لو هو طالب وفي بيت، يبقى ذكي.", "أما جملة Someone at CMU is smart بقت كده: ∃x (at(x,CMU) ∧ Smart(x)). يعني: يوجد شخص في CMU وهو ذكي. هنا استخدمنا ∧ مش →."]),
  Rc(["عالم الخطاب بيحدد الترجمة", "all معناها ∀ + →", "some معناها ∃ + ∧"]),

  H("قاعدة عامة: all مع → و some مع ∧"),
  S(["Universal statements typically tie with implications", "All S(x) is P(x) — ∀x ( S(x) → P(x) )", "No S(x) is P(x) — ∀x( S(x) → ¬P(x) )", "Existential statements typically tie with conjunctions", "Some S(x) is P(x) — ∃x (S(x) ∧ P(x) )", "Some S(x) is not P(x) — ∃x (S(x) ∧ ¬P(x) )"],
    ["الجمل الشاملة عادة بترتبط بالاستلزام.", "كل S(x) هو P(x) ← ∀x (S(x) → P(x))", "لا يوجد S(x) هو P(x) ← ∀x (S(x) → ¬P(x))", "الجمل الوجودية عادة بترتبط بالعطف.", "بعض S(x) هو P(x) ← ∃x (S(x) ∧ P(x))", "بعض S(x) ليس P(x) ← ∃x (S(x) ∧ ¬P(x))"]),
  Ex("s", ["احفظ القاعدة: all ← →، some ← ∧. لو استخدمت ∧ مع all بتطلع جملة معناها إن كل حاجة في الدنيا هي S و P، وده غالبا مش المقصود.", "لو استخدمت → مع some بتطلع جملة ضعيفة: أي حاجة مش S بتحققها، فمش بتقول إن فيه S فعلا."]),
  Ex("d", ["مثال غلط شائع: ∀x (S(x) ∧ P(x)) معناها \"كل شيء في العالم هو S وهو P\"، أقوى بكتير من \"كل S هو P\".", "ومثال تاني: ∃x (S(x) → P(x)) بتصح بمجرد وجود شيء مش S، حتى لو مفيش ولا S. عشان كده بنستخدم ∧ مع ∃."]),
  Rc(["all: ∀ + →", "some: ∃ + ∧", "no S is P: ∀ + → + ¬P"]),

  H("المكممات المتداخلة (Nested Quantifiers)"),
  S(["More than one quantifier may be necessary to capture the meaning of a statement in the predicate logic.", "Every real number has its corresponding negative. Assume a real number is denoted as x and its negative as y, and a predicate P(x,y) denotes: “x + y = 0”. Then we can write: ∀x ∃y P(x,y)", "There is a person who loves everybody. Variables x and y denote people, L(x,y) denotes: “x loves y”. Then: ∃x ∀y L(x,y)"],
    ["أحيانا محتاجين أكتر من مكمم عشان نعبر عن معنى جملة في منطق المحمولات.", "كل عدد حقيقي له عدد سالب بيقابله. لو x عدد حقيقي و y سالبه، و P(x,y) معناها \"x + y = 0\"، يبقى نكتب: ∀x ∃y P(x,y)", "يوجد شخص بيحب كل الناس. لو x و y ناس، و L(x,y) معناها \"x بيحب y\"، يبقى: ∃x ∀y L(x,y)"]),
  Ex("s", ["∀x ∃y P(x,y) معناها: لكل x، فيه y مناسب ليه. الـ y ممكن يتغير حسب x.", "∃x ∀y L(x,y) معناها: فيه شخص واحد ثابت، بيحب أي y في الدنيا."]),
  Ex("d", ["ترتيب المكممات بيفرق. ∀x ∃y P(x,y) مش زي ∃y ∀x P(x,y). الأول بيقول \"لكل واحد فيه واحد يناسبه\"، والتاني بيقول \"فيه واحد واحد يناسب الكل\".", "لو المكممات من نفس النوع، الترتيب مش بيفرق: ∀x ∀y زي ∀y ∀x."]),
  Rc(["∀x ∃y ≠ ∃y ∀x", "∀x ∀y = ∀y ∀x", "y ممكن يعتمد على x أو لأ حسب الترتيب"]),

  H("ترتيب المكممات (Order of Quantifiers)"),
  S(["The order of nested quantifiers matters if quantifiers are of different type", "∀x∃y L(x,y) is not the same as ∃y∀x L(x,y)", "∀x∃y L(x,y) translates to: Everybody loves somebody.", "∃y∀x L(x,y) translates to: There is someone who is loved by everyone.", "The order of nested quantifiers does not matter if quantifiers are of the same type", "For all x and y, if x is a parent of y then y is a child of x — ∀x∀y Parent(x,y) → Child(y,x) and ∀y∀x Parent(x,y) → Child(y,x)"],
    ["ترتيب المكممات المتداخلة بيفرق لو المكممات من أنواع مختلفة.", "∀x∃y L(x,y) مش زي ∃y∀x L(x,y).", "∀x∃y L(x,y) بمعنى: كل واحد بيحب واحد (ممكن يكون مختلف لكل واحد).", "∃y∀x L(x,y) بمعنى: فيه واحد الناس كلها بتحبه.", "ترتيب المكممات مش بيفرق لو المكممات من نفس النوع.", "لكل x و y، لو x والد y يبقى y ابن x — ∀x∀y Parent(x,y) → Child(y,x) و ∀y∀x Parent(x,y) → Child(y,x)"]),
  Ex("s", ["جملة Everybody loves somebody مش زي جملة There is someone whom everybody loves. الأولى كل واحد عنده حبيبه، والتانية فيه شخص واحد محبوب من الكل.", "لكن \"لكل x و y\" مش بتفرق لو كتبت x الأول أو y الأول، لأنهم نفس النوع."]),
  Ex("d", ["عشان تفرق بينهم: اسأل \"مين اللي بيختار؟\". في ∀x∃y، كل x بيختار y بتاعه. في ∃y∀x، الـ y واحد ثابت والكل بيتعامل معاه.", "ده مهم في التعريفات الرياضية: \"لكل epsilon يوجد delta\" مش زي \"يوجد delta لكل epsilon\"."]),
  Rc(["∀x∃y: كل واحد له حاجة", "∃y∀x: حاجة واحدة للكل", "نفس النوع: الترتيب مش مهم"]),

  H("تمرين ترجمة (Translation Exercise)"),
  S(["Suppose variables x,y denote people and L(x,y) denotes “x loves y”. Translate:", "Everybody loves Raymond.  ∀x L(x,Raymond)", "Everybody loves somebody.  ∀x∃y L(x,y)", "There is somebody whom everybody loves.  ∃y∀x L(x,y)", "There is somebody who Raymond doesn't love.  ∃y ¬L(Raymond,y)", "There is somebody whom no one loves.  ∃y ∀x ¬L(x,y)"],
    ["نفترض إن x و y ناس، و L(x,y) معناها \"x بيحب y\". ترجم:", "كل الناس بتحب ريموند. ← ∀x L(x,Raymond)", "كل واحد بيحب واحد. ← ∀x∃y L(x,y)", "فيه واحد كل الناس بتحبه. ← ∃y∀x L(x,y)", "فيه واحد ريموند مش بيحبه. ← ∃y ¬L(Raymond,y)", "فيه واحد محدش بيحبه. ← ∃y ∀x ¬L(x,y)"]),
  Ex("s", ["الخطوات: حدد المكممات من الكلام (everybody = ∀، somebody = ∃)، وبعدين حدد ترتيبهم، وبعدين حط النفي لو موجود.", "جملة Everybody loves Raymond بتبقى كده: ∀x L(x,Raymond). ريموند ثابت، وكل x بيحبه."]),
  Ex("d", ["خد بالك من جملة There is somebody whom no one loves: بتبقى ∃y ∀x ¬L(x,y). الـ y بره، والنفي جوه على العلاقة، مش على الوجود.", "لو كتبت ¬∃y ∀x L(x,y) معناها حاجة تانية: \"مش صحيح إن فيه واحد الكل بيحبه\"."]),
  Rc(["everybody = ∀", "somebody = ∃", "خلي بالك من مكان النفي"]),
  H("Glossary (قاموس المصطلحات)"),
  G([["Translation", "الترجمة", "ترانزليشن"], ["Nested quantifiers", "المكممات المتداخلة", "نيستد كوانتيفايرز"], ["Order of quantifiers", "ترتيب المكممات", "أوردر أوف كوانتيفايرز"], ["Domain of discourse", "عالم الخطاب", "دوماين أوف ديسكورس"], ["Predicate", "محمول", "بريديكيت"], ["Universal statement", "جملة شاملة", "يونيڤيرسال ستيتمنت"], ["Existential statement", "جملة وجودية", "إجزيسْتِنشال ستيتمنت"]])
 ],
 quiz: { pass: 70, questions: [
  Q(r`"All students are smart" is written as:`, [r`$\forall x\,(S(x)\rightarrow P(x))$`, r`$\forall x\,(S(x)\wedge P(x))$`, r`$\exists x\,(S(x)\rightarrow P(x))$`, r`$\exists x\,(S(x)\wedge P(x))$`], 0, "Universal statements use implication: for all x, if x is a student then x is smart."),
  Q(r`"Some students are smart" is written as:`, [r`$\forall x\,(S(x)\rightarrow P(x))$`, r`$\forall x\,(S(x)\wedge P(x))$`, r`$\exists x\,(S(x)\wedge P(x))$`, r`$\exists x\,(S(x)\rightarrow P(x))$`], 2, "Existential statements use conjunction: there is an x that is a student and smart."),
  Q(r`What does $\exists y\,\forall x\,L(x,y)$ mean?`, ["Everybody loves somebody", "There is someone whom everybody loves", "Nobody loves anybody", "Everybody loves Raymond"], 1, "The fixed y is loved by all x."),
  Q("When does the order of two quantifiers matter?", ["Never", "When they are the same type", "When they are different types", "Always"], 2, "Order matters only when the quantifiers are different types."),
  Q(r`"No S is P" is written as:`, [r`$\forall x\,(S(x)\rightarrow P(x))$`, r`$\forall x\,(S(x)\rightarrow\neg P(x))$`, r`$\exists x\,(S(x)\wedge\neg P(x))$`, r`$\neg\forall x\,P(x)$`], 1, "No S is P means every S is not P.")
 ] } });
L.push({ id: 5, title: "Class 5: نفي المكممات وطرق الإثبات", video: "assets/videos/disc-l5.mp4", ytfull: ["nYtOiEtcYIs", "bNNpZa3fwq0", "BAfbs5N4uC8"], note: NOTE,
 summary: [
  H("نفي المكممات (Negation of Quantifiers)"),
  S(["English statement: Nothing is perfect. Translation: ¬ ∃x Perfect(x)", "Another way to express the same meaning: Everything is imperfect. Translation: ∀x ¬ Perfect(x)", "Conclusion: ¬ ∃x P (x) is equivalent to ∀x ¬ P(x)", "It is not the case that all dogs are fleabags. Translation: ¬ ∀x Dog(x) → Fleabag(x)", "There is a dog that is not a fleabag. Translation: ∃x Dog(x) ∧ ¬ Fleabag(x)", "Conclusion: ¬ ∀x P (x) is equivalent to ∃x ¬ P(x)"],
    ["جملة إنجليزية: لا شيء كامل. الترجمة: ¬∃x Perfect(x)", "طريقة تانية لنفس المعنى: كل شيء غير كامل. الترجمة: ∀x ¬Perfect(x)", "النتيجة: ¬∃x P(x) مكافئة لـ ∀x ¬P(x)", "مش صحيح إن كل الكلاب فيها براغيث. الترجمة: ¬∀x (Dog(x) → Fleabag(x))", "فيه كلب مش فيه براغيث. الترجمة: ∃x (Dog(x) ∧ ¬Fleabag(x))", "النتيجة: ¬∀x P(x) مكافئة لـ ∃x ¬P(x)"]),
  TB(["Negation", "Equivalent"], [["¬∃x P(x)", "∀x ¬P(x)"], ["¬∀x P(x)", "∃x ¬P(x)"]]),
  Ex("s", ["نفي ∃ بيديك ∀ بالنفي جوه، ونفي ∀ بيديك ∃ بالنفي جوه. زي دي مورجان بالظبط، بس على المكممات.", "مثال: \"مفيش حد كامل\" = \"كل واحد مش كامل\"."]),
  Ex("d", ["خد بالك: نفي ∀x P(x) مش ∀x ¬P(x). النفي الأول بيقول \"مش كلهم\"، والتاني بيقول \"كلهم لأ\". دول معنيين مختلفين.", "مثال: \"مش كل الطلبة ناجحين\" (فيه واحد راسب) مش زي \"كل الطلبة راسبين\"."]),
  Rc(["¬∃ = ∀¬", "¬∀ = ∃¬", "قوانين دي مورجان للمكممات"]),

  H("النظريات والإثباتات (Theorems and Proofs)"),
  S(["The truth value of some statement about the world is obvious and easy to assign. The truth of other statements may not be obvious, but it may still follow (be derived) from known facts about the world.", "To show the truth value of such a statement following from other statements we need to provide a correct supporting argument — a proof.", "Theorem: a statement that can be shown to be true. Typically the theorem looks like this: (p1 ∧ p2 ∧ p3 ∧ … ∧ pn) → q — Premises → conclusion", "Example: Fermat’s Little theorem: If p is a prime and a is an integer not divisible by p, then: a^(p−1) ≡ 1 mod p", "Proof: Provides an argument supporting the validity of the statement. May use: Premises, Axioms, Results of other theorems.", "Formal proofs: steps of the proofs follow logically from the set of premises and axioms"],
    ["قيمة صدق بعض الجمل عن العالم واضحة وسهلة. لكن قيمة صدق جمل تانية مش واضحة، ومع كده ممكن تكون بتتبع (بتتشتق) من حقائق معروفة عن العالم.", "عشان نورّي قيمة صدق جملة زي دي بتتبع من جمل تانية، محتاجين حجة صحيحة بتدعمها — وده اسمه إثبات (proof).", "النظرية (Theorem): جملة ممكن نثبت إنها صح. عادة النظرية شكلها كده: (p1 ∧ p2 ∧ p3 ∧ … ∧ pn) → q — مقدمات ← نتيجة", "مثال: نظرية فيرما الصغرى: لو p عدد أولي و a عدد صحيح مش بيقبل القسمة على p، يبقى a^(p−1) ≡ 1 mod p", "الإثبات: بيدي حجة بتدعم صحة الجملة. ممكن يستخدم: المقدمات، والمسلمات (axioms)، ونتايج نظريات تانية.", "الإثباتات الرسمية (formal proofs): خطوات الإثبات بتتبع منطقيا من مجموعة المقدمات والمسلمات."]),
  Ex("s", ["النظرية بتقول \"لو كذا يبقى كذا\". المقدمات هي الجزء الأول، والنتيجة هي الجزء التاني. الإثبات هو اللي بيوضح إن النتيجة بتتبع من المقدمات.", "النظرية مش بالضرورة واضحة من أول نظرة. عشان كده بنحتاج إثبات."]),
  Ex("d", ["الإثبات ممكن يستخدم حاجات مثبتة قبل كده (نظريات تانية) ومسلمات. الإثبات الرسمي في منطق القضايا بيستخدم قوانين التكافؤ وقواعد الاستنتاج.", "الإثبات لازم يبقى سليم: كل خطوة بتتبع من اللي قبلها بقانون."]),
  Rc(["النظرية: (مقدمات) → نتيجة", "الإثبات: حجة صحيحة", "أدوات الإثبات: مقدمات + مسلمات + نظريات"]),

  H("قواعد الاستنتاج (Rules of Inference)"),
  S(["Rules of inference allow us to infer new True statements from existing True statements. They represent logically valid inference patterns.", "Modus Ponens (Law of Detachment): p ; p → q ; therefore q", "Given p is true and the implication p → q is true then q is true. Tautology Form: (p ∧ (p → q)) → q", "Addition: p → (p ∨ q)", "Simplification: (p ∧ q) → p", "Modus Tollens: [¬q ∧ (p → q)] → ¬p", "Hypothetical Syllogism: [(p → q) ∧ (q → r)] → (p → r)", "Disjunctive Syllogism: [(p ∨ q) ∧ ¬p] → q"],
    ["قواعد الاستنتاج بتسمح لنا نستنتج جمل صح جديدة من جمل صح موجودة. وهي بتمثل أنماط استنتاج صحيحة منطقيا.", "Modus Ponens (قانون الفصل): p ؛ p → q ؛ يبقى q", "لو p صح والاستلزام p → q صح، يبقى q صح. شكله كـ tautology: (p ∧ (p → q)) → q", "الإضافة (Addition): p → (p ∨ q)", "التبسيط (Simplification): (p ∧ q) → p", "Modus Tollens: [¬q ∧ (p → q)] → ¬p", "القياس الشرطي (Hypothetical Syllogism): [(p → q) ∧ (q → r)] → (p → r)", "القياس الانفصالي (Disjunctive Syllogism): [(p ∨ q) ∧ ¬p] → q"]),
  Ex("s", ["Modus Ponens: عندك \"بتمطر\" و \"لو بتمطر يبقى الشارع مبلول\"، يبقى تستنتج \"الشارع مبلول\".", "Modus Tollens: عندك \"الشارع مش مبلول\" و \"لو بتمطر يبقى الشارع مبلول\"، يبقى تستنتج \"مش بتمطر\"."]),
  Ex("d", ["خد بالك من الفرق بين Modus Ponens و Modus Tollens: الأول بيشتغل من الفرض للنتيجة، والتاني من نفي النتيجة لنفي الفرض.", "خطأ شائع: من p → q و q تستنتج p. ده مش صحيح (اسمه affirming the consequent). الصحيح: من ¬q تستنتج ¬p."]),
  Rc(["Modus Ponens: p, p→q ← q", "Modus Tollens: ¬q, p→q ← ¬p", "التبسيط: من p∧q تاخد p"]),

  H("تطبيق قواعد الاستنتاج (Applying Rules of Inference)"),
  S(["Hypotheses: (1) It is not sunny this afternoon and it is colder than yesterday. (2) We will go swimming only if it is sunny. (3) If we do not go swimming then we will take a canoe trip. (4) If we take a canoe trip, then we will be home by sunset.", "Propositions: p = It is sunny this afternoon, q = it is colder than yesterday, r = We will go swimming, s = we will take a canoe trip, t = We will be home by sunset", "Assumptions: ¬ p ∧ q, r → p, ¬ r → s, s → t", "1. ¬ p ∧ q Hypothesis / 2. ¬ p Simplification / 3. r → p Hypothesis / 4. ¬ r Modus tollens / 5. ¬ r → s Hypothesis / 6. s Modus ponens / 7. s → t Hypothesis / 8. t Modus ponens"],
    ["الفرضيات: (1) مش مشمس النهارده بعد الظهر والجو أبرد من إمبارح. (2) هنروح نعوم بس لو الشمس طلعت. (3) لو مش رحنا نعوم يبقى هنعمل رحلة بالقارب. (4) لو عملنا رحلة بالقارب يبقى هنكون في البيت قبل الغروب.", "القضايا: p = الشمس طلعت النهارده، q = الجو أبرد من إمبارح، r = هنروح نعوم، s = هنعمل رحلة بالقارب، t = هنكون في البيت قبل الغروب", "الفرضيات: ¬p ∧ q، r → p، ¬r → s، s → t", "1. ¬p ∧ q فرضية / 2. ¬p تبسيط / 3. r → p فرضية / 4. ¬r modus tollens / 5. ¬r → s فرضية / 6. s modus ponens / 7. s → t فرضية / 8. t modus ponens"]),
  Ex("s", ["الإثبات ده سلسلة: من ¬p ∧ q ناخد ¬p (تبسيط). ومن ¬p و r → p نستنتج ¬r (modus tollens). ومن ¬r و ¬r → s نستنتج s. ومن s و s → t نستنتج t.", "كل خطوة مكتوب جنبها القاعدة اللي استخدمناها."]),
  Ex("d", ["لاحظ الترجمة: جملة We will go swimming only if it is sunny معناها r → p، مش p → r. والتعبير only if بيحط الشرط في النتيجة.", "ده تمرين مهم لأن الترجمات الغلط بتخرب الإثبات كله. خد وقتك في الترجمة."]),
  Rc(["كل خطوة بقاعدة معروفة", "only if معناها → في اتجاه واحد", "النهاية: t (هنكون في البيت قبل الغروب)"]),

  H("طرق إثبات النظريات (Methods of Proving Theorems)"),
  S(["Direct proof — p → q is proved by showing that if p is true then q follows", "Indirect proof — Show the contrapositive ¬q → ¬p. If ¬q holds then ¬p follows", "Proof by contradiction — Show that (p ∧ ¬q) contradicts the assumptions", "Proof by cases", "Proofs of equivalence — p ↔ q is replaced with (p → q) ∧ (q → p)", "Direct proof example: Prove that “If n is odd, then n^2 is odd.” Assume n is odd. Then n = 2k + 1, where k is an integer. n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1. Therefore, n^2 is odd.", "Indirect proof example: Prove If 3n + 2 is odd then n is odd. Assume n is even, that is n = 2k. Then 3n + 2 = 3(2k) + 2 = 6k + 2 = 2(3k+1). Therefore 3n + 2 is even."],
    ["الإثبات المباشر: نثبت p → q بأننا نورّي إنه لو p صح يبقى q بيتبع.", "الإثبات غير المباشر: نثبت المعاكس ¬q → ¬p. لو ¬q اتحقق يبقى ¬p بيتبع.", "الإثبات بالتناقض: نورّي إن (p ∧ ¬q) بتتناقض مع الفرضيات.", "الإثبات بالحالات (proof by cases).", "إثبات التكافؤ: p ↔ q بتتحول لـ (p → q) ∧ (q → p).", "مثال مباشر: أثبت إن \"لو n فردي يبقى n^2 فردي\". نفترض n فردي، يبقى n = 2k + 1. إذن n^2 = (2k+1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1. يبقى n^2 فردي.", "مثال غير مباشر: أثبت إنه لو 3n + 2 فردي يبقى n فردي. نفترض n زوجي، يعني n = 2k. يبقى 3n + 2 = 3(2k) + 2 = 6k + 2 = 2(3k+1). يبقى 3n + 2 زوجي."]),
  Ex("s", ["الإثبات المباشر: ابدأ من الفرض وامشي لحد النتيجة. زي مثال n فردي: كتبنا n = 2k+1 وفككنا المربع ووصلنا لشكل العدد الفردي 2×حاجة + 1.", "الإثبات غير المباشر: بدل ما تثبت p → q، اثبت ¬q → ¬p. في المثال: بدل \"3n+2 فردي يبقى n فردي\"، أثبتنا \"n زوجي يبقى 3n+2 زوجي\"."]),
  Ex("d", ["شكل العدد الفردي هو 2k + 1، وشكل الزوجي 2k. أي إثبات عن فردي/زوجي بيستخدم الشكلين دول.", "الإثبات بالتناقض: افترض إن النتيجة غلط مع إن الفرض صح، وطلّع تناقض. في المثال: افترض 3n+2 فردي و n زوجي، وطلع إن 3n+2 زوجي — تناقض."]),
  Rc(["مباشر: من p لـ q", "غير مباشر: من ¬q لـ ¬p", "تناقض: p ∧ ¬q بتطلع مستحيلة"]),
  H("Glossary (قاموس المصطلحات)"),
  G([["Negation of quantifiers", "نفي المكممات", "نيجيشن أوف كوانتيفايرز"], ["Theorem", "نظرية", "ثيورم"], ["Proof", "إثبات", "پروف"], ["Axiom", "مسلمة", "أكسيوم"], ["Premise", "مقدمة", "بريميس"], ["Rule of inference", "قاعدة استنتاج", "رول أوف إنفيرنس"], ["Modus ponens", "قانون الفصل", "مودوس پونينز"], ["Modus tollens", "قانون النفي", "مودوس تولينز"], ["Direct proof", "إثبات مباشر", "دايركت پروف"], ["Indirect proof", "إثبات غير مباشر", "إندايركت پروف"], ["Proof by contradiction", "إثبات بالتناقض", "پروف باي كونتراديكشن"]])
 ],
 quiz: { pass: 70, questions: [
  Q(r`What is $\neg\forall x\,P(x)$ equivalent to?`, [r`$\forall x\,\neg P(x)$`, r`$\exists x\,\neg P(x)$`, r`$\neg\exists x\,P(x)$`, r`$\exists x\,P(x)$`], 1, "The negation of a universal statement is an existential statement with a negated predicate."),
  Q(r`What is $\neg\exists x\,P(x)$ equivalent to?`, [r`$\forall x\,\neg P(x)$`, r`$\exists x\,\neg P(x)$`, r`$\forall x\,P(x)$`, r`$\neg\forall x\,P(x)$`], 0, "The negation of an existential statement is a universal statement with a negated predicate."),
  Q(r`From $p$ and $p\rightarrow q$, what can we infer?`, ["p", "q", "not p", "not q"], 1, "This is modus ponens."),
  Q("In a proof by contradiction of p -> q, we assume:", ["p and q", "p and not q", "not p and q", "not p and not q"], 1, "We assume the hypothesis and the negation of the conclusion, then reach a contradiction."),
  Q("A direct proof of p -> q starts by assuming:", ["q is true", "p is true", "q is false", "p is false"], 1, "A direct proof assumes p and shows q follows.")
 ] } });
L.push({ id: 6, title: "Class 6: باقي طرق الإثبات (Proof Methods)", video: "assets/videos/disc-l6.mp4", ytfull: ["BAfbs5N4uC8"], note: NOTE,
 summary: [
  H("الإثبات بالتناقض (Proof by Contradiction)"),
  S(["We want to prove p → q. The only way to reject (or disprove) p → q is to show that (p ∧ ¬q ) can be true.", "However, if we manage to prove that either q or ¬ p is True then we contradict (p ∧ ¬q ) — and subsequently p → q must be true.", "Proof by contradiction: Show that the assumption (p ∧ ¬q ) leads either to q or ¬ p which generates a contradiction.", "Example: Assume 3n + 2 is odd and n is even, that is n = 2k. Then: 3n + 2 = 3(2k) + 2 = 2(3k + 1). Thus 3n + 2 is even. This is a contradiction with the assumption that 3n + 2 is odd. Therefore n is odd."],
    ["عايزين نثبت p → q. الطريقة الوحيدة لنفي (أو إبطال) p → q هي إننا نورّي إن (p ∧ ¬q) ممكن تبقى صح.", "لكن لو قدرنا نثبت إن q أو ¬p صح، يبقى ده بيتناقض مع (p ∧ ¬q) — وبالتالي p → q لازم تبقى صح.", "الإثبات بالتناقض: نورّي إن افتراض (p ∧ ¬q) بيوصل لـ q أو ¬p، وده بيعمل تناقض.", "مثال: افترض إن 3n + 2 فردي و n زوجي، يعني n = 2k. يبقى 3n + 2 = 3(2k) + 2 = 2(3k + 1). إذن 3n + 2 زوجي. ده تناقض مع افتراض إن 3n + 2 فردي. يبقى n فردي."]),
  Ex("s", ["الفكرة: افترض إن اللي عايز تثبته غلط. لو الافتراض ده وصل لنتيجة مستحيلة، يبقى الافتراض غلط، يبقى المطلوب صح.", "في المثال: افترضنا n زوجي وطلع إن 3n+2 زوجي، لكن إحنا عارفين إن 3n+2 فردي. تناقض."]),
  Ex("d", ["الفرق بين الإثبات غير المباشر والإثبات بالتناقض: غير المباشر بيثبت المعاكس مباشرة. التناقض بيفترض الفرض + نفي النتيجة، وبعدين يطلع أي تناقض.", "الاتنين بيشتغلوا في مسائل \"لو ... يبقى ...\" اللي صعب تثبتها مباشرة."]),
  Rc(["افترض p ∧ ¬q", "طلّع تناقض", "يبقى p → q صح"]),

  H("الإثبات الفارغ والتافه (Vacuous and Trivial Proofs)"),
  S(["Vacuous proof: We want to show p → q. Suppose p (the hypothesis) is always false. Then p → q is always true. Reason: F → q is always T, whether q is True or False.", "Example: Let P(n) denotes “if n > 1 then n^2 > n” is TRUE. Show that P(0). For n=0 the premise is False. Thus P(0) is always true.", "Trivial proofs: Suppose the conclusion q is always true. Then the implication p → q is trivially true. Reason: p → T is always T, whether p is True or False.", "Let P(n) is “if a >= b then a^n >= b^n”. Show that P(0). a^0 >= b^0 is 1=1 trivially true."],
    ["الإثبات الفارغ (Vacuous proof): عايزين نورّي p → q. لو p (الفرض) غلط دايما، يبقى p → q صح دايما. السبب: F → q صح دايما، سواء q صح أو غلط.", "مثال: لو P(n) معناها \"لو n > 1 يبقى n^2 > n\" صح. أثبت P(0). عند n=0 الفرض غلط. يبقى P(0) صح دايما.", "الإثبات التافه (Trivial proof): لو النتيجة q صح دايما، يبقى p → q صح تلقائيا. السبب: p → T صح دايما، سواء p صح أو غلط.", "لو P(n) هي \"لو a >= b يبقى a^n >= b^n\". أثبت P(0). a^0 >= b^0 هي 1 = 1، وده صح تلقائيا."]),
  Ex("s", ["vacuous: الفرض مستحيل، فالوعد مش هيتكسر أبدا. trivial: النتيجة مضمونة، فالوعد هيتحقق مهما كان الفرض.", "الاتنين شكلهم غريب بس منطقيا صح 100%."]),
  Ex("d", ["مثال vacuous: \"لو 1 = 2 يبقى القمر جبنة\" صح، لأن الفرض مستحيل.", "مثال trivial: \"لو بتمطر يبقى 2 + 2 = 4\" صح، لأن النتيجة صح دايما."]),
  Rc(["vacuous: الفرض غلط دايما ← الجملة صح", "trivial: النتيجة صح دايما ← الجملة صح"]),

  H("الإثبات بالحالات (Proof by Cases)"),
  S(["We want to show p1 ∨ p2 ∨ … ∨ pn → q. Note that this is equivalent to (p1 → q) ∧ (p2 → q) ∧ … ∧ (pn → q).", "p1 ∨ p2 ∨ … ∨ pn → q <=> ¬ (p1 ∨ p2 ∨ … ∨ pn) ∨ q <=> (¬p1 ∧ ¬p2 ∧ … ∧ ¬pn) ∨ q <=> (¬p1 ∨ q) ∧ (¬p2 ∨ q) ∧ … ∧ (¬pn ∨ q) <=> (p1 → q) ∧ (p2 → q) ∧ … ∧ (pn → q)", "Example: Show that |x||y| = |xy|. 4 cases: x >= 0, y >= 0 ; x >= 0, y < 0 ; x < 0, y >= 0 ; x < 0, y < 0", "x >=0, y>=0: xy > 0 and |xy| = xy = |x||y| ; x>= 0, y <0: xy < 0 and |xy| = -xy = x(-y) = |x||y| ; all cases proved."],
    ["عايزين نورّي p1 ∨ p2 ∨ … ∨ pn → q. لاحظ إنها مكافئة لـ (p1 → q) ∧ (p2 → q) ∧ … ∧ (pn → q).", "p1 ∨ p2 ∨ … ∨ pn → q = ¬(p1 ∨ p2 ∨ … ∨ pn) ∨ q = (¬p1 ∧ ¬p2 ∧ … ∧ ¬pn) ∨ q = (¬p1 ∨ q) ∧ (¬p2 ∨ q) ∧ … ∧ (¬pn ∨ q) = (p1 → q) ∧ (p2 → q) ∧ … ∧ (pn → q)", "مثال: أثبت إن |x||y| = |xy|. 4 حالات: x >= 0 و y >= 0 ؛ x >= 0 و y < 0 ؛ x < 0 و y >= 0 ؛ x < 0 و y < 0.", "x >= 0 و y >= 0: xy > 0 و |xy| = xy = |x||y| ؛ x >= 0 و y < 0: xy < 0 و |xy| = -xy = x(-y) = |x||y| ؛ وكل الحالات اتثبتت."]),
  Ex("s", ["لو المسألة بتتقسم لحالات، أثبت كل حالة لوحدها. لو كل الحالات صح، يبقى الجملة الكلية صح.", "مثال القيمة المطلقة: لأن إشارة x و y بتأثر على إشارة xy، لازم نفصل 4 حالات."]),
  Ex("d", ["ليها ليه؟ لأن p1 ∨ p2 → q معناها \"لو أي حالة من الحالات حصلت، يبقى q\". وده نفس إن كل حالة لوحدها بتؤدي لـ q.", "لاحظ إننا استخدمنا قوانين التكافؤ (De Morgan والتوزيع) عشان نورّي التكافؤ."]),
  Rc(["قسّم لحالات", "اثبت كل حالة", "لو كلهم صح يبقى الكل صح"]),

  H("إثبات التكافؤ (Proof of Equivalence)"),
  S(["We want to prove p ↔ q. Statements: p if and only if q. Note that p ↔ q is equivalent to [ (p → q ) ∧ (q → p) ]. Both implications must hold.", "Example: Integer is odd if and only if n^2 is odd.", "Proof of (p → q): If n is odd then n^2 is odd. We use a direct proof. Suppose n is odd. Then n = 2k + 1. n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1. Therefore, n^2 is odd.", "Proof of (q → p): if n^2 is odd then n is odd. We use an indirect proof (¬p → ¬q) is a contrapositive. n is even that is n = 2k, then n^2 = 4k^2 = 2(2k^2). Therefore n^2 is even."],
    ["عايزين نثبت p ↔ q، يعني \"p لو وبس لو q\". لاحظ إن p ↔ q مكافئة لـ [(p → q) ∧ (q → p)]. لازم الاتجاهين يتحققوا.", "مثال: العدد فردي لو وبس لو n^2 فردي.", "إثبات (p → q): لو n فردي يبقى n^2 فردي. بنستخدم إثبات مباشر. نفترض n فردي، يبقى n = 2k + 1. إذن n^2 = (2k+1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1. يبقى n^2 فردي.", "إثبات (q → p): لو n^2 فردي يبقى n فردي. بنستخدم إثبات غير مباشر (¬p → ¬q) وهو المعاكس. n زوجي يعني n = 2k، يبقى n^2 = 4k^2 = 2(2k^2). يبقى n^2 زوجي."]),
  Ex("s", ["أي if and only if محتاج اتجاهين: الاتجاه الأول (p → q) والاتجاه التاني (q → p). لو أثبت واحد بس، يبقى الإثبات ناقص.", "في المثال: الأول مباشر (فردي ← مربع فردي)، والتاني غير مباشر (زوجي ← مربع زوجي)."]),
  Ex("d", ["الاتجاه التاني بنثبته بالمعاكس: بدل \"n^2 فردي يبقى n فردي\"، أثبت \"n زوجي يبقى n^2 زوجي\".", "لما الاتنين يتحققوا، يبقى p ↔ q صح. ده اللي بيخلي \"فردي\" و\"مربعه فردي\" نفس الحاجة."]),
  Rc(["p ↔ q = اتجاهين", "كل اتجاه ممكن بطريقة مختلفة", "لازم الاتنين"]),

  H("الإثباتات بالمكممات (Proofs with Quantifiers)"),
  S(["Existence proof – sentences expressed with an existential quantifier. Constructive: Find an example (through search) that shows the statement holds. Nonconstructive: Show the statement holds for one example but we do not have the witness example. Typically relies on the proof by contradiction — negate the existentially quantified statement and show that it implies a contradiction.", "Universally quantified statements: Prove the property holds for all examples, can be tricky, proof by cases to divide the proof to the different subgroups may help.", "Counterexamples: use to disprove universal statements. Similar to constructive proofs for existentially quantified statements."],
    ["إثبات الوجود (Existence proof): جمل فيها مكمم وجودي. بنائي (Constructive): لاقي مثال (بالدوران) بيثبت إن الجملة صح. غير بنائي (Nonconstructive): ورّي إن الجملة صح من غير ما يكون عندك المثال نفسه. عادة بيعتمد على الإثبات بالتناقض — انفي الجملة الوجودية وورّي إنها بتوصل لتناقض.", "الجمل المكممة بشكل شامل: أثبت إن الخاصية صح لكل الأمثلة، وده ممكن يكون صعب. الإثبات بالحالات ممكن يساعد بتقسيم الإثبات لمجموعات مختلفة.", "الأمثلة المضادة (Counterexamples): بتستخدم لإبطال الجمل الشاملة. زي الإثباتات البنائية للجمل الوجودية."]),
  Ex("s", ["عشان تثبت \"يوجد x بحيث P(x)\": كفاية تلاقي x واحد. ده إثبات بنائي.", "عشان تثبت \"لكل x، P(x)\": لازم تثبتها للكل، ومش كفاية مثال. وعشان تبطلها: مثال واحد مضاد كفاية."]),
  Ex("d", ["الإثبات غير البنائي غريب شوية: بتثبت إن فيه حاجة موجودة من غير ما تقول هي إيه. مثلا: بتقول لو مفيش، هيحصل تناقض.", "الأمثلة المضادة أهم أداة في الرياضيات: لما تلاقي مثال بيخالف الجملة، الجملة بتبقى غلط فورا."]),
  Rc(["∃: مثال واحد كفاية", "∀: لازم الكل", "مثال مضاد يبطل ∀"]),
  H("Glossary (قاموس المصطلحات)"),
  G([["Vacuous proof", "الإثبات الفارغ", "ڤاكيووس پروف"], ["Trivial proof", "الإثبات التافه", "تريڤيال پروف"], ["Proof by cases", "الإثبات بالحالات", "پروف باي كيسز"], ["Proof of equivalence", "إثبات التكافؤ", "پروف أوف إيكويڤالنس"], ["Existence proof", "إثبات الوجود", "إجزيسْتِنس پروف"], ["Constructive", "بنائي", "كونستركتيڤ"], ["Nonconstructive", "غير بنائي", "نون كونستركتيڤ"], ["Counterexample", "مثال مضاد", "كاونتر إجزامبل"]])
 ],
 quiz: { pass: 70, questions: [
  Q("A vacuous proof works when:", ["The conclusion is always true", "The hypothesis is always false", "Both p and q are true", "The hypothesis is always true"], 1, "If the hypothesis is always false, the implication is always true."),
  Q("A trivial proof works when:", ["The hypothesis is always false", "The conclusion is always true", "p and q are both false", "p implies q is false"], 1, "If the conclusion is always true, the implication is true no matter what p is."),
  Q("Proof by cases is useful when:", ["The statement splits into separate cases", "The statement is a tautology", "There is no conclusion", "The hypothesis is false"], 0, "Each case is proved separately and all cases must hold."),
  Q(r`To prove $p\leftrightarrow q$, we must prove:`, [r`$p\rightarrow q$ only`, r`$q\rightarrow p$ only`, r`Both $p\rightarrow q$ and $q\rightarrow p$`, r`$\neg p\rightarrow\neg q$`], 2, "An equivalence needs both directions."),
  Q("A constructive existence proof:", ["Shows an example that satisfies the statement", "Shows a contradiction", "Shows all cases", "Shows the hypothesis is false"], 0, "Constructive means you find the actual example.")
 ] } });
L.push({ id: 7, title: "Class 7: المجموعات (Sets)", video: "assets/videos/disc-l7.mp4", ytfull: ["1FEEjRCWo6E", "RdbOHQddn3Y", "iSuD96uQ2zU"], note: NOTE,
 summary: [
  H("المجموعة وتعريفها (Set)"),
  S(["Many discrete structures are built using sets. Sets = collection of objects. Examples of discrete structures built with the help of sets: Combinations, Relations, Graphs.", "Definition: A set is a (unordered) collection of objects. These objects are sometimes called elements or members of the set. (Cantor's naive definition)", "Examples: Vowels in the English alphabet V = { a, e, i, o, u }", "First seven prime numbers. X = { 2, 3, 5, 7, 11, 13, 17 }"],
    ["كتير من التركيبات المتقطعة (discrete structures) بتبني بالمجموعات. المجموعات = تجميعة من الأشياء. أمثلة على تركيبات متقطعة بتتبني بالمجموعات: التوافيق (Combinations)، والعلاقات (Relations)، والرسوم البيانية (Graphs).", "التعريف: المجموعة هي تجميعة غير مرتبة من الأشياء. الأشياء دي بتسمى عناصر (elements) أو أعضاء (members). (ده تعريف كانتور البسيط)", "أمثلة: حروف العلة في الأبجدية الإنجليزية V = { a, e, i, o, u }", "أول سبعة أعداد أولية X = { 2, 3, 5, 7, 11, 13, 17 }"]),
  Ex("s", ["المجموعة زي كيس فيه حاجات. الترتيب مش مهم، والتكرار مش مهم. اللي يهم هو: إيه الحاجات اللي جواها.", "بنساويها بحروف كبيرة: A، B، S. وبنكتب العناصر بين قوسين { }."]),
  Ex("d", ["\"غير مرتبة\" معناها إن {1,2,3} هي نفسها {3,2,1}. لكن لو الترتيب مهم، بنستخدم n-tuple (هنشوفها بعدين).", "المجموعات هي أساس كل حاجة في الرياضيات المتقطعة: العلاقات والدوال والرسوم كلها مبنية عليها."]),
  Rc(["المجموعة = تجميعة أشياء", "الترتيب مش مهم", "بنكتبها بـ { }"]),

  H("طرق كتابة المجموعة (Representing Sets)"),
  S(["Representing a set by: 1) Listing (enumerating) the members of the set. 2) Definition by property, using the set builder notation {x | x has property P}.", "Example: Even integers between 50 and 63. 1) E = {50, 52, 54, 56, 58, 60, 62} 2) E = {x | 50 <= x < 63, x is an even integer}", "If enumeration of the members is hard we often use ellipses. Example: a set of integers between 1 and 100: A = {1,2,3 …, 100}", "Important sets: N = {0,1,2,3, …} ; Z = {…, -2,-1,0,1,2, …} ; Z+ = {1,2, 3, …} ; Q = {p/q | p ∈ Z, q ∈ Z, q ≠ 0} ; R"],
    ["بنكتب المجموعة بطريقتين: 1) بسرد (تعداد) العناصر. 2) بالتعريف بالخاصية، باستخدام صيغة باني المجموعة {x | x له الخاصية P}.", "مثال: الأعداد الزوجية بين 50 و 63. 1) E = {50, 52, 54, 56, 58, 60, 62} 2) E = {x | 50 <= x < 63، x عدد صحيح زوجي}", "لو تعداد العناصر صعب، بنستخدم النقط الثلاث (...) . مثال: مجموعة الأعداد الصحيحة بين 1 و 100: A = {1,2,3 …, 100}", "مجموعات مهمة: N = {0,1,2,3, …} ؛ Z = {…, -2,-1,0,1,2, …} ؛ Z+ = {1,2,3, …} ؛ Q = {p/q | p ∈ Z، q ∈ Z، q ≠ 0} ؛ R"]),
  Ex("s", ["طريقة السرد: تكتب كل العناصر. طريقة الخاصية: تكتب الشرط اللي العنصر لازم يحققه.", "الأعداد الزوجية بين 50 و 63 ممكن نكتبها كلها، أو نكتب الشرط: أكبر من أو يساوي 50 وأصغر من 63 وزوجي."]),
  Ex("d", ["خد بالك: 50 <= x < 63 معناها x ممكن 50 لكن مش 63. عشان كده آخر عنصر في السرد 62 مش 64.", "المجموعات المهمة لازم تحفظها: N الأعداد الطبيعية، Z الصحيحة، Z+ الموجبة، Q النسبية، R الحقيقية."]),
  Rc(["سرد أو خاصية", "N, Z, Z+, Q, R", "خلي بالك من الحدود (<= و <)"]),

  H("مفارقة راسل (Russell's Paradox)"),
  S(["Cantor's naive definition of sets leads to Russell's paradox: Let S = { x | x ∉ x }, is a set of sets that are not members of themselves.", "Question: Where does the set S belong to? Is S ∈ S or S ∉ S?", "S ∈ S ?: S does not satisfy the condition so it must hold that S ∉ S. S ∉ S ?: S is included in the set S and hence S ∉ S does not hold.", "A paradox: we cannot decide if S belongs to S or not. Russell’s answer: theory of types – used for sets of sets"],
    ["تعريف كانتور البسيط للمجموعات بيوصل لمفارقة راسل: خد S = {x | x ∉ x}، وهي مجموعة المجموعات اللي مش عضو في نفسها.", "السؤال: المجموعة S نفسها بتنتمي لفين؟ هل S ∈ S ولا S ∉ S؟", "لو S ∈ S: يبقى S مش بتحقق الشرط، فيبقى لازم S ∉ S. ولو S ∉ S: يبقى S داخلة في المجموعة S، فـ S ∉ S مش صح.", "مفارقة: مش قادرين نقرر هل S بتنتمي لنفسها ولا لأ. رد راسل: نظرية الأنواع (theory of types) — بتستخدم لمجموعات المجموعات."]),
  Ex("s", ["الفكرة: مجموعة بتحتوي على كل المجموعات اللي مش بتحتوي على نفسها. لو سألت: هل هي بتحتوي على نفسها؟ أي إجابة بتؤدي لنقيضها.", "ده بيبين إن تعريف \"مجموعة من أي حاجة\" فيه مشكلة منطقية."]),
  Ex("d", ["الحل في الرياضيات الحديثة: نظرية المجموعات المسلماتية (axiomatic set theory) بتمنع تكوين مجموعات ضخمة زي دي.", "مش محتاج تحفظ المفارقة، بس لازم تفهم إن التعريف البسيط مش كافي."]),
  Rc(["S = مجموعة المجموعات اللي مش بتحتوي نفسها", "أي إجابة بتؤدي لتناقض", "الحل: نظرية الأنواع"]),

  H("تساوي المجموعات والمجموعات الخاصة"),
  S(["Definition: Two sets are equal if and only if they have the same elements.", "{1,2,3} = {3,1,2} = {1,2,1,3,2}", "Note: Duplicates don't contribute anything new to a set, so remove them. The order of the elements in a set doesn't contribute anything new.", "Example: Are {1,2,3,4} and {1,2,2,4} equal? No!", "Special sets: The universal set is denoted by U: the set of all objects under the consideration. The empty set is denoted as ∅ or { }."],
    ["التعريف: مجموعتين متساويتين لو وبس لو ليهم نفس العناصر.", "{1,2,3} = {3,1,2} = {1,2,1,3,2}", "ملحوظة: التكرار مش بيضيف حاجة جديدة للمجموعة، فبنشيله. وترتيب العناصر مش بيضيف حاجة.", "مثال: هل {1,2,3,4} و {1,2,2,4} متساويين؟ لأ!", "مجموعات خاصة: المجموعة الشاملة (universal set) رمزها U: كل الأشياء اللي تحت الدراسة. المجموعة الخالية (empty set) رمزها ∅ أو { }."]),
  Ex("s", ["المجموعة مش بتاعت ترتيب ولا تكرار. المهم: نفس العناصر ولا لأ.", "{1,2,3,4} فيها 4، والتانية فيها 2 مكررة وبتحتاج 3، فمش متساويين."]),
  Ex("d", ["U هي \"كل حاجة في الموضوع اللي بنتكلم فيه\". لو بنتكلم عن أرقام، U ممكن تكون كل الأعداد الصحيحة.", "∅ هي المجموعة اللي مفيهاش ولا عنصر. ليها خصائص غريبة، هنشوفها في المحاضرة الجاية."]),
  Rc(["نفس العناصر = نفس المجموعة", "التكرار والترتيب مش مهمين", "U = الكل، ∅ = فاضي"]),

  H("المجموعة الجزئية (Subset)"),
  S(["Definition: A set A is said to be a subset of B if and only if every element of A is also an element of B. We use A ⊆ B to indicate A is a subset of B.", "Alternate way to define A is a subset of B: ∀x (x ∈ A → x ∈ B)", "Theorem: Empty set is a subset of any set. Proof: We must show ∀x (x ∈ ∅ → x ∈ S). Since the empty set does not contain any element, x ∈ ∅ is always False. Then the implication is always True.", "Theorem: Any set S is a subset of itself. ∀x (x ∈ S → x ∈ S) which is trivially True.", "A proper subset: A is a proper subset of B if and only if A ⊆ B and A ≠ B. Notation A ⊂ B."],
    ["التعريف: المجموعة A جزئية من B لو وبس لو كل عنصر في A موجود كمان في B. بنستخدم A ⊆ B.", "طريقة تانية: ∀x (x ∈ A → x ∈ B)", "نظرية: المجموعة الخالية جزئية من أي مجموعة. الإثبات: لازم نورّي ∀x (x ∈ ∅ → x ∈ S). وبما إن المجموعة الخالية مفيهاش أي عنصر، فـ x ∈ ∅ غلط دايما. فالاستلزام صح دايما.", "نظرية: أي مجموعة S جزئية من نفسها. ∀x (x ∈ S → x ∈ S) وده صح تلقائيا.", "المجموعة الجزئية الحقيقية (proper subset): A جزئية حقيقية من B لو A ⊆ B و A ≠ B. الرمز A ⊂ B."]),
  Ex("s", ["A ⊆ B معناها: أي حاجة في A موجودة في B. مثال: {1,2} ⊆ {1,2,3}.", "⊂ معناها جزئية بس مش متساوية: {1,2} ⊂ {1,2,3}. لكن {1,2} مش ⊂ لـ {1,2}."]),
  Ex("d", ["∅ ⊆ S لأي S لأن مفيش عنصر في ∅ يخالف الشرط. ده مثال على الإثبات الفارغ (vacuous proof) اللي شفناه.", "ملحوظة مهمة: مجموعتين متساويتين لو كل واحدة جزئية من التانية. دي طريقة شائعة لإثبات تساوي المجموعات."]),
  Rc(["A ⊆ B: كل عناصر A في B", "∅ ⊆ أي مجموعة", "⊂: جزئية حقيقية (مش متساوية)"]),

  H("الكاردينالية ومجموعة القوى (Cardinality and Power Set)"),
  S(["Definition: Let S be a set. If there are exactly n distinct elements in S, where n is a nonnegative integer, we say S is a finite set and that n is the cardinality of S. The cardinality of S is denoted by | S |.", "V={1 2 3 4 5} → |V|=5 ; A={1,2,3,4, …, 20} → |A| =20 ; |∅|=0", "A set is infinite if it is not finite. The set of natural numbers is an infinite set.", "Definition: Given a set S, the power set of S is the set of all subsets of S. The power set is denoted by P(S).", "P(∅) = { ∅ }, |P(∅)| = 1 ; P({1}) = { ∅, {1} }, |P({1})| = 2 ; P({1,2}) = { ∅, {1}, {2}, {1,2} }, |P({1,2})| = 4 ; P({1,2,3}) = {∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}}, |P({1,2,3})| = 8", "If S is a set with |S| = n then | P(S) | = 2^n"],
    ["التعريف: لو S فيها بالظبط n عنصر مختلف، و n عدد صحيح غير سالب، بنقول إن S مجموعة منتهية (finite) وإن n هي كاردينالية S. الكاردينالية رمزها |S|.", "V = {1,2,3,4,5} ← |V| = 5 ؛ A = {1,2,3,4, …, 20} ← |A| = 20 ؛ |∅| = 0", "المجموعة اللانهائية (infinite) هي اللي مش منتهية. مجموعة الأعداد الطبيعية مجموعة لا نهائية.", "التعريف: لو S مجموعة، مجموعة القوى (power set) بتاعتها هي مجموعة كل المجموعات الجزئية منها. رمزها P(S).", "P(∅) = {∅}، |P(∅)| = 1 ؛ P({1}) = {∅, {1}}، |P({1})| = 2 ؛ P({1,2}) = {∅, {1}, {2}, {1,2}}، |P({1,2})| = 4 ؛ P({1,2,3}) فيها 8 عناصر", "لو S فيها |S| = n يبقى |P(S)| = 2^n"]),
  Ex("s", ["الكاردينالية = عدد العناصر. |{a,b,c}| = 3. المجموعة الخالية |∅| = 0.", "مجموعة القوى = كل المجموعات الجزئية الممكنة. لو عندك {1,2}، الجزئيات: ∅، {1}، {2}، {1,2}. عددهم 4."]),
  Ex("d", ["القانون |P(S)| = 2^n جه من إن كل عنصر عندك فيه اختيارين: تحطه في الجزئية أو لأ. فعدد الاختيارات 2 × 2 × ... = 2^n.", "خد بالك: P(∅) = {∅} فيها عنصر واحد، لأن ∅ نفسها جزئية من ∅. لكن ∅ فيها صفر عناصر."]),
  Rc(["|S| = عدد العناصر", "|P(S)| = 2^n", "P(∅) فيها عنصر واحد"]),

  H("الـ n-tuple وحاصل الضرب الديكارتي (Cartesian Product)"),
  S(["Sets are used to represent unordered collections. Ordered-n tuples are used to represent an ordered collection.", "Definition: An ordered n-tuple (x1, x2, ..., xN) is the ordered collection that has x1 as its first element, x2 as its second element, ..., and xN as its N-th element. Example: Coordinates of a point in the 2-D plane (12, 16)", "Definition: Let S and T be sets. The Cartesian product of S and T, denoted by S x T, is the set of all ordered pairs (s,t), where s ∈ S and t ∈ T. S x T = { (s,t) | s ∈ S ∧ t ∈ T }.", "S = {1,2} and T = {a,b,c} → S x T = { (1,a), (1,b), (1,c), (2,a), (2,b), (2,c) } ; T x S = { (a,1), (a, 2), (b,1), (b,2), (c,1), (c,2) } ; Note: S x T ≠ T x S", "|S x T| = |S| * |T|", "Definition: A subset of the Cartesian product A x B is called a relation from the set A to the set B."],
    ["المجموعات بتستخدم لتمثيل تجميعات غير مرتبة. الـ n-tuple المرتب بيستخدم لتمثيل تجميعة مرتبة.", "التعريف: الـ n-tuple المرتب (x1, x2, ..., xN) هو التجميعة المرتبة اللي فيها x1 كأول عنصر، و x2 كتاني عنصر، و xN كالـ N. مثال: إحداثيات نقطة في المستوى (12, 16).", "التعريف: لو S و T مجموعتين، حاصل الضرب الديكارتي S × T هو مجموعة كل الأزواج المرتبة (s,t) بحيث s ∈ S و t ∈ T. S × T = {(s,t) | s ∈ S ∧ t ∈ T}.", "S = {1,2} و T = {a,b,c} ← S × T = {(1,a), (1,b), (1,c), (2,a), (2,b), (2,c)} ؛ T × S = {(a,1), (a,2), (b,1), (b,2), (c,1), (c,2)} ؛ ملحوظة: S × T ≠ T × S", "|S × T| = |S| × |T|", "التعريف: أي مجموعة جزئية من حاصل الضرب الديكارتي A × B اسمها علاقة (relation) من A لـ B."]),
  Ex("s", ["(1,2) مش زي (2,1). الترتيب مهم في الزوج المرتب.", "حاصل الضرب الديكارتي: خد كل عنصر من S مع كل عنصر من T. لو |S| = 2 و |T| = 3، يبقى عندك 6 أزواج."]),
  Ex("d", ["S × T ≠ T × S لأن الأزواج بتبقى معكوسة. (1,a) مش زي (a,1).", "العلاقة (relation) هي أي مجموعة جزئية من A × B. يعني أي قاعدة بتربط عناصر A بعناصر B. ده أساس قواعد البيانات."]),
  Rc(["n-tuple: مرتب", "S × T: كل الأزواج", "|S × T| = |S| × |T|", "S × T ≠ T × S"]),

  H("عمليات المجموعات (Set Operations)"),
  S(["Definition: The union of A and B, denoted by A ∪ B, is the set that contains those elements that are either in A or in B, or in both. A ∪ B = { x | x ∈ A ∨ x ∈ B }.", "A = {1,2,3,6} B = { 2,4,6,9} → A ∪ B = { 1,2,3,4,6,9 }", "Definition: The intersection of A and B, denoted by A ∩ B, is the set that contains those elements that are in both A and B. A ∩ B = { x | x ∈ A ∧ x ∈ B }. A ∩ B = { 2, 6 }", "Definition: Two sets are called disjoint if their intersection is empty. A={1,2,3,6} B={4,7,8} Are these disjoint? Yes.", "Cardinality of the set union: |A ∪ B| = |A| + |B| - |A ∩ B| — Why this formula? Correct for an over-count. More general rule: the principle of inclusion and exclusion.", "Definition: The difference of A and B, denoted by A - B, is the set containing those elements that are in A but not in B. Example: A= {1,2,3,5,7} B = {1,5,6,8} → A - B ={2,3,7}"],
    ["التعريف: اتحاد A و B، رمزه A ∪ B، هو المجموعة اللي فيها العناصر اللي في A أو في B أو في الاتنين. A ∪ B = {x | x ∈ A ∨ x ∈ B}.", "A = {1,2,3,6} و B = {2,4,6,9} ← A ∪ B = {1,2,3,4,6,9}", "التعريف: تقاطع A و B، رمزه A ∩ B، هو المجموعة اللي فيها العناصر اللي في A وفي B الاتنين. A ∩ B = {x | x ∈ A ∧ x ∈ B}. A ∩ B = {2, 6}", "التعريف: مجموعتين اسمهم منفصلتين (disjoint) لو تقاطعهم فاضي. A = {1,2,3,6} و B = {4,7,8} منفصلتين؟ أيوه.", "كاردينالية الاتحاد: |A ∪ B| = |A| + |B| - |A ∩ B| — ليه؟ عشان نصلح العد المكرر. القاعدة الأعم: مبدأ التضمين والاستبعاد (inclusion and exclusion).", "التعريف: الفرق بين A و B، رمزه A - B، هو المجموعة اللي فيها العناصر اللي في A ومش في B. مثال: A = {1,2,3,5,7} و B = {1,5,6,8} ← A - B = {2,3,7}"]),
  Ex("s", ["∪ = كل حاجة في أي واحدة منهم. ∩ = اللي في الاتنين بس. - = اللي في الأولى بس.", "A ∪ B = {1,2,3,4,6,9}: خدنا كل العناصر من غير تكرار. A ∩ B = {2,6}: العناصر المشتركة."]),
  Ex("d", ["قانون الكاردينالية: |A ∪ B| = |A| + |B| - |A ∩ B|. السبب: لو جمعت |A| + |B|، العناصر المشتركة بتتحسب مرتين، فنطرحها مرة.", "مثال: |A| = 4 و |B| = 4 و |A ∩ B| = 2، يبقى |A ∪ B| = 4 + 4 - 2 = 6. والعد: {1,2,3,4,6,9} فيها 6 عناصر. صح."]),
  Rc(["∪: في أي واحدة", "∩: في الاتنين", "A - B: في A بس", "|A ∪ B| = |A| + |B| - |A ∩ B|"]),
  H("Glossary (قاموس المصطلحات)"),
  G([["Set", "مجموعة", "سيت"], ["Element / member", "عنصر / عضو", "إليمينت"], ["Set builder notation", "صيغة باني المجموعة", "سيت بيلدر نوتيشن"], ["Universal set U", "المجموعة الشاملة", "يونيڤيرسال سيت"], ["Empty set ∅", "المجموعة الخالية", "إمبتي سيت"], ["Subset ⊆", "مجموعة جزئية", "سبسيت"], ["Proper subset ⊂", "جزئية حقيقية", "بروبر سبسيت"], ["Cardinality |S|", "الكاردينالية", "كارديناليتي"], ["Power set P(S)", "مجموعة القوى", "پاور سيت"], ["n-tuple", "الـ n-tuple المرتب", "إن تيوبل"], ["Cartesian product", "حاصل الضرب الديكارتي", "كارتيزيان پروداكت"], ["Union ∪", "الاتحاد", "يونيون"], ["Intersection ∩", "التقاطع", "إنترسيكشن"], ["Disjoint", "منفصلتين", "ديسچوينت"], ["Set difference", "الفرق", "سيت ديفرنس"]])
 ],
 quiz: { pass: 70, questions: [
  Q("Which of these sets is equal to {1,2,3}?", ["{1,2}", "{3,1,2}", "{1,2,4}", "{1,2,2}"], 1, "A set is unordered, so {3,1,2} is the same set."),
  Q("Is the empty set a subset of every set?", ["Yes", "No", "Only of finite sets", "Only of itself"], 0, "The empty set has no elements, so the subset condition holds."),
  Q(r`If $|S| = 3$, what is $|P(S)|$?`, ["3", "6", "8", "9"], 2, "The power set has 2^n elements."),
  Q(r`$A=\{1,2,3\}$ and $B=\{3,4\}$. What is $A\cap B$?`, ["{1,2}", "{3}", "{1,2,3,4}", "{}"], 1, "The intersection contains elements in both sets."),
  Q(r`$A=\{1,2,3\}$ and $B=\{3,4\}$. What is $A-B$?`, ["{1,2}", "{3}", "{4}", "{1,2,4}"], 0, "The difference keeps elements of A that are not in B.")
 ] } });
L.push({ id: 8, title: "Class 8: متممات المجموعات والدوال (Sets and Functions)", video: "assets/videos/disc-l8.mp4", ytfull: ["iSuD96uQ2zU", "0E8ek2FSxWE"], note: NOTE,
 summary: [
  H("المتمم (Complement of a Set)"),
  S(["Definition: Let U be the universal set: the set of all objects under the consideration.", "Definition: The complement of the set A, denoted by Ā, is the complement of A with respect to U. Alternate: Ā = { x | x ∉ A }", "Example: U={1,2,3,4,5,6,7,8} A ={1,3,5,7} → Ā = {2,4,6,8}", "Set difference: A = {1,2,3,6} B = { 2,4,6,9} → A - B = { 1, 3} ; B – A = {4, 9}"],
    ["التعريف: U هي المجموعة الشاملة: كل الأشياء اللي تحت الدراسة.", "التعريف: متمم المجموعة A، رمزه Ā، هو متمم A بالنسبة لـ U. طريقة تانية: Ā = {x | x ∉ A}", "مثال: U = {1,2,3,4,5,6,7,8} و A = {1,3,5,7} ← Ā = {2,4,6,8}", "الفرق: A = {1,2,3,6} و B = {2,4,6,9} ← A - B = {1,3} ؛ B - A = {4,9}"]),
  Ex("s", ["المتمم = كل حاجة في U مش في A. زي ما لو U كل الأرقام من 1 لـ 8، ومتمم الأرقام الفردية هي الأرقام الزوجية.", "الفرق A - B بيشيل من A اللي موجود في B. لو A فيها 6 و B فيها 6، الـ 6 بتتشال من A - B."]),
  Ex("d", ["خد بالك: A - B مش زي B - A. في المثال: A - B = {1,3}، لكن B - A = {4,9}.", "المتمم بيعتمد على U. لو غيرت U، المتمم بيتغير. لو U = {1,2,3} و A = {1}، يبقى Ā = {2,3}."]),
  Rc(["Ā = كل حاجة في U مش في A", "A - B ≠ B - A"]),

  H("متطابقات المجموعات (Set Identities)"),
  S(["Set Identities (analogous to logical equivalences)", "Identity: A ∪ ∅ = A ; A ∩ U = A", "Domination: A ∪ U = U ; A ∩ ∅ = ∅", "Idempotent: A ∪ A = A ; A ∩ A = A", "Double complement: (Ā)‾ = A", "Commutative: A ∪ B = B ∪ A ; A ∩ B = B ∩ A", "Associative: A ∪ (B ∪ C) = (A ∪ B) ∪ C", "Distributive: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) ; A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)", "DeMorgan: (A ∩ B)‾ = Ā ∪ B̄ ; (A ∪ B)‾ = Ā ∩ B̄", "Absorption: A ∪ (A ∩ B) = A ; A ∩ (A ∪ B) = A", "Complement Laws: A ∪ Ā = U ; A ∩ Ā = ∅", "Set identities can be proved using membership tables."],
    ["متطابقات المجموعات (زي التكافؤات المنطقية بالظبط)", "المحايد: A ∪ ∅ = A ؛ A ∩ U = A", "السيطرة: A ∪ U = U ؛ A ∩ ∅ = ∅", "التكرار: A ∪ A = A ؛ A ∩ A = A", "المتمم المزدوج: متمم متمم A = A", "الإبدال: A ∪ B = B ∪ A ؛ A ∩ B = B ∩ A", "التجميع: A ∪ (B ∪ C) = (A ∪ B) ∪ C", "التوزيع: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) ؛ A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)", "دي مورجان: متمم (A ∩ B) = Ā ∪ B̄ ؛ متمم (A ∪ B) = Ā ∩ B̄", "الامتصاص: A ∪ (A ∩ B) = A ؛ A ∩ (A ∪ B) = A", "قوانين المتمم: A ∪ Ā = U ؛ A ∩ Ā = ∅", "متطابقات المجموعات ممكن تثبت بجداول العضوية (membership tables)."]),
  Ex("s", ["كل قانون في المنطق ليه نسخة في المجموعات: ∨ بقت ∪، و ∧ بقت ∩، و T بقت U، و F بقت ∅.", "دي مورجان للمجموعات: متمم التقاطع = اتحاد المتممين. ومتمم الاتحاد = تقاطع المتممين."]),
  Ex("d", ["جدول العضوية: بتكتب كل احتمال لعضوية عنصر (في A؟ في B؟)، وبعدين تشوف هو في الطرفين ولا لأ. لو النتيجة نفسها، يبقى المجموعتين متساويتين.", "الامتصاص قانون غريب شكله: A ∪ (A ∩ B) = A. المنطق: أي حاجة في A أو في (A و B) هي في A أصلا."]),
  Rc(["نفس قوانين المنطق بس بـ ∪ ∩", "متمم (A ∩ B) = Ā ∪ B̄", "الامتصاص: A ∪ (A ∩ B) = A"]),

  H("الاتحادات والتقاطعات العامة (Generalized Unions and Intersections)"),
  S(["Definition: The union of a collection of sets is the set that contains those elements that are members of at least one set in the collection. ∪(i=1..n) Ai = { A1 ∪ A2 ∪ ... ∪ An }", "Example: Let Ai= {1,2,...,i} i =1,2,...,n → ∪(i=1..n) Ai = { 1 , 2 ,..., n }", "Definition: The intersection of a collection of sets is the set that contains those elements that are members of all sets in the collection. ∩(i=1..n) Ai = { A1 ∩ A2 ∩ ... ∩ An }", "Let Ai = {1,2,...,i} i =1,2,...,n → ∩(i=1..n) Ai = {1}"],
    ["التعريف: اتحاد تجميعة من المجموعات هو المجموعة اللي فيها العناصر اللي بتنتمي لمجموعة واحدة على الأقل من التجميعة. ∪(i=1..n) Ai = {A1 ∪ A2 ∪ ... ∪ An}", "مثال: لو Ai = {1,2,...,i} لكل i من 1 لـ n ← ∪(i=1..n) Ai = {1,2,...,n}", "التعريف: تقاطع تجميعة من المجموعات هو المجموعة اللي فيها العناصر اللي بتنتمي لكل المجموعات في التجميعة. ∩(i=1..n) Ai = {A1 ∩ A2 ∩ ... ∩ An}", "لو Ai = {1,2,...,i} لكل i ← ∩(i=1..n) Ai = {1}"]),
  Ex("s", ["الاتحاد العام = كل حاجة ظهرت في أي مجموعة. التقاطع العام = اللي موجود في كل المجموعات.", "في المثال: A1 = {1}، A2 = {1,2}، A3 = {1,2,3}. الاتحاد = {1,2,3}، والتقاطع = {1} (لأن 1 بس موجود في الكل)."]),
  Ex("d", ["الرمز ∪ و ∩ بيتكتبوا بشكل عام للـ n مجموعة. في الرياضيات المتقطعة ده بيستخدم في تعريفات كتير.", "لاحظ: التقاطع بيبقى أصغر أو يساوي أصغر مجموعة، والاتحاد بيبقى أكبر أو يساوي أكبر مجموعة."]),
  Rc(["اتحاد عام: في أي مجموعة", "تقاطع عام: في كل المجموعات", "المثال: اتحاد = {1..n}، تقاطع = {1}"]),

  H("تمثيل المجموعات في الكمبيوتر (Computer Representation of Sets)"),
  S(["How to represent sets in the computer? One solution: Data structures like a list. A better solution: Assign a bit in a bit string to each element in the universal set and set the bit to 1 if the element is present otherwise use 0", "All possible elements: U={1 2 3 4 5} ; Assume A={2,5} → A = 01001 ; Assume B={1,5} → B = 10001", "The union is modeled with a bitwise or: A ∨ B = 11001", "The intersection is modeled with a bitwise and: A ∧ B = 00001", "The complement is modeled with a bitwise negation: Ā = 10110"],
    ["إزاي نمثل المجموعات في الكمبيوتر؟ حل: هيكل بيانات زي قائمة. حل أحسن: نخصص بت لكل عنصر في المجموعة الشاملة، والبت يبقى 1 لو العنصر موجود و 0 لو مش موجود.", "كل العناصر الممكنة: U = {1,2,3,4,5} ؛ لو A = {2,5} ← A = 01001 ؛ لو B = {1,5} ← B = 10001", "الاتحاد بيتمثل بـ bitwise or: A ∨ B = 11001", "التقاطع بيتمثل بـ bitwise and: A ∧ B = 00001", "المتمم بيتمثل بـ bitwise negation: Ā = 10110"]),
  Ex("s", ["كل بت بتمثل عنصر. 01001 معناها: العنصر التاني والخامس موجودين، والباقي لأ.", "الاتحاد بـ OR، التقاطع بـ AND، المتمم بـ NOT. نفس عمليات المنطق اللي شفناها في Class 2."]),
  Ex("d", ["01001 و 10001: OR بتدي 11001 (العناصر 1 و 2 و 5). AND بتدي 00001 (العنصر 5 بس). NOT لـ 01001 بتدي 10110.", "الطريقة دي سريعة جدا في الكمبيوتر: عمليات بت واحدة، بدل مقارنة قوائم طويلة."]),
  Rc(["بت لكل عنصر", "OR = اتحاد، AND = تقاطع", "NOT = متمم"]),

  H("الدوال (Functions)"),
  S(["Definition: Let A and B be two sets. A function from A to B, denoted f : A → B, is an assignment of exactly one element of B to each element of A. We write f(a) = b to denote the assignment of b to an element a of A by the function f.", "Representations of functions: 1. Explicitly state the assignments in between elements of the two sets. 2. Compactly by a formula.", "Example 1: A = {1,2,3} and B = {a,b,c}, f defined as 1→c, 2→a, 3→c. Is f a function? Yes. each element of A is assigned an element from B", "Example 2: g defined as 1→b (and 1→c). Is g a function? No. g(1) is assigned both c and b.", "Example 3: A = {0,1,2,3,4,5,6,7,8,9}, B = {0,1,2}, h(x) = x mod 3"],
    ["التعريف: لو A و B مجموعتين، الدالة من A لـ B، رمزها f : A → B، هي إسناد عنصر واحد بالظبط من B لكل عنصر في A. بنكتب f(a) = b.", "تمثيل الدوال: 1) نكتب الإسنادات صريحة. 2) بصيغة مختصرة.", "مثال 1: A = {1,2,3} و B = {a,b,c}، والدالة f: 1→c، 2→a، 3→c. هل f دالة؟ أيوه، كل عنصر في A مسند لعنصر من B.", "مثال 2: g معرّفة 1→b و 1→c. هل g دالة؟ لأ، لأن g(1) مسندة لـ c و b مع بعض.", "مثال 3: A = {0..9}، B = {0,1,2}، h(x) = x mod 3"]),
  Ex("s", ["الدالة لازم تسند لكل عنصر في A عنصر واحد بس. لو عنصر ليه أكتر من إسناد، مش دالة.", "mod 3 معناها باقي القسمة على 3: 7 mod 3 = 1، لأن 7 = 2×3 + 1."]),
  Ex("d", ["كل عنصر في A لازم يبقى ليه إسناد. لو عنصر في A مفيهوش إسناد، مش دالة.", "ممكن عنصرين في A يروحوا لنفس العنصر في B (زي 1→c و 3→c). ده مسموح في الدالة العادية."]),
  Rc(["لكل عنصر في A عنصر واحد في B", "إسنادين لعنصر = مش دالة", "f(a) = b"]),

  H("مجال ومدى الدالة (Domain, Codomain, Range)"),
  S(["Let f be a function from A to B. We say that A is the domain of f and B is the codomain of f.", "If f(a) = b, b is the image of a and a is a pre-image of b.", "The range of f is the set of all images of elements of A. Also, if f is a function from A to B, we say f maps A to B.", "Example: A = {1,2,3}, B = {a,b,c}, f: 1→c, 2→a, 3→c. Image of 1? c. Pre-image of a? 2. Domain {1,2,3}. Codomain {a,b,c}. Range {a,c}.", "Image of a subset: f(S) = { f(s) | s ∈ S }. Let S = {1,3} then image f(S) = {c}."],
    ["لو f دالة من A لـ B: بنقول إن A هي مجال (domain) f، و B هي المجال المقابل (codomain) f.", "لو f(a) = b: يبقى b صورة (image) a، و a أصل (pre-image) b.", "المدى (range) بتاع f هو مجموعة كل صور عناصر A. كمان بنقول إن f بتحول A لـ B.", "مثال: A = {1,2,3}، B = {a,b,c}، f: 1→c، 2→a، 3→c. صورة 1؟ c. أصل a؟ 2. المجال {1,2,3}. المجال المقابل {a,b,c}. المدى {a,c}.", "صورة مجموعة جزئية: f(S) = {f(s) | s ∈ S}. لو S = {1,3} يبقى صورة f(S) = {c}."]),
  Ex("s", ["المجال = اللي بتدخل. المدى = اللي بيطلع فعلا. المجال المقابل = اللي ممكن يطلع.", "في المثال: المدى {a,c} بس، لأن b مفيش حاجة بتروح ليه."]),
  Ex("d", ["المدى دايما مجموعة جزئية من المجال المقابل. ممكن يكون أصغر، زي هنا: المدى {a,c} ⊂ {a,b,c}.", "صورة مجموعة: خد كل عناصر المجموعة، شوف صورهم، واجمعهم في مجموعة."]),
  Rc(["domain = الداخل", "codomain = الممكن", "range = اللي طلع فعلا"]),

  H("الدوال المتقابلة والشاملة (Injective, Surjective, Bijective)"),
  S(["Definition: A function f is one-to-one, or injective, if and only if f(x) = f(y) implies x = y for all x, y in the domain of f. A function is an injection if it is one-to-one.", "Alternate: A function is one-to-one if and only if f(x) ≠ f(y), whenever x ≠ y.", "Example: 1→c, 2→a, 3→c is not one-to-one since f(1) = f(3) = c, and 1 ≠ 3. Example: g : Z → Z, g(x) = 2x - 1 is one-to-one: if 2a - 1 = 2b - 1 then a = b.", "Definition: A function f from A to B is onto, or surjective, if and only if for every b ∈ B there is an element a ∈ A such that f(a) = b. Alternative: all co-domain elements are covered", "Definition: A function f is a bijection if it is both one-to-one and onto.", "Note: Let f be a function from a set A to itself, where A is finite. f is one-to-one if and only if f is onto. This is not true for A an infinite set. f : Z → Z, f(z) = 2 * z is one-to-one but not onto (3 has no pre-image)."],
    ["التعريف: الدالة f اسمها واحد-لواحد (one-to-one أو injective) لو وبس لو f(x) = f(y) معناها x = y لكل x و y في مجال f. والاسم التاني للدالة دي: injection.", "طريقة تانية: الدالة واحد-لواحد لو وبس لو f(x) ≠ f(y) كل ما x ≠ y.", "مثال: 1→c، 2→a، 3→c مش واحد-لواحد لأن f(1) = f(3) = c و 1 ≠ 3. مثال: g : Z → Z، g(x) = 2x - 1 واحد-لواحد: لو 2a - 1 = 2b - 1 يبقى a = b.", "التعريف: الدالة f من A لـ B اسمها شاملة (onto أو surjective) لو وبس لو لكل b ∈ B فيه عنصر a ∈ A بحيث f(a) = b. يعني كل عناصر المجال المقابل مغطاة.", "التعريف: الدالة f اسمها تقابل (bijection) لو هي واحد-لواحد وشاملة في نفس الوقت.", "ملحوظة: لو f دالة من مجموعة A لنفسها و A منتهية، يبقى f واحد-لواحد لو وبس لو شاملة. ده مش صح لو A لا نهائية. f : Z → Z، f(z) = 2z واحد-لواحد بس مش شاملة (3 مفيش ليه أصل)."]),
  Ex("s", ["injective: مفيش عنصرين بيروحوا لنفس الحاجة. surjective: كل حاجة في B فيه حاجة بتروح ليه. bijective: الاتنين.", "g(x) = 2x - 1 واحد-لواحد لأن لو خرجين متساويين يبقى الدخلين متساويين."]),
  Ex("d", ["f(z) = 2z على الأعداد الصحيحة: واحد-لواحد (كل z بيدي خرج مختلف)، لكن مش شاملة لأن الأعداد الفردية مش بتيجي من أي z صحيح.", "القاعدة \"واحد-لواحد = شاملة\" للمجموعات المنتهية بس. للانهائية بتفشل."]),
  Rc(["injective: مفيش تكرار في الخرج", "surjective: كل B مغطى", "bijection: الاتنين مع بعض"]),
  H("Glossary (قاموس المصطلحات)"),
  G([["Complement", "المتمم", "كومپليمينت"], ["Set identity", "متطابقة مجموعات", "سيت أيدنتيتي"], ["Membership table", "جدول العضوية", "ميمبرشيب تيبل"], ["Absorption law", "قانون الامتصاص", "أبسورپشن لو"], ["Generalized union", "الاتحاد العام", "چينيرالايزد يونيون"], ["Bit string", "سلسلة بتات", "بت سترينج"], ["Function f: A → B", "دالة", "فانكشن"], ["Domain", "المجال", "دوماين"], ["Codomain", "المجال المقابل", "كودوماين"], ["Range", "المدى", "رينچ"], ["Image", "صورة", "إيميج"], ["Pre-image", "أصل", "پري إيميج"], ["Injective", "واحد-لواحد", "إنجكتيڤ"], ["Surjective", "شاملة", "سيرچكتيڤ"], ["Bijective", "تقابل", "بايجكتيڤ"]])
 ],
 quiz: { pass: 70, questions: [
  Q(r`$U=\{1,2,3,4,5\}$ and $A=\{1,3\}$. What is the complement of $A$?`, ["{1,3}", "{2,4,5}", "{1,2,3,4,5}", "{}"], 1, "The complement has the elements of U that are not in A."),
  Q(r`Which one is DeMorgan's law for sets?`, [r`$\overline{A\cap B}=\overline{A}\cup\overline{B}$`, r`$\overline{A\cap B}=\overline{A}\cap\overline{B}$`, r`$A\cap B=B\cap A$`, r`$A\cup A=A$`], 0, "The complement of an intersection is the union of the complements."),
  Q("In a bit string for sets, the union is modeled with:", ["bitwise and", "bitwise or", "bitwise not", "bitwise xor"], 1, "The union uses bitwise or."),
  Q("A function must assign to each element of A:", ["No element of B", "Exactly one element of B", "At least two elements of B", "Any number of elements of B"], 1, "Each element of A gets exactly one element of B."),
  Q("A function that is both one-to-one and onto is called:", ["An injection", "A surjection", "A bijection", "A relation"], 2, "A bijection is one-to-one and onto.")
 ] } });
L.push({ id: 9, title: "Class 9: الدوال — التزايد والعكس والتركيب (Functions)", video: "assets/videos/disc-l9.mp4", ytfull: ["0E8ek2FSxWE", "S7jh1BH_UU8"], note: NOTE,
 summary: [
  H("الدالة والمجال والمدى (Functions: Domain, Codomain, Range)"),
  S(["Definition: Let A and B be two sets. A function from A to B, denoted f : A → B, is an assignment of exactly one element of B to each element of A.", "Let A = {1,2,3} and B = {a,b,c}, f: 1→c, 2→a, 3→c. Image of 1 is c. Pre-image of a is 2. Domain {1,2,3}. Codomain {a,b,c}. Range {a,c}.", "Image of a subset: f(S) = { f(s) | s ∈ S }. Let S = {1,3} then image f(S) = {c}."],
    ["التعريف: لو A و B مجموعتين، الدالة من A لـ B، رمزها f : A → B، هي إسناد عنصر واحد بالظبط من B لكل عنصر في A.", "لو A = {1,2,3} و B = {a,b,c}، f: 1→c، 2→a، 3→c: صورة 1 هي c، وأصل a هو 2. المجال {1,2,3}. المجال المقابل {a,b,c}. المدى {a,c}.", "صورة مجموعة جزئية: f(S) = {f(s) | s ∈ S}. لو S = {1,3} يبقى f(S) = {c}."]),
  Ex("s", ["المجال = الداخل، المجال المقابل = الممكن، المدى = اللي طلع فعلا.", "المدى هنا {a,c} لأن b مفيش حاجة بتروح ليه."]),
  Ex("d", ["المدى دايما جزئية من المجال المقابل. لو المدى = المجال المقابل، يبقى الدالة شاملة (onto).", "الصورة والعكس: صورة 1 هي c، وأصل c هو 1 أو 3 (لأن الاتنين بيروحوا لـ c)."]),
  Rc(["domain / codomain / range", "range ⊆ codomain", "صورة وأصل"]),

  H("الأنواع الثلاثة: واحد-لواحد، شامل، تقابل"),
  S(["Injective: f(x) = f(y) implies x = y. Alternate: f(x) ≠ f(y) whenever x ≠ y.", "Example: 1→c, 2→a, 3→c is not one-to-one. g : Z → Z, g(x) = 2x - 1 is one-to-one.", "Surjective: for every b ∈ B there is an element a ∈ A such that f(a) = b. Alternative: all co-domain elements are covered.", "Bijection: both one-to-one and onto.", "Theorem: Let f be a function f: A → A from a set A to itself, where A is finite. Then f is one-to-one if and only if f is onto.", "Example: g : W → W (whole numbers), g(n) = floor(n/2). 0→0, 1→0, 2→1, 3→1. g is onto but not 1-1 (g(0) = g(1) = 0)."],
    ["واحد-لواحد (injective): f(x) = f(y) معناها x = y. طريقة تانية: f(x) ≠ f(y) كل ما x ≠ y.", "مثال: 1→c، 2→a، 3→c مش واحد-لواحد. g : Z → Z، g(x) = 2x - 1 واحد-لواحد.", "شاملة (surjective): لكل b ∈ B فيه a ∈ A بحيث f(a) = b. يعني كل عناصر المجال المقابل مغطاة.", "تقابل (bijection): واحد-لواحد وشاملة في نفس الوقت.", "نظرية: لو f دالة f: A → A من مجموعة A لنفسها و A منتهية، يبقى f واحد-لواحد لو وبس لو شاملة.", "مثال: g : W → W (الأعداد الكلية)، g(n) = floor(n/2). 0→0، 1→0، 2→1، 3→1. الدالة شاملة بس مش واحد-لواحد."]),
  Ex("s", ["floor(n/2) معناها أقرب عدد صحيح أصغر من أو يساوي n/2. فـ 1/2 = 0.5، والـ floor بتاعها 0.", "شاملة لأن 0 و 1 و 2 و 3 كلهم بيطلعوا. مش واحد-لواحد لأن 0 و 1 الاتنين بيروحوا لـ 0."]),
  Ex("d", ["القاعدة \"واحد-لواحد = شاملة\" بتشتغل بس لو الدالة من مجموعة لنفسها وهي منتهية. في المثال ده A = W لا نهائية، فالقاعدة مش بتشتغل.", "ده مهم في الامتحانات: لازم تلاحظ هل المجموعة منتهية ولا لأ."]),
  Rc(["injective: مفيش خرجين متساويين لدخلين مختلفين", "surjective: كل المجال المقابل مغطى", "bijection = الاتنين"]),

  H("دوال على الأعداد الحقيقية (Functions on Real Numbers)"),
  S(["Definition: Let f1 and f2 be functions from A to R (reals). Then f1 + f2 and f1 * f2 are also functions from A to R defined by (f1 + f2)(x) = f1(x) + f2(x) ; (f1 * f2)(x) = f1(x) * f2(x).", "Assume f1(x) = x - 1 ; f2(x) = x^3 + 1 then (f1 + f2)(x) = x^3 + x ; (f1 * f2)(x) = x^4 - x^3 + x - 1.", "Strictly increasing: f(x) > f(y) whenever x > y. Strictly decreasing: f(x) < f(y) whenever x > y.", "Example: g : R → R, g(x) = 2x - 1. For x > y holds 2x > 2y and subsequently 2x - 1 > 2y - 1. Thus g is strictly increasing.", "Note: Strictly increasing and strictly decreasing functions are one-to-one."],
    ["التعريف: لو f1 و f2 دوال من A لـ R (الأعداد الحقيقية)، يبقى f1 + f2 و f1 * f2 دوال من A لـ R معرّفة بـ (f1 + f2)(x) = f1(x) + f2(x) ؛ (f1 * f2)(x) = f1(x) × f2(x).", "لو f1(x) = x - 1 و f2(x) = x^3 + 1: يبقى (f1 + f2)(x) = x^3 + x ؛ و (f1 × f2)(x) = x^4 - x^3 + x - 1.", "متزايدة تماما (strictly increasing): f(x) > f(y) كل ما x > y. ومتناقصة تماما (strictly decreasing): f(x) < f(y) كل ما x > y.", "مثال: g : R → R، g(x) = 2x - 1. لو x > y يبقى 2x > 2y، وبالتالي 2x - 1 > 2y - 1. يبقى g متزايدة تماما.", "ملحوظة: الدوال المتزايدة تماما والمتناقصة تماما هي واحد-لواحد."]),
  Ex("s", ["جمع وضرب الدوال: بتجمع أو تضرب القيم عند نفس x. مش بتجمع الدوال نفسها.", "متزايدة تماما: كل ما x يكبر، الخرج يكبر. 2x - 1 بتزيد لأن المعامل 2 موجب."]),
  Ex("d", ["مثال الضرب: (x-1)(x^3+1) = x^4 + x - x^3 - 1 = x^4 - x^3 + x - 1. ده فك أقواس عادي.", "المتزايدة والمتناقصة تماما واحد-لواحد: لو الخرج مختلف، الدخل لازم يكون مختلف. عكس الـ one-to-one بالظبط."]),
  Rc(["f1 + f2 و f1 × f2 دوال جديدة", "متزايدة: x أكبر ← f(x) أكبر", "متزايدة/متناقصة تماما ← واحد-لواحد"]),

  H("دالة الهوية والدالة العكسية (Identity and Inverse Functions)"),
  S(["Definition: Let A be a set. The identity function on A is the function iA: A → A where iA(x) = x. Let A = {1,2,3} then iA(1) = 1, iA(2) = 2, iA(3) = 3.", "Definition: Let f be a bijection from set A to set B. The inverse function of f is the function that assigns to an element b from B the unique element a in A such that f(a) = b. The inverse function of f is denoted by f⁻¹. Hence, f⁻¹(b) = a, when f(a) = b. If the inverse function of f exists, f is called invertible.", "Note: if f is not a bijection then it is not possible to define the inverse function of f.", "Assume f is not one-to-one: one element of B is mapped to two different elements — the inverse is not a function.", "Assume f is not onto: one element of B is not assigned any value — the inverse is not a function.", "Let g : R → R, where g(x) = 2x - 1. y = 2x - 1 => y + 1 = 2x => (y+1)/2 = x. Define g⁻¹(y) = (y+1)/2. Test: g(3) = 5, g⁻¹(5) = 3 ; g(10) = 19, g⁻¹(19) = 10."],
    ["التعريف: لو A مجموعة، دالة الهوية (identity function) على A هي iA: A → A بحيث iA(x) = x. لو A = {1,2,3} يبقى iA(1) = 1، iA(2) = 2، iA(3) = 3.", "التعريف: لو f تقابل (bijection) من A لـ B، الدالة العكسية لـ f هي الدالة اللي بتسند لكل b من B العنصر الوحيد a في A اللي f(a) = b. رمزها f⁻¹. يعني f⁻¹(b) = a لما f(a) = b. لو الدالة العكسية موجودة، f اسمها قابلة للعكس (invertible).", "ملحوظة: لو f مش تقابل، مش ممكن نعرّف الدالة العكسية.", "لو f مش واحد-لواحد: عنصر في B بيروح ليه عنصرين مختلفين — العكس مش دالة.", "لو f مش شاملة: عنصر في B مش مسند لأي حاجة — العكس مش دالة.", "لو g : R → R، g(x) = 2x - 1: y = 2x - 1 ← y + 1 = 2x ← (y+1)/2 = x. نعرّف g⁻¹(y) = (y+1)/2. اختبار: g(3) = 5 و g⁻¹(5) = 3 ؛ g(10) = 19 و g⁻¹(19) = 10."]),
  Ex("s", ["دالة الهوية بترجع نفس الدخل زي ما هو. عكسها هي نفسها.", "عشان تلاقي العكس: خلي y = f(x)، وحل لـ x بدلالة y. في المثال: y = 2x - 1، يبقى x = (y+1)/2."]),
  Ex("d", ["ليه لازم تقابل؟ لو مش واحد-لواحد، عنصر في B هيبقى ليه أكتر من أصل، فمش هنعرف نختار. لو مش شاملة، عنصر في B مش هيلاقي أصل.", "اختبار العكس: g(g⁻¹(x)) = x و g⁻¹(g(x)) = x. لو الاتنين صح، العكس صح."]),
  Rc(["iA(x) = x", "العكس موجود بس للتقابل", "الخطوة: y = f(x) وحل لـ x"]),

  H("تركيب الدوال (Composition of Functions)"),
  S(["Definition: Let f be a function from set A to set B and let g be a function from set B to set C. The composition of the functions g and f, denoted by g∘f is defined by (g∘f)(a) = g(f(a)).", "Let A = {1,2,3}, g : A → A (1→3, 2→1, 3→2), f: A → B (1→b, 2→a, 3→d). f∘g : 1→d, 2→b, 3→a", "Let f(x) = 2x and g(x) = x^2. (f∘g)(x) = f(g(x)) = f(x^2) = 2(x^2) ; (g∘f)(x) = g(f(x)) = g(2x) = (2x)^2 = 4x^2", "Note that the order of the function composition matters", "(f∘f⁻¹)(x) = x and (f⁻¹∘f)(x) = x, for all x."],
    ["التعريف: لو f دالة من A لـ B و g دالة من B لـ C، تركيب الدالتين g و f، رمزه g∘f، معرّف بـ (g∘f)(a) = g(f(a)).", "لو A = {1,2,3}، g : A → A (1→3، 2→1، 3→2)، f: A → B (1→b، 2→a، 3→d): يبقى f∘g: 1→d، 2→b، 3→a.", "لو f(x) = 2x و g(x) = x^2: (f∘g)(x) = f(g(x)) = f(x^2) = 2x^2 ؛ (g∘f)(x) = g(f(x)) = g(2x) = (2x)^2 = 4x^2", "ملحوظة: ترتيب التركيب مهم.", "(f∘f⁻¹)(x) = x و (f⁻¹∘f)(x) = x لكل x."]),
  Ex("s", ["g∘f معناها: ابدأ بـ f الأول، وبعدين g. يعني g(f(x)).", "في المثال: f(x) = 2x و g(x) = x^2. f∘g = 2x^2، لكن g∘f = 4x^2. مختلفين!"]),
  Ex("d", ["f∘g معناها f(g(x)) — لاحظ إن الدالة اللي على اليمين بتتنفذ الأول.", "تركيب الدالة مع عكسها بيرجع x: f(f⁻¹(x)) = x. ده أسهل اختبار إن العكس صح."]),
  Rc(["(g∘f)(a) = g(f(a))", "الترتيب مهم", "f∘f⁻¹ = x"]),

  H("دوال مهمة: floor و ceiling"),
  S(["The floor function assigns a real number x the largest integer that is less than or equal to x. The floor function is denoted by floor(x).", "The ceiling function assigns to the real number x the smallest integer that is greater than or equal to x. The ceiling function is denoted by ceil(x).", "Other important functions: Factorials: n! = n(n-1) such that 1! = 1"],
    ["دالة الأرضية (floor) بتسند للعدد الحقيقي x أكبر عدد صحيح أصغر من أو يساوي x. رمزها floor(x).", "دالة السقف (ceiling) بتسند للعدد الحقيقي x أصغر عدد صحيح أكبر من أو يساوي x. رمزها ceil(x).", "دوال مهمة تانية: المضروب (Factorial): n! = n(n-1) ... بحيث 1! = 1."]),
  Ex("s", ["floor بتقرب لتحت: floor(2.7) = 2، floor(2) = 2، floor(-1.2) = -2.", "ceil بتقرب لفوق: ceil(2.1) = 3، ceil(2) = 2، ceil(-1.2) = -1."]),
  Ex("d", ["خد بالك من الأعداد السالبة: floor(-1.2) = -2 مش -1، لأن -2 أصغر من -1.2.", "المضروب: 5! = 5×4×3×2×1 = 120. و 0! = 1 (بالاتفاق)."]),
  Rc(["floor: لتحت", "ceil: لفوق", "n! = n × (n-1) × ... × 1"]),
  H("Glossary (قاموس المصطلحات)"),
  G([["Identity function", "دالة الهوية", "أيدنتيتي فانكشن"], ["Inverse function", "الدالة العكسية", "إنڤيرس فانكشن"], ["Invertible", "قابلة للعكس", "إنڤيرتيبل"], ["Composition g∘f", "تركيب الدوال", "كومپوزيشن"], ["Strictly increasing", "متزايدة تماما", "ستريكتلي إنكريسينج"], ["Strictly decreasing", "متناقصة تماما", "ستريكتلي ديكريسنج"], ["Floor function", "دالة الأرضية", "فلور فانكشن"], ["Ceiling function", "دالة السقف", "سيلينج فانكشن"], ["Factorial", "المضروب", "فاكتوريال"], ["Bijection", "تقابل", "بايجكتيڤ"]])
 ],
 quiz: { pass: 70, questions: [
  Q("A function that is one-to-one but not onto on an infinite set:", ["Does not exist", "Exists, for example f(z) = 2z on Z", "Exists only on finite sets", "Is always a bijection"], 1, "f(z) = 2z is one-to-one but odd numbers have no pre-image."),
  Q("The identity function iA(x) equals:", ["0", "1", "x", "A"], 2, "The identity function returns the input."),
  Q("An inverse function exists only if f is:", ["One-to-one", "Onto", "A bijection", "Increasing"], 2, "A bijection is needed for the inverse to be a function."),
  Q(r`$f(x)=2x$ and $g(x)=x^2$. What is $(f\circ g)(x)$?`, [r`$2x^2$`, r`$4x^2$`, r`$x^2+2x$`, r`$2x$`], 0, "f(g(x)) = 2(x^2) = 2x^2."),
  Q("What is floor(2.9)?", ["2", "3", "2.9", "0"], 0, "The floor is the largest integer less than or equal to 2.9.")
 ] } });
window.STUDY.subjects.splice(2, 0, {
  id: "discrete", title: "Discrete Math", ar: "الرياضيات المنفصلة",
  desc: "CS 441 — سلايدات الدكتور Hauskrecht (جامعة بيتسبرج). 9 محاضرات.",
  active: true, lectures: L
});
})();
