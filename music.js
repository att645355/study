/* ===== music-app shell for the study site (كورسات الكلية) ===== */
(function(){
"use strict";

var app=document.getElementById("app");

/* ---------- data ---------- */
var DATA={
  courses:[
    {
      id:"semi",
      name:"أشباه موصلات",
      en:"Semiconductor Physics",
      tag:"مادة كلية",
      dir:"media/semi",
      logo:"media/semi/logo.png",
      desc:"مادة أشباه الموصلات — الشرح من ملف المحاضرة نفسه: بنمشي على كل جزء، نقراه ونترجمه ونشرحه، وفي الآخر ملخص وأهم نقاط واختبار على شكل الامتحان.",
      slots:[],
      exams:[
        {y:"2025",title:"فاينل ٢٠٢٥",meta:"يناير ٢٠٢٥ · الفصل الأول · الزمن ساعتين · الدرجة ٦٠",mins:120,drive:"1-eajntkmJifZhgnBfO3axliBV2sVbEqf",topics:["مكافئ المقاومات", "قدرة", "نجمة-دلتا", "عُقد", "ميش", "ثيفينين", "ملفات ومكثفات", "أوب أمب", "DAC", "ذاكرة"],nq:4,pages:["media/semi/exams/2025-p1.jpg","media/semi/exams/2025-p2.jpg"]},
        {y:"2022",title:"فاينل ٢٠٢٢",meta:"يناير ٢٠٢٢ · الزمن ٣ ساعات · الدرجة ٦٠",mins:180,drive:"12H5RdtMrpVcaBGe0esImbsWt9cD6ztUA",topics:["ثيفينين", "أوب أمب", "DAC", "ترانزستور", "SRAM"],nq:4,pages:["media/semi/exams/2022-p1.jpg","media/semi/exams/2022-p2.jpg"]},
        {y:"2021",title:"فاينل ٢٠٢١",meta:"يناير ٢٠٢١ · الزمن ٣ ساعات · الدرجة ٦٠",mins:180,full:60,drive:"1JlwZsZW4yVdAIFSMwNMA9wGvop0OHnS-",solve:{lec:8,part:9},topics:["تراكب", "ثيفينين ونورتون", "أوب أمب", "DAC", "CMOS", "ذاكرة"],nq:4,
         qs:[
          {no:1,marks:15,v:{src:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__x2021_q1.mp4",dur:"٢:٣٦"},en:"Compute the power absorbed or supplied by each component of the circuit in Fig.?",ar:"احسب القدرة الممتصة أو المقدَّمة لكل عنصر في الدايرة.",
           fig:"مصدر تيار 9A في الفرع العلوي وجنبه عنصر P2 وعليه 2V · على الشمال مصدر جهد 5V في التوالي مع P1 · في النص فرع نازل فيه 4A وعنصر P3 ومصدر تابع 0.6I · على اليمين عنصر P4 وعليه 3V (الموجب فوق) ومصدر تيار 5A · والتيار I = 5A.",
           items:[
            {k:"a",type:"num",en:"P1 , P2 , P3 , P4",ar:"القدرة لكل عنصر بالواط وبالإشارة (سالب = العنصر بيقدّم قدرة).",
             fields:[{l:"P1 (W)",a:-45,tol:0.6},{l:"P2 (W)",a:18,tol:0.6},{l:"P3 (W)",a:12,tol:0.6},{l:"P4 (W)",a:15,tol:0.6}],
             model:"P1 = -V·I = -5 × 9 = <b>-45 W</b> (بيقدّم) · P2 = 2 × 9 = <b>18 W</b> · P3 = 4 × (0.6I) = 4 × (0.6 × 5) = 4 × 3 = <b>12 W</b> · P4 = 5 × 3 = <b>15 W</b>"},
            {k:"b",type:"num",en:"By combining the resistors in Fig, find Req",ar:"بتبسيط المقاومات (توالي/توازي) احسب المقاومة المكافئة Req.",
             fig:"Req على الطرفين الشمال · فوق: 4Ω ثم 3Ω ثم 4Ω · وعلى اليمين 5Ω · وفي النص أفرع رأسية 6Ω و 4Ω و 12Ω · وتحت 3Ω و 3Ω.",
             fields:[{l:"Req (Ω)",a:10,tol:0.2}],
             model:"4 + 5 + 3 = 12 Ω (توالي) ← 12 ∥ 4 = 3 Ω ← 3 + 3 = 6 Ω (توالي) ← 6 ∥ 6 = 3 Ω ← Req = 4 + 3 + 3 = <b>10 Ω</b>"},
            {k:"c",type:"num",en:"Transform the wye network in Fig. to a delta network.",ar:"حوّل شبكة النجمة (Y) لشبكة دلتا (Δ).",
             fig:"نجمة: R1 = 40Ω بين a والعقدة الوسطى · R2 = 40Ω بين العقدة الوسطى و b · R3 = 40Ω بين العقدة الوسطى و c.",
             fields:[{l:"RΔ (Ω)",a:120,tol:0.5}],
             model:"بما إن R1 = R2 = R3 = 40 Ω: RΔ = 3Ry = 3 × 40 = <b>120 Ω</b>"}
           ]},
          {no:2,marks:15,v:{src:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__x2021_q2.mp4",dur:"٣:٣٧"},en:"",ar:"",
           items:[
            {k:"a",type:"num",en:"Use mesh analysis to calculate the mesh currents i1 and i2 of the circuit of Fig.",ar:"بتحليل الميش احسب تيارات الميش i1 و i2.",
             fig:"مصدر 45V على الشمال · 2Ω فوق شمال · 12Ω فرع رأسي في النص · 9Ω فوق يمين · مصدر 30V على اليمين · 4Ω تحت شمال · 3Ω تحت يمين · i1 في اللوب الشمال و i2 في اللوب اليمين.",
             fields:[{l:"i1 (A)",a:2.5,tol:0.05},{l:"i2 (A)",a:0,tol:0.05}],
             model:"KVL للوب 1: -45 + 2i1 + 12(i1 - i2) + 4i1 = 0 ← 18i1 - 12i2 = 45<br>KVL للوب 2: 12(i2 - i1) + 9i2 + 30 + 3i2 = 0 ← -12i1 + 24i2 = -30<br>بالحل: i1 = 5/2 = <b>2.5 A</b> و i2 = <b>0 A</b>"},
            {k:"b",type:"num",en:"Calculate the node voltages in the circuit",ar:"احسب جهود العُقد.",
             fig:"مصدر تيار 5A فوق · 4Ω أفقي بين العقدة (1) والعقدة (2) · 2Ω فرع رأسي شمال · 6Ω فرع رأسي يمين · مصدر 10A على اليمين · والأرضي تحت · I1 = 5A و I4 = 10A.",
             fields:[{l:"v1 (V)",a:13.33,tol:0.15},{l:"v2 (V)",a:20,tol:0.15}],
             model:"من العقدة (1): 3v1 - v2 = 20 · ومن العقدة (2): -3v1 + 5v2 = 60<br>بالحل: v2 = <b>20 V</b> و v1 = 40/3 = <b>13.33 V</b><br>وبكده التيارات: I2 = -1.668 A · I3 = 6.665 A · I5 = 3.33 A"},
            {k:"c",type:"num",en:"Using superposition, find V in the circuit of Fig.",ar:"بالتراكب (superposition) احسب V.",
             fig:"مصدر 6V على الشمال · 8Ω فوق · 4Ω فرع رأسي في النص وعليه V (الموجب فوق) · مصدر تيار 3A على اليمين.",
             fields:[{l:"V (V)",a:10,tol:0.2}],
             model:"مصدر 6V لوحده: I1 = 6/12 = 0.5 A ← V1 = 0.5 × 4 = 2 V<br>مصدر 3A لوحده (مقسم تيار): I2 = 3 × 8/12 = 2 A ← V2 = 2 × 4 = 8 V<br>V = V1 + V2 = 2 + 8 = <b>10 V</b>"}
           ]},
          {no:3,marks:15,v:{src:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__x2021_q3.mp4",dur:"٢:٤٦"},en:"",ar:"",
           items:[
            {k:"a",type:"num",en:"Refer to circuit in the following Fig. find: 1. The Thevenin resistance at terminals a and b (RTh) · 2. The Thevenin voltage at terminals a and b (VTh) · 3. The Norton current at terminals a and b (Isc) · 4. Maximum power transfer in the circuit (Pmax)",
             ar:"احسب RTh و VTh وتيار نورتون Isc وأقصى قدرة بتنتقل للحمل.",
             fig:"10Ω على الشمال · مصدر تيار 4A في النص (لتحت) · 10Ω على اليمين · 10Ω أفقي فوق · والطرفين a و b على اليمين.",
             fields:[{l:"RTh (Ω)",a:15,tol:0.2},{l:"VTh (V)",a:20,tol:0.2},{l:"Isc (A)",a:1.33,tol:0.05},{l:"Pmax (W)",a:6.66,tol:0.1}],
             model:"RTh = 10/2 + 10 = 5 + 10 = <b>15 Ω</b><br>VTh = 2 × 10 = <b>20 V</b><br>I = 4 × 10/15 = 2.67 A ← Isc = I/2 = <b>1.33 A</b><br>Pmax = VTh² / (4RL) = 400 / (4 × 15) = <b>6.66 W</b>"},
            {k:"b",type:"num",en:"Obtain vo of the op amp circuit in Fig.",ar:"احسب vo لدائرة الأوب أمب.",
             fig:"مكبّر عاكس: مصدر vi على المدخل عبر 10kΩ · مقاومة تغذية راجعة 25kΩ · والمدخل الموجب على الأرضي.",
             fields:[{l:"vo ÷ vi",a:-2.5,tol:0.02}],
             model:"دائرة عاكسة: vo = -(Rf/R1)·vi = -(25/10)·vi = <b>-2.5 vi</b>"},
            {k:"c",type:"num",en:"In the circuit shown in Fig., find vo and io",ar:"احسب vo و io.",
             fig:"مجمع إشارات: 2V عبر 5kΩ و 1V عبر 2.5kΩ على المدخل العاكس · التغذية الراجعة 10kΩ · وحمل 2kΩ على المخرج · و io التيار الخارج من المكبّر.",
             fields:[{l:"vo (V)",a:-8,tol:0.15},{l:"io (mA)",a:-4.18,tol:0.05}],
             model:"vo = -(Rf/R1)v1 - (Rf/R2)v2 = -(10/5)(2) - (10/2.5)(1) = -4 - 4 = <b>-8 V</b><br>io = vo/2k + vo/10k = -8/2000 - 8/10000 = <b>-4.18 mA</b>"}
           ]},
          {no:4,marks:15,v:{src:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__x2021_q4.mp4",dur:"٢:٤٢"},en:"",ar:"",
           items:[
            {k:"a",type:"num",en:"A three-bit DAC is shown in Fig. Find |Vo| if [V1 V2 V3] = [1 1 0], and to get |Vo| = 1.75 V, what should be [V1 V2 V3]?",
             ar:"احسب |Vo| لما البتات [1 1 0]، وكمان عشان |Vo| تبقى 1.75V تبقى البتات كام؟",
             fig:"DAC بثلاث بتات: V1 عبر 10kΩ · V2 عبر 20kΩ · V3 عبر 40kΩ · والتغذية الراجعة Rf = 10kΩ.",
             fields:[{l:"|Vo| عند [1 1 0] (V)",a:1.5,tol:0.05},{l:"V1",opts:["0","1"],a:"1"},{l:"V2",opts:["0","1"],a:"1"},{l:"V3",opts:["0","1"],a:"1"}],
             model:"-Vo = (Rf/R1)V1 + (Rf/R2)V2 + (Rf/R3)V3 = V1 + ½V2 + ¼V3<br>[1 1 0]: Vo = -(1 + 0.5) = -1.5 V ← |Vo| = <b>1.5 V</b><br>[1 1 1]: Vo = -(1 + 0.5 + 0.25) = -1.75 V ← |Vo| = 1.75 V، يعني [V1 V2 V3] = <b>[1 1 1]</b>"},
            {k:"b",type:"num",en:"For the circuit in the following Fig., what is V'o when Vin = 5 V?",ar:"كام V'o لما Vin = 5V؟",
             fig:"عاكس CMOS: ترانزستور pMOS فوق ومصدره على Vcc = 5V · nMOS تحت ومصدره على الأرضي · Vin على الجيت المشترك · V'o من الدريل.",
             fields:[{l:"V'o (V)",a:0,tol:0.1}],
             model:"لما Vin = Vcc = 5 V: الـ nMOS بيشتغل والـ pMOS بيقفل، فالمخرج بيتوصل بالأرضي ← V'o = <b>0 V</b>"},
            {k:"c",type:"essay",en:"Draw simple one dynamic RAM cell and list characteristics of it.",ar:"ارسم خلية ذاكرة ديناميكية بسيطة واذكر خصائصها.",
             model:"<b>الرسم:</b> ترانزستور واحد (nMOS) + مكثف تخزين. Address line على جيت الترانزستور، Bit line على الدريل، والمكثف بين السورس والأرضي.<br><b>الخصائص:</b> بناء أبسط · حجم أصغر لكل بت · أرخص · محتاجة دايرة تحديث (refresh circuits)."}
           ]}
         ]},
        {y:"2019",title:"فاينل ٢٠١٩",meta:"١/١/٢٠١٩ · الزمن ٣ ساعات",mins:180,drive:"1jmjNz4PkZ_L6bjYEuoKbPo4KGMQTrXo4",topics:["قدرة وأساسيات", "عُقد", "أوب أمب", "دايود وزينر", "ترانزستور", "JFET", "ذاكرة"],nq:5,pages:["media/semi/exams/2019-p1.jpg","media/semi/exams/2019-p2.jpg"]},
        {y:"m2019",title:"تخلفات ٢٠١٩",meta:"٢٥/١٢/٢٠١٩ · الزمن ٣ ساعات · الدرجة ٨٠",mins:180,drive:"1TUht5_Pp5N44IAwIYyF5HE6zoTPt91yC",topics:["قدرة", "عُقد", "مكافئ", "ميش", "أقصى قدرة", "أوب أمب", "ذاكرة", "JFET"],nq:6,pages:["media/semi/exams/m2019-p1.jpg","media/semi/exams/m2019-p2.jpg"]},
        {y:"2018",title:"فاينل ٢٠١٨",meta:"الفصل الأول ٢٠١٧/٢٠١٨ · الزمن ٣ ساعات",mins:180,drive:"1KvdQ9heOk4fW_IXqmeEQ8hSJVCScb_T3",solve:{lec:8,part:10},topics:["أساسيات أشباه", "MOSFET", "BJT", "دايود ومقوّم", "أوب أمب", "ثيفينين ونورتون وتراكب"],nq:6,pages:["media/semi/exams/2018-p1.jpg","media/semi/exams/2018-p2.jpg","media/semi/exams/2018-p3.jpg","media/semi/exams/2018-p4.jpg","media/semi/exams/2018-p5.jpg","media/semi/exams/2018-p6.jpg"],ans:["media/semi/exams/2018-ans1.jpg","media/semi/exams/2018-ans2.jpg","media/semi/exams/2018-ans3.jpg","media/semi/exams/2018-ans4.jpg","media/semi/exams/2018-ans5.jpg","media/semi/exams/2018-ans6.jpg","media/semi/exams/2018-ans7.jpg","media/semi/exams/2018-ans8.jpg"],ansNote:"الإجابات دي من فولدر «Final 2018 Ans» اللي في درايف."},
        {y:"2017",title:"فاينل ٢٠١٧",meta:"٩/١/٢٠١٧ · الزمن ٣ ساعات · الدرجة ٦٠",mins:180,drive:"1dLP87aA_ZgizWek4buAkG5VWskxfq4cN",topics:["أساسيات", "دايود وزينر", "ترانزستور وMOSFET", "أوب أمب", "ذاكرة"],nq:4,pages:["media/semi/exams/2017-p1.jpg","media/semi/exams/2017-p2.jpg"]}
      ],
      lectures:[
        {
          n:0,
          t:"الأساسيات · قبل ما نبدأ",
          d:"الوحدات والرموز والتفاضل — اللي المفروض تعرفه قبل المحاضرات",
          dur:"21:44",
          video:"https://github.com/att645355/study/releases/download/media-v3/assets__semi__l0_basics_1080.mp4",
          poster:"media/semi/l0-poster.jpg",
          ready:false,
          content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]}}
        },
        {
          n:1,
          t:"Chapter 1 · Basic Concepts",
          d:"المفاهيم الأساسية · ملف المحاضرة",
          dur:"86:19",
          pages:19,
          video:"https://github.com/att645355/study/releases/download/media-v3/assets__semi__l1_1080.mp4",
          poster:"media/semi/l1-poster.jpg",
          ready:false,
          content:{"sharh": [{"h": "1.1 الوحدات — SI Units"}, {"note": "الشابتر ده بيأسس اللغة: الوحدات، والشحنة، والتيار، والجهد، والقدرة، والطاقة. كل حاجة بعده مبنية على الستة دول."}, {"list": ["الطول: متر (m) — الكتلة: كيلوجرام (kg) — الزمن: ثانية (s)", "الشحنة: كولوم (C) — التيار: أمبير (A) — الجهد: فولت (V)", "القدرة: واط (W) — الطاقة: جول (J)"]}, {"h": "1.2 الشحنة والتيار — Charge and Current"}, {"en": "Electric current is the time rate of change of charge, measured in amperes.", "ar": "التيار الكهربي هو معدل تغير الشحنة مع الزمن، ووحدته الأمبير.", "why": "<b>i = dq/dt</b> — أمبير = كولوم في الثانية. التيار ليه اتجاه، والاتجاه الاصطلاحي من الموجب للسالب (عكس حركة الإلكترونات)."}, {"f": "i=\\frac{dq}{dt} \\qquad q=\\int i\\,dt"}, {"h": "1.3 الجهد — Voltage"}, {"en": "Voltage (or potential difference) is the energy required to move a unit charge through an element, measured in volts.", "ar": "الجهد هو الطاقة اللازمة لتحريك وحدة شحنة خلال عنصر، ووحدته الفولت.", "why": "<b>v = dw/dq</b> — فولت = جول على كولوم. الجهد فرق بين نقطتين، فبيتقاس بين طرفين."}, {"h": "1.4 القدرة والطاقة — Power and Energy"}, {"f": "p=\\frac{dw}{dt}=vi \\qquad w=\\int p\\,dt"}, {"note": "القدرة = معدل نقل الطاقة، ووحدتها الواط. لو التيار داخل من الطرف الموجب للعنصر يبقى العنصر بيستهلك قدرة (إشارة موجبة)، ولو خارج من الموجب يبقى بيدّي قدرة."}, {"h": "1.5 عناصر الدايرة — Circuit Elements"}, {"list": ["عنصر نشط (active): مصدر جهد أو مصدر تيار — بيقدّر يوصّل طاقة للدايرة.", "عنصر خامل (passive): مقاومة، مكثف، ملف — بيستقبل طاقة أو يخزنها.", "مصدر مستقل (independent): قيمته متعتمدش على الدايرة.", "مصدر تابع (dependent): قيمته بتعتمد على جهد أو تيار في مكان تاني."]}, {"h": "1.6 المقاومة وقانون أوم — Resistance"}, {"f": "v=iR \\qquad G=\\frac{1}{R}"}, {"note": "المقاومة بالأوم (Ω)، والمواصلة (conductance) بالسيمنز (S). المقاومة بتحدد العلاقة بين الجهد والتيار في العنصر."}], "words": [{"w": "charge", "ar": "شحنة", "pr": "تشارج"}, {"w": "current", "ar": "تيار", "pr": "كيرنت"}, {"w": "voltage", "ar": "جهد", "pr": "فولتيدج"}, {"w": "power", "ar": "قدرة", "pr": "باوَر"}, {"w": "energy", "ar": "طاقة", "pr": "إنيرجي"}, {"w": "resistance", "ar": "مقاومة", "pr": "ريزيستنس"}, {"w": "circuit element", "ar": "عنصر الدايرة", "pr": "سيركِت إليمِنت"}, {"w": "active element", "ar": "عنصر نشط", "pr": "أكتيف إليمِنت"}, {"w": "passive element", "ar": "عنصر خامل", "pr": "باسيف إليمِنت"}, {"w": "independent source", "ar": "مصدر مستقل", "pr": "إنديبندنت سورس"}, {"w": "dependent source", "ar": "مصدر تابع", "pr": "ديبندنت سورس"}, {"w": "siemens", "ar": "سيمنز (وحدة المواصلة)", "pr": "سيمِنز"}, {"w": "conventional direction", "ar": "الاتجاه الاصطلاحي", "pr": "كونفنشِنال دايركشِن"}], "summary": "<p><b>الشابتر ده بيأسس كل اللي بعده:</b> الشحنة (كولوم) والتيار (أمبير) والجهد (فولت) والقدرة (واط) والطاقة (جول).</p><p><b>التيار</b> = معدل تغير الشحنة مع الزمن (i = dq/dt)، واتجاهه الاصطلاحي عكس حركة الإلكترونات.</p><p><b>الجهد</b> = الطاقة لكل وحدة شحنة (v = dw/dq)، وهو دايمًا فرق بين نقطتين.</p><p><b>القدرة</b> = v·i، والإشارة بتقولك العنصر بيستهلك ولا بيدّي طاقة. العناصر نوعين: نشطة (مصادر) وخاملة (مقاومة ومكثف وملف).</p>", "points": ["التيار: i = dq/dt، ووحدته الأمبير (A) = كولوم/ثانية.", "الشحنة: q = ∫i dt، ووحدتها الكولوم (C).", "الجهد: v = dw/dq، ووحدته الفولت (V) = جول/كولوم.", "القدرة: p = dw/dt = vi، ووحدتها الواط (W).", "الطاقة: w = ∫p dt، ووحدتها الجول (J).", "الاتجاه الاصطلاحي للتيار من الموجب للسالب، عكس حركة الإلكترونات.", "لو التيار داخل من الطرف الموجب للعنصر: العنصر بيستهلك قدرة (p موجبة).", "لو التيار خارج من الطرف الموجب: العنصر بيدّي قدرة (p سالبة).", "عنصر نشط = مصدر جهد أو تيار. عنصر خامل = مقاومة أو مكثف أو ملف.", "المصدر المستقل قيمته متعتمدش على الدايرة، والتابع بيعتمد على جهد أو تيار فيها.", "قانون أوم: v = iR، والمقاومة بالأوم (Ω).", "المواصلة: G = 1/R، ووحدتها السيمنز (S).", "مصدر الجهد المثالي: جهده ثابت مهما كان التيار. مصدر التيار المثالي: تياره ثابت مهما كان الجهد.", "وحدات SI الأساسية: متر، كيلوجرام، ثانية، أمبير، كلفن، مول، كانديلا."], "laws": [{"n": "Current", "f": "i=\\frac{dq}{dt}", "ar": "التيار = معدل تغير الشحنة"}, {"n": "Charge", "f": "q=\\int i\\,dt", "ar": "الشحنة = تكامل التيار"}, {"n": "Voltage", "f": "v=\\frac{dw}{dq}", "ar": "الجهد = الطاقة لكل وحدة شحنة"}, {"n": "Power", "f": "p=vi", "ar": "القدرة = الجهد × التيار"}, {"n": "Energy", "f": "w=\\int p\\,dt", "ar": "الطاقة = تكامل القدرة"}, {"n": "Ohm's law", "f": "v=iR", "ar": "قانون أوم"}, {"n": "Conductance", "f": "G=\\frac{1}{R}", "ar": "المواصلة = مقلوب المقاومة"}], "exam": {"title": "اختبار Chapter 1 — Basic Concepts", "qs": [{"q": "Electric current is defined as:", "qAr": "التيار الكهربي بيتعرف إزاي؟", "opts": [{"t": "the energy per charge"}, {"t": "the rate of change of charge"}, {"t": "the resistance times voltage"}, {"t": "the power per second"}], "a": 1, "why": "i = dq/dt، أي معدل تغير الشحنة."}, {"q": "The unit of charge is the:", "qAr": "وحدة الشحنة إيه؟", "opts": [{"t": "coulomb (C)"}, {"t": "ampere (A)"}, {"t": "volt (V)"}, {"t": "joule (J)"}], "a": 0, "why": "الشحنة بالكولوم، والتيار بالأمبير."}, {"q": "Voltage is:", "qAr": "الجهد إيه؟", "opts": [{"t": "power per charge"}, {"t": "charge per second"}, {"t": "energy per unit charge"}, {"t": "resistance per ampere"}], "a": 2, "why": "v = dw/dq، طاقة لكل وحدة شحنة."}, {"q": "The unit of power is the:", "qAr": "وحدة القدرة؟", "opts": [{"t": "volt (V)"}, {"t": "joule (J)"}, {"t": "watt (W)"}, {"t": "coulomb (C)"}], "a": 2, "why": "القدرة بالواط = جول/ثانية."}, {"q": "Power is given by:", "qAr": "القدرة بتساوي إيه؟", "opts": [{"t": "p = v + i"}, {"t": "p = v/i"}, {"t": "p = i/v"}, {"t": "p = vi"}], "a": 3, "why": "p = v·i، وبتساوي i²R أو v²/R في المقاومة."}, {"q": "The conventional current direction is:", "qAr": "الاتجاه الاصطلاحي للتيار؟", "opts": [{"t": "from negative to positive"}, {"t": "from positive to negative"}, {"t": "the same as electron flow"}, {"t": "random"}], "a": 1, "why": "الاصطلاحي من الموجب للسالب، عكس حركة الإلكترونات."}, {"q": "An element is passive if it:", "qAr": "العنصر الخامل بيعمل إيه؟", "opts": [{"t": "receives or stores energy"}, {"t": "supplies energy"}, {"t": "has a fixed voltage"}, {"t": "has no resistance"}], "a": 0, "why": "الخامل (مقاومة/مكثف/ملف) بيستقبل أو يخزن طاقة، والنشط بيوصّلها."}, {"q": "A dependent source:", "qAr": "المصدر التابع؟", "opts": [{"t": "has a fixed value"}, {"t": "is controlled by a voltage or current in the circuit"}, {"t": "cannot supply power"}, {"t": "is always a voltage source"}], "a": 1, "why": "قيمته بتعتمد على متغير في الدايرة."}, {"q": "If current enters the positive terminal of an element, the element:", "qAr": "لو التيار داخل من الطرف الموجب، العنصر بيعمل إيه؟", "opts": [{"t": "has infinite power"}, {"t": "supplies power"}, {"t": "has zero power"}, {"t": "absorbs power"}], "a": 3, "why": "داخل من الموجب = بيستهلك قدرة (p موجبة)."}, {"q": "One ampere equals:", "qAr": "الأمبير بيساوي إيه؟", "opts": [{"t": "one coulomb per second"}, {"t": "one joule per second"}, {"t": "one volt per second"}, {"t": "one watt per second"}], "a": 0, "why": "A = C/s، والجول/ثانية هو الواط."}, {"q": "Conductance is measured in:", "qAr": "المواصلة بتتقاس بإيه؟", "opts": [{"t": "henry (H)"}, {"t": "ohm (Ω)"}, {"t": "farad (F)"}, {"t": "siemens (S)"}], "a": 3, "why": "G = 1/R، ووحدتها السيمنز."}, {"q": "Energy is the:", "qAr": "الطاقة إيه؟", "opts": [{"t": "product of voltage and charge only"}, {"t": "derivative of power"}, {"t": "integral of power over time"}, {"t": "current squared"}], "a": 2, "why": "w = ∫p dt، والطاقة بالجول."}]}}
        },
        {
          n:2,
          t:"Chapter 2 · Basic Laws",
          d:"قانون أوم وكيرشوف والتوالي والتوازي · ملف المحاضرة",
          dur:"90:37",
          pages:37,
          video:"https://github.com/att645355/study/releases/download/media-v3/assets__semi__l2_1080.mp4",
          poster:"media/semi/l2-poster.jpg?v=2",
          ready:true,
          content:{"sharh": [{"h": "2.1 قانون أوم — Ohm's Law"}, {"en": "Ohm's law states that the voltage v across a resistor is directly proportional to the current i flowing through the resistor.", "ar": "قانون أوم: الجهد على المقاومة بيتناسب طرديًا مع التيار اللي بيمر فيها، وثابت التناسب هو المقاومة.", "why": "<b>v = i R</b> — الوحدة: فولت (V)، أمبير (A)، أوم (Ω). لو عكسنا: i = v/R و R = v/i."}, {"f": "v = iR \\qquad p = vi = i^{2}R = \\frac{v^{2}}{R}"}, {"note": "القدرة p بوحدة الواط (W). المقاومة بتحوّل الطاقة الكهربية لحرارة، فالقدرة دايمًا موجبة."}, {"h": "2.2 العُقد والفروع والحلقات — Nodes, Branches, Loops"}, {"list": ["الفرع (branch): عنصر واحد أو مجموعة عناصر على التوالي بين عقدتين.", "العقدة (node): نقطة بتلتقي فيها تلات فروع أو أكتر.", "الحلقة (loop): أي مسار مقفول في الدايرة.", "الحلقة المستقلة (independent loop): حلقة مش داخلة جوه حلقة تانية."]}, {"h": "2.3 كيرشوف للتيار — KCL"}, {"en": "Kirchhoff's current law states that the algebraic sum of currents entering a node is zero.", "ar": "مجموع التيارات الداخلة لعقدة = مجموع التيارات الخارجة منها.", "why": "<b>Σ i(in) = Σ i(out)</b> — أساس تحليل العُقد (Nodal Analysis) في الشابتر اللي بعده."}, {"h": "2.4 كيرشوف للجهد — KVL"}, {"en": "Kirchhoff's voltage law states that the algebraic sum of all voltages around a closed path (or loop) is zero.", "ar": "مجموع الجهود حول أي مسار مقفول = صفر، بالإشارات.", "why": "<b>Σ v = 0</b> — أساس تحليل الشبكة (Mesh Analysis)."}, {"h": "2.5 التوالي والتوازي — Series and Parallel"}, {"f": "R_{eq}=R_1+R_2+\\dots \\qquad \\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\dots"}, {"note": "على التوالي: نفس التيار، والجهود بتتجمع. على التوازي: نفس الجهد، والتيارات بتتجمع. المقاومتين على التوازي: R = R1R2/(R1+R2)."}, {"h": "2.6 تقسيم الجهد والتيار — Voltage and Current Division"}, {"f": "v_1=\\frac{R_1}{R_1+R_2}v \\qquad i_1=\\frac{R_2}{R_1+R_2}i"}, {"note": "في تقسيم التيار: التيار بيمر أكتر في المقاومة الأصغر، وعشان كده البسط بيبقى مقاومة الفرع التاني."}, {"h": "2.7 تحويل دلتا–واي — Delta–Wye (Δ–Y) Transformation"}, {"f": "R_a=\\frac{R_1R_2}{R_1+R_2+R_3}"}, {"note": "بنستخدمه لما الدايرة تبقى دلتا (Δ) أو نجمه (Y) ومينفعش نطبق توالي وتوازي مباشرة. التحويل بيحوّل الشكل للثاني عشان نكمل تبسيط."}], "words": [{"w": "resistor", "ar": "مقاومة", "pr": "ريزيستور"}, {"w": "resistance", "ar": "المقاومة (القيمة)", "pr": "ريزيستنس"}, {"w": "conductance", "ar": "المواصلة (مقلوب المقاومة)", "pr": "كونداكتنس"}, {"w": "node", "ar": "عقدة", "pr": "نود"}, {"w": "branch", "ar": "فرع", "pr": "برانش"}, {"w": "loop", "ar": "حلقة", "pr": "لووب"}, {"w": "series", "ar": "توالي", "pr": "سيريز"}, {"w": "parallel", "ar": "توازي", "pr": "باراليل"}, {"w": "voltage division", "ar": "تقسيم الجهد", "pr": "فولتيدج ديفيجن"}, {"w": "current division", "ar": "تقسيم التيار", "pr": "كيرنت ديفيجن"}, {"w": "delta-wye", "ar": "دلتا–نجمة", "pr": "دلتا واي"}, {"w": "power", "ar": "القدرة", "pr": "باوَر"}, {"w": "short circuit", "ar": "قصر", "pr": "شورت سيركِت"}, {"w": "open circuit", "ar": "دايرة مفتوحة", "pr": "أوبن سيركِت"}], "summary": "<p><b>الشابتر ده كله قاعدتين:</b> قانون أوم (v = iR) وقوانين كيرشوف (KCL و KVL). أي مسألة في الدواير بتتحل بواحد منهم أو بالاتنين.</p><p><b>KCL</b> بيتكلم عن التيارات عند عقدة، و<b>KVL</b> بيتكلم عن الجهود حول حلقة. الأول أساس تحليل العُقد، والتاني أساس تحليل الشبكة.</p><p><b>التبسيط:</b> توالي (R بتتجمع) وتوازي (1/R بتتجمع)، وبعدهم تقسيم الجهد والتيار، وأخيرًا تحويل دلتا–واي لما التبسيط المباشر مينفعش.</p><p><b>القدرة:</b> p = vi = i²R = v²/R، ودايمًا موجبة في المقاومة لأنها بتتحول حرارة.</p>", "points": ["قانون أوم: v = iR، وi = v/R، وR = v/i.", "وحدة المقاومة: أوم (Ω)، ووحدة المواصلة: سيمنز (S)، وG = 1/R.", "القدرة في مقاومة: p = vi = i²R = v²/R (واط).", "KCL: مجموع التيارات الداخلة لعقدة = مجموع التيارات الخارجة (Σi = 0 بالإشارات).", "KVL: مجموع الجهود حول أي مسار مقفول = صفر (Σv = 0 بالإشارات).", "الفرع = عنصر واحد بين عقدتين. العقدة = التقاء 3 فروع أو أكتر. الحلقة = مسار مقفول.", "على التوالي: نفس التيار، وR_eq = R1 + R2 + …", "على التوازي: نفس الجهد، و1/R_eq = 1/R1 + 1/R2 + …، ولمقاومتين R = R1R2/(R1+R2).", "المواصلة على التوازي بتتجمع: G_eq = G1 + G2 + …", "تقسيم الجهد: v1 = v · R1/(R1+R2).", "تقسيم التيار: i1 = i · R2/(R1+R2) — التيار الأكبر في المقاومة الأصغر.", "تحويل دلتا–واي: R_a = R1R2/(R1+R2+R3) — بيستخدم لما التوالي/التوازي مينفعش.", "المصدر المثالي للجهد: جهده ثابت والتيار اللي عليه بيتحدد بالدايرة. المصدر المثالي للتيار: تياره ثابت والجهد بيتحدد بالدايرة.", "قصر (short): جهد صفر. دايرة مفتوحة (open): تيار صفر."], "laws": [{"n": "Ohm's Law", "f": "v = iR", "ar": "الجهد = التيار × المقاومة"}, {"n": "Power", "f": "p = vi = i^{2}R = \\frac{v^{2}}{R}", "ar": "القدرة في مقاومة"}, {"n": "KCL", "f": "\\sum i = 0", "ar": "مجموع التيارات عند عقدة = صفر"}, {"n": "KVL", "f": "\\sum v = 0", "ar": "مجموع الجهود حول حلقة = صفر"}, {"n": "Series resistance", "f": "R_{eq}=R_1+R_2+\\dots", "ar": "المقاومات على التوالي"}, {"n": "Parallel resistance", "f": "\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\dots", "ar": "المقاومات على التوازي"}, {"n": "Two parallel resistors", "f": "R=\\frac{R_1R_2}{R_1+R_2}", "ar": "مقاومتين على التوازي"}, {"n": "Voltage division", "f": "v_1=\\frac{R_1}{R_1+R_2}v", "ar": "تقسيم الجهد"}, {"n": "Current division", "f": "i_1=\\frac{R_2}{R_1+R_2}i", "ar": "تقسيم التيار"}, {"n": "Delta to Wye", "f": "R_a=\\frac{R_1R_2}{R_1+R_2+R_3}", "ar": "تحويل دلتا لنجمة"}, {"n": "Wye to Delta", "f": "R_1=\\frac{R_bR_c+R_cR_a+R_aR_b}{R_a}", "ar": "تحويل نجمة لدلتا"}], "exam": {"title": "اختبار Chapter 2 — Basic Laws", "qs": [{"q": "Ohm's law is written as:", "qAr": "قانون أوم بيتكتب إزاي؟", "opts": [{"t": "v = i/R"}, {"t": "v = iR"}, {"t": "v = R/i"}, {"t": "v = i²R"}], "a": 1, "why": "v = iR، وثابت التناسب هو المقاومة R."}, {"q": "The unit of resistance is the:", "qAr": "وحدة المقاومة إيه؟", "opts": [{"t": "watt (W)"}, {"t": "siemens (S)"}, {"t": "ohm (Ω)"}, {"t": "volt (V)"}], "a": 2, "why": "المقاومة بالأوم، والمواصلة (1/R) بالسيمنز."}, {"q": "The power dissipated in a resistor is:", "qAr": "القدرة المتبددة في المقاومة؟", "opts": [{"t": "p = iR"}, {"t": "p = i²R"}, {"t": "p = R²/i"}, {"t": "p = i/R"}], "a": 1, "why": "p = vi = i²R = v²/R، ودايمًا موجبة."}, {"q": "KCL states that the algebraic sum of currents at a node is:", "qAr": "كيرشوف للتيار بيقول إيه عن مجموع التيارات عند عقدة؟", "opts": [{"t": "infinite"}, {"t": "equal to the voltage"}, {"t": "zero"}, {"t": "equal to the power"}], "a": 2, "why": "Σi = 0 بالإشارات: الداخل = الخارج."}, {"q": "KVL applies around a:", "qAr": "كيرشوف للجهد بيتطبق حول إيه؟", "opts": [{"t": "single node"}, {"t": "closed loop"}, {"t": "open circuit"}, {"t": "resistor only"}], "a": 1, "why": "Σv = 0 حول أي مسار مقفول."}, {"q": "Resistors in series:", "qAr": "المقاومات على التوالي؟", "opts": [{"t": "add directly: R_eq = R1 + R2"}, {"t": "add as reciprocals"}, {"t": "multiply"}, {"t": "divide"}], "a": 0, "why": "نفس التيار، فالمقاومات بتتجمع مباشرة."}, {"q": "Two resistors in parallel give:", "qAr": "مقاومتين على التوازي بيدوا؟", "opts": [{"t": "R1R2"}, {"t": "R1+R2"}, {"t": "R1−R2"}, {"t": "R1R2/(R1+R2)"}], "a": 3, "why": "1/Req = 1/R1 + 1/R2 ومنها R1R2/(R1+R2)."}, {"q": "In a voltage divider with R1 and R2 in series, v1 equals:", "qAr": "في تقسيم الجهد، v1 بتساوي؟", "opts": [{"t": "v·R1/(R1+R2)"}, {"t": "v·R2/(R1+R2)"}, {"t": "v·(R1+R2)"}, {"t": "v/R1"}], "a": 0, "why": "الجهد بينقسم بنسبة المقاومة نفسها."}, {"q": "In a current divider with R1 and R2 in parallel, i1 equals:", "qAr": "في تقسيم التيار، i1 بتساوي؟", "opts": [{"t": "i/R2"}, {"t": "i·R1/(R1+R2)"}, {"t": "i·(R1+R2)"}, {"t": "i·R2/(R1+R2)"}], "a": 3, "why": "التيار الأكبر بيمر في المقاومة الأصغر، فالبسط مقاومة الفرع التاني."}, {"q": "A branch is:", "qAr": "الفرع إيه؟", "opts": [{"t": "the whole circuit"}, {"t": "any closed path"}, {"t": "a point where three elements meet"}, {"t": "a single element between two nodes"}], "a": 3, "why": "الفرع عنصر واحد بين عقدتين."}, {"q": "Delta–Wye transformation is used when:", "qAr": "تحويل دلتا–واي بيتستخدم إمتى؟", "opts": [{"t": "the circuit has one node"}, {"t": "there are no resistors"}, {"t": "series and parallel rules cannot be applied directly"}, {"t": "only current sources exist"}], "a": 2, "why": "بيحوّل الشكل لشكل تاني عشان التبسيط يمشي."}, {"q": "Conductances in parallel:", "qAr": "المواصلات على التوازي؟", "opts": [{"t": "add directly: G_eq = G1 + G2"}, {"t": "add as reciprocals"}, {"t": "multiply"}, {"t": "subtract"}], "a": 0, "why": "G = 1/R، والمواصلة على التوازي بتتجمع زي المقاومة على التوالي."}]}}
        },
        {
          n:3,
          t:"محاضرة ٣ · Methods of Analysis (Nodal)",
          d:"تحليل العُقد والسوبرنود وتطبيقات الترانزستور · ملف المحاضرة (٦ أجزاء)",
          dur:"",
          pages:30,
          parts:[
            {name:"Part 1 · المقدمة", dur:"4:58", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l3_p01.mp4"},
            {name:"Part 2", dur:"17:45", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l3_p02.mp4"},
            {name:"Part 3", dur:"9:17", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l3_p03.mp4"},
            {name:"Part 4 · لسه ماجاش", dur:"", video:"", ph:true},
            {name:"Part 5", dur:"9:53", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l3_p05.mp4"},
            {name:"Part 6", dur:"2:50", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l3_p06.mp4"}
          ],
          video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l3_p01.mp4",
          poster:"media/semi/l3-poster.jpg?v=2",
          ready:true,
          content:{"sharh": [{"h": "المحاضرة دي عن إيه"}, {"note": "المحاضرة كلها أداة واحدة: تحليل العُقد (Nodal Analysis) — بنحل أي دايرة بجهود العُقد بدل ما نلف على كل التيارات. وبعدين الحالات اللي فيها مصدر جهد بين عُقدتين (السوبرنود)، وفي الآخر تطبيق حقيقي على دايرة ترانزستور وخريطة الامتحان."}, {"h": "١. الفكرة — جهود العُقد هي المتغيرات"}, {"en": "Nodal analysis provides a general procedure for analyzing circuits using node voltages as the circuit variables.", "ar": "تحليل العُقد بيحل الدايرة بجهود العُقد: كل عُقدة ليها جهد، ولما تعرفهم تقدر تجيب أي تيار أو قدرة.", "why": "الأساس بتاعه KCL: مجموع التيارات الخارجة من أي عُقدة = صفر. وأي تيار بين عُقدتين = فرق الجهد بينهم ÷ المقاومة (قانون أوم)."}, {"h": "٢. الخطوات التلاتة (زي ما اتقالت على السبورة)"}, {"list": ["اختار عُقدة مرجعية (reference) = صفر فولت، والباقي سمّيهم v_1 … v_(n−1).", "اكتب KCL عند كل عُقدة + قانون أوم لكل تيار.", "حل المعادلات اللي طلعت."]}, {"f": "\\sum_{k}\\frac{v_i-v_k}{R_{ik}}=0"}, {"note": "عدد المعادلات = عدد العُقد − ١. وعشان كده بنختار العُقدة اللي عليها أكبر عدد مصادر كمرجعية، فنقلل عدد المعادلات."}, {"h": "٣. مثال محلول (3.1)"}, {"note": "دايرة فيها مصدرين وعُقدتين، طلعت معادلتين وحليناهم: v_1 = 13.333 V و v_2 = 20 V. اتحلت بطريقتين: الحذف (elimination) والمحددات (Cramer). وبعد ما جبنا الجهود، التيارات طلعت من فروق الجهود على المقاومات — وإشارة سالبة معناها إن اتجاه التيار عكس اللي افترضناه."}, {"f": "v_1=\\frac{\\Delta_1}{\\Delta},\\qquad v_2=\\frac{\\Delta_2}{\\Delta}"}, {"h": "٤. عُقد مع مصدر جهد — الحالة الأولى"}, {"note": "لو مصدر الجهد متوصل بين عُقدة والمرجعية، جهد العُقدة التانية معروف على طول (زي 2.5 V مثلاً)، فمش بنكتب معادلة ليها — بنستخدمها جاهزة."}, {"h": "٥. الحالة التانية: السوبرنود"}, {"en": "A supernode is formed by enclosing a voltage source connected between two nonreference nodes and any elements in parallel with it.", "ar": "لو مصدر الجهد بين عُقدتين مش مرجعيتين، بنحوط المصدر (وأي حاجة على توازي معاه) في «سوبرنود»، وبنكتب معادلة KCL واحدة للسوبرنود كله.", "why": "لأننا مش عارفين التيار اللي بيمر في المصدر، فمينفعش نكتب KCL عند العُقدة لوحدها. بنحتاج كمان معادلة القيد اللي بتربط الجهود: v_1 − v_2 = V_s."}, {"f": "v_1-v_2=V_s"}, {"note": "في المثال (3.3) طلع v_1 = −7.333 V. ولاحظ الملاحظة المهمة: المقاومة اللي على توازي مع المصدر مش بتأثر على النتيجة، لأن المصدر هو اللي بيحدد فرق الجهد بين طرفيها."}, {"h": "٦. نصايح الحل"}, {"list": ["ارسم الدايرة وحدد العُقدة المرجعية الأول.", "لو فيه مصدر جهد بين عقدتين → سوبرنود + معادلة قيد، ومتكتبش KCL عند العُقدتين لوحدهم.", "لو المصدر متوصل بالمرجعية → جهد العُقدة التانية معروف.", "حل المعادلات، وبعدين طلّع التيارات من فروق الجهود."]}, {"h": "٧. التطبيق — دايرة ترانزستور (3.9)"}, {"note": "أول تطبيق حقيقي للنودز في المحاضرة: دايرة ترانزستور. الترانزستور في الوضع النشط (active mode) طرفه B-E عند 0.7 فولت، وتيار الـ collector = β × تيار الـ base. بنحل حلقة الدخل وحلقة الخرج بـ KVL، أو نستبدل الترانزستور بمكافئه ونستخدم النودز."}, {"f": "V_{BE}=0.7\\ \\text{V},\\qquad I_C=\\beta I_B"}, {"note": "في المثال: التغذية 4 V، ومقاومة القاعدة 20 kΩ، و β = 50 → I_B = (4 − 0.7)/20k = 165 µA، وبعدها I_C = 50 × 165µ = 8.25 mA، والخرج v_o = 6 − 100 × I_C = 5.175 V."}, {"f": "I_B=\\frac{V-V_{BE}}{R_B}"}, {"h": "٨. خريطة الامتحان (آخر جزء في المحاضرة)"}, {"list": ["مطلوب: ٣.١ · ٣.٢ · ٣.٣ · ٣.٩ · ٣.١٠", "ملغي: ٣.٤ · ٣.٥ · ٣.٦ · ٣.٧ · ٣.٨", "الملغي اتقال اسمه وبس — يعني مش داخل في الامتحان."]}, {"note": "الملغي هو: تحليل الشبكات (Mesh)، والشبكة العظمى، والمقارنة بين النودز والميش، والحل بالنظر، وPSpice. كل ده مش مطلوب — والمطلوب هو النودز والسوبرنود والتطبيقات."}], "words": [{"w": "nodal analysis", "ar": "تحليل العُقد", "pr": "نودال أناليسِس"}, {"w": "node", "ar": "عُقدة", "pr": "نود"}, {"w": "node voltage", "ar": "جهد العُقدة", "pr": "نود فولتيدج"}, {"w": "reference node", "ar": "العُقدة المرجعية (الأرضي)", "pr": "ريفَرنس نود"}, {"w": "Kirchhoff's current law (KCL)", "ar": "قانون كيرشوف للتيار", "pr": "كيرشوفز كيرنت لو"}, {"w": "Ohm's law", "ar": "قانون أوم", "pr": "أومز لو"}, {"w": "supernode", "ar": "العُقدة العظمى", "pr": "سوبرنود"}, {"w": "constraint equation", "ar": "معادلة القيد (الربط)", "pr": "كنستريل إكويشِن"}, {"w": "simultaneous equations", "ar": "معادلات آنية (مع بعضها)", "pr": "سيملتيكنيَس إكويشِنز"}, {"w": "elimination", "ar": "الحذف (طريقة حل)", "pr": "إليمينيشِن"}, {"w": "determinant", "ar": "المحدد (في المصفوفات)", "pr": "ديتِرمِنَنت"}, {"w": "transistor", "ar": "ترانزستور", "pr": "ترانزيستَر"}, {"w": "active mode", "ar": "الوضع النشط", "pr": "أكتيڤ مود"}, {"w": "base current", "ar": "تيار القاعدة", "pr": "بيس كيرنت"}, {"w": "collector current", "ar": "تيار المجمع", "pr": "كوليكتَر كيرنت"}, {"w": "beta (β)", "ar": "معامل تكبير الترانزستور", "pr": "بيتا"}, {"w": "KVL", "ar": "قانون كيرشوف للجهد", "pr": "كيه ڤي إل"}, {"w": "loop", "ar": "حلقة", "pr": "لووب"}, {"w": "output voltage", "ar": "جهد الخرج", "pr": "آوتبوت فولتيدج"}], "summary": "<p><b>تحليل العُقد</b> بيستخدم جهود العُقد كمتغيرات، وأساسه KCL + قانون أوم.</p><p><b>الخطوات:</b> عُقدة مرجعية = صفر ← KCL عند كل عُقدة ← حل المعادلات. عدد المعادلات = عدد العُقد − ١.</p><p><b>مصدر جهد على المرجعية:</b> جهد العُقدة التانية معروف.</p><p><b>مصدر جهد بين عُقدتين:</b> سوبرنود — KCL للسوبرنود كله + معادلة القيد v_1 − v_2 = V_s.</p><p><b>التطبيق (3.9):</b> دايرة ترانزستور — V_BE = 0.7 V في الوضع النشط، I_C = β I_B، وبعدها KVL على حلقتي الدخل والخرج.</p><p><b>خريطة الامتحان:</b> مطلوب ٣.١ · ٣.٢ · ٣.٣ · ٣.٩ · ٣.١٠ — ملغي ٣.٤ لحد ٣.٨ (Mesh وPSpice والمقارنة).</p>", "points": ["تحليل العُقد = تطبيق KCL عند كل عُقدة غير مرجعية، بمتغيرات جهود العُقد.", "العُقدة المرجعية جهدها صفر، والباقي v_1 … v_(n−1).", "عدد معادلات النودز = عدد العُقد − ١.", "كل تيار خارج من عُقدة عبر مقاومة = (v_node − v_other)/R.", "بعد ما تجيب الجهود، أي تيار = فرق جهد ÷ مقاومة، وأي قدرة = v²/R أو i²R.", "إشارة التيار السالبة معناها إن اتجاهه عكس اللي افترضته.", "مصدر جهد متوصل بالمرجعية ← جهد العُقدة التانية معروف على طول.", "مصدر جهد بين عُقدتين غير مرجعيتين ← سوبرنود (المصدر وأي حاجة على توازي معاه).", "مع السوبرنود بنكتب معادلة KCL واحدة للسوبرنود + معادلة قيد v_1 − v_2 = V_s.", "المقاومة اللي على توازي مع مصدر الجهد مش بتأثر على فرق الجهد بين طرفيه.", "المحددات (Cramer) طريقة سريعة لحل معادلات النودز.", "اختيار العُقدة المرجعية على أكبر عدد مصادر بيقلل عدد المعادلات.", "الترانزستور في الوضع النشط: V_BE = 0.7 V.", "تيار المجمع = β × تيار القاعدة (I_C = β I_B).", "تيار القاعدة = (جهد التغذية − 0.7) ÷ مقاومة القاعدة.", "جهد الخرج بيتحسب بـ KVL على حلقة الخرج: v_o = V_CC − I_C R_C.", "خريطة الامتحان: مطلوب ٣.١، ٣.٢، ٣.٣، ٣.٩، ٣.١٠ — ملغي ٣.٤ إلى ٣.٨.", "Mesh والشبكة العظمى والمقارنة وPSpice ملغيين — اتقالوا بالاسم بس."], "laws": [{"n": "Nodal KCL", "f": "\\sum_{k}\\frac{v_i-v_k}{R_{ik}}=0", "ar": "KCL عند عُقدة بجهود العُقد"}, {"n": "Number of equations", "f": "n-1", "ar": "عدد معادلات النودز"}, {"n": "Supernode constraint", "f": "v_1-v_2=V_s", "ar": "معادلة القيد بين عُقدتي السوبرنود"}, {"n": "Current from voltages", "f": "i_{ij}=\\frac{v_i-v_j}{R_{ij}}", "ar": "التيار من فرق الجهود"}, {"n": "Cramer's rule", "f": "v_i=\\frac{\\Delta_i}{\\Delta}", "ar": "حل المعادلات بالمحددات"}, {"n": "Transistor active mode", "f": "V_{BE}=0.7\\ \\text{V}", "ar": "جهد القاعدة-المنبع في الوضع النشط"}, {"n": "Collector current", "f": "I_C=\\beta I_B", "ar": "تيار المجمع"}, {"n": "Base current", "f": "I_B=\\frac{V-V_{BE}}{R_B}", "ar": "تيار القاعدة"}, {"n": "Output loop KVL", "f": "v_o=V_{CC}-I_C R_C", "ar": "جهد الخرج من حلقة الخرج"}], "exam": {"title": "اختبار محاضرة ٣ — Methods of Analysis (Nodal)", "qs": [{"q": "Nodal analysis is based on:", "qAr": "تحليل العُقد مبني على إيه؟", "opts": [{"t": "KVL"}, {"t": "KCL"}, {"t": "superposition"}, {"t": "Ohm's law only"}], "a": 1, "why": "بنكتب KCL عند كل عُقدة."}, {"q": "The number of nodal equations in a circuit with n nodes is:", "qAr": "عدد معادلات العُقد لو عندك n عُقدة؟", "opts": [{"t": "n"}, {"t": "n + 1"}, {"t": "2n"}, {"t": "n − 1"}], "a": 3, "why": "العُقدة المرجعية جهدها صفر فبتتشال."}, {"q": "The reference node voltage is:", "qAr": "جهد العُقدة المرجعية؟", "opts": [{"t": "0 V"}, {"t": "1 V"}, {"t": "equal to the source"}, {"t": "infinite"}], "a": 0, "why": "المرجعية = الأرضي = صفر."}, {"q": "The current leaving a node through a resistor is:", "qAr": "التيار الخارج من عُقدة عبر مقاومة؟", "opts": [{"t": "(v_node − v_other)/R"}, {"t": "(v_node + v_other)/R"}, {"t": "v_node · R"}, {"t": "R/(v_node − v_other)"}], "a": 0, "why": "فرق الجهد على المقاومة."}, {"q": "A supernode is used when:", "qAr": "السوبرنود بيتستخدم إمتى؟", "opts": [{"t": "a resistor connects two nodes"}, {"t": "there is no reference node"}, {"t": "a voltage source connects two nonreference nodes"}, {"t": "a current source is in parallel"}], "a": 2, "why": "مصدر جهد بين عُقدتين غير مرجعيتين."}, {"q": "With a supernode you must add:", "qAr": "مع السوبرنود لازم تضيف إيه؟", "opts": [{"t": "a KVL equation for every loop"}, {"t": "a second reference node"}, {"t": "nothing"}, {"t": "the constraint equation v_1 − v_2 = V_s"}], "a": 3, "why": "معادلة القيد بتربط جهود العُقدتين."}, {"q": "If a voltage source is connected between a node and the reference, that node voltage is:", "qAr": "لو مصدر جهد بين عُقدة والمرجعية؟", "opts": [{"t": "unknown"}, {"t": "zero"}, {"t": "equal to the source value"}, {"t": "infinite"}], "a": 2, "why": "معروف على طول، مش محتاج معادلة."}, {"q": "In the transistor circuit, the base-emitter voltage in the active mode is:", "qAr": "جهد القاعدة-المنبع في الوضع النشط؟", "opts": [{"t": "0 V"}, {"t": "0.7 V"}, {"t": "6 V"}, {"t": "β volts"}], "a": 1, "why": "V_BE = 0.7 V في الوضع النشط."}, {"q": "The collector current equals:", "qAr": "تيار المجمع بيساوي إيه؟", "opts": [{"t": "I_B / β"}, {"t": "β / I_B"}, {"t": "I_B + β"}, {"t": "β I_B"}], "a": 3, "why": "I_C = β I_B."}, {"q": "The base current is calculated as:", "qAr": "تيار القاعدة بيتحسب إزاي؟", "opts": [{"t": "(V − 0.7)/R_B"}, {"t": "V/R_C"}, {"t": "β V"}, {"t": "(V + 0.7)/R_B"}], "a": 0, "why": "حلقة الدخل: V − I_B R_B − 0.7 = 0."}, {"q": "A resistor in parallel with a voltage source inside a supernode:", "qAr": "مقاومة على توازي مع مصدر الجهد في السوبرنود؟", "opts": [{"t": "doubles the current"}, {"t": "does not change the voltage across the source"}, {"t": "must be removed"}, {"t": "changes the source voltage"}], "a": 1, "why": "المصدر هو اللي بيحدد فرق الجهد."}, {"q": "Which topics are cancelled (not in the exam)?", "qAr": "أنهي مواضيع ملغية؟", "opts": [{"t": "nodal analysis"}, {"t": "supernode"}, {"t": "mesh analysis, comparison and PSpice"}, {"t": "the transistor application"}], "a": 2, "why": "٣.٤ لحد ٣.٨ ملغيين حسب خريطة الامتحان."}]}}
        },        {
          n:4,
          t:"محاضرة ٤ · Operational Amplifiers",
          d:"المضخم التشغيلي: المثالي، العاكس، غير العاكس، التابع للجهد، جامع الإشارات، مكبر الفرق، مكبرات متتالية · كتاب شابتر ٥ · ملف المحاضرة (٨ أجزاء)",
          dur:"82:46",
          pages:0,
          poster:"media/semi/l4-poster.jpg",
          parts:[
            {name:"Part 1 · ٥.١ مقدمة", dur:"4:19", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l4_p01.mp4"},
            {name:"Part 2 · ٥.٢ أطراف وموديل", dur:"12:14", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l4_p02.mp4"},
            {name:"Part 3 · ٥.٣ المكبر المثالي", dur:"11:36", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l4_p03.mp4"},
            {name:"Part 4 · ٥.٤ المكبر العكسي", dur:"13:08", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l4_p04.mp4"},
            {name:"Part 5 · ٥.٥ غير العكسي", dur:"11:44", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l4_p05.mp4"},
            {name:"Part 6 · ٥.٦ جامع الإشارات", dur:"8:38", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l4_p06.mp4"},
            {name:"Part 7 · ٥.٧ مكبر الفرق", dur:"10:14", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l4_p07.mp4"},
            {name:"Part 8 · ٥.٨ المكبرات المتتالية", dur:"10:53", video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l4_p08.mp4"}
          ],
          video:"https://github.com/att645355/study/releases/download/media-v4/assets__semi__l4_p01.mp4",
          ready:true,
content:{"sharh": [{"h": "المحاضرة دي عن إيه"}, {"note": "المحاضرة كلها عن الـ op amp: إيه هو، أطرافه، موديله، إمتى بيشبع، وبعدها الدواير اللي بتتبني بيه — المكبر العاكس وغير العاكس، التابع للجهد اللي بيحل مشكلة التحميل، جامع الإشارات، مكبر الفرق، وفي الآخر مكبرات متصلة ورا بعض. كل الأمثلة محلولة على السبورة في الأجزاء الثمانية."}, {"h": "١. الـ op amp إيه؟"}, {"en": "An operational amplifier is a voltage-controlled voltage source: a small differential input voltage controls a much larger output voltage.", "ar": "الـ op amp ببساطة مصدر جهد بيتحكم فيه بالجهد: بتديله جهد صغير على الدخل، بيطلعلك جهد أكبر بكتير على الخرج.", "why": "الخرج <b>بيتحكم فيه الدخل</b> مش العكس، واسمه operational لأنه بيستخدم في عمل عمليات (تكبير، جمع، طرح، مقارنة)."}, {"f": "v_{out}=A\\,v_{in}"}, {"note": "A هو معامل التكبير (gain): كام مرة الخرج أكبر من الدخل. عشان كده بنقدر نكبّر إشارة صغيرة زي إشارة ميكروفون أو سنسور."}, {"h": "٢. أطراف الـ op amp الخمسة"}, {"list": ["دخل عاكس (inverting input) — عليه علامة سالب.", "دخل غير عاكس (noninverting input) — عليه علامة موجب.", "خرج (output).", "تغذية موجبة +V_CC.", "تغذية سالبة −V_CC."]}, {"note": "اللي بيهمنا في التحليل هما الدخلين والخرج. طرفي التغذية شغلهم إنهم بيحددوا أقصى جهد الخرج يقدر يوصله."}, {"h": "٣. موديل الـ op amp"}, {"en": "The op amp model is an input resistance R_i, a voltage-controlled voltage source A v_d, and an output resistance R_o.", "ar": "الموديل = مقاومة دخل R_i على الطرفين، ومصدر جهد متحكم فيه بجهد الفرق A v_d، ومقاومة خرج R_o.", "why": "v_d = v_1 − v_2 هو الفرق بين الطرفين. لو v_d موجب الخرج بيطلع موجب، ولو سالب الخرج بيطلع سالب."}, {"f": "v_o = A\\,(v_1-v_2)"}, {"h": "٤. الإشباع — الخرج مش مفتوح"}, {"note": "الخرج محصور بين −V_CC و +V_CC. لو التكبير طلب من الخرج أكتر من التغذية، الخرج بيقف عند التغذية وده اسمه <b>إشباع (saturation)</b>. في المحاضرة بنفترض دايمًا إن المكبر شغال في المنطقة الخطية إلا لو المسألة قالت غير كده."}, {"f": "-V_{CC}\\le v_o\\le V_{CC}"}, {"h": "٥. المكبر المثالي — القاعدتين"}, {"en": "An ideal op amp has infinite open-loop gain, infinite input resistance, and zero output resistance.", "ar": "المكبر المثالي: التكبير A ما لا نهاية، مقاومة الدخل R_i ما لا نهاية، ومقاومة الخرج R_o صفر.", "why": "من التلاتة دول بنطلع قاعدتين بس، وبيهم بنحل كل المسائل."}, {"list": ["<b>قاعدة التيار:</b> التيار الداخل للطرفين = صفر (i_1 = i_2 = 0) — لأن مقاومة الدخل ما لا نهاية.", "<b>قاعدة الجهد:</b> الجهد بين الطرفين = صفر (v_1 = v_2) — لأن التكبير ما لا نهاية ومعاه تغذية سالبة."]}, {"note": "اللي بيخلي v_1 = v_2 هي التغذية السالبة من الخرج للطرف العاكس. من غير تغذية سالبة المكبر بيشبع ومش بنقدر نستخدم القاعدتين."}, {"h": "٦. طريقة الحل (الوصفة)"}, {"list": ["اتأكد إن فيه تغذية سالبة، وافترض إن المكبر في المنطقة الخطية.", "اكتب قاعدة التيار وقاعدة الجهد على أطراف المكبر.", "لو محتاج، استخدم قسمة الجهد أو KCL عند طرف المكبر.", "طلّع نسبة الخرج للدخل v_o/v_i."]}, {"h": "٧. المكبر العاكس (Inverting Amplifier)"}, {"en": "In the inverting amplifier the input is applied through R_1 to the inverting terminal, R_f feeds back from the output to the same terminal, and the noninverting terminal is grounded.", "ar": "الدخل بيدخل على الطرف العاكس من خلال R_1، والتغذية R_f راجعة من الخرج لنفس الطرف، والطرف الموجب على الأرضي.", "why": "بما إن الطرف الموجب على الأرضي وv_1 = v_2، يبقى الطرف العاكس عند صفر فولت — وده اللي بنسميه <b>الأرضي الافتراضي</b>."}, {"f": "\\frac{v_o}{v_i}=-\\frac{R_f}{R_1}"}, {"list": ["التيار في R_1: i = (0 − v_i)/R_1 = −v_i/R_1.", "التيار نفسه بيمشي كله في R_f، لأن تيار الدخل صفر.", "فرق الجهد على R_f = i R_f، وبالتالي v_o = −(R_f/R_1) v_i."]}, {"note": "الإشارة سالبة معناها إن الخرج مقلوب. التكبير بيتحدد بنسبة المقاومتين بس، مش بالمكبر نفسه — ودي أهم فكرة في المحاضرة."}, {"h": "٨. مثال محلول"}, {"note": "R_f = 25 kΩ و R_1 = 10 kΩ → A_v = −25/10 = −2.5. لو الدخل 0.5 V، الخرج = −2.5 × 0.5 = −1.25 V. الإشارة سالبة زي ما توقعنا."}, {"h": "٩. الأرضي الافتراضي بشكل تاني"}, {"note": "اتحل نفس المثال بطريقة تانية: بما إن كل التيار بيمشي في R_f، يبقى v_o = −i_s R_f. ولو فيه مقاومة تالتة بتقسم التيار قبل R_1، النسبة بتبقى أطول شوية: v_o/i_s = −R_1 (1 + R_3/R_1 + R_3/R_2)."}, {"f": "\\frac{v_o}{i_s}=-R_1\\left(1+\\frac{R_3}{R_1}+\\frac{R_3}{R_2}\\right)"}, {"h": "١٠. المكبر غير العاكس (Noninverting)"}, {"en": "In the noninverting amplifier the input is applied to the noninverting terminal and feedback goes from the output to the inverting terminal through R_f and R_1.", "ar": "الدخل على الطرف الموجب، والتغذية من الخرج للطرف العاكس عبر R_f وR_1، والخرج بيطلع في نفس اتجاه الدخل.", "why": "بنطبق KCL عند الطرف العاكس مع v_1 = v_2 = v_i، فبيطلع التكبير موجب وأكبر من واحد دايمًا."}, {"f": "\\frac{v_o}{v_i}=1+\\frac{R_f}{R_1}"}, {"note": "الواحد اللي في المعادلة مش زيادة — ده الدخل المباشر اللي بيوصل للخرج قبل ما التكبير يزود عليه. من غير الواحد النتيجة بتطلع غلط."}, {"h": "١١. التابع للجهد (البافر)"}, {"note": "حالة خاصة من غير العاكس: R_f = 0 و R_1 مفتوحة (ما لا نهاية) → v_o = v_i، والتكبير = ١. مفيش تكبير خالص، لكن البافر دخل مقاومته عالية جدًا وخرج مقاومته صفر، عشان كده بيستخدم لعزل المراحل عن بعض."}, {"f": "v_o=v_i,\\qquad A_v=1"}, {"h": "١٢. مشكلة التحميل (Loading)"}, {"note": "لو عندك دايرة خرجها مقاومته كبيرة ووصلتها بحمل مقاومته صغيرة، الجهد بينزل والتكبير بيضيع. الحل: حط بافر بين المرحلتين — بياخد الإشارة كاملة بمقاومة دخل عالية، ويديها كاملة بمقاومة خرج صفر. ودي فكرة المراحل المتتالية (cascaded stages)."}, {"h": "١٣. أخطاء بتتكرر"}, {"list": ["تنسى الواحد في تكبير غير العاكس: 1 + R_f/R_1 مش R_f/R_1.", "تحسب التيار من v_i بدل (0 − v_i)/R_1 في المكبر العاكس.", "تفتكر التابع للجهد ملوش لازمة — بالعكس، هو اللي بيمنع التحميل بين المراحل."]}, {"h": "٢٠. مكبرات ورا بعض — Cascaded Amplifiers (الجزء الثامن)"}, {"note": "ساعات محتاج تكبير أكبر من اللي مرحلة واحدة تقدر عليه، فبنوصل مكبرات ورا بعض: خرج كل مرحلة هو دخل اللي بعدها، والتكبير الكلي = حاصل ضرب تكبيرات المراحل."}, {"f": "A=A_1\\,A_2\\,A_3"}, {"note": "مثال بالأرقام: مرحلة أولى A_1 = 1 + 8k/2k = 5، دخلها 20 mV → خرجها 100 mV. مرحلة تانية A_2 = 1 + 10k/4k = 3.5 → الخرج النهائي 3.5 × 100 mV = 350 mV."}, {"note": "ومثال 5.10: مرحلتين عاكستين (تكبير −3 و −2) وبعدهم مُجمِّع: v_1 = −3 × 1 = −3 V، v_2 = −2 × 2 = −4 V، والخرج v_o = 6 + 2.667 = 8.667 V."}, {"h": "٢١. حدود العملية — الوصل مش دايماً ينفع"}, {"list": ["المكبر مش مثالي فعلاً: خرج أي مرحلة ممكن يتشبع عند حدود التغذية (±V_CC).", "الحمل ممكن يسحب تيار أكبر من اللي المكبر يقدر عليه.", "اختبر كل مرحلة لوحدها (بجهدها وتيارها) قبل ما تجمعهم — متضربش التكبيرات على العميان."]}, {"note": "قاعدة سريعة: التكبير بيمشي على فرق الجهد، والتيار بيتحدد بالحمل — عشان كده حمل المرحلة اللي بعدها لازم يكون مناسب، ولو مش مناسب بنحط حاسب (buffer) بين المراحل."}, {"h": "١٤. جامع الإشارات — Summing Amplifier (الجزء السادس · ٥.٦)"}, {"en": "The summing amplifier is an inverting amplifier with several inputs; the output is a weighted sum of them.", "ar": "جامع الإشارات هو مكبر عاكس بس بدخلات كتير: كل دخل بيدخل على مقاومته، والخرج بيطلع مجموع أوزان الإشارات بسالب.", "why": "<b>الوزن</b> = R_f ÷ مقاومة الدخل. R_f بتحدد المقياس الكلي، ومقاومة كل دخل بتحدد نصيبه."}, {"f": "\\frac{v_1-v_a}{R_1}+\\frac{v_2-v_a}{R_2}+\\frac{v_3-v_a}{R_3}=\\frac{v_a-v_o}{R_f},\\qquad v_a=0"}, {"f": "v_o=-\\left(\\frac{R_f}{R_1}v_1+\\frac{R_f}{R_2}v_2+\\frac{R_f}{R_3}v_3\\right)\\qquad(5.15)"}, {"note": "منين جت؟ الطرف العاكس أرضي افتراضي (v_a = 0) لأن الموجب على الأرض، فكل دخل بيعمل تياره لوحده i_n = v_n/R_n، والتيارات دي كلها بتتجمع في R_f. عشان كده كل دخل بيحسب من غير ما يشوف التاني."}, {"note": "يعني ببساطة: الخرج = سالب مجموع (وزن × إشارة) لكل قناة. لو عايز قناة أعلى بوِّر وزنها، ولو عايز ترفع كل القنوات مع بعض كبّر R_f."}, {"note": "مثال 5.6: v_1 = 2 V على 5 kΩ، و v_2 = 1 V على 2.5 kΩ، و R_f = 10 kΩ → الوزنين 10/5 = 2 و 10/2.5 = 4، فالخرج v_o = −(2×2 + 4×1) = −8 V، والتيار اللي المكبر بيسحبه i_o = −4.8 mA زي ما المثال حسبها."}, {"note": "تدريب 5.6 (على السبورة كمان): 20k و10k و6k و8k و4k مع مصادر 1.5 V و2 V و1.2 V — الإجابة −3.8 V و −1.425 mA."}, {"note": "فايدة عملية: ميكسر ميكروفونات — كذا مصدر صوت بيتجمعوا على خرج واحد، وكل قناة ليها مقاومة تظبط مستواها لوحدها، و R_f بتظبط مستوى المزيج كله."}, {"h": "١٥. مكبر الفرق — Difference Amplifier (الجزء السابع · ٥.٧)"}, {"en": "A difference amplifier amplifies the difference between two input signals and rejects any signal common to both.", "ar": "مكبر الفرق بيضخم الفرق بين إدخالين، وأي إشارة موجودة في الاتنين بنفس القيمة بيرفضها (مش بتظهر في الخرج).", "why": "<b>الشرط</b>: R₁/R₂ = R₃/R₄ — لو النسبتين متساويتين، تأثير الإشارة المشتركة بيتلغي."}, {"f": "\\frac{v_1-v_a}{R_1}=\\frac{v_a-v_o}{R_2},\\qquad v_a=v_b=\\frac{R_4}{R_3+R_4}\\,v_2"}, {"note": "أهم فرق عن المكبر العاكس: هنا v_a = v_b بس مش صفر. الطرف الموجب مش على الأرض، هو واخد جهد من مقسم R₃–R₄ على v_2. لو افترضت v_a = 0 زي العاكس الحل كله هيطلع غلط."}, {"note": "من عقدة a وبالتعويض عن v_a = v_b نطلع الصيغة العامة، وبعد الترتيب:"}, {"f": "v_o=\\frac{R_2}{R_1}\\left(\\frac{1+R_1/R_2}{1+R_3/R_4}\\right)v_2-\\frac{R_2}{R_1}v_1\\qquad(5.18)"}, {"note": "اقراها كمسارين مش مسار واحد: مسار v_1 بيطلع تكبير سالب صافي −(R_2/R_1)، ومسار v_2 موجب بس متأثر بمقسم R₃–R₄ — عشان كده معامله مش ببساطة R_2/R_1."}, {"h": "١٦. شرط رفض الإشارة المشتركة — ليه R₁/R₂ = R₃/R₄"}, {"note": "لو v_1 = v_2 = v (إشارة مشتركة): مسار v_1 بيقسم v على R₁ و R₂، ومسار v_2 بيقسم v على R₃ و R₄. لو النسبتين متساويتين، التأثيرين بيبقوا متساويين وبيتلغوا، والخرج يبقى صفر — وده معنى الرفض."}, {"f": "\\frac{R_1}{R_2}=\\frac{R_3}{R_4}\\qquad(5.19)"}, {"f": "v_o=\\frac{R_2}{R_1}(v_2-v_1)\\qquad(5.20)"}, {"f": "v_o=v_2-v_1\\quad\\text{when }R_2=R_1,\\;R_3=R_4\\qquad(5.21)"}, {"note": "تلات مستويات، وكل واحد حالة خاصة من اللي قبله: 5.18 الصيغة العامة → 5.20 بعد ما نحط شرط الرفض → 5.21 لما المقاومات تبقى متساوية (طرح صافي)."}, {"h": "١٧. مثال 5.7 — نصمم v_o = −5v₁ + 3v₂"}, {"note": "التصميم الأول — مكبر واحد: نقارن بالمعادلة 5.18. معامل v_1 هو R₂/R₁ = 5، والقوس لازم يساوي 3/5 → 2 = 1 + R₃/R₄ يعني R₃ = R₄. نختار R₁ = 10 kΩ، R₂ = 50 kΩ، R₃ = R₄ = 20 kΩ."}, {"note": "التصميم الثاني — مكبرين ورا بعض: مرحلة عاكسة بتكبير −3 على v_2 (تبقى v_a = −3v_2)، وبعدها جامع عاكس بدخلين: v_o = −v_a − 5v_1 = 3v_2 − 5v_1. الاختيار: R₁ = R₃ = 10 kΩ و R₅ = 20 kΩ."}, {"note": "تدريب 5.7: صمم مكبر فرق تكبيره 5 — إجابة نموذجية R₁ = R₃ = 10 kΩ و R₂ = R₄ = 50 kΩ (النسبتين متساويتين = 5)."}, {"h": "١٨. مكبر الأجهزة — Instrumentation Amplifier (مثال 5.8)"}, {"note": "تلات مكبرات: A₁ و A₂ بافرين على الدخلين (تيار دخولهم صفر، فكل التيار i بيمشي في التلات مقاومات كأنها على التوالي)، و A₃ مكبر فرق. النتيجة تكبير كبير مع دخل مقاومته عالية جدًا — بيستخدم لإشارات ضعيفة جدًا في القياس والتحكم، وبيتباع في باقة واحدة."}, {"f": "v_{a1}-v_{a2}=i(2R_3+R_4),\\qquad v_o=\\frac{R_2}{R_1}\\left(1+\\frac{2R_3}{R_4}\\right)(v_2-v_1)"}, {"note": "الكتاب بيحطها في ٥.١٠ (التطبيقات) والجزء ده لمسها بسرعة — كفاية تعرف إنها بافرين + مكبر فرق وإن التكبير بيزيد لما R₃ تكبر."}, {"h": "١٩. أخطاء بتتكرر في مكبر الفرق"}, {"list": ["تفترض v_a = 0 زي المكبر العاكس — غلط: هنا v_a = v_b ومش صفر، لأن الموجب واخد جهد من مقسم R₃–R₄.", "تنسى شرط الرفض وتسأل ليه الخرج مش صفر والإدخالين متساويين — الشرط هو اللي بيخليهم يتلغوا.", "تعكس ترتيب v_1 و v_2: الخرج موجب v_2 ناقص v_1، مش العكس."]}], "words": [{"w": "operational amplifier (op amp)", "ar": "مكبر العمليات", "pr": "أوبَرَيشِنَل أمبليفايَر"}, {"w": "voltage-controlled voltage source", "ar": "مصدر جهد بيتحكم فيه بالجهد", "pr": "فولتيدج كنترولّد فولتيدج سورس"}, {"w": "gain", "ar": "معامل التكبير", "pr": "جين"}, {"w": "inverting input", "ar": "الطرف العاكس", "pr": "إنڤيرتينج إنبوت"}, {"w": "noninverting input", "ar": "الطرف غير العاكس", "pr": "نونإنڤيرتينج إنبوت"}, {"w": "output", "ar": "الخرج", "pr": "آوتبوت"}, {"w": "supply", "ar": "التغذية", "pr": "سَبلاي"}, {"w": "saturation", "ar": "الإشباع", "pr": "ساتشوريشِن"}, {"w": "linear region", "ar": "المنطقة الخطية", "pr": "لينيَر ريجِن"}, {"w": "differential input voltage", "ar": "جهد الفرق بين الطرفين", "pr": "دِفَرِنشَل إنبوت فولتيدج"}, {"w": "input resistance", "ar": "مقاومة الدخل", "pr": "إنبوت ريزيستَنس"}, {"w": "output resistance", "ar": "مقاومة الخرج", "pr": "آوتبوت ريزيستَنس"}, {"w": "open-loop gain", "ar": "التكبير في الحلقة المفتوحة", "pr": "أوبِن لووب جين"}, {"w": "ideal op amp", "ar": "المكبر المثالي", "pr": "آيديال أوب أمب"}, {"w": "virtual ground", "ar": "الأرضي الافتراضي", "pr": "ڤيرتشوال جرَوند"}, {"w": "feedback", "ar": "التغذية الراجعة", "pr": "فيدباك"}, {"w": "inverting amplifier", "ar": "المكبر العاكس", "pr": "إنڤيرتينج أمبليفايَر"}, {"w": "noninverting amplifier", "ar": "المكبر غير العاكس", "pr": "نونإنڤيرتينج أمبليفايَر"}, {"w": "voltage follower", "ar": "التابع للجهد", "pr": "ڤولتيدج فولوَر"}, {"w": "buffer", "ar": "البافر (عازل بين المراحل)", "pr": "بافَر"}, {"w": "loading effect", "ar": "مشكلة التحميل", "pr": "لوودينج إفكت"}, {"w": "closed-loop gain", "ar": "التكبير في الحلقة المقفولة", "pr": "كلوزد لووب جين"}, {"w": "cascaded amplifiers", "ar": "مكبرات متصلة ورا بعض", "pr": "كاسكيدِد أمبليفايَرز"}, {"w": "stage", "ar": "مرحلة", "pr": "ستيدج"}, {"w": "overall gain", "ar": "التكبير الكلي", "pr": "أوفر أول جين"}, {"w": "saturation limit", "ar": "حد التشبع", "pr": "ساتشوريشن ليمِت"}, {"w": "summing amplifier", "ar": "جامع الإشارات (مكبر بيجمع كذا دخل)", "pr": "سامِنج أمبليفايَر"}, {"w": "weighted sum", "ar": "مجموع بأوزان", "pr": "ويتِد سَم"}, {"w": "weight", "ar": "وزن (نصيب الدخل في الخرج)", "pr": "ويت"}, {"w": "difference amplifier", "ar": "مكبر الفرق", "pr": "ديفرِنس أمبليفايَر"}, {"w": "differential input", "ar": "دخل فرقي (بين طرفين)", "pr": "ديفرِنشَل إِنبوت"}, {"w": "common-mode signal", "ar": "إشارة مشتركة بين الدخلين", "pr": "كومِن مود سيجنَل"}, {"w": "common-mode rejection", "ar": "رفض الإشارة المشتركة", "pr": "كومِن مود رِجيكشِن"}, {"w": "subtractor", "ar": "طارد (بيطرح)", "pr": "سَبتراكتور"}, {"w": "matched resistors", "ar": "مقاومات متطابقة النسب", "pr": "ماتشْت رِزيستَرز"}, {"w": "instrumentation amplifier", "ar": "مكبر الأجهزة (للإشارات الضعيفة)", "pr": "إنسترُمِنتيشِن أمبليفايَر"}, {"w": "virtual node", "ar": "عقدة افتراضية (v_a = v_b)", "pr": "فيرتشُوَل نود"}], "summary": "<p><b>الـ op amp</b> مصدر جهد بيتحكم فيه بالجهد: دخل صغير، خرج أكبر بمعامل A.</p><p><b>أطرافه:</b> دخل عاكس، دخل غير عاكس، خرج، وتغذية موجبة وسالبة. والخرج محصور بين −V_CC و +V_CC.</p><p><b>الموديل:</b> R_i على الدخل، مصدر A v_d، و R_o على الخرج، حيث v_d = v_1 − v_2.</p><p><b>المكبر المثالي:</b> A و R_i ما لا نهاية، R_o صفر ← قاعدتين: تيار الدخل صفر، والجهد بين الطرفين صفر (v_1 = v_2).</p><p><b>المكبر العاكس:</b> v_o/v_i = −R_f/R_1، والطرف العاكس عند الأرضي الافتراضي، وكل التيار بيمشي في R_f.</p><p><b>المكبر غير العاكس:</b> v_o/v_i = 1 + R_f/R_1.</p><p><b>التابع للجهد (البافر):</b> v_o = v_i والتكبير ١ — دخل مقاومته عالية وخرج مقاومته صفر، بيستخدم لعزل المراحل ومنع التحميل.</p><p><b>جامع الإشارات:</b> مكبر عاكس بدخلات كتير، v_o = −(R_f/R₁·v₁ + R_f/R₂·v₂ + …) — كل دخل بوزن R_f ÷ مقاومته.</p><p><b>مكبر الفرق:</b> بيضخم الفرق ويرفض المشترك؛ v_a = v_b مش صفر، والشرط R₁/R₂ = R₃/R₄ يخلي v_o = (R₂/R₁)(v₂ − v₁)، ولو المقاومات متساوية يبقى v_o = v₂ − v₁.</p><p><b>مكبر الأجهزة:</b> بافرين + مكبر فرق، تكبيره (R₂/R₁)(1 + 2R₃/R₄) — للإشارات الضعيفة جدًا.</p>", "points": ["الـ op amp = مصدر جهد بيتحكم فيه بالجهد، والخرج بيتحكم فيه الدخل مش العكس.", "الخرج v_o = A v_d، و A هو معامل التكبير.", "أطرافه خمسة: دخل عاكس، دخل غير عاكس، خرج، تغذية موجبة +V_CC، وتغذية سالبة −V_CC.", "جهد الفرق v_d = v_1 − v_2، وهو اللي المكبر بيكبره.", "موديل المكبر: مقاومة دخل R_i + مصدر A v_d + مقاومة خرج R_o.", "الخرج محصور بين −V_CC و +V_CC، ولو زاد المطلوب بيدخل في الإشباع.", "المكبر المثالي: A ما لا نهاية، R_i ما لا نهاية، R_o صفر.", "قاعدة التيار: التيار الداخل للطرفين = صفر (i_1 = i_2 = 0).", "قاعدة الجهد: الجهد بين الطرفين = صفر (v_1 = v_2).", "v_1 = v_2 بتتحقق بس مع تغذية سالبة من الخرج للطرف العاكس.", "في المكبر العاكس الطرف العاكس بيبقى أرضي افتراضي (صفر فولت).", "تكبير المكبر العاكس: v_o/v_i = −R_f/R_1، والإشارة سالبة (عكس).", "في المكبر العاكس كل التيار بيمشي في R_f لأن تيار الدخل صفر، فـ v_o = −i_s R_f.", "تكبير المكبر غير العاكس: v_o/v_i = 1 + R_f/R_1، موجب وأكبر من واحد دايمًا.", "التابع للجهد حالة خاصة من غير العاكس: R_f = 0 و R_1 مفتوحة ← v_o = v_i والتكبير ١.", "البافر دخل مقاومته عالية جدًا وخرج مقاومته صفر، وبيستخدم لعزل المراحل.", "مشكلة التحميل: حمل مقاومته صغيرة على خرج مقاومته كبيرة بينزّل الجهد، وحلها بافر بين المرحلتين.", "التكبير بيتحدد بنسبة المقاومتين، مش بنوع المكبر.", "أخطاء شائعة: نسيان الواحد في غير العاكس، وحساب التيار من v_i بدل (0 − v_i)/R_1، والاستهانة بالتابع للجهد.", "المكبرات المتصلة: خرج كل مرحلة = دخل اللي بعدها.", "التكبير الكلي = حاصل ضرب تكبيرات المراحل (A = A₁·A₂·A₃).", "مثال: مرحلة تكبيرها 5 ومرحلة 3.5 ودخل 20 mV → الخرج 350 mV.", "التيار بيتحدد بالحمل (فرق الجهد ÷ المقاومة) مش بالتكبير.", "لازم تختبر كل مرحلة لوحدها قبل ما تجمعهم — ممكن مرحلة تتشبع أو الحمل يسحب تيار أكبر من قدرة المكبر.", "جامع الإشارات = مكبر عاكس بدخلات كتير: الخرج = سالب مجموع (وزن × إشارة).", "وزن أي دخل = R_f ÷ مقاومة الدخل؛ و R_f بتظبط المقياس الكلي لكل القنوات.", "سبب إن كل دخل بيحسب لوحده: الطرف العاكس أرضي افتراضي، فتيار كل دخل = v_n/R_n والتيارات بتتجمع في R_f.", "مثال 5.6: 2 V على 5 kΩ و 1 V على 2.5 kΩ و R_f = 10 kΩ → v_o = −8 V (والتيار −4.8 mA).", "مكبر الفرق: بيضخم الفرق بين إدخالين ويرفض الإشارة المشتركة بينهم.", "في مكبر الفرق v_a = v_b لكن مش صفر — v_b جاي من مقسم R₃–R₄ على v_2 (غلطة شائعة إنك تفترضها أرضي).", "الصيغة العامة 5.18: v_o = (R₂/R₁)·[(1+R₁/R₂)/(1+R₃/R₄)]·v₂ − (R₂/R₁)·v₁.", "شرط رفض الإشارة المشتركة: R₁/R₂ = R₃/R₄، وبعدها v_o = (R₂/R₁)(v₂ − v₁).", "لو R₂ = R₁ و R₃ = R₄ → v_o = v₂ − v₁ (مكبر طرح صافي).", "تلات مستويات: 5.18 العام، 5.20 مع شرط الرفض، 5.21 مع تساوي المقاومات — كل واحد حالة خاصة من اللي قبله.", "مثال 5.7: عايزين v_o = −5v₁ + 3v₂ → R₂/R₁ = 5 و R₃ = R₄؛ اختيار 10 kΩ / 50 kΩ / 20 kΩ، أو مكبرين: عاكس (−3) + جامع.", "مكبر الأجهزة = بافرين + مكبر فرق، وتكبيره (R₂/R₁)(1 + 2R₃/R₄)."], "laws": [{"n": "Op amp output", "f": "v_o=A\\,v_d=A\\,(v_1-v_2)", "ar": "الخرج بدلالة فرق الطرفين"}, {"n": "Output limits", "f": "-V_{CC}\\le v_o\\le V_{CC}", "ar": "الخرج محصور بالتغذية (الإشباع)"}, {"n": "Ideal op amp rules", "f": "i_1=i_2=0,\\qquad v_1=v_2", "ar": "قاعدتي المكبر المثالي"}, {"n": "Inverting amplifier", "f": "\\frac{v_o}{v_i}=-\\frac{R_f}{R_1}", "ar": "تكبير المكبر العاكس"}, {"n": "Virtual ground", "f": "v_1=0\\ \\text{(inverting input)}", "ar": "الطرف العاكس عند صفر فولت"}, {"n": "Inverting current form", "f": "v_o=-i_s R_f", "ar": "الخرج بدلالة تيار المصدر"}, {"n": "Noninverting amplifier", "f": "\\frac{v_o}{v_i}=1+\\frac{R_f}{R_1}", "ar": "تكبير المكبر غير العاكس"}, {"n": "Voltage follower", "f": "v_o=v_i,\\qquad A_v=1", "ar": "التابع للجهد (البافر)"}, {"n": "Cascaded gain", "f": "A=A_1A_2A_3", "ar": "التكبير الكلي للمراحل المتصلة"}, {"n": "Summing amplifier", "f": "v_o=-\\left(\\frac{R_f}{R_1}v_1+\\frac{R_f}{R_2}v_2+\\frac{R_f}{R_3}v_3\\right)", "ar": "جامع الإشارات (5.15)"}, {"n": "Summing weight", "f": "\\text{weight}=\\frac{R_f}{R_n}", "ar": "وزن الدخل في الجامع"}, {"n": "Difference amplifier (general)", "f": "v_o=\\frac{R_2}{R_1}\\left(\\frac{1+R_1/R_2}{1+R_3/R_4}\\right)v_2-\\frac{R_2}{R_1}v_1", "ar": "الصيغة العامة (5.18)"}, {"n": "Rejection condition", "f": "\\frac{R_1}{R_2}=\\frac{R_3}{R_4}", "ar": "شرط رفض الإشارة المشتركة (5.19)"}, {"n": "Difference amplifier", "f": "v_o=\\frac{R_2}{R_1}(v_2-v_1)", "ar": "مكبر الفرق بعد الشرط (5.20)"}, {"n": "Subtractor", "f": "v_o=v_2-v_1", "ar": "طرح صافي لما R₂=R₁ و R₃=R₄ (5.21)"}, {"n": "Instrumentation amplifier", "f": "v_o=\\frac{R_2}{R_1}\\left(1+\\frac{2R_3}{R_4}\\right)(v_2-v_1)", "ar": "مكبر الأجهزة (مثال 5.8)"}], "exam": {"title": "اختبار محاضرة ٤ — Operational Amplifiers", "qs": [{"q": "An op amp is best described as:", "qAr": "الـ op amp هو إيه؟", "opts": [{"t": "a current-controlled current source"}, {"t": "a voltage-controlled voltage source"}, {"t": "a pure resistor"}, {"t": "an ideal inductor"}], "a": 1, "why": "الخرج جهد بيتحكم فيه بجهد الدخل."}, {"q": "An op amp has:", "qAr": "الـ op amp ليه كام طرف؟", "opts": [{"t": "two terminals only"}, {"t": "three terminals only"}, {"t": "four terminals"}, {"t": "five terminals: two inputs, an output and two supplies"}], "a": 3, "why": "دخل عاكس، دخل غير عاكس، خرج، وتغذية موجبة وسالبة."}, {"q": "For an ideal op amp the input resistance is:", "qAr": "مقاومة الدخل في المكبر المثالي؟", "opts": [{"t": "zero"}, {"t": "equal to R_o"}, {"t": "infinite"}, {"t": "equal to R_f"}], "a": 2, "why": "R_i ما لا نهاية ← تيار الدخل صفر."}, {"q": "For an ideal op amp the output resistance is:", "qAr": "مقاومة الخرج في المكبر المثالي؟", "opts": [{"t": "zero"}, {"t": "infinite"}, {"t": "equal to R_i"}, {"t": "equal to the load"}], "a": 0, "why": "R_o = 0 عشان يقدر يدي تيار من غير ما الجهد ينزل."}, {"q": "The two rules of an ideal op amp in the linear region are:", "qAr": "قاعدتي المكبر المثالي في المنطقة الخطية؟", "opts": [{"t": "i_1 = i_2 and v_1 = −v_2"}, {"t": "i_1 = i_2 = 0 and v_1 = v_2"}, {"t": "v_o = 0 and i_1 = i_2"}, {"t": "i_1 = i_2 = infinite and v_1 = v_2"}], "a": 1, "why": "تيار الدخل صفر، والجهد بين الطرفين صفر."}, {"q": "The gain of the inverting amplifier is:", "qAr": "تكبير المكبر العاكس؟", "opts": [{"t": "−R_f/R_1"}, {"t": "1 + R_f/R_1"}, {"t": "R_1/R_f"}, {"t": "R_f · R_1"}], "a": 0, "why": "v_o/v_i = −R_f/R_1، والإشارة سالبة."}, {"q": "The gain of the noninverting amplifier is:", "qAr": "تكبير المكبر غير العاكس؟", "opts": [{"t": "−R_f/R_1"}, {"t": "R_f/R_1"}, {"t": "1 − R_f/R_1"}, {"t": "1 + R_f/R_1"}], "a": 3, "why": "الدخل على الطرف الموجب، فالخرج موجب وأكبر من واحد."}, {"q": "The gain of a voltage follower is:", "qAr": "تكبير التابع للجهد؟", "opts": [{"t": "infinite"}, {"t": "R_f/R_1"}, {"t": "1"}, {"t": "zero"}], "a": 2, "why": "v_o = v_i، فالتكبير واحد."}, {"q": "The output voltage of an op amp is limited by:", "qAr": "الخرج بيتحدد بأيه؟", "opts": [{"t": "R_1 only"}, {"t": "the input resistance"}, {"t": "the feedback resistor"}, {"t": "the supply voltages ±V_CC"}], "a": 3, "why": "لو طلب أكتر من التغذية بيدخل إشباع."}, {"q": "In the inverting amplifier the inverting input is:", "qAr": "الطرف العاكس في المكبر العاكس بيبقى عند كام؟", "opts": [{"t": "at virtual ground (0 V)"}, {"t": "at v_i"}, {"t": "at v_o"}, {"t": "at V_CC"}], "a": 0, "why": "الطرف الموجب على الأرضي وv_1 = v_2 ← أرضي افتراضي."}, {"q": "A buffer is used between two stages because it:", "qAr": "ليه بنستخدم بافر بين مرحلتين؟", "opts": [{"t": "increases the gain a lot"}, {"t": "has high input resistance and zero output resistance, so it prevents loading"}, {"t": "converts voltage to current"}, {"t": "removes the feedback"}], "a": 1, "why": "بيمنع التحميل بين المراحل وياخد الإيدي إشارة كاملة."}, {"q": "In the inverting amplifier the current through R_1 equals:", "qAr": "التيار في R_1 بيتحسب إزاي؟", "opts": [{"t": "v_i/R_1"}, {"t": "v_o/R_f + v_i/R_1"}, {"t": "(0 − v_i)/R_1"}, {"t": "v_i · R_1"}], "a": 2, "why": "الطرف العاكس عند صفر فولت، فالتيار = (0 − v_i)/R_1."}, {"q": "In cascaded amplifiers, the overall gain equals:", "qAr": "في المكبرات المتصلة، التكبير الكلي بيساوي إيه؟", "opts": [{"t": "the sum of the gains"}, {"t": "the product of the gains"}, {"t": "the average of the gains"}, {"t": "the largest gain only"}], "a": 1, "why": "التكبير الكلي = حاصل ضرب التكبيرات."}, {"q": "In a cascade, the output of one stage is:", "qAr": "في المكبرات المتصلة، خرج المرحلة بيمثل إيه؟", "opts": [{"t": "the input of the next stage"}, {"t": "the supply voltage"}, {"t": "always saturated"}, {"t": "unrelated to the next stage"}], "a": 0, "why": "خرج كل مرحلة = دخل اللي بعدها."}, {"q": "A first stage has gain 5 and a second gain 3.5. With a 20 mV input, the output is:", "qAr": "مرحلة تكبيرها ٥ والتانية ٣.٥ ودخل ٢٠ mV — الخرج؟", "opts": [{"t": "350 mV"}, {"t": "100 mV"}, {"t": "70 mV"}, {"t": "8.5 mV"}], "a": 0, "why": "5 × 20 mV = 100 mV، وبعدها 3.5 × 100 mV = 350 mV."}, {"q": "Which limits the output of a multistage amplifier?", "qAr": "إيه اللي بيحدد خرج مكبر متعدد المراحل؟", "opts": [{"t": "the gain product only"}, {"t": "saturation and the load current limit"}, {"t": "the number of resistors"}, {"t": "the input frequency only"}], "a": 1, "why": "التشبع عند حدود التغذية + الحمل اللي بيسحب تيار أكبر من قدرة المكبر."}, {"q": "In a summing amplifier, the weight of each input equals:", "qAr": "في جامع الإشارات، وزن كل دخل بيساوي إيه؟", "opts": [{"t": "R_n/R_f"}, {"t": "R_f/R_n"}, {"t": "R_f·R_n"}, {"t": "always 1"}], "a": 1, "why": "الوزن = R_f ÷ مقاومة الدخل."}, {"q": "The output of a summing amplifier is:", "qAr": "خرج جامع الإشارات عبارة عن إيه؟", "opts": [{"t": "an inverted weighted sum of the inputs"}, {"t": "the average of the inputs"}, {"t": "the largest input only"}, {"t": "the difference of two inputs"}], "a": 0, "why": "الخرج سالب مجموع (وزن × إشارة) لكل قناة."}, {"q": "In a summing amplifier, why does each input contribute independently?", "qAr": "ليه كل دخل في الجامع بيحسب لوحده؟", "opts": [{"t": "because the output saturates"}, {"t": "because the inputs share one resistor"}, {"t": "because the inverting input is a virtual ground"}, {"t": "because the gain is infinite"}], "a": 2, "why": "الطرف العاكس أرضي افتراضي، فتيار كل دخل = v_n/R_n وما بيعتمدش على التاني."}, {"q": "v₁ = 2 V through 5 kΩ, v₂ = 1 V through 2.5 kΩ, R_f = 10 kΩ. The output is:", "qAr": "٢ فولت على ٥ كيلو، و١ فولت على ٢.٥ كيلو، و R_f = ١٠ كيلو — الخرج؟", "opts": [{"t": "−4 V"}, {"t": "+8 V"}, {"t": "−8 V"}, {"t": "−12 V"}], "a": 2, "why": "v_o = −(10/5×2 + 10/2.5×1) = −(4 + 4) = −8 V."}, {"q": "A difference amplifier amplifies ______ and rejects ______.", "qAr": "مكبر الفرق بيضخم إيه ويرفض إيه؟", "opts": [{"t": "the common signal; the difference"}, {"t": "the difference between the inputs; any signal common to both"}, {"t": "the larger input; the smaller one"}, {"t": "the sum; the difference"}], "a": 1, "why": "وظيفته: تكبير الفرق ورفض الإشارة المشتركة."}, {"q": "In the difference amplifier, the voltage at node a is:", "qAr": "في مكبر الفرق، جهد العقدة a بيساوي إيه؟", "opts": [{"t": "zero, like the inverting amplifier"}, {"t": "equal to v₁"}, {"t": "equal to v_b, and it is not zero"}, {"t": "equal to the output"}], "a": 2, "why": "v_a = v_b، وv_b جاي من مقسم R₃–R₄ على v_2 — مش صفر."}, {"q": "The condition for rejecting a common-mode signal is:", "qAr": "شرط رفض الإشارة المشتركة إيه؟", "opts": [{"t": "R₁/R₂ = R₃/R₄"}, {"t": "R₁ = R₂"}, {"t": "R₂ = R_f"}, {"t": "R₃ = 0"}], "a": 0, "why": "المعادلة 5.19: النسبتين متساويتين فيتلغى تأثير الإشارة المشتركة."}, {"q": "With R₂/R₁ = R₃/R₄, R₂ = 50 kΩ, R₁ = 10 kΩ, v₂ = 1.2 V and v₁ = 1 V, the output is:", "qAr": "مع شرط الرفض، وR₂=٥٠ كيلو وR₁=١٠ كيلو، وv₂=١.٢ فولت وv₁=١ فولت — الخرج؟", "opts": [{"t": "0 V"}, {"t": "−1 V"}, {"t": "1 V"}, {"t": "11 V"}], "a": 2, "why": "v_o = (R₂/R₁)(v₂ − v₁) = 5 × 0.2 = 1 V."}, {"q": "When R₂ = R₁ and R₃ = R₄, the difference amplifier becomes a:", "qAr": "لما R₂=R₁ و R₃=R₄، مكبر الفرق بيبقى إيه؟", "opts": [{"t": "subtractor with v_o = v₂ − v₁"}, {"t": "voltage follower"}, {"t": "summing amplifier"}, {"t": "comparator"}], "a": 0, "why": "المعادلة 5.21: v_o = v₂ − v₁."}, {"q": "The gain of the instrumentation amplifier is:", "qAr": "تكبير مكبر الأجهزة بيساوي إيه؟", "opts": [{"t": "(R₂/R₁)(1 + 2R₃/R₄)"}, {"t": "1 + R_f/R₁"}, {"t": "−R_f/R₁"}, {"t": "R₃/R₄"}], "a": 0, "why": "مثال 5.8: بافرين على الدخل + مكبر فرق، والتكبير بيزيد مع R₃."}]}}
        },

        {
          "n": 7,
          "t": "محاضرة ٥ · Diodes (الدايود)",
          "d": "الدايود: صمام اتجاه واحد للتيار · كتاب شابتر ١٦",
          "dur": "70:22",
          "pages": 0,
          "parts": [
            {
              "name": "Part 1 · المقدمة",
              "dur": "7:07",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__l5_p01.mp4"
            },
            {
              "name": "Part 2 · أشباه الموصلات",
              "dur": "11:50",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__l5_p02.mp4"
            },
            {
              "name": "Part 3 · ١٦.٢ الوصلة pn",
              "dur": "12:15",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__l5_p03.mp4"
            },
            {
              "name": "Part 4 · ١٦.٣ خصائص الدايود",
              "dur": "10:00",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__l5_p04.mp4"
            },
            {
              "name": "Part 5 · ١٦.٤ المقومات",
              "dur": "16:43",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__l5_p05.mp4"
            },
            {
              "name": "Part 6 · ١٦.٥ مصادر التغذية",
              "dur": "12:27",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__l5_p06.mp4"
            }
          ],
          "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__l5_p01.mp4",
          "poster": "media/semi/l5-poster.jpg",
          "ready": true,
          "content": {
            "sharh": [
              {
                "h": "المحاضرة دي عن إيه"
              },
              {
                "note": "محاضرة جديدة خالص: الدايود. الجزء الأول ده مقدمة وتمهيد — فكرة واحدة بس، لكن شابتر الدايود كله مبني عليها."
              },
              {
                "h": "١. الدايود = صمام اتجاه واحد"
              },
              {
                "en": "A diode is a one-way valve for current.",
                "ar": "الدايود صمام بيسمح للتيار يمشي في اتجاه واحد بس، وبيمنعه في الاتجاه التاني.",
                "why": "الشابتر كله مبني على الفكرة دي: اتجاه واحد للتيار. أي حاجة هتقابلنا بعدين — منحنى الدايود، والتشغيل، والتطبيقات — كلها تفريعات على القيد البسيط ده."
              },
              {
                "h": "٢. أربع كلمات لازم تكون واضحة قبل ما نبدأ"
              },
              {
                "list": [
                  "charge (شحنة) — كمية الكهرباء المتراكمة.",
                  "current (تيار) = flow of charge — معدل مرور الشحنة.",
                  "voltage (جهد) = push that moves charge — القوة اللي بتدفع الشحنة.",
                  "resistance (مقاومة) = opposition to that flow — اللي بيعاند مرور الشحنة."
                ]
              },
              {
                "note": "الأربعة دول هما لغة الشابتر: في أي مسألة دايود بتسأل مين بيدفع (جهد)، ومين بيعارض (مقاومة)، والشحنة بتتحرك بأي معدل (تيار) — وبعد كده الدايود بيسمح ولا يمنع."
              },
              {
                "h": "٣. اللي جاي"
              },
              {
                "note": "الجزء اللي بعده: 16.1 Introduction to Semiconductors — من الذرة للسليكون المشوب، وبعدها ندخل في الدايود نفسه كعنصر بمنحنى وخصائص."
              },
              {
                "h": "٤. نصيحة مذاكرة"
              },
              {
                "list": [
                  "احفظ الأربع كلمات بالإنجليزي — الكتاب والأسئلة بيكتبوها كده.",
                  "قبل أي جزء جديد، اسأل نفسك سؤال واحد: الدايود بيسمح للتيار يمشي في أنهي اتجاه؟"
                ]
              },
              {
                "h": "٥. الجزء التاني: من الذرة للسليكون (16.1)"
              },
              {
                "note": "الجزء ده هو القسم 16.1 من الكتاب (صفحات ٧٠٤–٧٠٩): بنبدأ من الذرة، وليه السليكون بالذات، وإزاي الذرات بتمسك في بعض، وإزاي التيار يمشي في شبه الموصل — لحد ما نبقى جاهزين للدايود."
              },
              {
                "h": "٦. ذرة السليكون والجرمانيوم"
              },
              {
                "list": [
                  "silicon: ١٤ بروتون و١٤ إلكترون، منهم ٤ إلكترونات تكافؤ في القشرة الأخيرة.",
                  "germanium: ٣٢ بروتون و٣٢ إلكترون، وبرضه ٤ إلكترونات تكافؤ.",
                  "valence shell = القشرة الأخيرة، وهي اللي بتحدد الكيمياء والسلوك الكهربي للذرة."
                ]
              },
              {
                "note": "الاتنين ٤ تكافؤ، لكن إلكترونات الجرمانيوم في القشرة الرابعة (أبعد عن النواة) فطاقتها أعلى وبتتحرر بطاقة أقل — عشان كده السليكون أثبت عند الحرارة العالية، وهو المادة المستخدمة فعليًا في الدوائر."
              },
              {
                "h": "٧. الرابطة التساهمية والبلورة"
              },
              {
                "note": "كل ذرة سليكون بتشارك الأربع إلكترونات بتاعتها مع أربع ذرات جيران: كل ذرة بيبقى حواليها ٨ إلكترونات (٤ + ٤) = قشرة كاملة = استقرار. الشبكة المنتظمة اللي بتتكوّن دي هي البلورة (crystal)، والسليكون النقي من غير شوائب اسمه intrinsic."
              },
              {
                "h": "٨. نطاقات الطاقة — valence band · energy gap · conduction band"
              },
              {
                "list": [
                  "valence band: الإلكترونات المتمسكة بالذرات.",
                  "conduction band: الإلكترونات الحرة اللي تقدر تمشي في البلورة.",
                  "energy gap: المسافة (فرق الطاقة) بين النطاقين."
                ]
              },
              {
                "note": "الحرارة = مصعد بيطّلع الإلكترون فوق الفجوة. عشان كده السليكون عند الصفر المطلق عازل تمامًا، وفي حرارة الغرفة بتبقى فيه إلكترونات حرة قليلة."
              },
              {
                "h": "٩. الفتحة (hole) — مكان فاضي، مش جسيم"
              },
              {
                "note": "لما إلكترون يطلع من الرابطة بيسيب مكان فاضي اسمه hole. إلكترون من رابطة جنبه بينزل يملاه، فالفتحة كأنها انتقلت للمكان التاني — يعني الفتحة بتتحرك في عكس اتجاه حركة الإلكترون."
              },
              {
                "h": "١٠. نوعين تيار في شبه الموصل"
              },
              {
                "list": [
                  "تيار الإلكترونات الحرة في نطاق التوصيل (electron current).",
                  "تيار الفتحات في نطاق التكافؤ (hole current)."
                ]
              },
              {
                "note": "الاتنين بيمشوا أول ما تحط جهد على السليكون، وكل واحد ليه اتجاه."
              },
              {
                "h": "١١. عازل ولا موصل ولا شبه موصل؟"
              },
              {
                "list": [
                  "العازل: فجوته واسعة جدًا، فمفيش إلكترونات تقدر تعديها.",
                  "الموصل: نطاقاته بتتقاطع (overlap)، فدايمًا فيه إلكترونات حرة من غير أي مصدر خارجي.",
                  "شبه الموصل: فجوته ضيقة (أضيق بكتير من العازل)، فشوية حرارة تكفي."
                ]
              },
              {
                "note": "وعشان كده السليكون النقي لا موصل كويس ولا عازل كويس — لازم نزوّد حاملات الشحنة."
              },
              {
                "h": "١٢. التشويب (doping)"
              },
              {
                "note": "بنضيف شوائب (impurities) بنسبة صغيرة جدًا للسليكون النقي عشان نزوّد عدد حاملات الشحنة ونتحكم في التوصيل. نوعين: n و p، ودول حجر الأساس لكل أجهزة الإلكترونيات."
              },
              {
                "h": "١٣. النوع n — الحامل الأغلب إلكترونات"
              },
              {
                "list": [
                  "بنضيف ذرات خماسية التكافؤ (pentavalent): زرنيخ As، فسفور P، أنتيمون Sb.",
                  "اسمها donor لأنها بتدي إلكترون زيادة.",
                  "الإلكترون الزيادة بيبقى حر (إلكترون توصيل) لأنه مش داخل في أي رابطة.",
                  "الحاملات الأغلب (majority) إلكترونات، والفتحات قليلة (minority)."
                ]
              },
              {
                "note": "حرف n من negative: الإلكترون السالب هو الحامل الأغلب."
              },
              {
                "h": "١٤. النوع p — الحامل الأغلب فتحات"
              },
              {
                "list": [
                  "بنضيف ذرات ثلاثية التكافؤ (trivalent): ألومنيوم Al، بورون B، جاليوم Ga.",
                  "اسمها acceptor لأنها بتسيب فتحة في البلورة.",
                  "الحاملات الأغلب فتحات، والإلكترونات قليلة (minority)."
                ]
              },
              {
                "note": "حرف p من positive: الفتحة الموجبة هي الحامل الأغلب."
              },
              {
                "h": "١٥. ليه ده كله؟"
              },
              {
                "note": "الدايود نفسه = وصلة بين نوع n ونوع p. من غير ما تفهم n و p كويس مش هتفهم الدايود. الفيديو الجاي: 16.2 The Diode."
              },
              {
                "h": "١٦. الوصلة pn — The pn Junction"
              },
              {
                "en": "When p-type and n-type materials are joined, the electrons near the junction cross into the p region and the holes cross into the n region.",
                "ar": "لما نحط نوع p جنب نوع n، الإلكترونات اللي عند الوصلة بتعدي ناحية p، والفتحات بتعدي ناحية n.",
                "why": "كل واحد بيروح ناحية اللي بيستقبله: الإلكترون بيلاقي فتحة فيدخل فيها."
              },
              {
                "en": "This leaves fixed positive ions on the n side and fixed negative ions on the p side, and these ions set up a barrier that stops any more movement.",
                "ar": "اللي بيفضل ورا كل واحد أيونات ثابتة: موجبة ناحية n وسالبة ناحية p، والأيونات دي بتعمل جهد حاجز بيقفل الحركة.",
                "why": "الوصلة بتقفل نفسها بنفسها — وده اللي بيخلي الدايود اتجاه واحد."
              },
              {
                "note": "من هنا يطلع رقم ٠.٧ ڤولت اللي الشابتر كله بيلف حوله: ده الجهد الحاجز للسليكون."
              },
              {
                "h": "١٧. الحيّز الممنوع والجهد الحاجز — Depletion Region & Barrier Potential"
              },
              {
                "en": "The depletion region is the narrow zone at the junction that has no free carriers, only the fixed ions.",
                "ar": "الحيّز الممنوع شريحة رفيعة عند الوصلة مفيهاش حاملات حرة — أيونات ثابتة بس."
              },
              {
                "en": "The barrier potential for silicon is approximately 0.7 V, and for germanium about 0.3 V.",
                "ar": "الجهد الحاجز للسليكون ≈ ٠.٧ ڤولت، وللجرمانيوم ≈ ٠.٣ ڤولت.",
                "why": "عشان كده دايود السليكون مش بيوصّل غير بعد ما الجهد يعدي ٠.٧ ڤولت."
              },
              {
                "en": "The depletion region acts like a capacitor: changing the reverse voltage changes its width, so its capacitance changes.",
                "ar": "الحيّز الممنوع بيتصرف زي مكثف: كل ما الجهد العكسي يزيد عرضه يزيد، وسعته تتغير.",
                "why": "ودي فكرة سعة الحيّز الممنوع (depletion capacitance)."
              },
              {
                "h": "١٨. الانحياز الأمامي — Forward Bias"
              },
              {
                "en": "Forward bias: the positive terminal of the source goes to the p side and the negative to the n side.",
                "ar": "الانحياز الأمامي: الموجب على p والسالب على n."
              },
              {
                "en": "The depletion region narrows, the barrier is overcome, and current flows freely once the applied voltage passes the barrier potential.",
                "ar": "الحيّز الممنوع بيضيق، والحاجز بيتكسر، والتيار يمشي بحرية بعد ما الجهد يعدي الجهد الحاجز."
              },
              {
                "list": [
                  "قبل ٠.٧ ڤولت: الدايود شبه مقفول، تيار ضئيل جدًا.",
                  "بعد ٠.٧ ڤولت: التيار يزيد بسرعة كبيرة مع أي زيادة صغيرة في الجهد.",
                  "الجهد على الدايود نفسه بيفضل حوالي ٠.٧ ڤولت — هو اللي بياخد الفرق."
                ]
              },
              {
                "h": "١٩. الانحياز العكسي — Reverse Bias"
              },
              {
                "en": "Reverse bias: the positive terminal is on the n side and the negative on the p side.",
                "ar": "الانحياز العكسي: الموجب على n والسالب على p."
              },
              {
                "en": "The depletion region widens and the barrier increases, so only a very small leakage current (µA or nA) flows.",
                "ar": "الحيّز الممنوع بيوسع والحاجز يزيد، فمش بيمشي غير تيار تسريب صغير جدًا (ميكرو أو نانو أمبير).",
                "why": "التيار الصغير ده جاي من الحاملات الأقلية اللي بتولّدها الحرارة، وعشان كده بيكبر مع سخونة الدايود."
              },
              {
                "en": "If the reverse voltage exceeds the breakdown voltage, the diode conducts heavily in reverse and may be destroyed.",
                "ar": "لو الجهد العكسي عدى جهد الانهيار، الدايود بيوصّل بقوة في العكس وممكن يتحرق."
              },
              {
                "h": "٢٠. ١٦.٣ خصائص الدايود — V-I Characteristic"
              },
              {
                "en": "The V-I characteristic curve plots the current through the diode against the voltage across it.",
                "ar": "منحنى الجهد-تيار بيرسم التيار اللي بيعدي في الدايود مقابل الجهد اللي عليه."
              },
              {
                "list": [
                  "الفرع الأمامي: تيار ضئيل جدًا لحد ما الجهد يقرب من ٠.٧، وبعدها صعود حاد.",
                  "الفرع العكسي: تيار تسريب صغير جدًا، شبه خط أفقي.",
                  "عند جهد الانهيار: التيار العكسي يتزايد بسرعة والدايود ممكن يتحرق."
                ]
              },
              {
                "en": "The arrow on the diode symbol points from the anode (p) to the cathode (n), which is the direction of conventional current.",
                "ar": "السهم في رمز الدايود من الأنود (p) للكاثود (n) — وده اتجاه التيار الاصطلاحي."
              },
              {
                "h": "٢١. الموديلات التلاتة — Ideal, Practical, Complete"
              },
              {
                "list": [
                  "الدايود المثالي (ideal): مفتاح — مقفول في الأمامي بجهد صفر، ومفتوح في العكسي.",
                  "الدايود العملي (practical): مفتاح + بطارية ٠.٧ ڤولت في السلسلة.",
                  "الدايود الكامل (complete): جهد الحاجز + مقاومة ديناميكية صغيرة في الأمامي + مقاومة عكسية كبيرة جدًا."
                ]
              },
              {
                "note": "في المسائل بنستعمل العملي: ٠.٧ ڤولت في الأمامي، ومفتوح في العكسي. الموديل الكامل لما المسألة تديك مقاومة ديناميكية أو تيار عكسي."
              },
              {
                "en": "I = Is (e^(V/nVT) - 1) is the Shockley equation that describes the diode current.",
                "ar": "معادلة شوكلي بتربط تيار الدايود بالجهد عليه: I = Is (e^(V/nVT) − 1).",
                "why": "الأس هو اللي بيعمل الصعود الحاد بعد ٠.٧: زيادة صغيرة في V بتعمل زيادة كبيرة في I."
              },
              {
                "h": "٢٢. ١٦.٤ المقومات — Rectifiers"
              },
              {
                "en": "A rectifier is a circuit that converts ac to dc using one or more diodes.",
                "ar": "المقوّم دايرة بتحوّل التيار المتردد (ac) لتيار مستمر (dc) باستخدام دايود أو أكثر."
              },
              {
                "note": "تلات أنواع في الشابتر: نصف الموجة، والموجة الكاملة بمحوّل نقطة وسطى، والقنطرة. وأهم رقمين في كل نوع: Vave و PIV."
              },
              {
                "h": "٢٣. مقوّم نصف الموجة — Half-Wave"
              },
              {
                "en": "The half-wave rectifier passes one half-cycle and blocks the other, so the output pulses at the same frequency as the input.",
                "ar": "مقوّم نصف الموجة بيمرر نصف دورة ويمنع التاني، فالخرج نبضات بنفس تردد الدخل."
              },
              {
                "en": "Vave = Vp/π ≈ 0.318 Vp, and the diode must withstand a peak inverse voltage PIV = Vp.",
                "ar": "متوسط الجهد Vave = Vp/π ≈ ٠.٣١٨ Vp، والدايود لازم يتحمل PIV = Vp."
              },
              {
                "h": "٢٤. مقوّم الموجة الكاملة — Full-Wave (Center-Tapped)"
              },
              {
                "en": "The center-tapped full-wave rectifier uses a transformer with a grounded center tap and two diodes; each diode conducts on one half-cycle.",
                "ar": "مقوّم الموجة الكاملة بمحوّل نقطة وسطى بيستخدم محوّل بنقطة وسطى مؤرضة ودايودين، كل واحد بيوصّل في نصف دورة."
              },
              {
                "en": "The output frequency is twice the input frequency, and Vave = 2Vp/π ≈ 0.637 Vp.",
                "ar": "تردد الخرج ضعف تردد الدخل، و Vave = 2Vp/π ≈ ٠.٦٣٧ Vp."
              },
              {
                "en": "For the center-tapped rectifier Vp(out) = n Vp(in)/2, and each diode sees PIV = 2Vp(out).",
                "ar": "في المحوّل ذي النقطة الوسطى: Vp(out) = n·Vp(in)/2، وكل دايود بيشوف PIV = 2Vp(out).",
                "why": "لو n = 2 يبقى الخرج = الدخل — أشهر حالة في المسائل."
              },
              {
                "h": "٢٥. مقوّم القنطرة — Bridge Rectifier"
              },
              {
                "en": "The bridge rectifier uses four diodes and needs no center tap; two diodes conduct on each half-cycle.",
                "ar": "قنطرة التوحيد بأربع دايودات ومن غير نقطة وسطى: دايودين بيوصّلوا في كل نصف دورة."
              },
              {
                "en": "Its PIV is only Vp(out), about half of the center-tapped circuit, so cheaper diodes can be used.",
                "ar": "الـ PIV بتاعها Vp(out) بس — نص بتاع النقطة الوسطى — عشان كده القنطرة أرخص في الدايودات."
              },
              {
                "h": "٢٦. مثال محلول: متوسط جهد موجة كاملة"
              },
              {
                "f": "V_{AVE}=\\frac{2V_{p(out)}}{\\pi}=\\frac{2(15)}{\\pi}=9.55\\text{ V}"
              },
              {
                "note": "ذروة ١٥ ڤولت ← متوسط ٩.٥٥ ڤولت. نفس القانون لو الذروة ١٥٥ ڤولت يطلع المتوسط ٩٨.٧ ڤولت."
              },
              {
                "h": "٢٧. ١٦.٥ مصادر التغذية — DC Power Supply"
              },
              {
                "en": "A dc power supply converts the ac at the wall outlet into a steady dc voltage.",
                "ar": "مصدر التغذية بيحوّل الـ ac اللي في الحيط لڤولت dc ثابت."
              },
              {
                "list": [
                  "المحوّل (transformer): بيقلل جهد الـ ac.",
                  "المقوّم (rectifier): بيحوّله لتيار نابض في اتجاه واحد.",
                  "الفلتر (filter): بيمسح التموّج ويقرب الشكل لخط مستقيم.",
                  "المنظّم (regulator): بيثبّت الجهد مهما الحمل أو الدخل اتغير."
                ]
              },
              {
                "h": "٢٨. الفلتر السعوي — Capacitor-Input Filter"
              },
              {
                "en": "The filter capacitor charges to the peak value while the diode conducts, and discharges slowly through the load while the diode is off.",
                "ar": "مكثف الفلتر بيشحن للذروة والدايود موصّل، ويفرغ ببطء في الحمل والدايود مقفول.",
                "why": "الشحن سريع (الدايود موصّل) والتفريغ بطيء (عبر RL) — عشان كده الجهد بيفضل عالي بين النبضات."
              },
              {
                "en": "The ripple voltage is the small variation left on the output; the smaller the ripple, the better the filter.",
                "ar": "جهد التموّج (ripple) هو الفرق الصغير اللي بيفضل في الخرج — كل ما يقل، الفلترة تبقى أحسن."
              },
              {
                "en": "A good design rule is RL C ≥ 10T, where T is the period of the rectified waveform.",
                "ar": "قاعدة تصميم: RL·C ≥ 10T حيث T زمن دورة الموجة بعد التوحيد.",
                "why": "ثابت الزمن الكبير يعني تفريغ بطيء وتموّج صغير."
              },
              {
                "en": "For a filtered rectifier the diode must withstand PIV = 2Vp(out).",
                "ar": "في المقوّم المفلتر الدايود لازم يتحمل PIV = 2Vp(out)."
              },
              {
                "en": "The ripple factor r = (Vr / Vdc) × 100% measures how good the filter is.",
                "ar": "معامل التموّج r = (Vr ÷ Vdc) × ١٠٠٪ — بيقيس كفاءة الفلتر."
              },
              {
                "en": "A full-wave rectifier is easier to filter because its ripple is at twice the input frequency, so the capacitor discharges for a shorter time.",
                "ar": "الموجة الكاملة أسهل في الفلترة لأن تموّجها بضعف التردد، فالمكثف بيفرغ لمدة أقصر."
              },
              {
                "h": "٢٩. المنظّم — Regulator"
              },
              {
                "en": "A voltage regulator holds the output constant when the input voltage or the load current changes.",
                "ar": "المنظّم بيثبّت الخرج مهما تغيّر جهد الدخل أو تيار الحمل."
              },
              {
                "list": [
                  "سلسلة 78XX للجهد الموجب: 7805 = ٥ ڤولت، 7812 = ١٢ ڤولت.",
                  "سلسلة 79XX للجهد السالب.",
                  "LM317 منظّم قابل للضبط: Vout = 1.25(1 + R2/R1)."
                ]
              },
              {
                "en": "Line regulation = (ΔVOUT/ΔVIN) × 100% and load regulation = ((VNL - VFL)/VFL) × 100%.",
                "ar": "تنظيم الخط = تغيّر الخرج على تغيّر الدخل، وتنظيم الحمل = (جهد اللاحمل − جهد الحمل الكامل) ÷ جهد الحمل الكامل × ١٠٠٪."
              },
              {
                "h": "٣٠. الزينر — Zener Diode"
              },
              {
                "en": "The zener diode is designed to work in reverse breakdown, where the voltage stays almost constant while the current changes.",
                "ar": "الدايود الزينر مصمم يشتغل في الانهيار العكسي: الجهد يفضل شبه ثابت والتيار يتغير.",
                "why": "عشان كده بيتحط بالعكس كمنظّم جهد بسيط: يثبّت الجهد على قيمته."
              },
              {
                "note": "الزينر تفاصيله في 16.6 Special-Purpose Diodes — الفيديو اللي بعد كده."
              },
              {
                "h": "٣١. خلاصة المحاضرة"
              },
              {
                "list": [
                  "الوصلة pn بتقفل نفسها بجهد حاجز ٠.٧ (سليكون) أو ٠.٣ (جرمانيوم).",
                  "الانحياز الأمامي بيضيّق الحيّز الممنوع، والعكسي بيوسّعه.",
                  "المقوّم بيحوّل ac لـ dc: نصف موجة ٠.٣١٨ Vp، موجة كاملة ٠.٦٣٧ Vp.",
                  "الفلتر السعوي بيقلل التموّج، والمنظّم بيثبّت الجهد."
                ]
              }
            ],
            "summary": "<p><b>محاضرة ٥ عن الدايود</b> — والدايود صمام اتجاه واحد للتيار: بيمشي في اتجاه، وبيمنع التاني.</p><p><b>شابتر الدايود كله</b> مبني على الفكرة دي، وكل التفاصيل الجاية (المنحنى، والتشغيل، والتطبيقات) تفريعات عليها.</p><p><b>أربع كلمات أساس:</b> الشحنة، والتيار = مرور الشحنة، والجهد = اللي بيدفع الشحنة، والمقاومة = اللي بتعاند المرور.</p><p><b>الجزء الجاي:</b> 16.1 مقدمة أشباه الموصلات — من الذرة للسليكون المشوب.</p><p><b>16.1 أشباه الموصلات:</b> السليكون ١٤ إلكترون (٤ تكافؤ) والجرمانيوم ٣٢ (٤ تكافؤ)، والقشرة الأخيرة هي اللي بتحدد السلوك.</p><p><b>الرابطة التساهمية:</b> كل ذرة بتشارك ٤ إلكترونات مع ٤ جيران ← ٨ إلكترونات وقشرة كاملة، والشبكة دي هي البلورة.</p><p><b>نطاقات الطاقة:</b> valence band و conduction band وبينهم energy gap، والحرارة هي المصعد اللي بيطلّع الإلكترون فوق الفجوة. الفتحة (hole) مكان فاضي بيتحرك عكس الإلكترون، وفيه تيار إلكترونات وتيار فتحات.</p><p><b>المقارنة:</b> العازل فجوته واسعة، الموصل نطاقاته متقاطعة، شبه الموصل فجوته ضيقة.</p><p><b>التشويب:</b> النوع n بشوائب خماسية (donor) والحامل الأغلب إلكترونات، والنوع p بشوائب ثلاثية (acceptor) والحامل الأغلب فتحات.</p><p><b>الدايود</b> = وصلة n-p، والفيديو الجاي 16.2 The Diode.</p><p><b>16.2 الوصلة pn:</b> نحط p جنب n ← الإلكترونات تعدي لـ p والفتحات لـ n، وتفضل أيونات ثابتة تعمل حاجز. الدايود بيقفل نفسه بنفسه، والحاجز ≈ ٠.٧ ڤولت سليكون و٠.٣ جرمانيوم، والحيّز الممنوع هو المفتاح.</p><p><b>الانحياز:</b> أمامي (موجب على p) ← الحيّز يضيق والتيار يمشي بعد ٠.٧. عكسي (موجب على n) ← الحيّز يوسع، تسريب ميكرو/نانو أمبير بس، ولو عدى جهد الانهيار يتحرق.</p><p><b>16.3 خصائص الدايود:</b> منحنى V-I: فرع أمامي حاد بعد ٠.٧، فرع عكسي شبه أفقي، وانهيار في الآخر. الأنود p والكاثود n. تلات موديلات: مثالي (مفتاح)، عملي (مفتاح + ٠.٧)، كامل (٠.٧ + مقاومة ديناميكية + مقاومة عكسية كبيرة).</p><p><b>16.4 المقومات:</b> نصف موجة Vave = Vp/π = ٠.٣١٨Vp و PIV = Vp. موجة كاملة نقطة وسطى Vave = 2Vp/π = ٠.٦٣٧Vp و PIV = 2Vp(out) و Vp(out) = n Vp(in)/2. القنطرة: أربع دايودات، PIV = Vp(out) بس — أرخص في الدايودات.</p><p><b>16.5 مصادر التغذية:</b> محوّل ← مقوّم ← فلتر ← منظّم. المكثف يشحن للذروة ويفرغ عبر الحمل، والتموّج هو الفرق الباقي، و RL·C ≥ 10T. r = Vr/Vdc × ١٠٠٪. المنظّم 78XX/79XX و LM317 بيثبّت الجهد.</p><p><b>والزينر</b> شغال في الانهيار العكسي عشان يثبّت الجهد — وتفاصيله في 16.6.</p>",
            "points": [
              "الدايود = صمام اتجاه واحد للتيار: بيسمح في اتجاه، وبيمنع في العكس.",
              "شابتر الدايود كله مبني على فكرة اتجاه واحد دي.",
              "التيار = مرور الشحنة (flow of charge).",
              "الجهد = اللي بيدفع الشحنة (push that moves charge).",
              "المقاومة = معاندة مرور الشحنة (opposition to that flow).",
              "الشحنة هي الكمية اللي بتتحرك في السلك، والتيار هو معدل حركتها.",
              "الدايود في الكتاب في شابتر ١٦.",
              "الجزء الجاي: 16.1 مقدمة أشباه الموصلات — الذرة والسليكون المشوب.",
              "السليكون: ١٤ بروتون و١٤ إلكترون، و٤ إلكترونات تكافؤ في القشرة الأخيرة.",
              "الجرمانيوم: ٣٢ بروتون و٣٢ إلكترون، وبرضه ٤ إلكترونات تكافؤ.",
              "القشرة الأخيرة (valence shell) هي اللي بتحدد سلوك الذرة الكهربي.",
              "الجرمانيوم إلكتروناته أبعد عن النواة، فبيتحرر بطاقة أقل — عشان كده السليكون أفضل عند الحرارة العالية.",
              "في البلورة كل ذرة بتشارك ٤ إلكترونات مع ٤ جيران ← ٨ إلكترونات = قشرة كاملة = استقرار (رابطة تساهمية).",
              "السليكون النقي من غير شوائب اسمه intrinsic.",
              "valence band = إلكترونات متمسكة، conduction band = إلكترونات حرة، energy gap = المسافة بينهم.",
              "الحرارة هي اللي بتطّلع الإلكترون من نطاق التكافؤ لنطاق التوصيل.",
              "الفتحة (hole) مكان فاضي مش جسيم، وبتتحرك عكس اتجاه الإلكترون.",
              "في شبه الموصل نوعين تيار: تيار إلكترونات وتيار فتحات.",
              "العازل فجوته واسعة، الموصل نطاقاته بتتقاطع، شبه الموصل فجوته ضيقة.",
              "شبه الموصل النقي مش موصل كويس ولا عازل كويس — عشان كده بنشوبه.",
              "التشويب (doping) = إضافة شوائب بنسبة صغيرة لزيادة حاملات الشحنة والتحكم في التوصيل.",
              "النوع n: شوائب خماسية التكافؤ (As، P، Sb) اسمها donor، والحامل الأغلب إلكترونات.",
              "النوع p: شوائب ثلاثية التكافؤ (Al، B، Ga) اسمها acceptor، والحامل الأغلب فتحات.",
              "في النوع n الفتحات حامل أقل (minority)، وفي النوع p الإلكترونات حامل أقل.",
              "الدايود = وصلة بين نوع n ونوع p، والفيديو الجاي 16.2 The Diode.",
              "الوصلة pn = دايود: الإلكترونات والفتحات بتعدي للجهة التانية وتفضل أيونات ثابتة.",
              "الأيونات الثابتة بتعمل جهد حاجز بيقفل الحركة = الحيّز الممنوع.",
              "الجهد الحاجز: سليكون ≈ ٠.٧ ڤولت، جرمانيوم ≈ ٠.٣ ڤولت.",
              "الحيّز الممنوع بيتصرف زي مكثف: عرضه بيتغير مع الجهد العكسي.",
              "الانحياز الأمامي: موجب على p ← الحيّز يضيق ← تيار بعد ٠.٧ ڤولت.",
              "الانحياز العكسي: موجب على n ← الحيّز يوسع ← تسريب ميكرو/نانو أمبير بس.",
              "تيار التسريب العكسي بيكبر مع الحرارة لأنه من الحاملات الأقلية.",
              "لو الجهد العكسي عدى جهد الانهيار الدايود بيوصّل بقوة وممكن يتحرق.",
              "منحنى V-I: صعود حاد بعد ٠.٧ في الأمامي، شبه أفقي في العكسي.",
              "رمز الدايود: السهم من الأنود p للكاثود n = اتجاه التيار الاصطلاحي.",
              "الموديل المثالي مفتاح، والعملي مفتاح + ٠.٧، والكامل يزود مقاومة ديناميكية ومقاومة عكسية كبيرة.",
              "المقوّم بيحوّل ac لـ dc: نصف موجة أو موجة كاملة (نقطة وسطى أو قنطرة).",
              "نصف موجة: Vave = ٠.٣١٨ Vp، و PIV = Vp، وتردد الخرج = تردد الدخل.",
              "موجة كاملة: Vave = ٠.٦٣٧ Vp، وتردد الخرج ضعف الدخل، و PIV = 2Vp(out) للنقطة الوسطى.",
              "القنطرة: أربع دايودات، PIV = Vp(out) بس، عشان كده أرخص في الدايودات.",
              "مصدر التغذية: محوّل ← مقوّم ← فلتر ← منظّم ← الحمل.",
              "الفلتر السعوي: يشحن للذروة بسرعة ويفرغ عبر الحمل ببطء ← تموّج صغير.",
              "قاعدة التصميم RL·C ≥ 10T عشان التموّج يبقى صغير.",
              "المقوّم المفلتر: الدايود لازم يتحمل PIV = 2Vp(out).",
              "معامل التموّج r = (Vr/Vdc) × ١٠٠٪ — كل ما يقل الفلترة تبقى أحسن.",
              "الموجة الكاملة أسهل في الفلترة لأن تموّجها بضعف التردد.",
              "المنظّم بيثبّت الجهد: 7805 = ٥ ڤولت، 7812 = ١٢ ڤولت، و LM317 قابل للضبط.",
              "الزينر شغال في الانهيار العكسي عشان يثبّت الجهد."
            ],
            "laws": [
              {
                "n": "متوسط جهد مقوّم نصف الموجة",
                "f": "V_{AVE}=\\frac{V_p}{\\pi}=0.318\\,V_p",
                "ar": "الذروة على باي — يعني ٣١.٨٪ من الذروة بس."
              },
              {
                "n": "متوسط جهد مقوّم الموجة الكاملة",
                "f": "V_{AVE}=\\frac{2V_p}{\\pi}=0.637\\,V_p",
                "ar": "ضعف النصف موجة: ٦٣.٧٪ من الذروة."
              },
              {
                "n": "PIV للمقوّمات",
                "f": "\\text{half-wave: }PIV=V_p\\quad\\text{bridge: }PIV=V_{p(out)}\\quad\\text{CT: }PIV=2V_{p(out)}",
                "ar": "القنطرة أرخص لأن كل دايود بيشوف نص الجهد."
              },
              {
                "n": "خرج المحوّل ذي النقطة الوسطى",
                "f": "V_{p(out)}=\\frac{n\\,V_{p(in)}}{2}",
                "ar": "لو n = 2 يبقى الخرج = الدخل."
              },
              {
                "n": "PIV للمقوّم المفلتر",
                "f": "PIV=2V_{p(out)}",
                "ar": "المكثف بيشحن للذروة فالجهد العكسي على الدايود بيبقى الضعف."
              },
              {
                "n": "معامل التموّج",
                "f": "r=\\frac{V_r}{V_{DC}}\\times100\\%",
                "ar": "كل ما يقل، الفلترة تبقى أحسن."
              },
              {
                "n": "قاعدة تصميم الفلتر",
                "f": "R_L C\\ge 10T",
                "ar": "ثابت زمن كبير ← تفريغ بطيء ← تموّج صغير."
              },
              {
                "n": "جهد التموّج التقريبي",
                "f": "V_r\\approx\\frac{V_p}{2f R_L C}",
                "ar": "تقريب شائع: التموّج بيتناسب عكسيًا مع f و R_L و C."
              },
              {
                "n": "معادلة شوكلي للدايود",
                "f": "I=I_s\\left(e^{V/nV_T}-1\\right)",
                "ar": "الأس هو سبب الصعود الحاد بعد ٠.٧ ڤولت."
              },
              {
                "n": "المنظّم LM317",
                "f": "V_{OUT}=1.25\\left(1+\\frac{R_2}{R_1}\\right)",
                "ar": "منظّم قابل للضبط من ١.٢٥ لحد ٣٧ ڤولت."
              },
              {
                "n": "تنظيم الحمل",
                "f": "\\text{Load reg}=\\frac{V_{NL}-V_{FL}}{V_{FL}}\\times100\\%",
                "ar": "الفرق بين جهد اللاحمل وجهد الحمل الكامل."
              },
              {
                "n": "تنظيم الخط",
                "f": "\\text{Line reg}=\\frac{\\Delta V_{OUT}}{\\Delta V_{IN}}\\times100\\%",
                "ar": "تغير الخرج مقابل تغير الدخل."
              }
            ],
            "words": [
              {
                "w": "diode",
                "ar": "الدايود",
                "pr": "دايود"
              },
              {
                "w": "one-way valve",
                "ar": "صمام اتجاه واحد",
                "pr": "وَن واي ڤالڤ"
              },
              {
                "w": "current",
                "ar": "تيار",
                "pr": "كيرنت"
              },
              {
                "w": "voltage",
                "ar": "جهد",
                "pr": "فولتيدج"
              },
              {
                "w": "resistance",
                "ar": "مقاومة",
                "pr": "ريزيستنس"
              },
              {
                "w": "charge",
                "ar": "شحنة",
                "pr": "تشارج"
              },
              {
                "w": "flow of charge",
                "ar": "مرور الشحنة",
                "pr": "فلو أوف تشارج"
              },
              {
                "w": "semiconductor",
                "ar": "شبه موصل",
                "pr": "سيميكندَكتَر"
              },
              {
                "w": "semiconductor",
                "ar": "شبه موصل",
                "pr": "سيميكندَكتَر"
              },
              {
                "w": "intrinsic",
                "ar": "نقي (من غير شوائب)",
                "pr": "إنترينزِك"
              },
              {
                "w": "extrinsic",
                "ar": "مشوب (مضاف له شوائب)",
                "pr": "إكسترينزِك"
              },
              {
                "w": "covalent bond",
                "ar": "رابطة تساهمية",
                "pr": "كوڤالِنت بوند"
              },
              {
                "w": "crystal",
                "ar": "بلورة",
                "pr": "كريستَل"
              },
              {
                "w": "valence electron",
                "ar": "إلكترون تكافؤ",
                "pr": "ڤيلِنس إلكترون"
              },
              {
                "w": "valence band",
                "ar": "نطاق التكافؤ",
                "pr": "ڤيلِنس باند"
              },
              {
                "w": "conduction band",
                "ar": "نطاق التوصيل",
                "pr": "كنداكشِن باند"
              },
              {
                "w": "energy gap",
                "ar": "فجوة الطاقة",
                "pr": "إنيرجي جاب"
              },
              {
                "w": "hole",
                "ar": "فتحة",
                "pr": "هول"
              },
              {
                "w": "electron current",
                "ar": "تيار الإلكترونات",
                "pr": "إلكترون كيرنت"
              },
              {
                "w": "hole current",
                "ar": "تيار الفتحات",
                "pr": "هول كيرنت"
              },
              {
                "w": "doping",
                "ar": "تشويب",
                "pr": "دوپينج"
              },
              {
                "w": "impurity",
                "ar": "شائبة",
                "pr": "إمپيورِتي"
              },
              {
                "w": "pentavalent",
                "ar": "خماسي التكافؤ",
                "pr": "پنتاڤيلِنت"
              },
              {
                "w": "trivalent",
                "ar": "ثلاثي التكافؤ",
                "pr": "ترايفيلِنت"
              },
              {
                "w": "donor",
                "ar": "مانح (بيدي إلكترون)",
                "pr": "دونَر"
              },
              {
                "w": "acceptor",
                "ar": "مستقبل (بيسيب فتحة)",
                "pr": "أكسپتَر"
              },
              {
                "w": "majority carrier",
                "ar": "الحامل الأغلب",
                "pr": "ماجورِتي كاريَر"
              },
              {
                "w": "minority carrier",
                "ar": "الحامل الأقل",
                "pr": "ماينورِتي كاريَر"
              },
              {
                "w": "n-type",
                "ar": "نوع n",
                "pr": "إن تايب"
              },
              {
                "w": "p-type",
                "ar": "نوع p",
                "pr": "بي تايب"
              },
              {
                "w": "germanium",
                "ar": "جرمانيوم",
                "pr": "جرمانيوم"
              },
              {
                "w": "insulator",
                "ar": "عازل",
                "pr": "إنسوليتَر"
              },
              {
                "w": "conductor",
                "ar": "موصل",
                "pr": "كنداكتَر"
              },
              {
                "w": "thermal generation",
                "ar": "التوليد الحراري (بالحرارة)",
                "pr": "ثيرمَل جينَرَيشِن"
              },
              {
                "w": "pn junction",
                "ar": "الوصلة pn (تلاقي النوعين)",
                "pr": "پي إن جَنكشِن"
              },
              {
                "w": "depletion region",
                "ar": "الحيّز الممنوع",
                "pr": "دِپليشِن ريجِن"
              },
              {
                "w": "barrier potential",
                "ar": "الجهد الحاجز",
                "pr": "باريَر پوتِنشَل"
              },
              {
                "w": "forward bias",
                "ar": "الانحياز الأمامي",
                "pr": "فوروَرِد بايَس"
              },
              {
                "w": "reverse bias",
                "ar": "الانحياز العكسي",
                "pr": "ريڤيرس بايَس"
              },
              {
                "w": "leakage current",
                "ar": "تيار التسريب",
                "pr": "ليكِج كارِنت"
              },
              {
                "w": "breakdown voltage",
                "ar": "جهد الانهيار",
                "pr": "بريك داون ڤولتيج"
              },
              {
                "w": "anode",
                "ar": "الأنود (طرف p)",
                "pr": "أنود"
              },
              {
                "w": "cathode",
                "ar": "الكاثود (طرف n)",
                "pr": "كاثود"
              },
              {
                "w": "characteristic curve",
                "ar": "منحنى الخصائص",
                "pr": "كارِكتَرِستِك كِيرڤ"
              },
              {
                "w": "dynamic resistance",
                "ar": "المقاومة الديناميكية",
                "pr": "داينامِك رِزيستَنس"
              },
              {
                "w": "Shockley equation",
                "ar": "معادلة شوكلي",
                "pr": "شوكلي إيكويشِن"
              },
              {
                "w": "rectifier",
                "ar": "المقوّم",
                "pr": "ريكتِفايَر"
              },
              {
                "w": "half-wave rectifier",
                "ar": "مقوّم نصف الموجة",
                "pr": "هاف ڤيڤ ريكتِفايَر"
              },
              {
                "w": "full-wave rectifier",
                "ar": "مقوّم الموجة الكاملة",
                "pr": "فُل ڤيڤ ريكتِفايَر"
              },
              {
                "w": "center tap",
                "ar": "النقطة الوسطى في المحوّل",
                "pr": "سِنتر تاب"
              },
              {
                "w": "bridge rectifier",
                "ar": "قنطرة التوحيد",
                "pr": "بريدج ريكتِفايَر"
              },
              {
                "w": "peak inverse voltage",
                "ar": "أقصى جهد عكسي (PIV)",
                "pr": "پيك إنڤيرس ڤولتيج"
              },
              {
                "w": "ripple",
                "ar": "التموّج",
                "pr": "رِپِل"
              },
              {
                "w": "ripple factor",
                "ar": "معامل التموّج",
                "pr": "رِپِل فاكتَر"
              },
              {
                "w": "filter",
                "ar": "الفلتر",
                "pr": "فيلتَر"
              },
              {
                "w": "regulator",
                "ar": "المنظّم",
                "pr": "ريجيوليتَر"
              },
              {
                "w": "line regulation",
                "ar": "تنظيم الخط",
                "pr": "لاين ريجيوليشن"
              },
              {
                "w": "load regulation",
                "ar": "تنظيم الحمل",
                "pr": "لود ريجيوليشن"
              },
              {
                "w": "power supply",
                "ar": "مصدر التغذية",
                "pr": "باوَر سَبلاي"
              },
              {
                "w": "zener diode",
                "ar": "الدايود الزينر",
                "pr": "زينَر دايود"
              },
              {
                "w": "surge current",
                "ar": "تيار الاندفاع (لحظة التشغيل)",
                "pr": "سيرج كارِنت"
              }
            ],
            "files": [],
            "exam": {
              "title": "اختبار محاضرة ٥ — الدايود (16.1–16.5)",
              "qs": [
                {
                  "q": "A diode behaves like:",
                  "qAr": "الدايود بيعمل زي إيه؟",
                  "opts": [
                    {
                      "t": "a one-way valve for current"
                    },
                    {
                      "t": "a resistor"
                    },
                    {
                      "t": "a capacitor"
                    },
                    {
                      "t": "a voltage source"
                    }
                  ],
                  "a": 0,
                  "why": "الدايود بيمرر التيار في اتجاه واحد بس."
                },
                {
                  "q": "The diode chapter is built on which idea?",
                  "qAr": "شابتر الدايود مبني على أنهي فكرة؟",
                  "opts": [
                    {
                      "t": "storing energy in a field"
                    },
                    {
                      "t": "current flowing in one direction only"
                    },
                    {
                      "t": "amplifying the voltage"
                    },
                    {
                      "t": "splitting the current"
                    }
                  ],
                  "a": 1,
                  "why": "الفكرة الأساسية: اتجاه واحد للتيار."
                },
                {
                  "q": "Electric current is:",
                  "qAr": "التيار الكهربي إيه؟",
                  "opts": [
                    {
                      "t": "the flow of charge"
                    },
                    {
                      "t": "the push that moves charge"
                    },
                    {
                      "t": "the opposition to charge flow"
                    },
                    {
                      "t": "the stored energy"
                    }
                  ],
                  "a": 0,
                  "why": "التيار = مرور الشحنة."
                },
                {
                  "q": "Voltage is best described as:",
                  "qAr": "الجهد بيوصف إزاي؟",
                  "opts": [
                    {
                      "t": "the flow of charge"
                    },
                    {
                      "t": "the opposition to the flow"
                    },
                    {
                      "t": "the push that moves charge"
                    },
                    {
                      "t": "the charge itself"
                    }
                  ],
                  "a": 2,
                  "why": "الجهد هو اللي بيدفع الشحنة."
                },
                {
                  "q": "Resistance is:",
                  "qAr": "المقاومة إيه؟",
                  "opts": [
                    {
                      "t": "the flow of charge"
                    },
                    {
                      "t": "the push that moves charge"
                    },
                    {
                      "t": "the charge stored in the wire"
                    },
                    {
                      "t": "the opposition to the flow of charge"
                    }
                  ],
                  "a": 3,
                  "why": "المقاومة بتعاند مرور الشحنة."
                },
                {
                  "q": "The quantity that actually moves through the wire is:",
                  "qAr": "اللي بيتحرك فعلاً في السلك هو إيه؟",
                  "opts": [
                    {
                      "t": "voltage"
                    },
                    {
                      "t": "charge"
                    },
                    {
                      "t": "resistance"
                    },
                    {
                      "t": "power"
                    }
                  ],
                  "a": 1,
                  "why": "اللي بيتحرك هو الشحنة، والتيار هو معدل حركتها."
                },
                {
                  "q": "A silicon atom has:",
                  "qAr": "ذرة السليكون عندها إيه؟",
                  "opts": [
                    {
                      "t": "14 protons and 4 valence electrons"
                    },
                    {
                      "t": "32 protons and 4 valence electrons"
                    },
                    {
                      "t": "14 protons and 8 valence electrons"
                    },
                    {
                      "t": "4 protons and 14 valence electrons"
                    }
                  ],
                  "a": 0,
                  "why": "١٤ بروتون و١٤ إلكترون، منهم ٤ في القشرة الأخيرة."
                },
                {
                  "q": "Germanium has:",
                  "qAr": "الجرمانيوم عنده كام؟",
                  "opts": [
                    {
                      "t": "14 protons"
                    },
                    {
                      "t": "32 protons"
                    },
                    {
                      "t": "4 protons"
                    },
                    {
                      "t": "8 protons"
                    }
                  ],
                  "a": 1,
                  "why": "٣٢ بروتون و٣٢ إلكترون، و٤ إلكترونات تكافؤ."
                },
                {
                  "q": "The valence shell is:",
                  "qAr": "قشرة التكافؤ هي إيه؟",
                  "opts": [
                    {
                      "t": "the innermost shell"
                    },
                    {
                      "t": "the nucleus"
                    },
                    {
                      "t": "the outermost shell, which determines the chemical behavior"
                    },
                    {
                      "t": "the conduction band"
                    }
                  ],
                  "a": 2,
                  "why": "القشرة الأخيرة هي اللي بتحدد الكيمياء والسلوك الكهربي."
                },
                {
                  "q": "In a silicon crystal each atom shares its four valence electrons with:",
                  "qAr": "كل ذرة سليكون بتشارك الأربع إلكترونات مع كام جار؟",
                  "opts": [
                    {
                      "t": "two neighbors"
                    },
                    {
                      "t": "four neighbors"
                    },
                    {
                      "t": "eight neighbors"
                    },
                    {
                      "t": "no neighbors"
                    }
                  ],
                  "a": 1,
                  "why": "أربع ذرات جيران ← ٨ إلكترونات في القشرة = استقرار."
                },
                {
                  "q": "The energy gap is:",
                  "qAr": "فجوة الطاقة هي إيه؟",
                  "opts": [
                    {
                      "t": "the distance between the valence band and the conduction band"
                    },
                    {
                      "t": "the width of the crystal"
                    },
                    {
                      "t": "the number of free electrons"
                    },
                    {
                      "t": "the voltage across the diode"
                    }
                  ],
                  "a": 0,
                  "why": "energy gap = المسافة بين نطاق التكافؤ ونطاق التوصيل."
                },
                {
                  "q": "A hole is:",
                  "qAr": "الفتحة (hole) إيه؟",
                  "opts": [
                    {
                      "t": "a free electron"
                    },
                    {
                      "t": "a positively charged particle from the nucleus"
                    },
                    {
                      "t": "a vacancy in the valence band, not a particle"
                    },
                    {
                      "t": "an impurity atom"
                    }
                  ],
                  "a": 2,
                  "why": "الفتحة مكان فاضي في نطاق التكافؤ، مش جسيم."
                },
                {
                  "q": "A hole moves:",
                  "qAr": "الفتحة بتتحرك في أنهي اتجاه؟",
                  "opts": [
                    {
                      "t": "in the same direction as the electron"
                    },
                    {
                      "t": "opposite to the electron's motion"
                    },
                    {
                      "t": "it does not move"
                    },
                    {
                      "t": "only at absolute zero"
                    }
                  ],
                  "a": 1,
                  "why": "إلكترون من جار بيملاها، فكأنها انتقلت في العكس."
                },
                {
                  "q": "An insulator differs from a semiconductor because its energy gap is:",
                  "qAr": "العازل بيختلف عن شبه الموصل لأن فجوته؟",
                  "opts": [
                    {
                      "t": "much narrower"
                    },
                    {
                      "t": "much wider"
                    },
                    {
                      "t": "overlapping with the conduction band"
                    },
                    {
                      "t": "zero"
                    }
                  ],
                  "a": 1,
                  "why": "فجوة العازل واسعة جدًا؛ والموصل نطاقاته بتتقاطع."
                },
                {
                  "q": "In an n-type semiconductor the majority carriers are:",
                  "qAr": "في النوع n الحامل الأغلب إيه؟",
                  "opts": [
                    {
                      "t": "electrons"
                    },
                    {
                      "t": "holes"
                    },
                    {
                      "t": "protons"
                    },
                    {
                      "t": "photons"
                    }
                  ],
                  "a": 0,
                  "why": "شوائب خماسية (donor) بتدي إلكترون حر زيادة."
                },
                {
                  "q": "In a p-type semiconductor the majority carriers are:",
                  "qAr": "في النوع p الحامل الأغلب إيه؟",
                  "opts": [
                    {
                      "t": "electrons"
                    },
                    {
                      "t": "holes"
                    },
                    {
                      "t": "positive ions"
                    },
                    {
                      "t": "neutrons"
                    }
                  ],
                  "a": 1,
                  "why": "شوائب ثلاثية (acceptor) بتسيب فتحات."
                },
                {
                  "q": "Pentavalent impurity atoms are called:",
                  "qAr": "الذرات الخماسية التكافؤ اسمها إيه؟",
                  "opts": [
                    {
                      "t": "acceptors"
                    },
                    {
                      "t": "donors"
                    },
                    {
                      "t": "intrinsic atoms"
                    },
                    {
                      "t": "minority carriers"
                    }
                  ],
                  "a": 1,
                  "why": "بيدّوا إلكترون زيادة ← donor (زي As و P و Sb)."
                },
                {
                  "q": "Trivalent impurity atoms such as boron are called:",
                  "qAr": "الذرات الثلاثية زي البورون اسمها إيه؟",
                  "opts": [
                    {
                      "t": "donors"
                    },
                    {
                      "t": "acceptors"
                    },
                    {
                      "t": "majority carriers"
                    },
                    {
                      "t": "conductors"
                    }
                  ],
                  "a": 1,
                  "why": "بتسيب فتحة ← acceptor (زي Al و B و Ga)."
                },
                {
                  "q": "Doping is:",
                  "qAr": "التشويب (doping) إيه؟",
                  "opts": [
                    {
                      "t": "adding impurities to increase carriers and control conductivity"
                    },
                    {
                      "t": "removing all free electrons"
                    },
                    {
                      "t": "heating the crystal to melt it"
                    },
                    {
                      "t": "making the crystal intrinsic"
                    }
                  ],
                  "a": 0,
                  "why": "إضافة شوائب بنسبة صغيرة لزيادة حاملات الشحنة والتحكم في التوصيل."
                },
                {
                  "q": "In a p-type material the electrons are:",
                  "qAr": "في النوع p الإلكترونات بتعتبر إيه؟",
                  "opts": [
                    {
                      "t": "majority carriers"
                    },
                    {
                      "t": "minority carriers"
                    },
                    {
                      "t": "donors"
                    },
                    {
                      "t": "acceptors"
                    }
                  ],
                  "a": 1,
                  "why": "الفتحات أغلبية والإلكترونات أقلية."
                },
                {
                  "q": "A diode is basically:",
                  "qAr": "الدايود أساسًا إيه؟",
                  "opts": [
                    {
                      "t": "a resistor"
                    },
                    {
                      "t": "a junction of n-type and p-type material"
                    },
                    {
                      "t": "an insulator"
                    },
                    {
                      "t": "a capacitor"
                    }
                  ],
                  "a": 1,
                  "why": "وصلة بين نوع n ونوع p — وده موضوع الفيديو الجاي 16.2."
                },
                {
                  "q": {
                    "q": "The barrier potential of a silicon diode is about:",
                    "qAr": "الجهد الحاجز لدايود السليكون تقريبًا كام؟",
                    "why": "سليكون ٠.٧ ڤولت وجرمانيوم ٠.٣ ڤولت."
                  },
                  "opts": [
                    {
                      "t": "0.7 V"
                    },
                    {
                      "t": "0.3 V"
                    },
                    {
                      "t": "1.4 V"
                    },
                    {
                      "t": "0 V"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "In the depletion region of a pn junction there are:",
                    "qAr": "في الحيّز الممنوع عند الوصلة فيه إيه؟",
                    "why": "الحاملات الحرة بتسيب مكانها، فبيفضل أيونات ثابتة بس."
                  },
                  "opts": [
                    {
                      "t": "only fixed ions"
                    },
                    {
                      "t": "free electrons only"
                    },
                    {
                      "t": "free holes only"
                    },
                    {
                      "t": "equal free electrons and holes"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "Forward bias means the positive terminal is connected to:",
                    "qAr": "الانحياز الأمامي يعني الموجب على إيه؟",
                    "why": "الموجب على p والسالب على n — الحيّز يضيق والتيار يمشي."
                  },
                  "opts": [
                    {
                      "t": "the p side"
                    },
                    {
                      "t": "the n side"
                    },
                    {
                      "t": "the cathode"
                    },
                    {
                      "t": "the gate"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "In reverse bias the diode current is:",
                    "qAr": "في الانحياز العكسي التيار بيبقى كام؟",
                    "why": "تيار تسريب صغير جدًا من الحاملات الأقلية."
                  },
                  "opts": [
                    {
                      "t": "a very small leakage current"
                    },
                    {
                      "t": "very large"
                    },
                    {
                      "t": "zero always"
                    },
                    {
                      "t": "equal to the forward current"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "If the reverse voltage exceeds the breakdown voltage, the diode:",
                    "qAr": "لو الجهد العكسي عدى جهد الانهيار بيحصل إيه؟",
                    "why": "بينهار ويوصّل بقوة في العكس وممكن يتحرق."
                  },
                  "opts": [
                    {
                      "t": "conducts heavily in reverse"
                    },
                    {
                      "t": "stops conducting"
                    },
                    {
                      "t": "turns into a resistor of 1 ohm"
                    },
                    {
                      "t": "acts as a capacitor"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "The arrow of the diode symbol points from:",
                    "qAr": "سهم رمز الدايود بيشاور من فين لفين؟",
                    "why": "من الأنود p للكاثود n — اتجاه التيار الاصطلاحي."
                  },
                  "opts": [
                    {
                      "t": "anode to cathode"
                    },
                    {
                      "t": "cathode to anode"
                    },
                    {
                      "t": "gate to source"
                    },
                    {
                      "t": "base to emitter"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "In the ideal diode model, the diode in forward bias is:",
                    "qAr": "في الموديل المثالي الدايود في الأمامي بيبقى إيه؟",
                    "why": "المثالي مفتاح مقفول بجهد صفر."
                  },
                  "opts": [
                    {
                      "t": "a closed switch"
                    },
                    {
                      "t": "a 0.7 V battery"
                    },
                    {
                      "t": "an open switch"
                    },
                    {
                      "t": "a resistor"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "The practical diode model is:",
                    "qAr": "موديل الدايود العملي بيتكون من إيه؟",
                    "why": "مفتاح + بطارية ٠.٧ ڤولت في السلسلة."
                  },
                  "opts": [
                    {
                      "t": "a switch in series with a 0.7 V battery"
                    },
                    {
                      "t": "a switch only"
                    },
                    {
                      "t": "a capacitor"
                    },
                    {
                      "t": "two diodes back to back"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "The average value of a half-wave rectified voltage with peak 20 V is about:",
                    "qAr": "متوسط جهد نصف موجة ذروتها ٢٠ ڤولت؟",
                    "why": "Vave = ٠.٣١٨ × ٢٠ = ٦.٣٦ ڤولت."
                  },
                  "opts": [
                    {
                      "t": "6.36 V"
                    },
                    {
                      "t": "12.7 V"
                    },
                    {
                      "t": "20 V"
                    },
                    {
                      "t": "10 V"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "The average value of a full-wave rectified voltage with peak 20 V is about:",
                    "qAr": "متوسط جهد موجة كاملة ذروتها ٢٠ ڤولت؟",
                    "why": "Vave = ٠.٦٣٧ × ٢٠ = ١٢.٧ ڤولت."
                  },
                  "opts": [
                    {
                      "t": "12.7 V"
                    },
                    {
                      "t": "6.36 V"
                    },
                    {
                      "t": "20 V"
                    },
                    {
                      "t": "14.1 V"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "The PIV of a bridge rectifier equals:",
                    "qAr": "الـ PIV بتاع القنطرة بيساوي إيه؟",
                    "why": "Vp(out) بس — نص بتاع النقطة الوسطى، عشان كده أرخص."
                  },
                  "opts": [
                    {
                      "t": "Vp(out)"
                    },
                    {
                      "t": "2Vp(out)"
                    },
                    {
                      "t": "Vp(out)/2"
                    },
                    {
                      "t": "0"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "The output frequency of a full-wave rectifier compared with the input is:",
                    "qAr": "تردد خرج موجة كاملة بالنسبة للدخل؟",
                    "why": "نصفين في كل دورة ← ضعف التردد."
                  },
                  "opts": [
                    {
                      "t": "twice the input frequency"
                    },
                    {
                      "t": "the same"
                    },
                    {
                      "t": "half"
                    },
                    {
                      "t": "four times"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "A larger filter capacitor produces:",
                    "qAr": "مكثف فلتر أكبر بيعمل إيه؟",
                    "why": "ثابت زمن أكبر ← تفريغ أبطأ ← تموّج أقل."
                  },
                  "opts": [
                    {
                      "t": "smaller ripple"
                    },
                    {
                      "t": "larger ripple"
                    },
                    {
                      "t": "no change"
                    },
                    {
                      "t": "a higher breakdown voltage"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "The ripple factor is the ratio of:",
                    "qAr": "معامل التموّج بيساوي نسبة إيه لإيه؟",
                    "why": "r = Vr/Vdc × ١٠٠٪."
                  },
                  "opts": [
                    {
                      "t": "ripple voltage to the dc voltage"
                    },
                    {
                      "t": "dc voltage to the ripple voltage"
                    },
                    {
                      "t": "peak to average"
                    },
                    {
                      "t": "PIV to peak"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "In a basic dc power supply the order of blocks is:",
                    "qAr": "ترتيب بلوكات مصدر التغذية؟",
                    "why": "محوّل ← مقوّم ← فلتر ← منظّم ← حمل."
                  },
                  "opts": [
                    {
                      "t": "rectifier, filter, regulator"
                    },
                    {
                      "t": "filter, rectifier, regulator"
                    },
                    {
                      "t": "regulator, rectifier, filter"
                    },
                    {
                      "t": "rectifier, regulator, filter"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "The zener diode is normally operated in:",
                    "qAr": "الزينر بيشتغل عادةً في إيه؟",
                    "why": "في الانهيار العكسي عشان يثبّت الجهد."
                  },
                  "opts": [
                    {
                      "t": "reverse breakdown"
                    },
                    {
                      "t": "forward bias only"
                    },
                    {
                      "t": "cutoff"
                    },
                    {
                      "t": "saturation"
                    }
                  ],
                  "a": 0
                }
              ]
            }
          }
        },
        {
          n:6,
          hidden:1,
          t:"محاضرة ٦ · Capacitors and Inductors",
          d:"المكثفات والملفات: التخزين في المجال الكهربي والمغناطيسي · ملف المحاضرة",
          dur:"",
          pages:0,
          poster:"media/semi/l3-poster.jpg",
          ready:true,
          content:{"sharh": [{"h": "6.1 المكثف — The Capacitor"}, {"en": "A capacitor is a passive element designed to store energy in its electric field. It consists of two conducting plates separated by an insulator (or dielectric).", "ar": "المكثف عنصر خامل بيخزن طاقة في المجال الكهربي: لوحين موصلين بينهم عازل (dielectric).", "why": "مش بيولّد طاقة — بيخزنها ويرجّعها."}, {"h": "6.2 السعة — Capacitance"}, {"f": "C=\\frac{Q}{V} \\qquad C=\\frac{\\varepsilon A}{d}"}, {"note": "السعة بالفاراد (F) = كولوم/فولت. بتعتمد على مساحة اللوحين A والمسافة d ونوع العازل ε. الوحدات العملية: pF و nF و µF."}, {"h": "6.3 التيار والجهد — Current and Voltage"}, {"f": "i=C\\frac{dv}{dt} \\qquad v=\\frac{1}{C}\\int i\\,dt+v(t_0)"}, {"note": "التيار بيمر في المكثف لما الجهد يتغير. لو الجهد ثابت (DC) التيار = صفر، فالمكثف مفتوح على التيار المستمر. وجهد المكثف مينفعش يتغير فجأة."}, {"h": "6.4 الطاقة والتوالي والتوازي — Energy, Series and Parallel"}, {"f": "w=\\frac{1}{2}Cv^{2} \\qquad \\frac{1}{C_{eq}}=\\frac{1}{C_1}+\\frac{1}{C_2} \\qquad C_{eq}=C_1+C_2"}, {"note": "المكثفات عكس المقاومات: على التوالي بتتجمع بالمقلوب، وعلى التوازي بتتجمع مباشرة."}, {"h": "6.5 الملف — The Inductor"}, {"en": "An inductor is a passive element designed to store energy in its magnetic field.", "ar": "الملف عنصر خامل بيخزن طاقة في المجال المغناطيسي، ووحدته الهنري (H).", "why": "<b>v = L di/dt</b> — الجهد بيتولد لما التيار يتغير. والتيار في الملف مينفعش يتغير فجأة."}, {"f": "v=L\\frac{di}{dt} \\qquad i=\\frac{1}{L}\\int v\\,dt+i(t_0) \\qquad w=\\frac{1}{2}Li^{2}"}, {"note": "على التيار المستمر الملف بيبقى قصر (short)، لأن التيار ثابت فالجهد = صفر. والملفات على التوالي بتتجمع مباشرة وعلى التوازي بالمقلوب — زي المقاومات بالظبط."}], "words": [{"w": "capacitor", "ar": "مكثف", "pr": "كاباسيتَر"}, {"w": "capacitance", "ar": "السعة", "pr": "كاباسيتنس"}, {"w": "farad", "ar": "فاراد (وحدة السعة)", "pr": "فاراد"}, {"w": "dielectric", "ar": "العازل", "pr": "دايإلكتريك"}, {"w": "inductor", "ar": "ملف", "pr": "إندكتَر"}, {"w": "inductance", "ar": "الحث", "pr": "إندكتنس"}, {"w": "henry", "ar": "هنري (وحدة الحث)", "pr": "هِنري"}, {"w": "magnetic field", "ar": "المجال المغناطيسي", "pr": "ماجنِتِك فيلد"}, {"w": "electric field", "ar": "المجال الكهربي", "pr": "إلكتريك فيلد"}, {"w": "steady state", "ar": "الحالة المستقرة", "pr": "ستيدي ستيت"}, {"w": "open circuit", "ar": "دايرة مفتوحة", "pr": "أوبِن سيركِت"}, {"w": "short circuit", "ar": "قصر", "pr": "شورت سيركِت"}], "summary": "<p><b>عنصرين بيخزنوا طاقة:</b> المكثف في المجال الكهربي، والملف في المجال المغناطيسي.</p><p><b>المكثف:</b> C = Q/V، وi = C dv/dt، وw = ½Cv². جهد المكثف مبيتغيرش فجأة، وهو مفتوح على التيار المستمر.</p><p><b>الملف:</b> v = L di/dt، وw = ½Li². تيار الملف مبيتغيرش فجأة، وهو قصر على التيار المستمر.</p><p><b>التوالي والتوازي:</b> المكثفات عكس المقاومات، والملفات زي المقاومات.</p>", "points": ["المكثف بيخزن طاقة في المجال الكهربي، ووحدته الفاراد (F).", "C = Q/V، وC = εA/d (المساحة والمسافة والعازل).", "تيار المكثف: i = C dv/dt — بيتولد من تغير الجهد.", "جهد المكثف: v = (1/C)∫i dt + v(t₀) — مبيتغيرش فجأة.", "طاقة المكثف: w = ½Cv².", "المكثف مفتوح (open) على التيار المستمر بعد الشحن.", "المكثفات: توازي C_eq = C1 + C2، وتوالي 1/C_eq = 1/C1 + 1/C2 (عكس المقاومات).", "الملف بيخزن طاقة في المجال المغناطيسي، ووحدته الهنري (H).", "جهد الملف: v = L di/dt — بيتولد من تغير التيار.", "تيار الملف: i = (1/L)∫v dt + i(t₀) — مبيتغيرش فجأة.", "طاقة الملف: w = ½Li².", "الملف قصر (short) على التيار المستمر في الحالة المستقرة.", "الملفات: توالي L_eq = L1 + L2، وتوازي 1/L_eq = 1/L1 + 1/L2 (زي المقاومات).", "المكثف بيقاوم تغير الجهد، والملف بيقاوم تغير التيار."], "laws": [{"n": "Capacitance", "f": "C=\\frac{Q}{V}", "ar": "السعة = شحنة على جهد"}, {"n": "Plate capacitor", "f": "C=\\frac{\\varepsilon A}{d}", "ar": "سعة لوحين متوازيين"}, {"n": "Capacitor current", "f": "i=C\\frac{dv}{dt}", "ar": "تيار المكثف"}, {"n": "Capacitor voltage", "f": "v=\\frac{1}{C}\\int i\\,dt+v(t_0)", "ar": "جهد المكثف"}, {"n": "Capacitor energy", "f": "w=\\frac{1}{2}Cv^{2}", "ar": "طاقة المكثف"}, {"n": "Inductor voltage", "f": "v=L\\frac{di}{dt}", "ar": "جهد الملف"}, {"n": "Inductor current", "f": "i=\\frac{1}{L}\\int v\\,dt+i(t_0)", "ar": "تيار الملف"}, {"n": "Inductor energy", "f": "w=\\frac{1}{2}Li^{2}", "ar": "طاقة الملف"}], "exam": {"title": "اختبار Chapter 6 — Capacitors and Inductors", "qs": [{"q": "A capacitor stores energy in its:", "qAr": "المكثف بيخزن الطاقة في إيه؟", "opts": [{"t": "resistance"}, {"t": "magnetic field"}, {"t": "electric field"}, {"t": "current"}], "a": 2, "why": "المجال الكهربي بين اللوحين."}, {"q": "The unit of capacitance is the:", "qAr": "وحدة السعة؟", "opts": [{"t": "farad (F)"}, {"t": "henry (H)"}, {"t": "ohm (Ω)"}, {"t": "coulomb (C)"}], "a": 0, "why": "C = Q/V، ووحدتها الفاراد."}, {"q": "The current through a capacitor is:", "qAr": "تيار المكثف؟", "opts": [{"t": "i = L di/dt"}, {"t": "i = C dv/dt"}, {"t": "i = v/R"}, {"t": "i = C v"}], "a": 1, "why": "بيتبع معدل تغير الجهد."}, {"q": "A capacitor in a dc circuit (steady state) behaves as:", "qAr": "المكثف على التيار المستمر؟", "opts": [{"t": "a voltage source"}, {"t": "a short circuit"}, {"t": "a resistor"}, {"t": "an open circuit"}], "a": 3, "why": "الجهد ثابت، فالتيار صفر."}, {"q": "Energy stored in a capacitor is:", "qAr": "طاقة المكثف؟", "opts": [{"t": "Cv"}, {"t": "½Cv²"}, {"t": "½Li²"}, {"t": "v²/R"}], "a": 1, "why": "بتعتمد على مربع الجهد."}, {"q": "The voltage across a capacitor:", "qAr": "جهد المكثف؟", "opts": [{"t": "equals the current"}, {"t": "can jump instantly"}, {"t": "is always zero"}, {"t": "cannot change abruptly"}], "a": 3, "why": "التغير المفاجئ محتاج تيار لا نهائي."}, {"q": "Capacitors in parallel:", "qAr": "المكثفات على التوازي؟", "opts": [{"t": "multiply"}, {"t": "add as reciprocals"}, {"t": "add directly"}, {"t": "subtract"}], "a": 2, "why": "عكس المقاومات: C_eq = C1 + C2."}, {"q": "Capacitors in series:", "qAr": "المكثفات على التوالي؟", "opts": [{"t": "equal the largest"}, {"t": "add directly"}, {"t": "multiply"}, {"t": "add as reciprocals"}], "a": 3, "why": "1/C_eq = 1/C1 + 1/C2."}, {"q": "An inductor stores energy in its:", "qAr": "الملف بيخزن الطاقة في إيه؟", "opts": [{"t": "resistance"}, {"t": "electric field"}, {"t": "magnetic field"}, {"t": "voltage"}], "a": 2, "why": "المجال المغناطيسي حول الملف."}, {"q": "The voltage across an inductor is:", "qAr": "جهد الملف؟", "opts": [{"t": "v = L di/dt"}, {"t": "v = C dv/dt"}, {"t": "v = iR"}, {"t": "v = L i"}], "a": 0, "why": "بيتبع معدل تغير التيار."}, {"q": "An inductor in a dc circuit (steady state) behaves as:", "qAr": "الملف على التيار المستمر؟", "opts": [{"t": "a short circuit"}, {"t": "an open circuit"}, {"t": "a capacitor"}, {"t": "a voltage source"}], "a": 0, "why": "التيار ثابت فالجهد صفر، فبيبقى زي السلك."}, {"q": "Inductors in series:", "qAr": "الملفات على التوالي؟", "opts": [{"t": "add as reciprocals"}, {"t": "add directly"}, {"t": "multiply"}, {"t": "divide"}], "a": 1, "why": "زي المقاومات: L_eq = L1 + L2."}]}}
        },
        {
          "n": 8,
          "intro": {"song": "media/semi/examnight.mp3"},
          "t": "ليلة الامتحان · مراجعة المنهج كله",
          "d": "١٠ أجزاء: من الأساسيات لشابتر شابتر، وآخر جزءين حل ورقة ٢٠٢١ وورقة ٢٠١٨",
          "dur": "97:27",
          "pages": 0,
          "parts": [
            {
              "name": "الجزء ١ · الأساسيات من الصفر",
              "dur": "15:32",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__e1_p01.mp4"
            },
            {
              "name": "الجزء ٢ · شابتر ١ Basic Concepts",
              "dur": "10:15",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__e1_p02.mp4"
            },
            {
              "name": "الجزء ٣ · شابتر ٢ Basic Laws",
              "dur": "9:41",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__e1_p03.mp4"
            },
            {
              "name": "الجزء ٤ · شابتر ٣ Methods of Analysis",
              "dur": "6:17",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__e1_p04.mp4"
            },
            {
              "name": "الجزء ٥ · شابتر ٤ المكثف والملف",
              "dur": "6:36",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__e1_p05.mp4"
            },
            {
              "name": "الجزء ٦ · شابتر ٦ Circuit Theorems",
              "dur": "7:13",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__e1_p06.mp4"
            },
            {
              "name": "الجزء ٧ · شابتر ٧ المكبر العملي",
              "dur": "6:55",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__e1_p07.mp4"
            },
            {
              "name": "الجزء ٨ · شابتر ٨ + ٩ + الدايود",
              "dur": "7:40",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__e1_p08.mp4"
            },
            {
              "name": "الجزء ٩ · ورقة ٢٠٢١ محلولة",
              "dur": "11:36",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__e1_p09.mp4"
            },
            {
              "name": "الجزء ١٠ · ورقة ٢٠١٨ محلولة",
              "dur": "15:42",
              "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__e1_p10.mp4"
            }
          ],
          "video": "https://github.com/att645355/study/releases/download/media-v4/assets__semi__e1_p01.mp4",
          "poster": "media/semi/l3-poster.jpg",
          "ready": true,
          "examLinks": [
            {
              "y": "2021",
              "t": "حل ورقة ٢٠٢١ على الموقع"
            },
            {
              "y": "2018",
              "t": "حل ورقة ٢٠١٨ على الموقع"
            }
          ],
          "content": {
            "sharh": [
              {
                "h": "المحاضرة دي عن إيه"
              },
              {
                "note": "دي مش محاضرة جديدة — دي مراجعة ليلة الامتحان على المنهج كله، مقسومة ١٠ أجزاء: من الأساسيات، لشابتر شابتر، لآخر جزئين حل ورقة ٢٠٢١ وورقة ٢٠١٨ سؤال سؤال."
              },
              {
                "list": [
                  "الأجزاء ١–٣: الأساسيات وشابتر ١ وشابتر ٢.",
                  "الأجزاء ٤–٨: شابتر ٣، والمكثف والملف، وشابتر ٦، والمكبر العملي، وشابتر ٨ و٩ والدايود.",
                  "الأجزاء ٩–١٠: حل ورقتي ٢٠٢١ و٢٠١٨ — ودي أهم حاجة قبل الامتحان."
                ]
              },
              {
                "h": "الجزء ١ · الأساسيات من الصفر"
              },
              {
                "en": "Voltage is the energy absorbed or expended as a unit charge moves through an element: v = dw/dq.",
                "ar": "الجهد = الطاقة لكل وحدة شحنة: v = dw/dq. وحدته الڤولت."
              },
              {
                "en": "Current is the rate of charge flow: i = dq/dt.",
                "ar": "التيار = معدل مرور الشحنة: i = dq/dt. وحدته الأمبير."
              },
              {
                "en": "Power is the rate of energy transfer: p = vi, and it is absorbed or supplied depending on the current direction.",
                "ar": "القدرة = حاصل ضرب الجهد في التيار: p = vi. لو التيار داخل من طرف الموجب يبقى العنصر بياخد قدرة (absorbed)، ولو خارج يبقى بيغذّي (supplied)."
              },
              {
                "note": "مثال في الفيديو: q = 5t sin(4πt) مللي كولوم ← i = dq/dt = 5 sin(4πt) + 20πt cos(4πt) مللي أمبير، وعند t = 0.5 ثانية يطلع i = 10π = 31.4 مللي أمبير."
              },
              {
                "en": "A dependent source has a value that depends on a voltage or current elsewhere in the circuit: VCVS, CCVS, VCCS, CCCS.",
                "ar": "المصدر التابع قيمته بتعتمد على جهد أو تيار في مكان تاني في الدايرة: VCVS و CCVS و VCCS و CCCS. المستقل قيمته ثابتة."
              },
              {
                "note": "سؤال امتحان في الفيديو: احسب القدرة لكل عنصر وحدد absorbed ولا supplied — الحل -45 واط و18 واط و12 واط و15 واط. ابدأ دايمًا بتحديد اتجاه التيار والجهد."
              },
              {
                "h": "الجزء ٢ · شابتر ١ Basic Concepts"
              },
              {
                "list": [
                  "الشحنة والتيار والجهد والقدرة والطاقة — وكل واحدة بوحدتها وتحويلاتها (ميكرو، مللي، كيلو).",
                  "العنصر السلبي والعنصر الفعّال، وإشارة القدرة: موجب = بياخد، سالب = بيغذّي.",
                  "المصادر المستقلة والتابعة، واتجاه مرجعي للتيار وآخر للجهد.",
                  "الطاقة = تكامل القدرة على الزمن: w = ∫p dt."
                ]
              },
              {
                "note": "أي سؤال «احسب القدرة» بيبدأ بسؤالين: اتجاه التيار إيه؟ والجهد بين طرفين إيه؟ بعدهم الإشارة تبقى واضحة."
              },
              {
                "h": "الجزء ٣ · شابتر ٢ Basic Laws"
              },
              {
                "en": "Elements in series carry the same current, and their equivalent resistance is the sum: Req = R1 + R2 + ... + RN.",
                "ar": "عناصر على التوالي بيمر فيها نفس التيار، ومكافئها مجموع المقاومات."
              },
              {
                "en": "The voltage divider gives vn = Rn/(R1+...+RN) × v.",
                "ar": "قانون مقسّم الجهد: الجهد على أي مقاومة = نسبتها من المجموع × الجهد الكلي."
              },
              {
                "en": "Elements in parallel have the same voltage, and 1/Req = 1/R1 + 1/R2 + ...",
                "ar": "التوازي: نفس الجهد، ومقلوب المكافئ = مجموع المقلوبات."
              },
              {
                "en": "KCL: the sum of currents entering a node is zero. KVL: the sum of voltages around a loop is zero.",
                "ar": "كيرشوف للتيار: مجموع التيارات الداخلة لعقدة = صفر. وكيرشوف للجهد: مجموع الجهود حول أي مسار مقفول = صفر."
              },
              {
                "note": "مقسّم التيار: التيار في فرع = تيار الدخل × (مقاومة الفرع التاني ÷ مجموع المقاومتين). وتحويل نجمة-دلتا لما الدايرة تبقى مش توالي ولا توازي."
              },
              {
                "h": "الجزء ٤ · شابتر ٣ Methods of Analysis"
              },
              {
                "en": "Nodal analysis writes KCL at every non-reference node and solves for the node voltages.",
                "ar": "تحليل العُقد: بنكتب كيرشوف للتيار عند كل عقدة (ما عدا المرجع) والمجهول جهود العُقد."
              },
              {
                "en": "Mesh analysis writes KVL for every mesh and solves for the mesh currents.",
                "ar": "تحليل الميش: بنكتب كيرشوف للجهد لكل مسار مقفول والمجهول تيارات الميش."
              },
              {
                "note": "مثال محلول في الفيديو (نفس مسألة nodal): عقدة ١: v1/5 + (v1-v2)/2 = 2، وعقدة ٢: (v2-v1)/2 + v2/3 = 0 ← 7v1 - 5v2 = 20 و -3v1 + 5v2 = 0 ← v1 = 5 ڤولت و v2 = 3 ڤولت."
              },
              {
                "list": [
                  "لو فيه مصدر جهد بين عقدتين: supernode.",
                  "لو فيه مصدر تيار مشترك بين ميشين: supermesh.",
                  "اختار اللي معادلاته أقل: عُقد أقل من ميشات ← nodal، والعكس."
                ]
              },
              {
                "h": "الجزء ٥ · شابتر ٤ المكثف والملف"
              },
              {
                "en": "For a capacitor i = C dv/dt: current flows only while the voltage is changing.",
                "ar": "المكثف: i = C dv/dt — التيار بيمشي بس لما الجهد يتغير."
              },
              {
                "en": "In dc steady state the voltage is constant, so dv/dt = 0 and the capacitor acts as an open circuit.",
                "ar": "في التيار المستمر الجهد ثابت ← dv/dt = صفر ← المكثف مفتوح."
              },
              {
                "en": "For an inductor v = L di/dt, and in dc steady state the inductor acts as a short circuit.",
                "ar": "الملف: v = L di/dt، وفي التيار المستمر بيبقى قفلة (short)."
              },
              {
                "list": [
                  "الطاقة في المكثف = ½ C v²، وفي الملف = ½ L i².",
                  "التوالي والتوازي للمكثفات بالعكس: 1/Ceq = 1/C1 + 1/C2 للتوالي.",
                  "الملفات زي المقاومات: L_eq = L1 + L2 للتوالي."
                ]
              },
              {
                "h": "الجزء ٦ · شابتر ٦ Circuit Theorems"
              },
              {
                "en": "Superposition: in a linear circuit, the response to several sources is the sum of the responses to each source alone.",
                "ar": "التراكب: الخرج = مجموع خرج كل مصدر لوحده — بنقفل مصادر الجهد (short) ونفتح مصادر التيار (open)."
              },
              {
                "en": "Thevenin: any linear two-terminal circuit can be replaced by Vth in series with Rth.",
                "ar": "ثيفينين: أي دايرة خطية بين طرفين تتحول لمصدر جهد Vth في سلسلة مع Rth."
              },
              {
                "en": "Norton: the same circuit as a current source IN in parallel with RN, where RN = Rth and IN = Vth/Rth.",
                "ar": "نورتون: مصدر تيار IN على التوازي مع RN، و RN = Rth و IN = Vth/Rth."
              },
              {
                "en": "Maximum power transfer occurs when RL = Rth, and then Pmax = Vth²/(4Rth).",
                "ar": "أقصى نقل قدرة لما الحمل يساوي مقاومة ثيفينين، والقدرة = Vth² ÷ (4Rth)."
              },
              {
                "note": "مثال التراكب في الفيديو: مصدر ١٠ ڤولت لوحده يدّي 6 ڤولت، ومصدر ٢ أمبير لوحده يدّي 4.8 ڤولت ← المجموع 10.8 ڤولت."
              },
              {
                "h": "الجزء ٧ · شابتر ٧ المكبر العملي"
              },
              {
                "en": "The ideal op amp has infinite gain and infinite input resistance, so v+ = v- and no current enters the inputs.",
                "ar": "المكبر المثالي: تكبير لا نهائي ومقاومة دخل لا نهائية ← v+ = v- والتيار الداخل للطرفين = صفر."
              },
              {
                "en": "Inverting amplifier: vo = -(Rf/R1) vi.",
                "ar": "المكبر العاكس: الخرج = سالب نسبة مقاومة التغذية على مقاومة الدخل × الدخل."
              },
              {
                "en": "Non-inverting amplifier: vo = (1 + Rf/R1) vi.",
                "ar": "غير العاكس: الخرج = (١ + Rf/R1) × الدخل."
              },
              {
                "list": [
                  "المكبر العاكس: الإشارة والدخل على نفس الطرف (السالبة) ← إشارة الخرج مقلوبة.",
                  "الوحدة (buffer): الخرج = الدخل، بيستخدم عشان يعزل الحمل.",
                  "الجامع (summing): مجموع الدخلات كل واحد بمقاومته.",
                  "السؤال الشائع: احسب الكسب، وبعدها تيار الخرج والخسارة في المقاومات."
                ]
              },
              {
                "h": "الجزء ٨ · شابتر ٨ + ٩ + الدايود"
              },
              {
                "en": "For a transistor dc bias: IB = (VBB - VBE)/(RB + (β+1)RE), then IC = β IB and VCE = VCC - IC RC - IE RE.",
                "ar": "انحياز الترانزستور: من الدخل نحسب IB، وبعدها IC = β·IB، وبعدها VCE من معادلة مسار الخرج."
              },
              {
                "note": "مثال الفيديو: 2N3904 و β = 200 و VCC = 30 ڤولت و R1 = 22k و R2 = 10k و RC = 1k و RE = 1k — المطلوب VB و VE و VC و VCE و IB و IE و IC."
              },
              {
                "en": "MOSFET regions: cutoff when VGS < VT, ohmic/triode when VDS < VGS - VT, saturation when VDS >= VGS - VT.",
                "ar": "مناطق الـ MOSFET: قطع لو VGS < VT، ومقاومة متغيرة (ohmic) لو VDS أصغر من VGS - VT، وتشبع لو أكبر."
              },
              {
                "en": "A diode conducts when forward biased with about 0.7 V across it (silicon), and blocks in reverse.",
                "ar": "الدايود بيوصّل في الأمامي بجهد ٠.٧ ڤولت عليه (سليكون)، وبيمنع في العكسي."
              },
              {
                "note": "شابتر ٩ في الكتاب هو الذاكرة (SRAM و DRAM) — الفيديو بيعدي عليه مع الدايود في نفس الجزء."
              },
              {
                "h": "الجزء ٩ · ورقة ٢٠٢١ محلولة"
              },
              {
                "list": [
                  "سؤال ٢-أ: ميش بمعادلتين ← -45 + 18I1 - 12I2 = 0 و 24I2 - 12I1 = -30 ← I1 = 2.5 أمبير و I2 = 0 (الفرع التاني مش شايل تيار).",
                  "سؤال ٤-ج: خلية DRAM = ترانزستور + مكثف تخزين، والـ address line على البوابة والـ bit line على المصرف، وأرخص وأبسط بت لكل بت، ومحتاجة refresh لأن المكثف بيفرغ.",
                  "باقي الورقة: تراكب، وثيفينين ونورتون، وأوب أمب، وDAC، وCMOS — كلها محلولة في نفس الجزء."
                ]
              },
              {
                "note": "الورقة نفسها على الموقع في فهرس الامتحانات (فاينل ٢٠٢١) مع الإجابة النموذجية — حل الفيديو ده يتبص جنبها."
              },
              {
                "h": "الجزء ١٠ · ورقة ٢٠١٨ محلولة"
              },
              {
                "list": [
                  "سؤال ٢ ب-٣: VGS = 3 ڤولت أكبر من VT، و VGS - VT = 2 ڤولت، و VDS = 1.5 ڤولت أصغر من 2 ← الترانزستور في منطقة ohmic/triode، و ID = (10 - 1.5)/630 = 13.5 مللي أمبير.",
                  "سؤال ٩: تراكب بنودال — مصدر الجهد لوحده يدّي V1 = 1.38 ڤولت، ومصدر التيار لوحده يدّي V2 = 4.6 ڤولت ← V = 5.98 ڤولت.",
                  "باقي الورقة: أساسيات أشباه الموصلات، وBJT، ودايود ومقوّم، وأوب أمب، وثيفينين ونورتون."
                ]
              },
              {
                "note": "ورقة ٢٠١٨ على الموقع في فهرس الامتحانات، ومعاها الإجابة النموذجية من فولدر الدرايف."
              },
              {
                "h": "إزاي تستعمل المراجعة دي"
              },
              {
                "list": [
                  "لو الوقت ضيق: الجزء ١ (الأساسيات) + الجزء ٧ (المكبر) + الجزء ٨ (الترانزستور والدايود) + الجزئين ٩ و١٠ (الورق).",
                  "لو معاك يوم: امشي بالترتيب ١ لحد ١٠ وخد كل جزء مع تبويب الشرح بتاع محاضرته.",
                  "بعد كل جزء: افتح الاختبار هنا، وحل الورقة الحقيقية في فهرس الامتحانات بالوقت."
                ]
              }
            ],
            "summary": "<p><b>ليلة الامتحان</b> — مراجعة المنهج كله في ١٠ أجزاء، آخر جزئين حل ورقتي ٢٠٢١ و٢٠١٨.</p><p><b>الأساسيات (جزء ١):</b> v = dw/dq و i = dq/dt و p = vi، والعنصر بياخد قدرة لو التيار داخل من الموجب، والمصادر التابعة أربع أنواع VCVS و CCVS و VCCS و CCCS.</p><p><b>شابتر ١ و٢:</b> الشحنة والتيار والجهد والقدرة، والعنصر المستقل والتابع؛ وبعدها أوم والتوالي والتوازي ومقسّم الجهد ومقسّم التيار وكيرشوف ونجمة-دلتا.</p><p><b>شابتر ٣:</b> العُقد والميش والـ supernode والـ supermesh — والمثال المحلول: v1 = 5 و v2 = 3 ڤولت.</p><p><b>المكثف والملف:</b> i = C dv/dt و v = L di/dt، وفي الـ dc المكثف مفتوح والملف قفلة، والطاقة ½Cv² و ½Li².</p><p><b>شابتر ٦:</b> التراكب وثيفينين ونورتون وأقصى قدرة عند RL = Rth.</p><p><b>المكبر العملي:</b> v+ = v- والتيار صفر، والعاكس -Rf/R1 وغير العاكس 1+Rf/R1.</p><p><b>شابتر ٨ و٩ والدايود:</b> انحياز الترانزستور ومناطق الـ MOSFET والدايود ٠.٧.</p><p><b>الورقتين:</b> ٢٠٢١ (ميش I1 = 2.5 و I2 = 0، وخلية DRAM) و٢٠١٨ (MOSFET في ohmic و ID = 13.5 مللي أمبير، وتراكب V = 5.98 ڤولت).</p>",
            "points": [
              "v = dw/dq و i = dq/dt و p = vi — التلاتة دول أساس كل سؤال في الورقة الأولى.",
              "القدرة موجبة = العنصر بياخد، سالبة = بيغذّي. حدد اتجاه التيار والجهد قبل الإشارة.",
              "المصدر المستقل قيمته ثابتة، والتابع قيمته بتعتمد على جهد أو تيار في الدايرة (VCVS و CCVS و VCCS و CCCS).",
              "التوالي: نفس التيار، والمكافئ مجموع. التوازي: نفس الجهد، ومقلوب المكافئ مجموع المقلوبات.",
              "مقسّم الجهد: vn = Rn/ΣR × v. مقسّم التيار: Ii = I × (R الأخرى ÷ المجموع).",
              "كيرشوف: مجموع التيارات عند عقدة = صفر، ومجموع الجهود حول مسار مقفول = صفر.",
              "العُقد أسهل لما العُقد أقل من الميشات، والميش أسهل في العكس.",
              "المكثف: i = C dv/dt — مفتوح في الـ dc. الملف: v = L di/dt — قفلة في الـ dc.",
              "طاقة المكثف ½Cv² وطاقة الملف ½Li².",
              "التراكب: اقفل مصادر الجهد (short) وافتح مصادر التيار (open) وخد كل مصدر لوحده.",
              "ثيفينين: Vth جهد الطرفين المفتوحين، و Rth المقاومة والف مصادر مقفولة.",
              "أقصى قدرة لما RL = Rth، والقدرة Vth²/(4Rth).",
              "المكبر المثالي: v+ = v- والتيار الداخل صفر. العاكس -Rf/R1 وغير العاكس 1+Rf/R1.",
              "MOSFET: قطع لو VGS < VT، وohmic لو VDS < VGS - VT، وتشبع لو VDS أكبر.",
              "الترانزستور: IC = β·IB، و VCE = VCC - IC RC - IE RE.",
              "الدايود: ٠.٧ ڤولت في الأمامي، ومفتوح في العكسي (سليكون).",
              "ورقة ٢٠٢١: الميش يدّي I1 = 2.5 أمبير و I2 = 0، وخلية DRAM = ترانزستور + مكثف ومحتاجة refresh.",
              "ورقة ٢٠١٨: MOSFET في ohmic و ID = 13.5 مللي أمبير، والتراكب يدّي 5.98 ڤولت.",
              "قبل الامتحان: حل الورقتين بالوقت، وابدأ بالسؤال اللي متأكد منه."
            ],
            "laws": [
              {
                "n": "التيار من الشحنة",
                "f": "i=\\frac{dq}{dt}",
                "ar": "معدل مرور الشحنة."
              },
              {
                "n": "الجهد",
                "f": "v=\\frac{dw}{dq}",
                "ar": "الطاقة لكل وحدة شحنة."
              },
              {
                "n": "القدرة",
                "f": "p=vi=\\frac{dw}{dt}",
                "ar": "موجبة = absorbed، سالبة = supplied."
              },
              {
                "n": "مكافئ التوالي والتوازي",
                "f": "R_{eq}=R_1+R_2+\\cdots\\quad\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\cdots",
                "ar": "توالي جمع، توازي مقلوبات."
              },
              {
                "n": "مقسّم الجهد",
                "f": "v_n=\\frac{R_n}{R_1+R_2+\\cdots+R_N}\\,v",
                "ar": "الجهد على أي مقاومة بنسبتها."
              },
              {
                "n": "كيرشوف",
                "f": "\\sum i_{node}=0\\qquad\\sum v_{loop}=0",
                "ar": "للتيار عند العقدة، وللجهد حول المسار."
              },
              {
                "n": "تيار المكثف",
                "f": "i=C\\frac{dv}{dt}",
                "ar": "وبالتالي مفتوح في الـ dc."
              },
              {
                "n": "جهد الملف",
                "f": "v=L\\frac{di}{dt}",
                "ar": "وبالتالي قفلة في الـ dc."
              },
              {
                "n": "طاقة المكثف والملف",
                "f": "w_C=\\tfrac{1}{2}Cv^2\\qquad w_L=\\tfrac{1}{2}Li^2",
                "ar": "الطاقة المخزنة."
              },
              {
                "n": "ثيفينين وأقصى قدرة",
                "f": "R_L=R_{th}\\Rightarrow P_{max}=\\frac{V_{th}^2}{4R_{th}}",
                "ar": "أقصى نقل قدرة."
              },
              {
                "n": "كسب المكبر العملي",
                "f": "\\frac{v_o}{v_i}=-\\frac{R_f}{R_1}\\quad\\text{or}\\quad 1+\\frac{R_f}{R_1}",
                "ar": "عاكس أو غير عاكس."
              },
              {
                "n": "انحياز الترانزستور",
                "f": "I_C=\\beta I_B\\qquad V_{CE}=V_{CC}-I_C R_C-I_E R_E",
                "ar": "من الدخل للخرج."
              },
              {
                "n": "مناطق الـ MOSFET",
                "f": "V_{DS}<V_{GS}-V_T\\Rightarrow\\text{ohmic}",
                "ar": "ولو أكبر يبقى تشبع."
              },
              {
                "n": "الدايود في الأمامي",
                "f": "V_D\\approx0.7\\text{ V (Si)}",
                "ar": "و٠.٣ للجرمانيوم."
              }
            ],
            "words": [
              {
                "w": "charge",
                "ar": "الشحنة",
                "pr": "تشارج"
              },
              {
                "w": "voltage",
                "ar": "الجهد",
                "pr": "ڤولتيج"
              },
              {
                "w": "current",
                "ar": "التيار",
                "pr": "كارِنت"
              },
              {
                "w": "power",
                "ar": "القدرة",
                "pr": "باوَر"
              },
              {
                "w": "absorbed",
                "ar": "بياخد قدرة",
                "pr": "أبزوربد"
              },
              {
                "w": "supplied",
                "ar": "بيغذّي قدرة",
                "pr": "سَپلايد"
              },
              {
                "w": "dependent source",
                "ar": "مصدر تابع",
                "pr": "ديپِندِنت سورس"
              },
              {
                "w": "node",
                "ar": "عقدة",
                "pr": "نود"
              },
              {
                "w": "mesh",
                "ar": "مسار مقفول (ميش)",
                "pr": "ميش"
              },
              {
                "w": "supernode",
                "ar": "عقدة مركبة",
                "pr": "سوپَرنود"
              },
              {
                "w": "series",
                "ar": "توالي",
                "pr": "سيريز"
              },
              {
                "w": "parallel",
                "ar": "توازي",
                "pr": "پارالِل"
              },
              {
                "w": "voltage divider",
                "ar": "مقسّم الجهد",
                "pr": "ڤولتيج دِڤايدَر"
              },
              {
                "w": "current divider",
                "ar": "مقسّم التيار",
                "pr": "كارِنت دِڤايدَر"
              },
              {
                "w": "superposition",
                "ar": "التراكب",
                "pr": "سوپَرپوزيشِن"
              },
              {
                "w": "Thevenin",
                "ar": "ثيفينين",
                "pr": "ثيفينين"
              },
              {
                "w": "Norton",
                "ar": "نورتون",
                "pr": "نورتون"
              },
              {
                "w": "maximum power transfer",
                "ar": "أقصى نقل قدرة",
                "pr": "ماكسيمَم باوَر ترانسفَر"
              },
              {
                "w": "inverting amplifier",
                "ar": "المكبر العاكس",
                "pr": "إنڤيرتِنج أمپليفايَر"
              },
              {
                "w": "non-inverting",
                "ar": "غير العاكس",
                "pr": "نون إنڤيرتِنج"
              },
              {
                "w": "bias",
                "ar": "الانحياز",
                "pr": "بايَس"
              },
              {
                "w": "cutoff",
                "ar": "القطع",
                "pr": "كت أوف"
              },
              {
                "w": "saturation",
                "ar": "التشبع",
                "pr": "ساتشوريشِن"
              },
              {
                "w": "ohmic region",
                "ar": "المنطقة الأومية",
                "pr": "أومِك ريجِن"
              },
              {
                "w": "refresh",
                "ar": "إعادة الشحن",
                "pr": "ريفريش"
              },
              {
                "w": "DRAM cell",
                "ar": "خلية الذاكرة الديناميكية",
                "pr": "دي رام سِل"
              }
            ],
            "files": [],
            "exam": {
              "title": "اختبار ليلة الامتحان — مراجعة شاملة",
              "qs": [
                {
                  "q": {
                    "q": "Voltage is defined as:",
                    "qAr": "الجهد بيتعرف إزاي؟",
                    "why": "v = dw/dq — طاقة لكل وحدة شحنة."
                  },
                  "opts": [
                    {
                      "t": "energy per unit charge"
                    },
                    {
                      "t": "charge per second"
                    },
                    {
                      "t": "power per unit time"
                    },
                    {
                      "t": "resistance times charge"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "A power of -45 W for an element means the element:",
                    "qAr": "قدرة -٤٥ واط معناها إيه؟",
                    "why": "الإشارة السالبة = بيغذّي قدرة."
                  },
                  "opts": [
                    {
                      "t": "supplies 45 W"
                    },
                    {
                      "t": "absorbs 45 W"
                    },
                    {
                      "t": "has 45 ohm"
                    },
                    {
                      "t": "is broken"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "Elements in series always have the same:",
                    "qAr": "عناصر على التوالي بينها إيه مشترك؟",
                    "why": "نفس التيار بيمر فيها."
                  },
                  "opts": [
                    {
                      "t": "current"
                    },
                    {
                      "t": "voltage"
                    },
                    {
                      "t": "power"
                    },
                    {
                      "t": "resistance"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "In dc steady state a capacitor acts as:",
                    "qAr": "في التيار المستمر المكثف بيتصرف زي إيه؟",
                    "why": "الجهد ثابت ← dv/dt = 0 ← مفتوح."
                  },
                  "opts": [
                    {
                      "t": "an open circuit"
                    },
                    {
                      "t": "a short circuit"
                    },
                    {
                      "t": "a battery"
                    },
                    {
                      "t": "a resistor"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "In dc steady state an inductor acts as:",
                    "qAr": "في التيار المستمر الملف بيتصرف زي إيه؟",
                    "why": "التيار ثابت ← di/dt = 0 ← قفلة."
                  },
                  "opts": [
                    {
                      "t": "a short circuit"
                    },
                    {
                      "t": "an open circuit"
                    },
                    {
                      "t": "a capacitor"
                    },
                    {
                      "t": "a voltage source"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "Superposition applies to circuits that are:",
                    "qAr": "التراكب بيتطبق على دواير إيه؟",
                    "why": "خطية — والخواص الخطية بس."
                  },
                  "opts": [
                    {
                      "t": "linear"
                    },
                    {
                      "t": "nonlinear"
                    },
                    {
                      "t": "with one source only"
                    },
                    {
                      "t": "with capacitors only"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "Maximum power is transferred to the load when:",
                    "qAr": "أقصى قدرة بتتنقل للحمل إمتى؟",
                    "why": "لما الحمل يساوي مقاومة ثيفينين."
                  },
                  "opts": [
                    {
                      "t": "RL = Rth"
                    },
                    {
                      "t": "RL = 0"
                    },
                    {
                      "t": "RL = 2Rth"
                    },
                    {
                      "t": "RL = infinity"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "For an ideal op amp, the current into each input is:",
                    "qAr": "في المكبر المثالي التيار الداخل للطرفين؟",
                    "why": "مقاومة دخل لا نهائية ← التيار صفر."
                  },
                  "opts": [
                    {
                      "t": "zero"
                    },
                    {
                      "t": "infinite"
                    },
                    {
                      "t": "equal to the output current"
                    },
                    {
                      "t": "half the input current"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "An inverting amplifier with Rf = 20k and R1 = 2k has a gain of:",
                    "qAr": "مكبر عاكس بـ Rf=20k و R1=2k كسبه كام؟",
                    "why": "-Rf/R1 = -10."
                  },
                  "opts": [
                    {
                      "t": "-10"
                    },
                    {
                      "t": "10"
                    },
                    {
                      "t": "-11"
                    },
                    {
                      "t": "0.1"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "A MOSFET is in the ohmic region when:",
                    "qAr": "الـ MOSFET في المنطقة الأومية إمتى؟",
                    "why": "لما VDS أصغر من VGS - VT."
                  },
                  "opts": [
                    {
                      "t": "VDS < VGS - VT"
                    },
                    {
                      "t": "VDS > VGS - VT"
                    },
                    {
                      "t": "VGS < VT"
                    },
                    {
                      "t": "VDS = 0 always"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "In the 2021 mesh problem the second mesh current I2 came out:",
                    "qAr": "في مسألة الميش بتاعة ٢٠٢١، I2 طلع كام؟",
                    "why": "I2 = 0 يعني الفرع التاني مش شايل تيار."
                  },
                  "opts": [
                    {
                      "t": "0 A"
                    },
                    {
                      "t": "2.5 A"
                    },
                    {
                      "t": "-2.5 A"
                    },
                    {
                      "t": "5 A"
                    }
                  ],
                  "a": 0
                },
                {
                  "q": {
                    "q": "A DRAM cell stores a bit as:",
                    "qAr": "خلية الـ DRAM بتخزن البت إزاي؟",
                    "why": "شحنة على مكثف + ترانزستور، وعشان كده محتاجة refresh."
                  },
                  "opts": [
                    {
                      "t": "charge on a capacitor"
                    },
                    {
                      "t": "current in an inductor"
                    },
                    {
                      "t": "magnetic field"
                    },
                    {
                      "t": "a fuse state"
                    }
                  ],
                  "a": 0
                }
              ]
            }
          }
        }
      ]
    },
    {
      id:"math0",
      name:"ماث 0",
      en:"Mathematics 0",
      tag:"مادة كلية",
      dir:"media/math0",
      logo:"media/math0/logo.webp",
      photo:true,
      desc:"ماث 0 — شرح م. مصطفى العطار للسكاشن ١–١١، مع ملخص وأهم النقاط واختبار لكل سكشن. كل سكشن فيه فيديو الشرح ومعاه ملخص وأهم النقاط والقوانين واختبار.",
      lectures:[
        {n:1, t:"السكشن 1: العد والتباديل والتوافيق", d:"شرح م. مصطفى العطار — السكشن 1", dur:"", pages:0, ready:true, yt:"VIfF_Ipgce4", poster:"media/math0/l1.jpg", vtt:"media/math0/l1.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:2, t:"السكشن 2: التباديل والتوافيق (Permutations & Combinations)", d:"شرح م. مصطفى العطار — السكشن 2", dur:"", pages:0, ready:true, yt:"ivHBlBsEHjc", poster:"media/math0/l2.jpg", vtt:"media/math0/l2.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:3, t:"السكشن 3: نظرية ذات الحدين (Binomial Theorem)", d:"شرح م. مصطفى العطار — السكشن 3", dur:"", pages:0, ready:true, yt:"Uo66FYm9OU4", poster:"media/math0/l3.jpg", vtt:"media/math0/l3.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:4, t:"السكشن 4: تمارين Binomial Theorem", d:"شرح م. مصطفى العطار — السكشن 4", dur:"", pages:0, ready:true, yt:"avJ0Ba5sJ4M", poster:"media/math0/l4.jpg", vtt:"media/math0/l4.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:5, t:"السكشن 5: المحددات (Determinants)", d:"شرح م. مصطفى العطار — السكشن 5", dur:"", pages:0, ready:true, yt:"bVjCklEQm4I", poster:"media/math0/l5.jpg", vtt:"media/math0/l5.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:6, t:"السكشن 6: المصفوفات (Matrices) وعملياتها", d:"شرح م. مصطفى العطار — السكشن 6", dur:"", pages:0, ready:true, yt:"MhxLmQ36EZ4", poster:"media/math0/l6.jpg", vtt:"media/math0/l6.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:7, t:"السكشن 7: معكوس المصفوفة (Matrix Inverse)", d:"شرح م. مصطفى العطار — السكشن 7", dur:"", pages:0, ready:true, yt:"9wvWDmBtPVk", poster:"media/math0/l7.jpg", vtt:"media/math0/l7.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:8, t:"السكشن 8: الأعداد المركبة (Complex Numbers)", d:"شرح م. مصطفى العطار — السكشن 8", dur:"", pages:0, ready:true, yt:"tCWJIOvFO3M", poster:"media/math0/l8.jpg", vtt:"media/math0/l8.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:9, t:"السكشن 9: Argand Plane والصيغة القطبية", d:"شرح م. مصطفى العطار — السكشن 9", dur:"", pages:0, ready:true, yt:"WwRoNxtGh5k", poster:"media/math0/l9.jpg", vtt:"media/math0/l9.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:10, t:"السكشن 10: الضرب والقوى والجذور للأعداد المركبة", d:"شرح م. مصطفى العطار — السكشن 10", dur:"", pages:0, ready:true, yt:"t52RUX838Q8", poster:"media/math0/l10.jpg", vtt:"media/math0/l10.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}},
        {n:11, t:"السكشن 11: المتجهات وعملياتها (Vectors and Vector Operations)", d:"شرح م. مصطفى العطار — السكشن 11", dur:"", pages:0, ready:true, yt:"KD2-imfg9Pk", poster:"media/math0/l11.jpg", vtt:"media/math0/l11.vtt", content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]},words:[]}}
      ]
    }
  ]
};
window.MA_DATA=DATA;

/* ---------- state ---------- */
function ls(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var FAV=ls("ma.fav",{}), FOL=ls("ma.follow",{}), DONE=ls("ma.done",{}), POS=ls("ma.pos",{});

function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ar(n){return String(n).replace(/\d/g,function(d){return"٠١٢٣٤٥٦٧٨٩"[d]})}

/* ---------- icons ---------- */
var I={
  back:'<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  chevL:'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.35-7-9a4 4 0 017-2.65A4 4 0 0119 11c0 4.65-7 9-7 9z"/></svg>',
  play:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
  pause:'<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
  vol:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z"/><path d="M15.4 9a4.2 4.2 0 010 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M17.8 6.6a7.4 7.4 0 010 10.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  mute:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z"/><path d="M16 9.6l4.4 4.8M20.4 9.6L16 14.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
  fs:'<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next:'<svg viewBox="0 0 24 24"><path d="M6 5l9 7-9 7zM18 5v14" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  dots:'<span class="dot"></span>',
  file:'<svg viewBox="0 0 24 24"><path d="M14 3v5h5"/><path d="M19 21H5V3h9l5 5v13z"/></svg>',
  clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 1.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  moon:'<svg viewBox="0 0 24 24"><path d="M20 14.5A8.2 8.2 0 019.5 4 8.5 8.5 0 1020 14.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 4.2l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z"/></svg>',
  book:'<svg viewBox="0 0 24 24"><path d="M4 5c3-1 6-.5 8 1.5v13c-2-2-5-2.5-8-1.5zM20 5c-3-1-6-.5-8 1.5v13c2-2 5-2.5 8-1.5z"/></svg>',
  check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};

function courseById(id){for(var i=0;i<DATA.courses.length;i++)if(DATA.courses[i].id===id)return DATA.courses[i];return null}
function key(c,l){return c.id+":"+l.n}
function isFav(c){return !!FAV[c.id]}
function isFollow(c){return !!FOL[c.id]}
function isDone(c,l){return !!DONE[key(c,l)]}
function visLecs(c){return (c.lectures||[]).filter(function(l){return !l.hidden})}
function doneCount(c){var n=0;visLecs(c).forEach(function(l){if(isDone(c,l))n++});return n}
function contentReady(l){return !!(l.content&&((l.content.sharh&&l.content.sharh.length)||l.content.summary||(l.content.points&&l.content.points.length)||(l.content.exam&&l.content.exam.qs&&l.content.exam.qs.length)||(l.content.words&&l.content.words.length)))}

function thumb(c,size){
  return '<div class="mathumb'+(c.photo?' plogo':'')+'"><img src="'+esc(c.logo)+'" alt=""></div>';
}

/* ---------- course list ---------- */
function coursesPage(){
  document.body.classList.add("ma-mode");
  document.title="الكورسات";
  var h='<div class="ma malight"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/\'">'+I.back+'</button>'
    +'</div>'
    +'<div class="mawrap"><div class="masec">كورسات الكلية <span>'+ar(DATA.courses.length)+'</span></div><div class="malist">';
  DATA.courses.forEach(function(c){
    var n=visLecs(c).length, dn=doneCount(c);
    h+='<div class="marow" onclick="location.hash=\'#/c/'+c.id+'\'">'
      +thumb(c)
      +'<div class="marowtxt"><b>'+esc(c.name)+'</b><small>'+esc(c.tag)+' · '+(n?(ar(n)+' محاضرة'+(dn?' · خلصت '+ar(dn):'')):'المحتوى بيتجهز')+'</small></div>'
      +'<div class="marowacts">'
        +'<button class="maico fav'+(isFav(c)?' on':'')+'" data-fav="'+c.id+'" aria-label="مفضلة">'+I.heart+'</button>'
        +'<button class="maico" data-menu="'+c.id+'" aria-label="خيارات">'+I.dots+'</button>'
      +'</div></div>';
  });
  h+='</div></div></div>';
  app.innerHTML=h;
  wire();
}

/* ---------- course page ---------- */
function coursePage(id){
  var c=courseById(id);
  if(!c){location.hash="#/courses";return}
  document.body.classList.add("ma-mode");
  document.title=c.name;
  var n=visLecs(c).length, dn=doneCount(c), pct=n?Math.round(dn/n*100):0;
  var resume=null;
  visLecs(c).forEach(function(l){if(!resume&&!isDone(c,l))resume=l});
  var h='<div class="ma"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/courses\'">'+I.back+'</button>'
    +'</div>'
    +'<div class="mawrap">'
      +'<div class="mahero">'
        +'<div class="txt">'
          +'<h1>'+esc(c.name)+'</h1>'
          +'<div class="meta">'+esc(c.en)+' · '+(n?ar(n)+' محاضرة':'المحتوى بيتجهز')+'</div>'
          +'<p class="desc">'+esc(c.desc)+'</p>'
          +'<div class="mabtns">'
            +'<button class="mabtn primary" id="maResume">'+(resume?'<span>'+I.play+'</span>':'')+'متابعة</button>'
            +'<button class="mabtn ghost'+(isFollow(c)?' on':'')+'" id="maFollow">'+I.heart+'<span>متابع</span></button>'
          +'</div>'
          +'<div class="maprog"><div class="maprogbar"><i style="width:'+pct+'%"></i></div><span>خلصت '+ar(dn)+' من '+ar(n)+'</span></div>'
          +'<div class="machips">'+["الشرح","أهم الكلمات","ملخص المحاضرة","أهم النقاط","القوانين","ملفات المحاضرة","الاختبار"].map(function(x){return '<span class="machip">'+x+'</span>'}).join("")+'</div>'
        +'</div>'
        +'<div class="cover'+(c.photo?' plogo':'')+'"><img src="'+esc(c.logo)+'" alt="'+esc(c.name)+'"></div>'
      +'</div>'
      +'<div class="masec">المحاضرات <span>'+(n?ar(n):'')+'</span></div>';
  if(!n){
    h+='<div class="maempty"><img class="'+(c.photo?'plogo':'')+'" src="'+esc(c.logo)+'" alt=""><b>المحتوى بيتجهز</b><p>أول ما تخلص المحاضرة الأولى هتلاقيها هنا: الشرح، أهم الكلمات، الملخص، أهم النقاط، ملفات المحاضرة، والاختبار.</p></div>';
  }else{
    h+='<div class="malist">';
    visLecs(c).forEach(function(l){
      h+='<div class="marow'+(isDone(c,l)?' done':'')+'" onclick="location.hash=\'#/c/'+c.id+'/'+l.n+'\'">'
        +thumb(c)
        +'<div class="marowtxt"><b>'+esc(l.t)+'</b><small>'+esc(l.d)+'</small></div>'
        +'<div class="marowacts">'
          +'<button class="maico fav'+(isFav({id:key(c,l)})?' on':'')+'" data-favlec="'+key(c,l)+'" aria-label="مفضلة">'+I.heart+'</button>'
          +'<button class="maico" data-menulec="'+key(c,l)+'" aria-label="خيارات">'+I.dots+'</button>'
        +'</div></div>';
    });
    h+='</div>';
  }
  if(c.slots&&c.slots.length){
    h+='<div class="malist maslots">';
    c.slots.forEach(function(sl){
      h+='<div class="marow ph">'
        +'<div class="mathumb phthumb">'+(I[sl.ic]||I.clock)+'</div>'
        +'<div class="marowtxt"><b>'+esc(sl.t)+'</b><small>'+esc(sl.d)+'</small>'
        +(sl.cta?'<button class="maslotcta" onclick="event.stopPropagation();location.hash=\''+sl.cta.hash+'\'">'+I.file+esc(sl.cta.t)+'</button>':'')
        +'</div>'
        +'<div class="marowacts"><span class="masoon">لسه</span></div>'
        +'</div>';
    });
    h+='</div>';
  }
  if(c.exams&&c.exams.length)h+=examsSection(c);
  h+='<div class="mahow">'
    +'<div><b>١ · نقرا</b><span>بنمشي على ملف المحاضرة جزء جزء، من أول صفحة لآخرها.</span></div>'
    +'<div><b>٢ · نترجم ونشرح</b><span>كل جملة إنجليزي جنبها ترجمتها، وبعدها الشرح بالمصري.</span></div>'
    +'<div><b>٣ · نختبر</b><span>ملخص وأهم نقاط واختبار على شكل الامتحان — وأي إجابة تخلّص المحاضرة.</span></div>'
    +'</div>';
  h+='</div></div>';
  app.innerHTML=h;

  var rb=document.getElementById("maResume");
  if(rb)rb.onclick=function(){ if(resume)location.hash='#/c/'+c.id+'/'+resume.n; else if(n)location.hash='#/c/'+c.id+'/'+visLecs(c)[0].n; };
  var fb=document.getElementById("maFollow");
  if(fb)fb.onclick=function(){
    if(FOL[c.id]){delete FOL[c.id];lsSet("ma.follow",FOL);fb.classList.remove("on")}
    else{FOL[c.id]=1;lsSet("ma.follow",FOL);fb.classList.add("on")}
  };
  wire();
  renderPlayer(c,null);
}

/* ---------- past exams ---------- */
function examsIndexPage(cid){
  var c=courseById(cid); if(!c){location.hash="#/courses";return}
  var E=c.exams||[];
  var conv=E.filter(function(x){return x.qs&&x.qs.length}).length;
  document.body.classList.add("ma-mode");
  document.title="امتحانات سنين سابقة";
  var h='<div class="ma"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/c/'+c.id+'\'">'+I.back+'</button>'
    +'</div><div class="mawrap">';
  h+='<div class="maexhead"><h1>امتحانات سنين سابقة</h1><div class="meta">'+esc(c.name)+' · '+ar(E.length)+' امتحان فاينل حقيقي</div></div>';
  h+='<div class="maexnote">الأسئلة مكتوبة على الموقع سؤال سؤال زي الورقة الأصلية — بتحل جوه الصفحة، الإجابات الرقمية والاختيار بيتصححوا لوحدهم، والمقالي بتكتب حلّك فيه وبيتحفظ، وفي الآخر بتطلعلك نتيجتك. مكتوب لحد دلوقتي: '+ar(conv)+' من '+ar(E.length)+' امتحان، والباقي بيتكتب قريب. الامتحانات من فولدر درايف بتاع الدفعة.</div>';
  h+='<div class="maexgrid maexgrid2">';
  E.forEach(function(x){
    var tps=(x.topics||[]).map(function(t){return '<span class="maextopic">'+esc(t)+'</span>'}).join('');
    h+='<div class="maexcard" onclick="location.hash=\'#/c/'+c.id+'/x/'+x.y+'\'">'
      +'<div class="maexrow"><b>'+esc(x.title)+'</b>'+((x.qs&&x.qs.length)?'<span class="maexbadge">الأسئلة جاهزة</span>':(x.ans?'<span class="maexbadge">بالإجابة</span>':''))+'</div>'
      +'<small>'+esc(x.meta||"")+(x.nq?' · '+ar(x.nq)+' أسئلة':'')+'</small>'
      +'<div class="maextopics">'+tps+'</div>'
      +'<span class="maexgo">ادخل الامتحان '+I.play+'</span>'
      +'</div>';
  });
  h+='</div></div></div>';
  app.innerHTML=h;
  wire();
}
function examsSection(c){
  var E=c.exams||[];
  var h='<div class="masec">امتحانات سابقة <span>'+ar(E.length)+'</span></div>';
  h+='<div class="maexgrid">';
  E.forEach(function(x){
    h+='<div class="maexcard" onclick="location.hash=\'#/c/'+c.id+'/x/'+x.y+'\'">'
      +'<b>'+esc(x.title)+'</b>'
      +'<small>'+esc(x.meta||"")+'</small>'
      +'<span class="maexgo">ادخل الامتحان '+I.play+'</span>'
      +'</div>';
  });
  h+='</div>';
  var cnv=E.filter(function(x){return x.qs&&x.qs.length}).length;
  h+='<div class="maexnote">امتحانات فاينل حقيقية للفرقة الأولى (أشباه موصلات) من فولدر درايف بتاع الدفعة — بتحلها جوه الصفحة والنتيجة بتطلعلك في الآخر. مكتوب منها '+ar(cnv)+' من '+ar(E.length)+' لحد دلوقتي.</div>';
  return h;
}
function exFmt(sec){
  sec=Math.max(0,Math.floor(sec));
  var h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),ss=sec%60;
  function two(n){return (n<10?'0':'')+n}
  return h+':'+two(m)+':'+two(ss);
}
function wireExVid(box){
  var v=box.querySelector("video");if(!v)return;
  var pb=box.querySelector('[data-act="play"]'),cur=box.querySelector('[data-t="cur"]'),dur=box.querySelector('[data-t="dur"]'),
      sk=box.querySelector('input[type=range]'),sp=box.querySelector('[data-act="speed"]'),mu=box.querySelector('[data-act="mute"]'),
      fsb=box.querySelector('[data-act="fs"]');
  function paint(){pb.innerHTML=v.paused?I.play:I.pause}
  function times(){cur.textContent=fmtT(v.currentTime);if(v.duration&&isFinite(v.duration))dur.textContent=fmtT(v.duration);if(!sk.dataset.drag)sk.value=String(Math.round((v.currentTime/(v.duration||1))*1000))}
  pb.onclick=function(){if(v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){})}else{v.pause()}};
  v.onplay=paint;v.onpause=paint;v.onended=paint;v.onloadedmetadata=times;v.ontimeupdate=times;
  sk.oninput=function(){sk.dataset.drag="1";cur.textContent=fmtT((sk.value/1000)*(v.duration||0))};
  sk.onchange=function(){delete sk.dataset.drag;if(v.duration)v.currentTime=(sk.value/1000)*v.duration};
  var SP=[0.75,1,1.25,1.5,1.75,2];
  sp.onclick=function(){var i=SP.indexOf(v.playbackRate),x=SP[(i+1)%SP.length];v.playbackRate=x;sp.textContent=(x===1?"1×":x+"×")};
  mu.onclick=function(){v.muted=!v.muted;mu.innerHTML=v.muted?I.mute:I.vol};
  if(fsb)fsb.onclick=function(){var bx=box.querySelector(".exvid");if(document.fullscreenElement){document.exitFullscreen()}else if(bx&&bx.requestFullscreen){bx.requestFullscreen()}};
  var key="ma.pos."+((v.getAttribute("src")||"").split("?")[0]),last=0;
  function save(f){try{if(!v.duration||!isFinite(v.duration))return;var t=v.currentTime;if(t<3||t>v.duration-3){localStorage.removeItem(key);return}if(!f&&Date.now()-last<2500)return;last=Date.now();localStorage.setItem(key,String(Math.round(t*10)/10))}catch(e){}}
  function restore(){try{var s=+localStorage.getItem(key)||0;if(s>5&&(!v.duration||s<v.duration-5)){v.currentTime=s;times()}}catch(e){}}
  v.addEventListener("loadedmetadata",restore);if(v.readyState>=1)restore();
  v.addEventListener("timeupdate",function(){save(false)});
  v.addEventListener("pause",function(){save(true)});
  v.addEventListener("ended",function(){try{localStorage.removeItem(key)}catch(e){}});
  paint();
}
function examPage(cid,year){
  var c=courseById(cid); if(!c){location.hash="#/courses";return}
  var ex=null;(c.exams||[]).forEach(function(x){if(String(x.y)===String(year))ex=x});
  if(!ex){location.hash='#/c/'+c.id;return}
  document.body.classList.add("ma-mode");
  document.title=ex.title;
  var mins=ex.mins||180, aKey="ma.examans."+c.id+"."+ex.y, tKey="ma.examtime."+c.id+"."+ex.y;
  var Q=ex.qs||[], full=ex.full||60;
  var h='<div class="ma"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/c/'+c.id+'\'">'+I.back+'</button>'
    +'</div><div class="mawrap">';
  h+='<div class="maexhead"><h1>'+esc(ex.title)+'</h1><div class="meta">'+esc(ex.meta||"")+'</div></div>';
  h+='<div class="maextimer"><div class="exclock" id="exClock">'+exFmt(mins*60)+'</div>'
    +'<button class="mabtn primary" id="exStart">ابدأ وقت الامتحان</button>'
    +'<button class="mabtn ghost" id="exReset">تصفير الوقت</button>'
    +'<div class="exhint">وقت الورقة '+ar(Math.round(mins/60))+' ساعة. الوقت بيشتغل وبيقف بإيدك.</div></div>';
  if(!Q.length){
    h+='<div class="maexnote">أسئلة السنة دي لسه بتتكتب على الموقع — قريب إن شاء الله. لحد ساعتها تقدر تشوف ورقة الامتحان من فولدر درايف تحت.</div>';
  }else{
    h+='<div class="maexnote">الأسئلة مكتوبة هنا زي الورقة الأصلية بالترتيب والترقيم. حلّ جوه الموقع: الإجابات الرقمية والاختيار بيتصححوا لوحدهم، والمقالي بتكتب حلّك فيه وبيتحفظ، وفي الآخر دوس «صحّح» وهتطلعلك النتيجة.</div>';
    Q.forEach(function(q){
      h+='<div class="exq" id="exq'+q.no+'">'
        +'<div class="exqhead"><span class="exqno">سؤال '+ar(q.no)+'</span><span class="exqmarks">'+ar(q.marks)+' درجة</span></div>';
      if(q.en)h+='<div class="exqen">'+esc(q.en)+'</div>';
      if(q.ar)h+='<div class="exqar">'+esc(q.ar)+'</div>';
      if(q.fig)h+='<div class="exfig"><b>الشكل:</b> '+esc(q.fig)+'</div>';
      q.items.forEach(function(it){
        var key=q.no+it.k;
        h+='<div class="exitem" id="exi'+key+'"><div class="exk">'+esc(it.k)+')</div><div class="exibody">';
        if(it.en)h+='<div class="exien">'+esc(it.en)+'</div>';
        if(it.ar)h+='<div class="exiar">'+esc(it.ar)+'</div>';
        if(it.type==="essay"){
          h+='<div class="exessay"><textarea class="exarea" data-f="'+key+'" placeholder="اكتب حلك هنا — بيتحفظ على الجهاز ده تلقائي."></textarea></div>';
        }else{
          h+='<div class="exfields">';
          it.fields.forEach(function(f,i){
            var id=key+"_"+i;
            h+='<label class="exf"><span>'+esc(f.l)+'</span>';
            if(f.opts){
              h+='<select class="exin" data-f="'+id+'"><option value="">—</option>';
              f.opts.forEach(function(o){h+='<option value="'+esc(o)+'">'+esc(o)+'</option>'});
              h+='</select>';
            }else{
              h+='<input class="exin" data-f="'+id+'" type="text" inputmode="decimal" autocomplete="off" placeholder="؟">';
            }
            h+='<i class="exmark" id="exm'+id+'"></i></label>';
          });
          h+='</div>';
        }
        if(it.model)h+='<div class="exmodel" id="exmod'+key+'" hidden>'+it.model+'</div>';
        h+='</div></div>';
      });
      h+='<div class="exqacts">';
      if(q.v)h+='<button class="mabtn primary exsolve" data-q="'+q.no+'">شوف حل السؤال ده · '+esc(q.v.dur||"")+'</button>';
      h+='<button class="mabtn ghost exshow" data-q="'+q.no+'">الإجابة النموذجية للسؤال</button></div>';
      if(q.v)h+='<div class="exsolvebox" id="exv'+q.no+'" hidden><div class="mavideo exvid"><video playsinline preload="metadata" src="'+esc(q.v.src)+'"></video><div class="mvbar"><button class="mvb" type="button" data-act="play" aria-label="تشغيل">'+I.play+'</button><span class="mvt" data-t="cur">0:00</span><div class="mvseekwrap"><input type="range" min="0" max="1000" value="0" step="1" aria-label="التقدم"></div><span class="mvt" data-t="dur">--:--</span><button class="mvb mvtxt" type="button" data-act="speed" aria-label="السرعة">1×</button><button class="mvb" type="button" data-act="mute" aria-label="الصوت">'+I.vol+'</button><button class="mvb" type="button" data-act="fs" aria-label="ملء الشاشة">'+I.fs+'</button></div></div></div>';
      h+='</div>';
    });
    h+='<div class="exgradebar"><button class="mabtn primary" id="exGrade">صحّح الامتحان وطلّع النتيجة</button>'
      +'<button class="mabtn ghost" id="exClear">امسح إجاباتي</button></div>';
    h+='<div class="exres" id="exRes" hidden></div>';
  }
  if(ex.solve)h+='<div class="maexdrive"><button class="mabtn primary" onclick="location.hash=\'#/c/'+c.id+'/'+ex.solve.lec+'?part='+ex.solve.part+'\'">شوف حل الورقة دي على ليلة الامتحان</button></div>';
  h+='<div class="maexdrive"><a class="mabtn ghost" href="https://drive.google.com/drive/folders/'+esc(ex.drive||"")+'" target="_blank" rel="noopener">الورقة الأصلية في درايف</a></div>';
  h+='</div></div>';
  app.innerHTML=h;

  // ---------- timer ----------
  var clk=document.getElementById("exClock"),sb=document.getElementById("exStart"),rb=document.getElementById("exReset");
  var left=mins*60, endAt=0, tick=null;
  function paint(){clk.textContent=exFmt(left);clk.classList.toggle("warn",left<=300)}
  try{var st=JSON.parse(localStorage.getItem(tKey)||"null");if(st&&st.endAt){endAt=st.endAt;left=Math.max(0,Math.round((endAt-Date.now())/1000))}}catch(e){}
  paint();
  function saveT(){try{localStorage.setItem(tKey,JSON.stringify({endAt:endAt}))}catch(e){}}
  function start(){
    if(tick)return;
    if(!endAt)endAt=Date.now()+left*1000;
    saveT(); sb.textContent="وقف";
    tick=setInterval(function(){
      left=Math.max(0,Math.round((endAt-Date.now())/1000));
      paint();
      if(left<=0){clearInterval(tick);tick=null;sb.textContent="خلص الوقت";endAt=0;saveT()}
    },1000);
  }
  function stop(){if(tick){clearInterval(tick);tick=null}sb.textContent="كمّل";}
  sb.onclick=function(){if(tick)stop();else start()};
  rb.onclick=function(){stop();left=mins*60;endAt=0;saveT();paint();sb.textContent="ابدأ وقت الامتحان"};
  if(endAt&&left>0)start();

  // ---------- answers ----------
  var store={};
  try{store=JSON.parse(localStorage.getItem(aKey)||"{}")||{}}catch(e){store={}}
  function persist(){try{localStorage.setItem(aKey,JSON.stringify(store))}catch(e){}}
  function toNum(v){
    if(v===undefined||v===null)return NaN;
    v=String(v).replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[^\d.\-+eE]/g,"");
    if(!v)return NaN;
    var x=parseFloat(v);
    return isFinite(x)?x:NaN;
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-f]"),function(el){
    var k=el.getAttribute("data-f");
    if(store[k]!==undefined)el.value=store[k];
    el.addEventListener("input",function(){store[k]=el.value;persist()});
    el.addEventListener("change",function(){store[k]=el.value;persist()});
  });
  Array.prototype.forEach.call(document.querySelectorAll(".exshow"),function(b){
    b.onclick=function(){
      var qn=b.getAttribute("data-q"),box=document.getElementById("exq"+qn);
      var m=box.querySelectorAll(".exmodel"),any=false;
      Array.prototype.forEach.call(m,function(x){if(x.hasAttribute("hidden")){x.removeAttribute("hidden");any=true}else x.setAttribute("hidden","")});
      b.textContent=any?"اخفي الإجابة النموذجية":"الإجابة النموذجية للسؤال";
    };
  });
  var clr=document.getElementById("exClear");
  if(clr)clr.onclick=function(){
    if(!confirm("تمسح كل إجاباتك في الامتحان ده؟"))return;
    store={};persist();
    Array.prototype.forEach.call(document.querySelectorAll("[data-f]"),function(el){el.value=""});
    Array.prototype.forEach.call(document.querySelectorAll(".exmark"),function(el){el.textContent="";el.className="exmark"});
    Array.prototype.forEach.call(document.querySelectorAll(".exitem"),function(el){el.classList.remove("okq","badq")});
    var r=document.getElementById("exRes");if(r){r.hidden=true;r.innerHTML=""}
  };
  var gb=document.getElementById("exGrade");
  if(gb)gb.onclick=function(){
    var totF=0,okF=0,rows="",deg=0;
    Q.forEach(function(q){
      var qf=0,qo=0,essay=0,essayDone=0;
      q.items.forEach(function(it){
        var key=q.no+it.k;
        if(it.type==="essay"){
          essay++;
          if(String(store[key]||"").trim().length>3)essayDone++;
          return;
        }
        var all=true;
        it.fields.forEach(function(f,i){
          var id=key+"_"+i, v=store[id], ok, mk=document.getElementById("exm"+id);
          if(f.opts)ok=String(v||"")===String(f.a);
          else{var x=toNum(v);ok=isFinite(x)&&Math.abs(x-f.a)<=(f.tol||0.01)}
          qf++;totF++;
          if(ok){qo++;okF++}
          else all=false;
          if(mk){mk.textContent=ok?"✓":"✗";mk.className="exmark "+(ok?"ok":"bad")}
        });
        var itEl=document.getElementById("exi"+key);
        if(itEl){itEl.classList.toggle("okq",all);itEl.classList.toggle("badq",!all)}
      });
      var qdeg=qf?q.marks*qo/qf:0;
      deg+=qdeg;
      rows+='<div class="exresrow"><span>سؤال '+ar(q.no)+(essay?' · مقالي '+ar(essayDone)+' من '+ar(essay)+' مكتوب':'')+'</span>'
        +'<span>'+ar(qo)+' من '+ar(qf)+' صح · '+ar(Math.round(qdeg*10)/10)+' من '+ar(q.marks)+'</span></div>';
    });
    var pct=totF?Math.round(okF/totF*100):0;
    var r=document.getElementById("exRes");
    r.innerHTML='<div class="exreshead">نتيجتك: <b>'+ar(okF)+'</b> من <b>'+ar(totF)+'</b> إجابة صح · '+ar(pct)+'%</div>'
      +'<div class="exresdeg">الدرجة التقديرية: '+ar(Math.round(deg*10)/10)+' من '+ar(full)
      +'<span>الدرجة دي تقديرية لأن ورقة الامتحان مش كاتب فيها درجات كل جزء، فالتوزيع هنا بالتساوي على أجزاء كل سؤال. الأسئلة المقالية مش بتتصحح لوحدها — بتتحسب مكتوبة بس.</span></div>'
      +'<div class="exreslist">'+rows+'</div>';
    r.hidden=false;
    r.scrollIntoView({behavior:"smooth",block:"start"});
  };
  Array.prototype.forEach.call(document.querySelectorAll(".exsolve"),function(b){
    var lbl=b.textContent;
    b.onclick=function(){
      var qn=b.getAttribute("data-q"),box=document.getElementById("exv"+qn);
      if(!box)return;
      var hid=box.hasAttribute("hidden"),v=box.querySelector("video");
      if(hid){box.removeAttribute("hidden");wireExVid(box);if(v){var p=v.play();if(p&&p.catch)p.catch(function(){})}b.textContent="اخفي حل السؤال"}
      else{box.setAttribute("hidden","");if(v)v.pause();b.textContent=lbl}
    };
  });
  wire();
}

/* ---------- lecture page ---------- */
var TAB=0;
var TABS=["الشرح","أهم الكلمات","ملخص المحاضرة","أهم النقاط","القوانين","ملفات المحاضرة","الاختبار"];

/* ---------- ليلة الامتحان: دخول سينمائي ---------- */
var EN_PASS=0, EN_SONG=null, ENAUD=null;
function enAudio(){
  if(!ENAUD){try{ENAUD=new (window.AudioContext||window.webkitAudioContext)()}catch(e){ENAUD=null}}
  if(ENAUD&&ENAUD.state==="suspended"){try{ENAUD.resume()}catch(e){}}
  return ENAUD;
}
function enTick(i){
  var ac=enAudio(); if(!ac)return;
  var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
  o.type=i>7?"triangle":"sine";
  o.frequency.setValueAtTime(190+i*42,t);
  o.frequency.exponentialRampToValueAtTime(95+i*34,t+0.16);
  g.gain.setValueAtTime(0.0001,t);
  g.gain.exponentialRampToValueAtTime(0.42,t+0.012);
  g.gain.exponentialRampToValueAtTime(0.0001,t+0.3);
  o.connect(g).connect(ac.destination);o.start(t);o.stop(t+0.34);
}
function enBoom(){
  var ac=enAudio(); if(!ac)return;
  var t=ac.currentTime;
  [0,7,12].forEach(function(semi){
    var o=ac.createOscillator(),g=ac.createGain();
    o.type="sawtooth";
    o.frequency.setValueAtTime(110*Math.pow(2,semi/12),t);
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(0.26,t+0.02);
    g.gain.exponentialRampToValueAtTime(0.0001,t+1.2);
    o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.3);
  });
}
function examNightIntro(c,l){
  document.body.classList.add("ma-mode");
  document.title=l.t;
  var h='<div class="ma"><div class="enintro">'
    +'<div class="enkicker">آخر ليلة</div>'
    +'<h1 class="entitle">ليلة الامتحان</h1>'
    +'<div class="ensub">'+esc(l.t)+'<br>اضغط «ابدأ» وهنعدّ معاك من ١٠ لحد ما نفتح المحاضرة.</div>'
    +'<button class="enstart" id="enStart" type="button">ابدأ</button>'
    +'<button class="enskip" id="enSkip" type="button">عدّي المقدمة</button>'
    +'</div></div>';
  app.innerHTML=h;
  document.getElementById("enStart").onclick=function(){enRun(c,l)};
  document.getElementById("enSkip").onclick=function(){EN_PASS=1;lecturePage(c.id,l.n)};
}
function enRun(c,l){
  var ov=document.createElement("div");
  ov.className="eniover";ov.id="enOver";
  ov.innerHTML='<div class="eniring b"></div><div class="eniring"></div>'
    +'<div class="enicd" id="enCd">١٠</div><div class="enihint">استعد…</div>';
  document.body.appendChild(ov);
  try{
    if(!EN_SONG){EN_SONG=new Audio((l.intro&&l.intro.song)||"media/semi/examnight.mp3");EN_SONG.preload="auto"}
    EN_SONG.currentTime=0;EN_SONG.volume=1;
    var p=EN_SONG.play();
    if(p&&p.catch)p.catch(function(){});
  }catch(e){}
  var n=10;
  function step(){
    var el=document.getElementById("enCd");
    if(!el){return}
    el.textContent=ar(n);
    el.style.animation="none";void el.offsetWidth;el.style.animation="";
    ov.classList.remove("shake");void ov.offsetWidth;ov.classList.add("shake");
    if(n===1){enBoom();setTimeout(finish,950);return}
    enTick(11-n);
    n--;setTimeout(step,1000);
  }
  step();
  function finish(){
    var o=document.getElementById("enOver");if(o)o.remove();
    EN_PASS=1;
    lecturePage(c.id,l.n);
    enConfetti(9000);
    enSongBtn();
  }
}
function enConfetti(ms){
  var cv=document.createElement("canvas");
  cv.className="encanvas";document.body.appendChild(cv);
  var ctx=cv.getContext("2d"),dpr=Math.min(2,window.devicePixelRatio||1),W=0,H=0;
  function size(){
    W=window.innerWidth;H=window.innerHeight;
    cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+"px";cv.style.height=H+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  size();window.addEventListener("resize",size);
  var COL=["#7fc400","#c6f36a","#ffd54a","#ff7a59","#4ad2ff","#ff5fa2","#ffffff","#9be15d"];
  var P=[];
  function burst(x,y,count){
    for(var i=0;i<count;i++){
      var a=Math.random()*Math.PI*2,v=4+Math.random()*11;
      P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-7,g:0.15+Math.random()*0.11,
        w:5+Math.random()*8,h:7+Math.random()*11,rot:Math.random()*6.28,vr:(Math.random()-.5)*0.4,
        c:COL[(Math.random()*COL.length)|0]});
    }
  }
  burst(W/2,H*0.45,280);
  setTimeout(function(){burst(0,H*0.34,190)},240);
  setTimeout(function(){burst(W,H*0.34,190)},460);
  setTimeout(function(){burst(W/2,H*0.18,240)},950);
  setTimeout(function(){burst(W*0.2,H*0.6,160);burst(W*0.8,H*0.6,160)},1600);
  var t0=Date.now(),last=0;
  function frame(){
    var now=Date.now(),dt=Math.min(2,(now-last)/16.67)||1;last=now;
    ctx.clearRect(0,0,W,H);
    for(var i=P.length-1;i>=0;i--){
      var p=P[i];
      p.vy+=p.g*dt;p.vx*=0.995;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;
      if(p.y>H+50){P.splice(i,1);continue}
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);
      ctx.fillStyle=p.c;ctx.globalAlpha=.96;
      ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
      ctx.restore();
    }
    if(now-t0<ms||P.length){
      if(now-t0<ms&&Math.random()<0.05)burst(Math.random()*W,-20,45);
      requestAnimationFrame(frame);
    }else{
      window.removeEventListener("resize",size);
      if(cv.parentNode)cv.parentNode.removeChild(cv);
    }
  }
  requestAnimationFrame(frame);
}
function enSongBtn(){
  if(!EN_SONG)return;
  var b=document.getElementById("enSongBtn");
  if(!b){b=document.createElement("button");b.id="enSongBtn";b.type="button";b.className="ensongbtn";document.body.appendChild(b)}
  function paint(){b.textContent=EN_SONG.paused?"▶ شغّل الأغنية":"⏸ وقّف الأغنية"}
  paint();
  b.onclick=function(){
    try{ if(EN_SONG.paused){var p=EN_SONG.play();if(p&&p.catch)p.catch(function(){})}else{EN_SONG.pause()} }catch(e){}
    paint();
  };
  EN_SONG.onended=function(){if(b&&b.parentNode)b.parentNode.removeChild(b)};
  EN_SONG.onplay=paint;EN_SONG.onpause=paint;
}
function lecturePage(cid,n){
  var c=courseById(cid);
  if(!c){location.hash="#/courses";return}
  var q=String(n).split("?")[1]||"", tn=String(n).split("?")[0], startTab=0;
  var startPart=0;
  q.split("&").forEach(function(kv){var a=kv.split("=");if(a[0]==="tab")startTab=Math.max(0,Math.min(TABS.length-1,+a[1]||0));if(a[0]==="part")startPart=+a[1]||0});
  n=tn;
  var l=null;
  c.lectures.forEach(function(x){if(String(x.n)===String(n))l=x});
  if(!l){location.hash='#/c/'+c.id;return}
  if(l.intro&&!startPart&&!EN_PASS){examNightIntro(c,l);return}
  document.body.classList.add("ma-mode");
  document.title=l.t;
  TAB=0;
  var vis=visLecs(c), idx=vis.indexOf(l), next=vis[idx+1];
  if(idx<0){idx=c.lectures.indexOf(l);next=c.lectures[idx+1]}
  var meta=[];
  if(l.dur)meta.push(ar(l.dur));
  if(l.pages)meta.push(ar(l.pages)+' صفحة');
  meta.push(l.ready?'جاهزة':'المحتوى بيتجهز');

  var h='<div class="ma"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/c/'+c.id+'\'">'+I.back+'</button>'
    +'<button class="macircle" data-favlec="'+key(c,l)+'" id="maTopFav" aria-label="مفضلة">'+I.heart+'</button>'
    +'</div><div class="mawrap narrow">'
    +'<div class="mavideo'+(l.yt&&!l.video?' yt':'')+'">';
  var mdir=c.dir||'media/semi';
  var vurl=l.video||(mdir+'/l'+l.n+'.mp4');
  if(l.video){
    h+='<video id="maVid" playsinline preload="metadata"'+(l.poster?' poster="'+esc(l.poster)+'"':'')+' src="'+esc(l.video)+'">'
      +(l.vtt?'<track kind="subtitles" src="'+esc(l.vtt)+'" srclang="ar" label="عربي" default>':'')+'</video>'
      +'<div class="mvbar">'
        +'<button class="mvb" id="mvPlay" type="button" aria-label="تشغيل">'+I.play+'</button>'
        +'<span class="mvt" id="mvCur">0:00</span>'
        +'<div class="mvseekwrap"><input id="mvSeek" type="range" min="0" max="1000" value="0" step="1" aria-label="التقدم"></div>'
        +'<span class="mvt" id="mvDur">--:--</span>'
        +'<button class="mvb mvtxt" id="mvSpeed" type="button" aria-label="السرعة">1×</button>'
        +'<button class="mvb" id="mvMute" type="button" aria-label="الصوت">'+I.vol+'</button>'
        +'<input class="mvvol" id="mvVol" type="range" min="0" max="100" value="100" step="1" aria-label="مستوى الصوت">'
        +'<button class="mvb" id="mvFs" type="button" aria-label="ملء الشاشة">'+I.fs+'</button>'
      +'</div>'
      +'<div class="mvspeed" id="mvSpeedMenu" hidden></div>'
      +((l.parts&&l.parts.length)?'<div class="maparts">'+l.parts.map(function(pp,i){
          return pp.ph
            ? '<button type="button" class="mapart ph" disabled><b>'+esc(pp.name)+'</b></button>'
            : '<button type="button" class="mapart'+(i===0?' on':'')+'" onclick="MA.maPart(this,\''+pp.video+'\')">'
            +'<b>'+esc(pp.name||('Part '+(i+1)))+'</b>'+(pp.dur?'<small>'+esc(pp.dur)+'</small>':'')+'</button>';
        }).join('')+'</div>':'');
  }else if(l.yt){
    h+='<button class="mavyt" id="maYt" type="button" data-yt="'+esc(l.yt)+'">'
      +'<span class="mavimg"><img src="https://i.ytimg.com/vi/'+esc(l.yt)+'/hqdefault.jpg" alt="" loading="lazy">'
      +'<span class="mavpl">'+I.play+'</span></span>'
      +'<span class="mavtx"><span class="mavt"><b>شرح م. مصطفى العطار</b><small>اضغط تتفرج هنا في الصفحة</small></span>'
      +'<span class="mavar">'+I.next+'</span></span></button>';
  }else{
    h+=' <div class="mvph" id="maVph"><img class="'+(c.photo?'plogo':'')+'" src="'+esc(c.logo)+'" alt=""><div class="mvpp">'+I.play+'</div><span>الفيديو بيتجهز</span></div>';
  }
  h+='</div>'
    +'<h1 class="malecTitle">'+esc(l.t)+'</h1>'
    +'<p class="malecSub">'+esc(l.d)+'</p>'
    +'<div class="malecmeta">'+meta.map(function(m){return '<span>'+esc(m)+'</span>'}).join('<span class="dotsep"></span>')+'</div>'
    +'<div class="malecacts">'
      +((l.examLinks&&l.examLinks.length)?l.examLinks.map(function(x){return '<button class="mabtn ghost" onclick="location.hash=\'#/c/'+c.id+'/x/'+x.y+'\'">'+esc(x.t)+'</button>'}).join(''):'')
      +(next?'<button class="mabtn ghost" onclick="location.hash=\'#/c/'+c.id+'/'+next.n+'\'">المحاضرة اللي بعدها</button>':'')
      +'<button class="mabtn ghost'+(isFav({id:key(c,l)})?' on':'')+'" data-favlec="'+key(c,l)+'" id="maFavBtn">'+I.heart+'<span>مفضلة</span></button>'
    +'</div>'
    +'<div class="matabs" id="maTabs">'+TABS.map(function(t,i){return '<button class="matab'+(i===startTab?' on':'')+'" data-tab="'+i+'">'+t+'</button>'}).join('')+'</div>'
    +'<div class="mapane" id="maPane"></div>'
    +'</div></div>';
  app.innerHTML=h;

  var pane=document.getElementById("maPane");
  function showTab(i){
    TAB=i;
    document.querySelectorAll(".matab").forEach(function(b){b.classList.toggle("on",+b.getAttribute("data-tab")===i)});
    pane.innerHTML=paneHTML(c,l,i);
    renderMath(pane)
    pane.style.animation="none";void pane.offsetWidth;pane.style.animation="";
    wire();
  }
  document.querySelectorAll(".matab").forEach(function(b){b.onclick=function(){showTab(+b.getAttribute("data-tab"))}});
  try{var ab=document.querySelector(".matab.on");if(ab&&ab.scrollIntoView)ab.scrollIntoView({inline:"center",block:"nearest"})}catch(e){}
  showTab(startTab);
  wire();
  wireVideo();
  if(startPart>0){var pbs=document.querySelectorAll(".maparts .mapart:not(.ph)");if(pbs[startPart-1])pbs[startPart-1].click()}

  /* يوتيوب: بيشتغل جوه الصفحة بنفس المشغل */
  var ytBtn=document.getElementById("maYt");
  if(ytBtn)ytBtn.onclick=function(){startYt(ytBtn.getAttribute("data-yt"))};

  /* الفيديو: لو الملف اتحط في مكانه بيظهر لوحده */
  if(!l.video){
    fetch(vurl,{method:"HEAD",cache:"no-store"}).then(function(r){
      if(!r||!r.ok)return;
      var box=document.querySelector(".mavideo");if(!box)return;
      box.innerHTML='<video id="maVid" playsinline preload="metadata" src="'+vurl+'"></video>';
      var v=box.querySelector("video"),po=mdir+'/l'+l.n+'-poster.jpg';
      fetch(po,{method:"HEAD",cache:"no-store"}).then(function(x){if(x.ok)v.setAttribute("poster",po)}).catch(function(){});
    }).catch(function(){});
  }

  /* المحتوى: بيتحمّل من ملف المحاضرة لو موجود */
  var hasContent=!!(l.content&&((l.content.sharh&&l.content.sharh.length)||l.content.summary||(l.content.points&&l.content.points.length)||(l.content.files&&l.content.files.length)||(l.content.exam&&l.content.exam.qs&&l.content.exam.qs.length)||(l.content.words&&l.content.words.length)));
  if(!hasContent){
    fetch(mdir+'/l'+l.n+'.json',{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(d){
      if(!d)return;
      l.content=d;l.ready=true;
      var pb=document.getElementById("maPane");if(pb){pb.innerHTML=paneHTML(c,l,TAB);renderMath(pb)}
      var mm=document.querySelector(".malecmeta");
      if(mm)mm.innerHTML=mm.innerHTML.replace("المحتوى بيتجهز","جاهزة");
      wire();
    }).catch(function(){});
  }
}

/* ---------- own video controls (no native menu) ---------- */
function fmtT(t){t=Math.max(0,Math.floor(t||0));var m=Math.floor(t/60),sec=t%60,hh=Math.floor(m/60);
  if(hh)return hh+':'+('0'+(m%60)).slice(-2)+':'+('0'+sec).slice(-2);
  return m+':'+('0'+sec).slice(-2)}
function maPart(btn,url){
  var v=document.getElementById("maVid");if(!v||!url)return;
  v.src=url;v.load();
  var c=document.getElementById("mvCur");if(c)c.textContent="0:00";
  var d=document.getElementById("mvDur");if(d)d.textContent="--:--";
  document.querySelectorAll(".mapart").forEach(function(b){b.classList.toggle("on",b===btn)});
  v.play().catch(function(){});
}
function wireVideo(){
  var v=document.getElementById("maVid");if(!v)return;
  var pb=document.getElementById("mvPlay"),cur=document.getElementById("mvCur"),dur=document.getElementById("mvDur"),
      sk=document.getElementById("mvSeek"),sp=document.getElementById("mvSpeed"),menu=document.getElementById("mvSpeedMenu"),
      mu=document.getElementById("mvMute"),vol=document.getElementById("mvVol"),fsb=document.getElementById("mvFs");
  if(!pb||!sk||!menu)return;
  function paint(){pb.innerHTML=v.paused?I.play:I.pause}
  function times(){
    cur.textContent=fmtT(v.currentTime);
    if(v.duration&&isFinite(v.duration))dur.textContent=fmtT(v.duration);
    if(!sk.dataset.drag)sk.value=String(Math.round((v.currentTime/(v.duration||1))*1000));
  }
  pb.onclick=function(){if(v.paused){v.play().catch(function(){})}else{v.pause()}};
  v.onplay=paint;v.onpause=paint;v.onended=paint;v.onloadedmetadata=times;v.ontimeupdate=times;
  sk.oninput=function(){sk.dataset.drag="1";cur.textContent=fmtT((sk.value/1000)*(v.duration||0))};
  sk.onchange=function(){delete sk.dataset.drag;if(v.duration)v.currentTime=(sk.value/1000)*v.duration};
  var SPEEDS=[0.75,1,1.25,1.5,1.75,2,2.5,3];
  menu.innerHTML=SPEEDS.map(function(x){return '<button type="button" data-s="'+x+'"'+(x===1?' class="on"':'')+'>'+(x===1?'عادي 1×':x+'×')+'</button>'}).join("");
  menu.querySelectorAll("button").forEach(function(b){
    b.onclick=function(ev){ev.stopPropagation();var x=+b.getAttribute("data-s");
      v.playbackRate=x;sp.textContent=(x===1?'1×':x+'×');menu.hidden=true;
      menu.querySelectorAll("button").forEach(function(y){y.classList.toggle("on",+y.getAttribute("data-s")===x)})};
  });
  sp.onclick=function(ev){ev.stopPropagation();menu.hidden=!menu.hidden};
  document.addEventListener("click",function(){menu.hidden=true});
  mu.onclick=function(){v.muted=!v.muted;mu.innerHTML=v.muted?I.mute:I.vol;vol.value=v.muted?0:Math.round(v.volume*100)};
  vol.oninput=function(){v.volume=vol.value/100;v.muted=(+vol.value===0);mu.innerHTML=v.muted?I.mute:I.vol};
  fsb.onclick=function(){var box=document.querySelector(".mavideo");
    if(document.fullscreenElement){document.exitFullscreen()}else if(box&&box.requestFullscreen){box.requestFullscreen()}};

  /* حفظ مكان الفيديو لكل محاضرة */
  var box=document.querySelector(".mavideo");
  function pkNow(){return "ma.pos."+((v.getAttribute("src")||v.currentSrc||"").split("?")[0]);}
  var lastSave=0;
  function savePos(force){
    try{
      if(!v.duration||!isFinite(v.duration))return;
      var t=v.currentTime;
      var pk=pkNow();
      if(t<3||t>v.duration-3){localStorage.removeItem(pk);return}
      if(!force&&Date.now()-lastSave<2500)return;
      lastSave=Date.now();
      localStorage.setItem(pk,String(Math.round(t*10)/10));
    }catch(e){}
  }
  function restorePos(){
    try{
      var s=+localStorage.getItem(pkNow())||0;
      if(s>5&&(!v.duration||s<v.duration-5)){v.currentTime=s;times()}
    }catch(e){}
  }
  v.addEventListener("loadedmetadata",restorePos);
  if(v.readyState>=1)restorePos();
  v.addEventListener("timeupdate",function(){savePos(false)});
  v.addEventListener("pause",function(){savePos(true)});
  v.addEventListener("ended",function(){try{localStorage.removeItem(pkNow())}catch(e){}});
  window.addEventListener("pagehide",function(){savePos(true)});
  document.addEventListener("visibilitychange",function(){if(document.hidden)savePos(true)});

  /* دبل تاتش على جنب المشغل: +10 / -10 ثانية */
  var jump=document.createElement("div");jump.className="mvjump";jump.id="mvJump";box.appendChild(jump);
  var lastTap=0,lastX=0,lastY=0,jt=0;
  function flash(d){
    jump.textContent=(d>0?"+10 ثانية":"\u221210 ثانية");
    jump.className="mvjump "+(d>0?"r":"l");
    jump.style.opacity="1";
    clearTimeout(jt);jt=setTimeout(function(){jump.style.opacity="0"},800);
  }
  function seekBy(clientX){
    var r=box.getBoundingClientRect();
    var d=(clientX-r.left)/r.width>0.5?10:-10;
    var t=v.currentTime+d;
    if(t<0)t=0;
    if(v.duration&&t>v.duration-0.5)t=v.duration-0.5;
    v.currentTime=t;times();flash(d);savePos(true);
  }
  box.addEventListener("touchend",function(e){
    if(e.target.closest&&e.target.closest(".mvbar"))return;
    var tc=e.changedTouches&&e.changedTouches[0];if(!tc)return;
    var now=Date.now();
    if(now-lastTap<330&&Math.abs(tc.clientX-lastX)<45&&Math.abs(tc.clientY-lastY)<45){
      if(e.cancelable)e.preventDefault();
      lastTap=0;seekBy(tc.clientX);
    }else{lastTap=now;lastX=tc.clientX;lastY=tc.clientY}
  },{passive:false});
  box.addEventListener("dblclick",function(e){
    if(e.target.closest&&e.target.closest(".mvbar"))return;
    seekBy(e.clientX);
  });
  paint();times();
}

/* ---------- inline youtube (IFrame API, nocookie) ---------- */
var YTAPI=null,ytP=null;
function loadYT(cb){
  if(window.YT&&window.YT.Player)return cb(window.YT);
  if(YTAPI){YTAPI.push(cb);return}
  YTAPI=[cb];
  var t=document.createElement("script");
  t.src="https://www.youtube.com/iframe_api";document.head.appendChild(t);
  var prev=window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady=function(){
    if(prev)try{prev()}catch(e){}
    var q=YTAPI||[];YTAPI=null;
    q.forEach(function(f){try{f(window.YT)}catch(e){}});
  };
}
function startYt(id){
  var box=document.querySelector(".mavideo");if(!box)return;
  box.classList.add("ytplay");
  box.innerHTML='<div class="mavembed"><div id="maYtFrame"></div></div>'
    +'<div class="mactl">'
      +'<button class="mactlbtn" id="maYtToggle" type="button">'+I.pause+'<span>وقّف</span></button>'
      +'<button class="mactlbtn mvtxt" id="maYtSpeed" type="button">1×</button>'
      +'<span class="mactlname">شرح م. مصطفى العطار</span>'
      +'<a class="mactlopen" href="https://www.youtube.com/watch?v='+esc(id)+'" target="_blank" rel="noopener">افتحه على يوتيوب</a>'
    +'</div>';
  loadYT(function(YT){
    ytP=new YT.Player("maYtFrame",{
      host:"https://www.youtube-nocookie.com",
      videoId:id,
      playerVars:{autoplay:1,rel:0,playsinline:1,modestbranding:1,origin:location.origin},
      events:{
        onReady:function(e){
          var p=e.target,yk="ma.pos.yt."+id;
          try{
            var s=+localStorage.getItem(yk)||0;
            if(s>5){p.seekTo(s,true)}
            p.__yk=yk;
            setInterval(function(){try{var t=p.getCurrentTime(),d=p.getDuration();
              if(d&&t>3&&t<d-3){if(!p.__s||Date.now()-p.__s>3000){p.__s=Date.now();localStorage.setItem(yk,String(Math.round(t)))}}}catch(x){}},2000);
          }catch(x){}
          try{e.target.playVideo()}catch(x){}
        },
        onStateChange:function(e){
          var b=document.getElementById("maYtToggle");if(!b)return;
          var playing=(e.data===1);
          b.innerHTML=(playing?I.pause:I.play)+'<span>'+(playing?"وقّف":"شغّل")+'</span>';
        }
      }
    });
  });
  var spb=document.getElementById("maYtSpeed");
  if(spb)spb.onclick=function(){
    var SPEEDS=[1,1.25,1.5,1.75,2,2.5,3],cur=+(spb.getAttribute("data-s")||1);
    var i=SPEEDS.indexOf(cur);var nx=SPEEDS[(i+1)%SPEEDS.length];
    spb.setAttribute("data-s",nx);spb.textContent=nx+'×';
    try{ytP.setPlaybackRate(nx)}catch(e){}
  };
  var tg=document.getElementById("maYtToggle");
  if(tg)tg.onclick=function(){
    try{
      if(!ytP)return;
      var st=ytP.getPlayerState();
      if(st===1){ytP.pauseVideo();}else{ytP.playVideo();}
    }catch(e){}
  };
}

function emptyBlock(c,what,msg){
  var body=msg||"هنكتبه من ملف المحاضرة نفسه — أول ما الفيديو والمحتوى يخلصوا هتلاقيه هنا.";
  return '<div class="maempty"><img class="'+(c.photo?'plogo':'')+'" src="'+esc(c.logo)+'" alt=""><b>'+esc(what)+(msg?'':' بيتجهز')+'</b><p>'+esc(body)+'</p></div>';
}

/* ---------- math rendering (KaTeX, bundled locally) ---------- */
var KXP=null;
function renderMath(el){
  if(!el||!el.textContent||el.textContent.indexOf("$")<0)return;
  if(!KXP)KXP=new Promise(function(res,rej){
    if(window.renderMathInElement&&window.katex&&window.katex.render)return res();
    var c=document.createElement("link");c.rel="stylesheet";c.href="assets/katex/katex.min.css";document.head.appendChild(c);
    var a=document.createElement("script");a.src="assets/katex/katex.min.js";
    a.onload=function(){var b=document.createElement("script");b.src="assets/katex/auto-render.min.js";
      b.onload=res;b.onerror=rej;document.head.appendChild(b)};
    a.onerror=rej;document.head.appendChild(a);
  });
  KXP.then(function(){
    try{
      window.renderMathInElement(el,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false});
      el.querySelectorAll(".katex").forEach(function(k){if(!k.closest(".katex-display")){k.setAttribute("dir","ltr");k.style.unicodeBidi="isolate"}});
    }catch(e){}
  }).catch(function(){});
}

var EXSHUF={};
function balancedExam(qs){
  var n=qs.length,per=Math.floor(n/4),rem=n%4,counts=[per,per,per,per];
  for(var k=0;k<rem;k++)counts[k]++;
  var targets=[];
  for(var k=0;k<4;k++)for(var j=0;j<counts[k];j++)targets.push(k);
  for(var i=targets.length-1;i>0;i--){var r=Math.floor(Math.random()*(i+1));var t=targets[i];targets[i]=targets[r];targets[r]=t;}
  return qs.map(function(q,i){
    var opts=(q.opts||[]).slice(),right=q.a||0,tgt=Math.min(targets[i],opts.length-1);
    if(opts.length>1){var tmp=opts[right];opts[right]=opts[tgt];opts[tgt]=tmp;}
    return {q:q,opts:opts,a:tgt};
  });
}
function paneHTML(c,l,i){
  var ct=l.content||{};
  if(i===0){
    var sh=ct.sharh||[];
    if(!sh.length)return emptyBlock(c,"الشرح");
    return sh.map(function(b){
      if(b.h)return '<h3 class="mh">'+esc(b.h)+'</h3>';
      if(b.f)return '<div class="mf">$$'+esc(b.f)+'$$</div>';
      if(b.note)return '<div class="mnote">'+esc(b.note)+'</div>';
      if(b.list)return '<ul class="mlist">'+b.list.map(function(it){return '<li>'+esc(it)+'</li>'}).join('')+'</ul>';
      return '<div class="blk">'
        +(b.en?'<div class="men">'+esc(b.en)+'</div>':'')
        +(b.ar?'<div class="mtr">'+esc(b.ar)+'</div>':'')
        +(b.why?'<div class="mwhy">'+b.why+'</div>':'')
        +'</div>';
    }).join("");
  }
  if(i===1){
    var w=ct.words||[];
    if(!w.length)return emptyBlock(c,"أهم الكلمات","السكشن ده مفيهوش كلمات إنجليزي جديدة — المصطلحات اللي محتاجها كلها مشروحة في تبويب الشرح والملخص.");
    return '<div class="mawords">'+w.map(function(x,k){
      return '<div class="maword">'
        +'<div class="mwtop"><button class="mwsay" data-say="'+esc(x.w)+'"'+(x.a?' data-a="'+esc(x.a)+'"':'')+' aria-label="اسمع النطق">'+I.play+'</button>'
        +'<b class="mwen">'+esc(x.w)+'</b></div>'
        +'<div class="mwar">'+esc(x.ar||"")+'</div>'
        +(x.pr?'<div class="mwpr">'+esc(x.pr)+'</div>':'')
        +'</div>';
    }).join('')+'</div>';
  }
  if(i===2){
    if(!ct.summary)return emptyBlock(c,"ملخص المحاضرة");
    return '<div class="macard">'+ct.summary+'</div>';
  }
  if(i===3){
    var p=ct.points||[];
    if(!p.length)return emptyBlock(c,"أهم النقاط");
    return '<ul class="mapoints">'+p.map(function(x,k){
      return '<li><span class="mk">'+ar(k+1)+'</span><span>'+x+'</span></li>';
    }).join("")+'</ul>';
  }
  if(i===4){
    var lw=ct.laws||[];
    if(!lw.length)return emptyBlock(c,"القوانين","القوانين والمعادلات بتتكتب هنا لكل محاضرة — المحاضرة دي لسه من غير قوانين.");
    return '<div class="malaws">'+lw.map(function(x,k){
      return '<div class="malaw">'
        +'<div class="mlawtop"><span class="mlk">'+ar(k+1)+'</span><b>'+esc(x.n||"قانون")+'</b></div>'
        +'<div class="mlf">$$'+esc(x.f)+'$$</div>'
        +(x.ar?'<div class="mlar">'+esc(x.ar)+'</div>':'')
        +'</div>';
    }).join('')+'</div>';
  }
  if(i===5){
    var f=ct.files||[];
    if(!f.length)return emptyBlock(c,"ملفات المحاضرة");
    return '<div class="mafiles">'+f.map(function(x){
      return '<a class="mafile" href="'+esc(x.url)+'" target="_blank" rel="noopener">'
        +'<span class="fic">'+I.file+'</span><span class="ft"><b>'+esc(x.name)+'</b><small>'+esc(x.note||"")+'</small></span></a>';
    }).join("")+'</div>';
  }
  // exam
  var ex=ct.exam||{qs:[]};
  if(!ex.qs||!ex.qs.length)return emptyBlock(c,"الاختبار");
  var ek=(ex.title||"")+"|"+ex.qs.length;
  if(!EXSHUF[ek])EXSHUF[ek]=balancedExam(ex.qs);
  var sq=EXSHUF[ek];
  var h=(ex.title?'<div class="masec" style="margin:0 2px 12px">'+esc(ex.title)+'</div>':'');
  h+=sq.map(function(it,qi){
    var q=it.q;
    return '<div class="maq" data-q="'+qi+'" data-a="'+it.a+'"><div class="qn">سؤال '+ar(qi+1)+'</div>'
      +'<div class="qt">'+esc(q.q)+'</div>'
      +(q.qAr?'<div class="qta">'+esc(q.qAr)+'</div>':'')
      +it.opts.map(function(o,oi){
        return '<button class="maopt" data-q="'+qi+'" data-o="'+oi+'"><span class="ol">'+String.fromCharCode(65+oi)+'</span>'
          +'<span class="ot">'+esc(o.t)+(o.tAr?'<span class="ota">'+esc(o.tAr)+'</span>':'')+'</span></button>';
      }).join("")
      +'<div class="mwhy">'+(q.why?esc(q.why):'')+'</div></div>';
  }).join("");
  return h;
}

/* ---------- exam + favorites wiring ---------- */
var mwAudio=null;
function speakWord(t,src){
  try{
    if(src){
      if(!mwAudio){mwAudio=new Audio();}
      mwAudio.pause();
      mwAudio.src=src.replace(/^/,'media/semi/');
      mwAudio.play();
      return;
    }
    if(!window.speechSynthesis)return;
    window.speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(String(t).replace(/\s*\(.*?\)/g,""));
    u.lang="en-US";u.rate=0.9;
    var vs=window.speechSynthesis.getVoices()||[];
    for(var i=0;i<vs.length;i++){if(/en[-_]US/i.test(vs[i].lang)&&/Google|Samantha|Microsoft|Natural/i.test(vs[i].name)){u.voice=vs[i];break}}
    window.speechSynthesis.speak(u);
  }catch(e){}
}

function wire(){
  document.querySelectorAll("[data-say]").forEach(function(b){
    b.onclick=function(e){e.stopPropagation();speakWord(b.getAttribute("data-say"),b.getAttribute("data-a"));};
  });
  document.querySelectorAll("[data-fav]").forEach(function(b){
    b.onclick=function(e){e.stopPropagation();
      var id=b.getAttribute("data-fav");
      if(FAV[id])delete FAV[id];else FAV[id]=1;
      lsSet("ma.fav",FAV);b.classList.toggle("on",!!FAV[id]);
    };
  });
  document.querySelectorAll("[data-favlec]").forEach(function(b){
    b.onclick=function(e){e.stopPropagation();
      var k=b.getAttribute("data-favlec");
      if(FAV[k])delete FAV[k];else FAV[k]=1;
      lsSet("ma.fav",FAV);
      document.querySelectorAll('[data-favlec="'+k+'"]').forEach(function(x){x.classList.toggle("on",!!FAV[k])});
    };
  });
  document.querySelectorAll("[data-menu]").forEach(function(b){
    b.onclick=function(e){e.stopPropagation();
      var id=b.getAttribute("data-menu"),c=courseById(id);
      openSheet([
        {icon:I.play,label:"افتح الكورس",run:function(){location.hash='#/c/'+id}},
        {icon:I.heart,label:FAV[id]?"شيلها من المفضلة":"ضيفها للمفضلة",run:function(){if(FAV[id])delete FAV[id];else FAV[id]=1;lsSet("ma.fav",FAV);coursesPage()}}
      ]);
    };
  });
  document.querySelectorAll("[data-menulec]").forEach(function(b){
    b.onclick=function(e){e.stopPropagation();
      var k=b.getAttribute("data-menulec"),parts=k.split(":"),cid=parts[0],ln=parts[1];
      var c=courseById(cid),l=null;
      if(c)c.lectures.forEach(function(x){if(String(x.n)===ln)l=x});
      if(!c||!l)return;
      openSheet([
        {icon:I.play,label:"افتح المحاضرة",run:function(){location.hash='#/c/'+cid+'/'+ln}},
        {icon:I.heart,label:FAV[k]?"شيلها من المفضلة":"ضيفها للمفضلة",run:function(){if(FAV[k])delete FAV[k];else FAV[k]=1;lsSet("ma.fav",FAV);coursePage(cid)}},
        {icon:I.check,label:isDone(c,l)?"شيل علامة الإنجاز":"علّمها خلصت",run:function(){if(DONE[k])delete DONE[k];else DONE[k]=1;lsSet("ma.done",DONE);coursePage(cid)}}
      ]);
    };
  });
  document.querySelectorAll(".maopt").forEach(function(b){
    b.onclick=function(){
      var q=b.closest(".maq");if(!q||q.classList.contains("done"))return;
      q.classList.add("done");
      var qi=q.getAttribute("data-q"),pick=+b.getAttribute("data-o");
      var hp=location.hash.split("/");
      var c=courseById(hp[2]||"semi");
      var ln=String(hp[3]||"").split("?")[0], l=null;
      if(c){c.lectures.forEach(function(x){if(String(x.n)===ln)l=x})}
      if(l&&l.content&&l.content.exam){
        var right=(q.getAttribute("data-a")!=null&&q.getAttribute("data-a")!=="")?+q.getAttribute("data-a"):l.content.exam.qs[+qi].a;
        q.querySelectorAll(".maopt").forEach(function(x){
          var oi=+x.getAttribute("data-o");
          if(oi===right)x.classList.add("right");
          else if(oi===pick)x.classList.add("wrong");
        });
      }
      // أي إجابة = المحاضرة اتخلصت
      if(c&&l){DONE[key(c,l)]=1;lsSet("ma.done",DONE)}
    };
  });
}

/* ---------- action sheet ---------- */
function closeSheet(){var s=document.querySelector(".masheet");if(s)s.remove()}
function openSheet(items){
  closeSheet();
  var h='<div class="masheet" onclick="if(event.target===this)this.remove()"><div class="box">';
  items.forEach(function(it,i){h+='<button data-i="'+i+'">'+it.icon+it.label+'</button>'});
  h+='<button class="cancel" data-i="-1">إلغاء</button></div></div>';
  document.body.insertAdjacentHTML("beforeend",h);
  var sh=document.querySelector(".masheet");
  sh.querySelectorAll("button").forEach(function(b){
    b.onclick=function(){var i=+b.getAttribute("data-i");sh.remove();if(i>=0&&items[i].run)items[i].run()};
  });
}

/* ---------- bottom player ---------- */
function renderPlayer(c,l){
  var old=document.querySelector(".maplayer");if(old)old.remove();
  var lec=l||c.lectures[0]||null;
  var h='<div class="maplayer">';
  if(lec){
    h+='<div class="pline"><i style="width:0%"></i></div><div class="pbody">'
      +'<div class="pthumb'+(c.photo?' plogo':'')+'"><img src="'+esc(c.logo)+'" alt=""></div>'
      +'<div class="ptxt"><b>'+esc(lec.t)+'</b><small>'+esc(c.name)+(lec.d?' · '+esc(lec.d):'')+'</small></div>'
      +'<button class="maico fav'+(isFav({id:key(c,lec)})?' on':'')+'" data-favlec="'+key(c,lec)+'" aria-label="مفضلة">'+I.heart+'</button>'
      +'<button class="pplay" aria-label="تشغيل">'+I.play+'</button>'
      +'</div>';
  }else{
    h+='<div class="pbody"><div class="pthumb'+(c.photo?' plogo':'')+'"><img src="'+esc(c.logo)+'" alt=""></div><div class="pempty">مفيش محاضرات لسه</div></div>';
  }
  h+='</div>';
  document.body.insertAdjacentHTML("beforeend",h);
  var bar=document.querySelector(".maplayer");
  var pl=bar.querySelector(".pplay");
  if(pl)pl.onclick=function(e){e.stopPropagation();location.hash='#/c/'+c.id+'/'+lec.n};
  bar.addEventListener("click",function(e){
    if(e.target.closest("[data-favlec]")||e.target.closest(".pplay"))return;
    if(lec)location.hash='#/c/'+c.id+'/'+lec.n;
  });
  wire();
}

/* ---------- favorites page ---------- */
function favPage(){
  document.body.classList.add("ma-mode");
  document.title="المفضلة";
  var rows=[];
  DATA.courses.forEach(function(c){
    if(FAV[c.id])rows.push({c:c,t:c.name,s:c.tag,fav:'data-fav="'+c.id+'"',hash:'#/c/'+c.id});
    c.lectures.forEach(function(l){
      if(FAV[key(c,l)])rows.push({c:c,t:l.t,s:c.name+' · '+l.d,fav:'data-favlec="'+key(c,l)+'"',hash:'#/c/'+c.id+'/'+l.n});
    });
  });
  var h='<div class="ma malight"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/\'">'+I.back+'</button>'
    +'</div><div class="mawrap">'
    +'<div class="masec">المفضلة <span>'+ar(rows.length)+'</span></div>';
  if(!rows.length){
    h+='<div class="maempty"><span class="mvbigheart">'+I.heart+'</span><b>مفيش حاجة في المفضلة</b><p>دوس على القلب في أي مادة أو محاضرة وهتلاقيها هنا على طول.</p></div>';
  }else{
    h+='<div class="malist">';
    rows.forEach(function(r){
      h+='<div class="marow" onclick="location.hash=\''+r.hash+'\'">'
        +'<div class="mathumb'+(r.c.photo?' plogo':'')+'"><img src="'+esc(r.c.logo)+'" alt=""></div>'
        +'<div class="marowtxt"><b>'+esc(r.t)+'</b><small>'+esc(r.s)+'</small></div>'
        +'<div class="marowacts"><button class="maico fav on" '+r.fav+' aria-label="شيلها من المفضلة">'+I.heart+'</button></div>'
        +'</div>';
    });
    h+='</div>';
  }
  h+='</div></div>';
  app.innerHTML=h;
  wire();
  document.querySelectorAll("[data-fav],[data-favlec]").forEach(function(b){
    b.addEventListener("click",function(e){e.stopPropagation();setTimeout(favPage,10)});
  });
}

/* ---------- expose ---------- */
window.MA={coursesPage:coursesPage,coursePage:coursePage,lecturePage:lecturePage,favPage:favPage,maPart:maPart,examPage:examPage,examsIndexPage:examsIndexPage};
})();
