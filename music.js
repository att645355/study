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
          {no:1,marks:15,v:{src:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__x2021_q1.mp4",dur:"٢:٣٦"},en:"Compute the power absorbed or supplied by each component of the circuit in Fig.?",ar:"احسب القدرة الممتصة أو المقدَّمة لكل عنصر في الدايرة.",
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
          {no:2,marks:15,v:{src:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__x2021_q2.mp4",dur:"٣:٣٧"},en:"",ar:"",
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
          {no:3,marks:15,v:{src:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__x2021_q3.mp4",dur:"٢:٤٦"},en:"",ar:"",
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
          {no:4,marks:15,v:{src:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__x2021_q4.mp4",dur:"٢:٤٢"},en:"",ar:"",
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
          t:"الأساسيات",
          d:"الوحدات والرموز والتفاضل — اللي المفروض تعرفه قبل المحاضرات",
          dur:"21:44",
          video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l0_basics.mp4",
          poster:"media/semi/l0-poster.jpg",
          ready:false,
          content:{sharh:[],summary:"",points:[],files:[],exam:{title:"",qs:[]}}
        },
        {
          n:1,
          t:"المفاهيم الأساسية",
          d:"المفاهيم الأساسية · ملف المحاضرة",
          dur:"86:19",
          pages:19,
          video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l1.mp4",
          poster:"media/semi/l1-poster.jpg",
          ready:false,
          content:{"sharh": [{"h": "1.1 الوحدات — SI Units"}, {"note": "الشابتر ده بيأسس اللغة: الوحدات، والشحنة، والتيار، والجهد، والقدرة، والطاقة. كل حاجة بعده مبنية على الستة دول."}, {"list": ["الطول: متر (m) — الكتلة: كيلوجرام (kg) — الزمن: ثانية (s)", "الشحنة: كولوم (C) — التيار: أمبير (A) — الجهد: فولت (V)", "القدرة: واط (W) — الطاقة: جول (J)"]}, {"h": "1.2 الشحنة والتيار — Charge and Current"}, {"en": "Electric current is the time rate of change of charge, measured in amperes.", "ar": "التيار الكهربي هو معدل تغير الشحنة مع الزمن، ووحدته الأمبير.", "why": "<b>i = dq/dt</b> — أمبير = كولوم في الثانية. التيار ليه اتجاه، والاتجاه الاصطلاحي من الموجب للسالب (عكس حركة الإلكترونات)."}, {"f": "i=\\frac{dq}{dt} \\qquad q=\\int i\\,dt"}, {"h": "1.3 الجهد — Voltage"}, {"en": "Voltage (or potential difference) is the energy required to move a unit charge through an element, measured in volts.", "ar": "الجهد هو الطاقة اللازمة لتحريك وحدة شحنة خلال عنصر، ووحدته الفولت.", "why": "<b>v = dw/dq</b> — فولت = جول على كولوم. الجهد فرق بين نقطتين، فبيتقاس بين طرفين."}, {"h": "1.4 القدرة والطاقة — Power and Energy"}, {"f": "p=\\frac{dw}{dt}=vi \\qquad w=\\int p\\,dt"}, {"note": "القدرة = معدل نقل الطاقة، ووحدتها الواط. لو التيار داخل من الطرف الموجب للعنصر يبقى العنصر بيستهلك قدرة (إشارة موجبة)، ولو خارج من الموجب يبقى بيدّي قدرة."}, {"h": "1.5 عناصر الدايرة — Circuit Elements"}, {"list": ["عنصر نشط (active): مصدر جهد أو مصدر تيار — بيقدّر يوصّل طاقة للدايرة.", "عنصر خامل (passive): مقاومة، مكثف، ملف — بيستقبل طاقة أو يخزنها.", "مصدر مستقل (independent): قيمته متعتمدش على الدايرة.", "مصدر تابع (dependent): قيمته بتعتمد على جهد أو تيار في مكان تاني."]}, {"h": "1.6 المقاومة وقانون أوم — Resistance"}, {"f": "v=iR \\qquad G=\\frac{1}{R}"}, {"note": "المقاومة بالأوم (Ω)، والمواصلة (conductance) بالسيمنز (S). المقاومة بتحدد العلاقة بين الجهد والتيار في العنصر."}], "words": [{"w": "charge", "ar": "شحنة", "pr": "تشارج"}, {"w": "current", "ar": "تيار", "pr": "كيرنت"}, {"w": "voltage", "ar": "جهد", "pr": "فولتيدج"}, {"w": "power", "ar": "قدرة", "pr": "باوَر"}, {"w": "energy", "ar": "طاقة", "pr": "إنيرجي"}, {"w": "resistance", "ar": "مقاومة", "pr": "ريزيستنس"}, {"w": "circuit element", "ar": "عنصر الدايرة", "pr": "سيركِت إليمِنت"}, {"w": "active element", "ar": "عنصر نشط", "pr": "أكتيف إليمِنت"}, {"w": "passive element", "ar": "عنصر خامل", "pr": "باسيف إليمِنت"}, {"w": "independent source", "ar": "مصدر مستقل", "pr": "إنديبندنت سورس"}, {"w": "dependent source", "ar": "مصدر تابع", "pr": "ديبندنت سورس"}, {"w": "siemens", "ar": "سيمنز (وحدة المواصلة)", "pr": "سيمِنز"}, {"w": "conventional direction", "ar": "الاتجاه الاصطلاحي", "pr": "كونفنشِنال دايركشِن"}], "summary": "<p><b>الشابتر ده بيأسس كل اللي بعده:</b> الشحنة (كولوم) والتيار (أمبير) والجهد (فولت) والقدرة (واط) والطاقة (جول).</p><p><b>التيار</b> = معدل تغير الشحنة مع الزمن (i = dq/dt)، واتجاهه الاصطلاحي عكس حركة الإلكترونات.</p><p><b>الجهد</b> = الطاقة لكل وحدة شحنة (v = dw/dq)، وهو دايمًا فرق بين نقطتين.</p><p><b>القدرة</b> = v·i، والإشارة بتقولك العنصر بيستهلك ولا بيدّي طاقة. العناصر نوعين: نشطة (مصادر) وخاملة (مقاومة ومكثف وملف).</p>", "points": ["التيار: i = dq/dt، ووحدته الأمبير (A) = كولوم/ثانية.", "الشحنة: q = ∫i dt، ووحدتها الكولوم (C).", "الجهد: v = dw/dq، ووحدته الفولت (V) = جول/كولوم.", "القدرة: p = dw/dt = vi، ووحدتها الواط (W).", "الطاقة: w = ∫p dt، ووحدتها الجول (J).", "الاتجاه الاصطلاحي للتيار من الموجب للسالب، عكس حركة الإلكترونات.", "لو التيار داخل من الطرف الموجب للعنصر: العنصر بيستهلك قدرة (p موجبة).", "لو التيار خارج من الطرف الموجب: العنصر بيدّي قدرة (p سالبة).", "عنصر نشط = مصدر جهد أو تيار. عنصر خامل = مقاومة.", "المصدر المستقل قيمته متعتمدش على الدايرة، والتابع بيعتمد على جهد أو تيار فيها.", "قانون أوم: v = iR، والمقاومة بالأوم (Ω).", "المواصلة: G = 1/R، ووحدتها السيمنز (S).", "مصدر الجهد المثالي: جهده ثابت مهما كان التيار. مصدر التيار المثالي: تياره ثابت مهما كان الجهد.", "وحدات SI الأساسية: متر، كيلوجرام، ثانية، أمبير، كلفن، مول، كانديلا."], "laws": [{"n": "Current", "f": "i=\\frac{dq}{dt}", "ar": "التيار = معدل تغير الشحنة"}, {"n": "Charge", "f": "q=\\int i\\,dt", "ar": "الشحنة = تكامل التيار"}, {"n": "Voltage", "f": "v=\\frac{dw}{dq}", "ar": "الجهد = الطاقة لكل وحدة شحنة"}, {"n": "Power", "f": "p=vi", "ar": "القدرة = الجهد × التيار"}, {"n": "Energy", "f": "w=\\int p\\,dt", "ar": "الطاقة = تكامل القدرة"}, {"n": "Ohm's law", "f": "v=iR", "ar": "قانون أوم"}, {"n": "Conductance", "f": "G=\\frac{1}{R}", "ar": "المواصلة = مقلوب المقاومة"}], "exam": {"title": "اختبار المفاهيم الأساسية", "qs": [{"q": "Electric current is defined as:", "qAr": "التيار الكهربي بيتعرف إزاي؟", "opts": [{"t": "the energy per charge"}, {"t": "the rate of change of charge"}, {"t": "the resistance times voltage"}, {"t": "the power per second"}], "a": 1, "why": "i = dq/dt، أي معدل تغير الشحنة."}, {"q": "The unit of charge is the:", "qAr": "وحدة الشحنة إيه؟", "opts": [{"t": "coulomb (C)"}, {"t": "ampere (A)"}, {"t": "volt (V)"}, {"t": "joule (J)"}], "a": 0, "why": "الشحنة بالكولوم، والتيار بالأمبير."}, {"q": "Voltage is:", "qAr": "الجهد إيه؟", "opts": [{"t": "power per charge"}, {"t": "charge per second"}, {"t": "energy per unit charge"}, {"t": "resistance per ampere"}], "a": 2, "why": "v = dw/dq، طاقة لكل وحدة شحنة."}, {"q": "The unit of power is the:", "qAr": "وحدة القدرة؟", "opts": [{"t": "volt (V)"}, {"t": "joule (J)"}, {"t": "watt (W)"}, {"t": "coulomb (C)"}], "a": 2, "why": "القدرة بالواط = جول/ثانية."}, {"q": "Power is given by:", "qAr": "القدرة بتساوي إيه؟", "opts": [{"t": "p = v + i"}, {"t": "p = v/i"}, {"t": "p = i/v"}, {"t": "p = vi"}], "a": 3, "why": "p = v·i، وبتساوي i²R أو v²/R في المقاومة."}, {"q": "The conventional current direction is:", "qAr": "الاتجاه الاصطلاحي للتيار؟", "opts": [{"t": "from negative to positive"}, {"t": "from positive to negative"}, {"t": "the same as electron flow"}, {"t": "random"}], "a": 1, "why": "الاصطلاحي من الموجب للسالب، عكس حركة الإلكترونات."}, {"q": "An element is passive if it:", "qAr": "العنصر الخامل بيعمل إيه؟", "opts": [{"t": "receives or stores energy"}, {"t": "supplies energy"}, {"t": "has a fixed voltage"}, {"t": "has no resistance"}], "a": 0, "why": "الخامل (مقاومة/مكثف/ملف) بيستقبل أو يخزن طاقة، والنشط بيوصّلها."}, {"q": "A dependent source:", "qAr": "المصدر التابع؟", "opts": [{"t": "has a fixed value"}, {"t": "is controlled by a voltage or current in the circuit"}, {"t": "cannot supply power"}, {"t": "is always a voltage source"}], "a": 1, "why": "قيمته بتعتمد على متغير في الدايرة."}, {"q": "If current enters the positive terminal of an element, the element:", "qAr": "لو التيار داخل من الطرف الموجب، العنصر بيعمل إيه؟", "opts": [{"t": "has infinite power"}, {"t": "supplies power"}, {"t": "has zero power"}, {"t": "absorbs power"}], "a": 3, "why": "داخل من الموجب = بيستهلك قدرة (p موجبة)."}, {"q": "One ampere equals:", "qAr": "الأمبير بيساوي إيه؟", "opts": [{"t": "one coulomb per second"}, {"t": "one joule per second"}, {"t": "one volt per second"}, {"t": "one watt per second"}], "a": 0, "why": "A = C/s، والجول/ثانية هو الواط."}, {"q": "Conductance is measured in:", "qAr": "المواصلة بتتقاس بإيه؟", "opts": [{"t": "henry (H)"}, {"t": "ohm (Ω)"}, {"t": "farad (F)"}, {"t": "siemens (S)"}], "a": 3, "why": "G = 1/R، ووحدتها السيمنز."}, {"q": "Energy is the:", "qAr": "الطاقة إيه؟", "opts": [{"t": "product of voltage and charge only"}, {"t": "derivative of power"}, {"t": "integral of power over time"}, {"t": "current squared"}], "a": 2, "why": "w = ∫p dt، والطاقة بالجول."}]}}
        },
        {
          n:2,
          t:"القوانين الأساسية",
          d:"قانون أوم وكيرشوف والتوالي والتوازي · ملف المحاضرة",
          dur:"90:37",
          pages:37,
          video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l2.mp4",
          poster:"media/semi/l2-poster.jpg?v=2",
          ready:true,
          content:{"sharh": [{"h": "2.1 قانون أوم — Ohm's Law"}, {"en": "Ohm's law states that the voltage v across a resistor is directly proportional to the current i flowing through the resistor.", "ar": "قانون أوم: الجهد على المقاومة بيتناسب طرديًا مع التيار اللي بيمر فيها، وثابت التناسب هو المقاومة.", "why": "<b>v = i R</b> — الوحدة: فولت (V)، أمبير (A)، أوم (Ω). لو عكسنا: i = v/R و R = v/i."}, {"f": "v = iR \\qquad p = vi = i^{2}R = \\frac{v^{2}}{R}"}, {"note": "القدرة p بوحدة الواط (W). المقاومة بتحوّل الطاقة الكهربية لحرارة، فالقدرة دايمًا موجبة."}, {"h": "2.2 العُقد والفروع والحلقات — Nodes, Branches, Loops"}, {"list": ["الفرع (branch): عنصر واحد أو مجموعة عناصر على التوالي بين عقدتين.", "العقدة (node): نقطة بتلتقي فيها تلات فروع أو أكتر.", "الحلقة (loop): أي مسار مقفول في الدايرة.", "الحلقة المستقلة (independent loop): حلقة مش داخلة جوه حلقة تانية."]}, {"h": "2.3 كيرشوف للتيار — KCL"}, {"en": "Kirchhoff's current law states that the algebraic sum of currents entering a node is zero.", "ar": "مجموع التيارات الداخلة لعقدة = مجموع التيارات الخارجة منها.", "why": "<b>Σ i(in) = Σ i(out)</b> — أساس تحليل العُقد (Nodal Analysis) في الشابتر اللي بعده."}, {"h": "2.4 كيرشوف للجهد — KVL"}, {"en": "Kirchhoff's voltage law states that the algebraic sum of all voltages around a closed path (or loop) is zero.", "ar": "مجموع الجهود حول أي مسار مقفول = صفر، بالإشارات.", "why": "<b>Σ v = 0</b> — أساس تحليل الشبكة (Mesh Analysis)."}, {"h": "2.5 التوالي والتوازي — Series and Parallel"}, {"f": "R_{eq}=R_1+R_2+\\dots \\qquad \\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\dots"}, {"note": "على التوالي: نفس التيار، والجهود بتتجمع. على التوازي: نفس الجهد، والتيارات بتتجمع. المقاومتين على التوازي: R = R1R2/(R1+R2)."}, {"h": "2.6 تقسيم الجهد والتيار — Voltage and Current Division"}, {"f": "v_1=\\frac{R_1}{R_1+R_2}v \\qquad i_1=\\frac{R_2}{R_1+R_2}i"}, {"note": "في تقسيم التيار: التيار بيمر أكتر في المقاومة الأصغر، وعشان كده البسط بيبقى مقاومة الفرع التاني."}], "words": [{"w": "resistor", "ar": "مقاومة", "pr": "ريزيستور"}, {"w": "resistance", "ar": "المقاومة (القيمة)", "pr": "ريزيستنس"}, {"w": "conductance", "ar": "المواصلة (مقلوب المقاومة)", "pr": "كونداكتنس"}, {"w": "node", "ar": "عقدة", "pr": "نود"}, {"w": "branch", "ar": "فرع", "pr": "برانش"}, {"w": "loop", "ar": "حلقة", "pr": "لووب"}, {"w": "series", "ar": "توالي", "pr": "سيريز"}, {"w": "parallel", "ar": "توازي", "pr": "باراليل"}, {"w": "voltage division", "ar": "تقسيم الجهد", "pr": "فولتيدج ديفيجن"}, {"w": "current division", "ar": "تقسيم التيار", "pr": "كيرنت ديفيجن"}, {"w": "power", "ar": "القدرة", "pr": "باوَر"}, {"w": "short circuit", "ar": "قصر", "pr": "شورت سيركِت"}, {"w": "open circuit", "ar": "دايرة مفتوحة", "pr": "أوبن سيركِت"}], "summary": "<p><b>الشابتر ده كله قاعدتين:</b> قانون أوم (v = iR) وقوانين كيرشوف (KCL و KVL). أي مسألة في الدواير بتتحل بواحد منهم أو بالاتنين.</p><p><b>KCL</b> بيتكلم عن التيارات عند عقدة، و<b>KVL</b> بيتكلم عن الجهود حول حلقة. الأول أساس تحليل العُقد، والتاني أساس تحليل الشبكة.</p><p><b>التبسيط:</b> توالي (R بتتجمع) وتوازي (1/R بتتجمع)، وبعدهم تقسيم الجهد والتيار، وأخيرًا تحويل دلتا–واي لما التبسيط المباشر مينفعش.</p><p><b>القدرة:</b> p = vi = i²R = v²/R، ودايمًا موجبة في المقاومة لأنها بتتحول حرارة.</p>", "points": ["قانون أوم: v = iR، وi = v/R، وR = v/i.", "وحدة المقاومة: أوم (Ω)، ووحدة المواصلة: سيمنز (S)، وG = 1/R.", "القدرة في مقاومة: p = vi = i²R = v²/R (واط).", "KCL: مجموع التيارات الداخلة لعقدة = مجموع التيارات الخارجة (Σi = 0 بالإشارات).", "KVL: مجموع الجهود حول أي مسار مقفول = صفر (Σv = 0 بالإشارات).", "الفرع = عنصر واحد بين عقدتين. العقدة = التقاء 3 فروع أو أكتر. الحلقة = مسار مقفول.", "على التوالي: نفس التيار، وR_eq = R1 + R2 + …", "على التوازي: نفس الجهد، و1/R_eq = 1/R1 + 1/R2 + …، ولمقاومتين R = R1R2/(R1+R2).", "المواصلة على التوازي بتتجمع: G_eq = G1 + G2 + …", "تقسيم الجهد: v1 = v · R1/(R1+R2).", "تقسيم التيار: i1 = i · R2/(R1+R2) — التيار الأكبر في المقاومة الأصغر.", "المصدر المثالي للجهد: جهده ثابت والتيار اللي عليه بيتحدد بالدايرة. المصدر المثالي للتيار: تياره ثابت والجهد بيتحدد بالدايرة.", "قصر (short): جهد صفر. دايرة مفتوحة (open): تيار صفر."], "laws": [{"n": "Ohm's Law", "f": "v = iR", "ar": "الجهد = التيار × المقاومة"}, {"n": "Power", "f": "p = vi = i^{2}R = \\frac{v^{2}}{R}", "ar": "القدرة في مقاومة"}, {"n": "KCL", "f": "\\sum i = 0", "ar": "مجموع التيارات عند عقدة = صفر"}, {"n": "KVL", "f": "\\sum v = 0", "ar": "مجموع الجهود حول حلقة = صفر"}, {"n": "Series resistance", "f": "R_{eq}=R_1+R_2+\\dots", "ar": "المقاومات على التوالي"}, {"n": "Parallel resistance", "f": "\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\dots", "ar": "المقاومات على التوازي"}, {"n": "Two parallel resistors", "f": "R=\\frac{R_1R_2}{R_1+R_2}", "ar": "مقاومتين على التوازي"}, {"n": "Voltage division", "f": "v_1=\\frac{R_1}{R_1+R_2}v", "ar": "تقسيم الجهد"}, {"n": "Current division", "f": "i_1=\\frac{R_2}{R_1+R_2}i", "ar": "تقسيم التيار"}, {"n": "Delta to Wye", "f": "R_a=\\frac{R_1R_2}{R_1+R_2+R_3}", "ar": "تحويل دلتا لنجمة"}, {"n": "Wye to Delta", "f": "R_1=\\frac{R_bR_c+R_cR_a+R_aR_b}{R_a}", "ar": "تحويل نجمة لدلتا"}], "exam": {"title": "اختبار القوانين الأساسية", "qs": [{"q": "Ohm's law is written as:", "qAr": "قانون أوم بيتكتب إزاي؟", "opts": [{"t": "v = i/R"}, {"t": "v = iR"}, {"t": "v = R/i"}, {"t": "v = i²R"}], "a": 1, "why": "v = iR، وثابت التناسب هو المقاومة R."}, {"q": "The unit of resistance is the:", "qAr": "وحدة المقاومة إيه؟", "opts": [{"t": "watt (W)"}, {"t": "siemens (S)"}, {"t": "ohm (Ω)"}, {"t": "volt (V)"}], "a": 2, "why": "المقاومة بالأوم، والمواصلة (1/R) بالسيمنز."}, {"q": "The power dissipated in a resistor is:", "qAr": "القدرة المتبددة في المقاومة؟", "opts": [{"t": "p = iR"}, {"t": "p = i²R"}, {"t": "p = R²/i"}, {"t": "p = i/R"}], "a": 1, "why": "p = vi = i²R = v²/R، ودايمًا موجبة."}, {"q": "KCL states that the algebraic sum of currents at a node is:", "qAr": "كيرشوف للتيار بيقول إيه عن مجموع التيارات عند عقدة؟", "opts": [{"t": "infinite"}, {"t": "equal to the voltage"}, {"t": "zero"}, {"t": "equal to the power"}], "a": 2, "why": "Σi = 0 بالإشارات: الداخل = الخارج."}, {"q": "KVL applies around a:", "qAr": "كيرشوف للجهد بيتطبق حول إيه؟", "opts": [{"t": "single node"}, {"t": "closed loop"}, {"t": "open circuit"}, {"t": "resistor only"}], "a": 1, "why": "Σv = 0 حول أي مسار مقفول."}, {"q": "Resistors in series:", "qAr": "المقاومات على التوالي؟", "opts": [{"t": "add directly: R_eq = R1 + R2"}, {"t": "add as reciprocals"}, {"t": "multiply"}, {"t": "divide"}], "a": 0, "why": "نفس التيار، فالمقاومات بتتجمع مباشرة."}, {"q": "Two resistors in parallel give:", "qAr": "مقاومتين على التوازي بيدوا؟", "opts": [{"t": "R1R2"}, {"t": "R1+R2"}, {"t": "R1−R2"}, {"t": "R1R2/(R1+R2)"}], "a": 3, "why": "1/Req = 1/R1 + 1/R2 ومنها R1R2/(R1+R2)."}, {"q": "In a voltage divider with R1 and R2 in series, v1 equals:", "qAr": "في تقسيم الجهد، v1 بتساوي؟", "opts": [{"t": "v·R1/(R1+R2)"}, {"t": "v·R2/(R1+R2)"}, {"t": "v·(R1+R2)"}, {"t": "v/R1"}], "a": 0, "why": "الجهد بينقسم بنسبة المقاومة نفسها."}, {"q": "In a current divider with R1 and R2 in parallel, i1 equals:", "qAr": "في تقسيم التيار، i1 بتساوي؟", "opts": [{"t": "i/R2"}, {"t": "i·R1/(R1+R2)"}, {"t": "i·(R1+R2)"}, {"t": "i·R2/(R1+R2)"}], "a": 3, "why": "التيار الأكبر بيمر في المقاومة الأصغر، فالبسط مقاومة الفرع التاني."}, {"q": "A branch is:", "qAr": "الفرع إيه؟", "opts": [{"t": "the whole circuit"}, {"t": "any closed path"}, {"t": "a point where three elements meet"}, {"t": "a single element between two nodes"}], "a": 3, "why": "الفرع عنصر واحد بين عقدتين."}, {"q": "Conductances in parallel:", "qAr": "المواصلات على التوازي؟", "opts": [{"t": "add directly: G_eq = G1 + G2"}, {"t": "add as reciprocals"}, {"t": "multiply"}, {"t": "subtract"}], "a": 0, "why": "G = 1/R، والمواصلة على التوازي بتتجمع زي المقاومة على التوالي."}]}}
        },
        {
          n:3,
          t:"طرق التحليل",
          d:"تحليل العُقد والسوبرنود وتطبيقات الترانزستور · ملف المحاضرة (٦ أجزاء)",
          dur:"",
          pages:30,
          parts:[
            {name:"Part 1 · المقدمة", dur:"4:58", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l3_p01.mp4"},
            {name:"Part 2", dur:"17:45", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l3_p02.mp4"},
            {name:"Part 3", dur:"9:17", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l3_p03.mp4"},
            {name:"Part 4 · لسه ماجاش", dur:"", video:"", ph:true},
            {name:"Part 5", dur:"9:53", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l3_p05.mp4"},
            {name:"Part 6", dur:"2:50", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l3_p06.mp4"}
          ],
          video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l3_p01.mp4",
          poster:"media/semi/l3-poster.jpg?v=2",
          ready:true,
          content:{"sharh": [{"h": "المحاضرة دي عن إيه"}, {"note": "المحاضرة كلها أداة واحدة: تحليل العُقد (Nodal Analysis) — بنحل أي دايرة بجهود العُقد بدل ما نلف على كل التيارات. وبعدين الحالات اللي فيها مصدر جهد بين عُقدتين (السوبرنود)، وفي الآخر تطبيق حقيقي على دايرة ترانزستور وخريطة الامتحان."}, {"h": "١. الفكرة — جهود العُقد هي المتغيرات"}, {"en": "Nodal analysis provides a general procedure for analyzing circuits using node voltages as the circuit variables.", "ar": "تحليل العُقد بيحل الدايرة بجهود العُقد: كل عُقدة ليها جهد، ولما تعرفهم تقدر تجيب أي تيار أو قدرة.", "why": "الأساس بتاعه KCL: مجموع التيارات الخارجة من أي عُقدة = صفر. وأي تيار بين عُقدتين = فرق الجهد بينهم ÷ المقاومة (قانون أوم)."}, {"h": "٢. الخطوات التلاتة (زي ما اتقالت على السبورة)"}, {"list": ["اختار عُقدة مرجعية (reference) = صفر فولت، والباقي سمّيهم v_1 … v_(n−1).", "اكتب KCL عند كل عُقدة + قانون أوم لكل تيار.", "حل المعادلات اللي طلعت."]}, {"f": "\\sum_{k}\\frac{v_i-v_k}{R_{ik}}=0"}, {"note": "عدد المعادلات = عدد العُقد − ١. وعشان كده بنختار العُقدة اللي عليها أكبر عدد مصادر كمرجعية، فنقلل عدد المعادلات."}, {"h": "٣. مثال محلول (3.1)"}, {"note": "دايرة فيها مصدرين وعُقدتين، طلعت معادلتين وحليناهم: v_1 = 13.333 V و v_2 = 20 V. اتحلت بطريقتين: الحذف (elimination) والمحددات (Cramer). وبعد ما جبنا الجهود، التيارات طلعت من فروق الجهود على المقاومات — وإشارة سالبة معناها إن اتجاه التيار عكس اللي افترضناه."}, {"f": "v_1=\\frac{\\Delta_1}{\\Delta},\\qquad v_2=\\frac{\\Delta_2}{\\Delta}"}, {"h": "٤. عُقد مع مصدر جهد — الحالة الأولى"}, {"note": "لو مصدر الجهد متوصل بين عُقدة والمرجعية، جهد العُقدة التانية معروف على طول (زي 2.5 V مثلاً)، فمش بنكتب معادلة ليها — بنستخدمها جاهزة."}, {"h": "٥. الحالة التانية: السوبرنود"}, {"en": "A supernode is formed by enclosing a voltage source connected between two nonreference nodes and any elements in parallel with it.", "ar": "لو مصدر الجهد بين عُقدتين مش مرجعيتين، بنحوط المصدر (وأي حاجة على توازي معاه) في «سوبرنود»، وبنكتب معادلة KCL واحدة للسوبرنود كله.", "why": "لأننا مش عارفين التيار اللي بيمر في المصدر، فمينفعش نكتب KCL عند العُقدة لوحدها. بنحتاج كمان معادلة القيد اللي بتربط الجهود: v_1 − v_2 = V_s."}, {"f": "v_1-v_2=V_s"}, {"note": "في المثال (3.3) طلع v_1 = −7.333 V. ولاحظ الملاحظة المهمة: المقاومة اللي على توازي مع المصدر مش بتأثر على النتيجة، لأن المصدر هو اللي بيحدد فرق الجهد بين طرفيها."}, {"h": "٦. نصايح الحل"}, {"list": ["ارسم الدايرة وحدد العُقدة المرجعية الأول.", "لو فيه مصدر جهد بين عقدتين → سوبرنود + معادلة قيد، ومتكتبش KCL عند العُقدتين لوحدهم.", "لو المصدر متوصل بالمرجعية → جهد العُقدة التانية معروف.", "حل المعادلات، وبعدين طلّع التيارات من فروق الجهود."]}, {"h": "٧. التطبيق — دايرة ترانزستور (3.9)"}, {"note": "أول تطبيق حقيقي للنودز في المحاضرة: دايرة ترانزستور. الترانزستور في الوضع النشط (active mode) طرفه B-E عند 0.7 فولت، وتيار الـ collector = β × تيار الـ base. بنحل حلقة الدخل وحلقة الخرج بـ KVL، أو نستبدل الترانزستور بمكافئه ونستخدم النودز."}, {"f": "V_{BE}=0.7\\ \\text{V},\\qquad I_C=\\beta I_B"}, {"note": "في المثال: التغذية 4 V، ومقاومة القاعدة 20 kΩ، و β = 50 → I_B = (4 − 0.7)/20k = 165 µA، وبعدها I_C = 50 × 165µ = 8.25 mA، والخرج v_o = 6 − 100 × I_C = 5.175 V."}, {"f": "I_B=\\frac{V-V_{BE}}{R_B}"}, {"h": "٨. خريطة الامتحان (آخر جزء في المحاضرة)"}, {"list": ["مطلوب: ٣.١ · ٣.٢ · ٣.٣ · ٣.٩ · ٣.١٠", "ملغي: ٣.٤ · ٣.٥ · ٣.٦ · ٣.٧ · ٣.٨", "الملغي اتقال اسمه وبس — يعني مش داخل في الامتحان."]}, {"note": "الملغي هو: تحليل الشبكات (Mesh)، والشبكة العظمى، والمقارنة بين النودز والميش، والحل بالنظر، وPSpice. كل ده مش مطلوب — والمطلوب هو النودز والسوبرنود والتطبيقات."}], "words": [{"w": "nodal analysis", "ar": "تحليل العُقد", "pr": "نودال أناليسِس"}, {"w": "node", "ar": "عُقدة", "pr": "نود"}, {"w": "node voltage", "ar": "جهد العُقدة", "pr": "نود فولتيدج"}, {"w": "reference node", "ar": "العُقدة المرجعية (الأرضي)", "pr": "ريفَرنس نود"}, {"w": "Kirchhoff's current law (KCL)", "ar": "قانون كيرشوف للتيار", "pr": "كيرشوفز كيرنت لو"}, {"w": "Ohm's law", "ar": "قانون أوم", "pr": "أومز لو"}, {"w": "supernode", "ar": "العُقدة العظمى", "pr": "سوبرنود"}, {"w": "constraint equation", "ar": "معادلة القيد (الربط)", "pr": "كنستريل إكويشِن"}, {"w": "simultaneous equations", "ar": "معادلات آنية (مع بعضها)", "pr": "سيملتيكنيَس إكويشِنز"}, {"w": "elimination", "ar": "الحذف (طريقة حل)", "pr": "إليمينيشِن"}, {"w": "determinant", "ar": "المحدد (في المصفوفات)", "pr": "ديتِرمِنَنت"}, {"w": "transistor", "ar": "ترانزستور", "pr": "ترانزيستَر"}, {"w": "active mode", "ar": "الوضع النشط", "pr": "أكتيڤ مود"}, {"w": "base current", "ar": "تيار القاعدة", "pr": "بيس كيرنت"}, {"w": "collector current", "ar": "تيار المجمع", "pr": "كوليكتَر كيرنت"}, {"w": "beta (β)", "ar": "معامل تكبير الترانزستور", "pr": "بيتا"}, {"w": "KVL", "ar": "قانون كيرشوف للجهد", "pr": "كيه ڤي إل"}, {"w": "loop", "ar": "حلقة", "pr": "لووب"}, {"w": "output voltage", "ar": "جهد الخرج", "pr": "آوتبوت فولتيدج"}], "summary": "<p><b>تحليل العُقد</b> بيستخدم جهود العُقد كمتغيرات، وأساسه KCL + قانون أوم.</p><p><b>الخطوات:</b> عُقدة مرجعية = صفر ← KCL عند كل عُقدة ← حل المعادلات. عدد المعادلات = عدد العُقد − ١.</p><p><b>مصدر جهد على المرجعية:</b> جهد العُقدة التانية معروف.</p><p><b>مصدر جهد بين عُقدتين:</b> سوبرنود — KCL للسوبرنود كله + معادلة القيد v_1 − v_2 = V_s.</p><p><b>التطبيق (3.9):</b> دايرة ترانزستور — V_BE = 0.7 V في الوضع النشط، I_C = β I_B، وبعدها KVL على حلقتي الدخل والخرج.</p><p><b>خريطة الامتحان:</b> مطلوب ٣.١ · ٣.٢ · ٣.٣ · ٣.٩ · ٣.١٠ — ملغي ٣.٤ لحد ٣.٨ (Mesh وPSpice والمقارنة).</p>", "points": ["تحليل العُقد = تطبيق KCL عند كل عُقدة غير مرجعية، بمتغيرات جهود العُقد.", "العُقدة المرجعية جهدها صفر، والباقي v_1 … v_(n−1).", "عدد معادلات النودز = عدد العُقد − ١.", "كل تيار خارج من عُقدة عبر مقاومة = (v_node − v_other)/R.", "بعد ما تجيب الجهود، أي تيار = فرق جهد ÷ مقاومة، وأي قدرة = v²/R أو i²R.", "إشارة التيار السالبة معناها إن اتجاهه عكس اللي افترضته.", "مصدر جهد متوصل بالمرجعية ← جهد العُقدة التانية معروف على طول.", "مصدر جهد بين عُقدتين غير مرجعيتين ← سوبرنود (المصدر وأي حاجة على توازي معاه).", "مع السوبرنود بنكتب معادلة KCL واحدة للسوبرنود + معادلة قيد v_1 − v_2 = V_s.", "المقاومة اللي على توازي مع مصدر الجهد مش بتأثر على فرق الجهد بين طرفيه.", "المحددات (Cramer) طريقة سريعة لحل معادلات النودز.", "اختيار العُقدة المرجعية على أكبر عدد مصادر بيقلل عدد المعادلات.", "الترانزستور في الوضع النشط: V_BE = 0.7 V.", "تيار المجمع = β × تيار القاعدة (I_C = β I_B).", "تيار القاعدة = (جهد التغذية − 0.7) ÷ مقاومة القاعدة.", "جهد الخرج بيتحسب بـ KVL على حلقة الخرج: v_o = V_CC − I_C R_C.", "خريطة الامتحان: مطلوب ٣.١، ٣.٢، ٣.٣، ٣.٩، ٣.١٠ — ملغي ٣.٤ إلى ٣.٨.", "Mesh والشبكة العظمى والمقارنة وPSpice ملغيين — اتقالوا بالاسم بس."], "laws": [{"n": "Nodal KCL", "f": "\\sum_{k}\\frac{v_i-v_k}{R_{ik}}=0", "ar": "KCL عند عُقدة بجهود العُقد"}, {"n": "Number of equations", "f": "n-1", "ar": "عدد معادلات النودز"}, {"n": "Supernode constraint", "f": "v_1-v_2=V_s", "ar": "معادلة القيد بين عُقدتي السوبرنود"}, {"n": "Current from voltages", "f": "i_{ij}=\\frac{v_i-v_j}{R_{ij}}", "ar": "التيار من فرق الجهود"}, {"n": "Cramer's rule", "f": "v_i=\\frac{\\Delta_i}{\\Delta}", "ar": "حل المعادلات بالمحددات"}, {"n": "Transistor active mode", "f": "V_{BE}=0.7\\ \\text{V}", "ar": "جهد القاعدة-المنبع في الوضع النشط"}, {"n": "Collector current", "f": "I_C=\\beta I_B", "ar": "تيار المجمع"}, {"n": "Base current", "f": "I_B=\\frac{V-V_{BE}}{R_B}", "ar": "تيار القاعدة"}, {"n": "Output loop KVL", "f": "v_o=V_{CC}-I_C R_C", "ar": "جهد الخرج من حلقة الخرج"}], "exam": {"title": "اختبار طرق التحليل", "qs": [{"q": "Nodal analysis is based on:", "qAr": "تحليل العُقد مبني على إيه؟", "opts": [{"t": "KVL"}, {"t": "KCL"}, {"t": "superposition"}, {"t": "Ohm's law only"}], "a": 1, "why": "بنكتب KCL عند كل عُقدة."}, {"q": "The number of nodal equations in a circuit with n nodes is:", "qAr": "عدد معادلات العُقد لو عندك n عُقدة؟", "opts": [{"t": "n"}, {"t": "n + 1"}, {"t": "2n"}, {"t": "n − 1"}], "a": 3, "why": "العُقدة المرجعية جهدها صفر فبتتشال."}, {"q": "The reference node voltage is:", "qAr": "جهد العُقدة المرجعية؟", "opts": [{"t": "0 V"}, {"t": "1 V"}, {"t": "equal to the source"}, {"t": "infinite"}], "a": 0, "why": "المرجعية = الأرضي = صفر."}, {"q": "The current leaving a node through a resistor is:", "qAr": "التيار الخارج من عُقدة عبر مقاومة؟", "opts": [{"t": "(v_node − v_other)/R"}, {"t": "(v_node + v_other)/R"}, {"t": "v_node · R"}, {"t": "R/(v_node − v_other)"}], "a": 0, "why": "فرق الجهد على المقاومة."}, {"q": "A supernode is used when:", "qAr": "السوبرنود بيتستخدم إمتى؟", "opts": [{"t": "a resistor connects two nodes"}, {"t": "there is no reference node"}, {"t": "a voltage source connects two nonreference nodes"}, {"t": "a current source is in parallel"}], "a": 2, "why": "مصدر جهد بين عُقدتين غير مرجعيتين."}, {"q": "With a supernode you must add:", "qAr": "مع السوبرنود لازم تضيف إيه؟", "opts": [{"t": "a KVL equation for every loop"}, {"t": "a second reference node"}, {"t": "nothing"}, {"t": "the constraint equation v_1 − v_2 = V_s"}], "a": 3, "why": "معادلة القيد بتربط جهود العُقدتين."}, {"q": "If a voltage source is connected between a node and the reference, that node voltage is:", "qAr": "لو مصدر جهد بين عُقدة والمرجعية؟", "opts": [{"t": "unknown"}, {"t": "zero"}, {"t": "equal to the source value"}, {"t": "infinite"}], "a": 2, "why": "معروف على طول، مش محتاج معادلة."}, {"q": "In the transistor circuit, the base-emitter voltage in the active mode is:", "qAr": "جهد القاعدة-المنبع في الوضع النشط؟", "opts": [{"t": "0 V"}, {"t": "0.7 V"}, {"t": "6 V"}, {"t": "β volts"}], "a": 1, "why": "V_BE = 0.7 V في الوضع النشط."}, {"q": "The collector current equals:", "qAr": "تيار المجمع بيساوي إيه؟", "opts": [{"t": "I_B / β"}, {"t": "β / I_B"}, {"t": "I_B + β"}, {"t": "β I_B"}], "a": 3, "why": "I_C = β I_B."}, {"q": "The base current is calculated as:", "qAr": "تيار القاعدة بيتحسب إزاي؟", "opts": [{"t": "(V − 0.7)/R_B"}, {"t": "V/R_C"}, {"t": "β V"}, {"t": "(V + 0.7)/R_B"}], "a": 0, "why": "حلقة الدخل: V − I_B R_B − 0.7 = 0."}, {"q": "A resistor in parallel with a voltage source inside a supernode:", "qAr": "مقاومة على توازي مع مصدر الجهد في السوبرنود؟", "opts": [{"t": "doubles the current"}, {"t": "does not change the voltage across the source"}, {"t": "must be removed"}, {"t": "changes the source voltage"}], "a": 1, "why": "المصدر هو اللي بيحدد فرق الجهد."}, {"q": "Which topics are cancelled (not in the exam)?", "qAr": "أنهي مواضيع ملغية؟", "opts": [{"t": "nodal analysis"}, {"t": "supernode"}, {"t": "mesh analysis, comparison and PSpice"}, {"t": "the transistor application"}], "a": 2, "why": "٣.٤ لحد ٣.٨ ملغيين حسب خريطة الامتحان."}]}}
        },        {
          n:4,
          t:"الأوب أمب",
          d:"المضخم التشغيلي: المثالي، العاكس، غير العاكس، التابع للجهد، جامع الإشارات، مكبر الفرق، مكبرات متتالية · ملف المحاضرة (٨ أجزاء)",
          dur:"82:46",
          pages:0,
          poster:"media/semi/l4-poster.jpg",
          parts:[
            {name:"Part 1 · ٥.١ مقدمة", dur:"4:19", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l4_p01.mp4"},
            {name:"Part 2 · ٥.٢ أطراف وموديل", dur:"12:14", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l4_p02.mp4"},
            {name:"Part 3 · ٥.٣ المكبر المثالي", dur:"11:36", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l4_p03.mp4"},
            {name:"Part 4 · ٥.٤ المكبر العكسي", dur:"13:08", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l4_p04.mp4"},
            {name:"Part 5 · ٥.٥ غير العكسي", dur:"11:44", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l4_p05.mp4"},
            {name:"Part 6 · ٥.٦ جامع الإشارات", dur:"8:38", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l4_p06.mp4"},
            {name:"Part 7 · ٥.٧ مكبر الفرق", dur:"10:14", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l4_p07.mp4"},
            {name:"Part 8 · ٥.٨ المكبرات المتتالية", dur:"10:53", video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l4_p08.mp4"}
          ],
          video:"https://github.com/att645355/study/releases/download/media-v5/assets__semi__l4_p01.mp4",
          ready:true,
content:{"sharh": [{"h": "المحاضرة دي عن إيه"}, {"note": "المحاضرة كلها عن الـ op amp: إيه هو، أطرافه، موديله، إمتى بيشبع، وبعدها الدواير اللي بتتبني بيه — المكبر العاكس وغير العاكس، التابع للجهد اللي بيحل مشكلة التحميل، جامع الإشارات، مكبر الفرق، وفي الآخر مكبرات متصلة ورا بعض. كل الأمثلة محلولة على السبورة في الأجزاء الثمانية."}, {"h": "١. الـ op amp إيه؟"}, {"en": "An operational amplifier is a voltage-controlled voltage source: a small differential input voltage controls a much larger output voltage.", "ar": "الـ op amp ببساطة مصدر جهد بيتحكم فيه بالجهد: بتديله جهد صغير على الدخل، بيطلعلك جهد أكبر بكتير على الخرج.", "why": "الخرج <b>بيتحكم فيه الدخل</b> مش العكس، واسمه operational لأنه بيستخدم في عمل عمليات (تكبير، جمع، طرح، مقارنة)."}, {"f": "v_{out}=A\\,v_{in}"}, {"note": "A هو معامل التكبير (gain): كام مرة الخرج أكبر من الدخل. عشان كده بنقدر نكبّر إشارة صغيرة زي إشارة ميكروفون أو سنسور."}, {"h": "٢. أطراف الـ op amp الخمسة"}, {"list": ["دخل عاكس (inverting input) — عليه علامة سالب.", "دخل غير عاكس (noninverting input) — عليه علامة موجب.", "خرج (output).", "تغذية موجبة +V_CC.", "تغذية سالبة −V_CC."]}, {"note": "اللي بيهمنا في التحليل هما الدخلين والخرج. طرفي التغذية شغلهم إنهم بيحددوا أقصى جهد الخرج يقدر يوصله."}, {"h": "٣. موديل الـ op amp"}, {"en": "The op amp model is an input resistance R_i, a voltage-controlled voltage source A v_d, and an output resistance R_o.", "ar": "الموديل = مقاومة دخل R_i على الطرفين، ومصدر جهد متحكم فيه بجهد الفرق A v_d، ومقاومة خرج R_o.", "why": "v_d = v_1 − v_2 هو الفرق بين الطرفين. لو v_d موجب الخرج بيطلع موجب، ولو سالب الخرج بيطلع سالب."}, {"f": "v_o = A\\,(v_1-v_2)"}, {"h": "٤. الإشباع — الخرج مش مفتوح"}, {"note": "الخرج محصور بين −V_CC و +V_CC. لو التكبير طلب من الخرج أكتر من التغذية، الخرج بيقف عند التغذية وده اسمه <b>إشباع (saturation)</b>. في المحاضرة بنفترض دايمًا إن المكبر شغال في المنطقة الخطية إلا لو المسألة قالت غير كده."}, {"f": "-V_{CC}\\le v_o\\le V_{CC}"}, {"h": "٥. المكبر المثالي — القاعدتين"}, {"en": "An ideal op amp has infinite open-loop gain, infinite input resistance, and zero output resistance.", "ar": "المكبر المثالي: التكبير A ما لا نهاية، مقاومة الدخل R_i ما لا نهاية، ومقاومة الخرج R_o صفر.", "why": "من التلاتة دول بنطلع قاعدتين بس، وبيهم بنحل كل المسائل."}, {"list": ["<b>قاعدة التيار:</b> التيار الداخل للطرفين = صفر (i_1 = i_2 = 0) — لأن مقاومة الدخل ما لا نهاية.", "<b>قاعدة الجهد:</b> الجهد بين الطرفين = صفر (v_1 = v_2) — لأن التكبير ما لا نهاية ومعاه تغذية سالبة."]}, {"note": "اللي بيخلي v_1 = v_2 هي التغذية السالبة من الخرج للطرف العاكس. من غير تغذية سالبة المكبر بيشبع ومش بنقدر نستخدم القاعدتين."}, {"h": "٦. طريقة الحل (الوصفة)"}, {"list": ["اتأكد إن فيه تغذية سالبة، وافترض إن المكبر في المنطقة الخطية.", "اكتب قاعدة التيار وقاعدة الجهد على أطراف المكبر.", "لو محتاج، استخدم قسمة الجهد أو KCL عند طرف المكبر.", "طلّع نسبة الخرج للدخل v_o/v_i."]}, {"h": "٧. المكبر العاكس (Inverting Amplifier)"}, {"en": "In the inverting amplifier the input is applied through R_1 to the inverting terminal, R_f feeds back from the output to the same terminal, and the noninverting terminal is grounded.", "ar": "الدخل بيدخل على الطرف العاكس من خلال R_1، والتغذية R_f راجعة من الخرج لنفس الطرف، والطرف الموجب على الأرضي.", "why": "بما إن الطرف الموجب على الأرضي وv_1 = v_2، يبقى الطرف العاكس عند صفر فولت — وده اللي بنسميه <b>الأرضي الافتراضي</b>."}, {"f": "\\frac{v_o}{v_i}=-\\frac{R_f}{R_1}"}, {"list": ["التيار في R_1: i = (0 − v_i)/R_1 = −v_i/R_1.", "التيار نفسه بيمشي كله في R_f، لأن تيار الدخل صفر.", "فرق الجهد على R_f = i R_f، وبالتالي v_o = −(R_f/R_1) v_i."]}, {"note": "الإشارة سالبة معناها إن الخرج مقلوب. التكبير بيتحدد بنسبة المقاومتين بس، مش بالمكبر نفسه — ودي أهم فكرة في المحاضرة."}, {"h": "٨. مثال محلول"}, {"note": "R_f = 25 kΩ و R_1 = 10 kΩ → A_v = −25/10 = −2.5. لو الدخل 0.5 V، الخرج = −2.5 × 0.5 = −1.25 V. الإشارة سالبة زي ما توقعنا."}, {"h": "٩. الأرضي الافتراضي بشكل تاني"}, {"note": "اتحل نفس المثال بطريقة تانية: بما إن كل التيار بيمشي في R_f، يبقى v_o = −i_s R_f. ولو فيه مقاومة تالتة بتقسم التيار قبل R_1، النسبة بتبقى أطول شوية: v_o/i_s = −R_1 (1 + R_3/R_1 + R_3/R_2)."}, {"f": "\\frac{v_o}{i_s}=-R_1\\left(1+\\frac{R_3}{R_1}+\\frac{R_3}{R_2}\\right)"}, {"h": "١٠. المكبر غير العاكس (Noninverting)"}, {"en": "In the noninverting amplifier the input is applied to the noninverting terminal and feedback goes from the output to the inverting terminal through R_f and R_1.", "ar": "الدخل على الطرف الموجب، والتغذية من الخرج للطرف العاكس عبر R_f وR_1، والخرج بيطلع في نفس اتجاه الدخل.", "why": "بنطبق KCL عند الطرف العاكس مع v_1 = v_2 = v_i، فبيطلع التكبير موجب وأكبر من واحد دايمًا."}, {"f": "\\frac{v_o}{v_i}=1+\\frac{R_f}{R_1}"}, {"note": "الواحد اللي في المعادلة مش زيادة — ده الدخل المباشر اللي بيوصل للخرج قبل ما التكبير يزود عليه. من غير الواحد النتيجة بتطلع غلط."}, {"h": "١١. التابع للجهد (البافر)"}, {"note": "حالة خاصة من غير العاكس: R_f = 0 و R_1 مفتوحة (ما لا نهاية) → v_o = v_i، والتكبير = ١. مفيش تكبير خالص، لكن البافر دخل مقاومته عالية جدًا وخرج مقاومته صفر، عشان كده بيستخدم لعزل المراحل عن بعض."}, {"f": "v_o=v_i,\\qquad A_v=1"}, {"h": "١٢. مشكلة التحميل (Loading)"}, {"note": "لو عندك دايرة خرجها مقاومته كبيرة ووصلتها بحمل مقاومته صغيرة، الجهد بينزل والتكبير بيضيع. الحل: حط بافر بين المرحلتين — بياخد الإشارة كاملة بمقاومة دخل عالية، ويديها كاملة بمقاومة خرج صفر. ودي فكرة المراحل المتتالية (cascaded stages)."}, {"h": "١٣. أخطاء بتتكرر"}, {"list": ["تنسى الواحد في تكبير غير العاكس: 1 + R_f/R_1 مش R_f/R_1.", "تحسب التيار من v_i بدل (0 − v_i)/R_1 في المكبر العاكس.", "تفتكر التابع للجهد ملوش لازمة — بالعكس، هو اللي بيمنع التحميل بين المراحل."]}, {"h": "٢٠. مكبرات ورا بعض — Cascaded Amplifiers (الجزء الثامن)"}, {"note": "ساعات محتاج تكبير أكبر من اللي مرحلة واحدة تقدر عليه، فبنوصل مكبرات ورا بعض: خرج كل مرحلة هو دخل اللي بعدها، والتكبير الكلي = حاصل ضرب تكبيرات المراحل."}, {"f": "A=A_1\\,A_2\\,A_3"}, {"note": "مثال بالأرقام: مرحلة أولى A_1 = 1 + 8k/2k = 5، دخلها 20 mV → خرجها 100 mV. مرحلة تانية A_2 = 1 + 10k/4k = 3.5 → الخرج النهائي 3.5 × 100 mV = 350 mV."}, {"note": "ومثال 5.10: مرحلتين عاكستين (تكبير −3 و −2) وبعدهم مُجمِّع: v_1 = −3 × 1 = −3 V، v_2 = −2 × 2 = −4 V، والخرج v_o = 6 + 2.667 = 8.667 V."}, {"h": "٢١. حدود العملية — الوصل مش دايماً ينفع"}, {"list": ["المكبر مش مثالي فعلاً: خرج أي مرحلة ممكن يتشبع عند حدود التغذية (±V_CC).", "الحمل ممكن يسحب تيار أكبر من اللي المكبر يقدر عليه.", "اختبر كل مرحلة لوحدها (بجهدها وتيارها) قبل ما تجمعهم — متضربش التكبيرات على العميان."]}, {"note": "قاعدة سريعة: التكبير بيمشي على فرق الجهد، والتيار بيتحدد بالحمل — عشان كده حمل المرحلة اللي بعدها لازم يكون مناسب، ولو مش مناسب بنحط حاسب (buffer) بين المراحل."}, {"h": "١٤. جامع الإشارات — Summing Amplifier (الجزء السادس · ٥.٦)"}, {"en": "The summing amplifier is an inverting amplifier with several inputs; the output is a weighted sum of them.", "ar": "جامع الإشارات هو مكبر عاكس بس بدخلات كتير: كل دخل بيدخل على مقاومته، والخرج بيطلع مجموع أوزان الإشارات بسالب.", "why": "<b>الوزن</b> = R_f ÷ مقاومة الدخل. R_f بتحدد المقياس الكلي، ومقاومة كل دخل بتحدد نصيبه."}, {"f": "\\frac{v_1-v_a}{R_1}+\\frac{v_2-v_a}{R_2}+\\frac{v_3-v_a}{R_3}=\\frac{v_a-v_o}{R_f},\\qquad v_a=0"}, {"f": "v_o=-\\left(\\frac{R_f}{R_1}v_1+\\frac{R_f}{R_2}v_2+\\frac{R_f}{R_3}v_3\\right)\\qquad(5.15)"}, {"note": "منين جت؟ الطرف العاكس أرضي افتراضي (v_a = 0) لأن الموجب على الأرض، فكل دخل بيعمل تياره لوحده i_n = v_n/R_n، والتيارات دي كلها بتتجمع في R_f. عشان كده كل دخل بيحسب من غير ما يشوف التاني."}, {"note": "يعني ببساطة: الخرج = سالب مجموع (وزن × إشارة) لكل قناة. لو عايز قناة أعلى بوِّر وزنها، ولو عايز ترفع كل القنوات مع بعض كبّر R_f."}, {"note": "مثال 5.6: v_1 = 2 V على 5 kΩ، و v_2 = 1 V على 2.5 kΩ، و R_f = 10 kΩ → الوزنين 10/5 = 2 و 10/2.5 = 4، فالخرج v_o = −(2×2 + 4×1) = −8 V، والتيار اللي المكبر بيسحبه i_o = −4.8 mA زي ما المثال حسبها."}, {"note": "تدريب 5.6 (على السبورة كمان): 20k و10k و6k و8k و4k مع مصادر 1.5 V و2 V و1.2 V — الإجابة −3.8 V و −1.425 mA."}, {"note": "فايدة عملية: ميكسر ميكروفونات — كذا مصدر صوت بيتجمعوا على خرج واحد، وكل قناة ليها مقاومة تظبط مستواها لوحدها، و R_f بتظبط مستوى المزيج كله."}, {"h": "١٥. مكبر الفرق — Difference Amplifier (الجزء السابع · ٥.٧)"}, {"en": "A difference amplifier amplifies the difference between two input signals and rejects any signal common to both.", "ar": "مكبر الفرق بيضخم الفرق بين إدخالين، وأي إشارة موجودة في الاتنين بنفس القيمة بيرفضها (مش بتظهر في الخرج).", "why": "<b>الشرط</b>: R₁/R₂ = R₃/R₄ — لو النسبتين متساويتين، تأثير الإشارة المشتركة بيتلغي."}, {"f": "\\frac{v_1-v_a}{R_1}=\\frac{v_a-v_o}{R_2},\\qquad v_a=v_b=\\frac{R_4}{R_3+R_4}\\,v_2"}, {"note": "أهم فرق عن المكبر العاكس: هنا v_a = v_b بس مش صفر. الطرف الموجب مش على الأرض، هو واخد جهد من مقسم R₃–R₄ على v_2. لو افترضت v_a = 0 زي العاكس الحل كله هيطلع غلط."}, {"note": "من عقدة a وبالتعويض عن v_a = v_b نطلع الصيغة العامة، وبعد الترتيب:"}, {"f": "v_o=\\frac{R_2}{R_1}\\left(\\frac{1+R_1/R_2}{1+R_3/R_4}\\right)v_2-\\frac{R_2}{R_1}v_1\\qquad(5.18)"}, {"note": "اقراها كمسارين مش مسار واحد: مسار v_1 بيطلع تكبير سالب صافي −(R_2/R_1)، ومسار v_2 موجب بس متأثر بمقسم R₃–R₄ — عشان كده معامله مش ببساطة R_2/R_1."}, {"h": "١٦. شرط رفض الإشارة المشتركة — ليه R₁/R₂ = R₃/R₄"}, {"note": "لو v_1 = v_2 = v (إشارة مشتركة): مسار v_1 بيقسم v على R₁ و R₂، ومسار v_2 بيقسم v على R₃ و R₄. لو النسبتين متساويتين، التأثيرين بيبقوا متساويين وبيتلغوا، والخرج يبقى صفر — وده معنى الرفض."}, {"f": "\\frac{R_1}{R_2}=\\frac{R_3}{R_4}\\qquad(5.19)"}, {"f": "v_o=\\frac{R_2}{R_1}(v_2-v_1)\\qquad(5.20)"}, {"f": "v_o=v_2-v_1\\quad\\text{when }R_2=R_1,\\;R_3=R_4\\qquad(5.21)"}, {"note": "تلات مستويات، وكل واحد حالة خاصة من اللي قبله: 5.18 الصيغة العامة → 5.20 بعد ما نحط شرط الرفض → 5.21 لما المقاومات تبقى متساوية (طرح صافي)."}, {"h": "١٧. مثال 5.7 — نصمم v_o = −5v₁ + 3v₂"}, {"note": "التصميم الأول — مكبر واحد: نقارن بالمعادلة 5.18. معامل v_1 هو R₂/R₁ = 5، والقوس لازم يساوي 3/5 → 2 = 1 + R₃/R₄ يعني R₃ = R₄. نختار R₁ = 10 kΩ، R₂ = 50 kΩ، R₃ = R₄ = 20 kΩ."}, {"note": "التصميم الثاني — مكبرين ورا بعض: مرحلة عاكسة بتكبير −3 على v_2 (تبقى v_a = −3v_2)، وبعدها جامع عاكس بدخلين: v_o = −v_a − 5v_1 = 3v_2 − 5v_1. الاختيار: R₁ = R₃ = 10 kΩ و R₅ = 20 kΩ."}, {"note": "تدريب 5.7: صمم مكبر فرق تكبيره 5 — إجابة نموذجية R₁ = R₃ = 10 kΩ و R₂ = R₄ = 50 kΩ (النسبتين متساويتين = 5)."}, {"h": "١٨. مكبر الأجهزة — Instrumentation Amplifier (مثال 5.8)"}, {"note": "تلات مكبرات: A₁ و A₂ بافرين على الدخلين (تيار دخولهم صفر، فكل التيار i بيمشي في التلات مقاومات كأنها على التوالي)، و A₃ مكبر فرق. النتيجة تكبير كبير مع دخل مقاومته عالية جدًا — بيستخدم لإشارات ضعيفة جدًا في القياس والتحكم، وبيتباع في باقة واحدة."}, {"f": "v_{a1}-v_{a2}=i(2R_3+R_4),\\qquad v_o=\\frac{R_2}{R_1}\\left(1+\\frac{2R_3}{R_4}\\right)(v_2-v_1)"}, {"note": "الكتاب بيحطها في ٥.١٠ (التطبيقات) والجزء ده لمسها بسرعة — كفاية تعرف إنها بافرين + مكبر فرق وإن التكبير بيزيد لما R₃ تكبر."}, {"h": "١٩. أخطاء بتتكرر في مكبر الفرق"}, {"list": ["تفترض v_a = 0 زي المكبر العاكس — غلط: هنا v_a = v_b ومش صفر، لأن الموجب واخد جهد من مقسم R₃–R₄.", "تنسى شرط الرفض وتسأل ليه الخرج مش صفر والإدخالين متساويين — الشرط هو اللي بيخليهم يتلغوا.", "تعكس ترتيب v_1 و v_2: الخرج موجب v_2 ناقص v_1، مش العكس."]}], "words": [{"w": "operational amplifier (op amp)", "ar": "مكبر العمليات", "pr": "أوبَرَيشِنَل أمبليفايَر"}, {"w": "voltage-controlled voltage source", "ar": "مصدر جهد بيتحكم فيه بالجهد", "pr": "فولتيدج كنترولّد فولتيدج سورس"}, {"w": "gain", "ar": "معامل التكبير", "pr": "جين"}, {"w": "inverting input", "ar": "الطرف العاكس", "pr": "إنڤيرتينج إنبوت"}, {"w": "noninverting input", "ar": "الطرف غير العاكس", "pr": "نونإنڤيرتينج إنبوت"}, {"w": "output", "ar": "الخرج", "pr": "آوتبوت"}, {"w": "supply", "ar": "التغذية", "pr": "سَبلاي"}, {"w": "saturation", "ar": "الإشباع", "pr": "ساتشوريشِن"}, {"w": "linear region", "ar": "المنطقة الخطية", "pr": "لينيَر ريجِن"}, {"w": "differential input voltage", "ar": "جهد الفرق بين الطرفين", "pr": "دِفَرِنشَل إنبوت فولتيدج"}, {"w": "input resistance", "ar": "مقاومة الدخل", "pr": "إنبوت ريزيستَنس"}, {"w": "output resistance", "ar": "مقاومة الخرج", "pr": "آوتبوت ريزيستَنس"}, {"w": "open-loop gain", "ar": "التكبير في الحلقة المفتوحة", "pr": "أوبِن لووب جين"}, {"w": "ideal op amp", "ar": "المكبر المثالي", "pr": "آيديال أوب أمب"}, {"w": "virtual ground", "ar": "الأرضي الافتراضي", "pr": "ڤيرتشوال جرَوند"}, {"w": "feedback", "ar": "التغذية الراجعة", "pr": "فيدباك"}, {"w": "inverting amplifier", "ar": "المكبر العاكس", "pr": "إنڤيرتينج أمبليفايَر"}, {"w": "noninverting amplifier", "ar": "المكبر غير العاكس", "pr": "نونإنڤيرتينج أمبليفايَر"}, {"w": "voltage follower", "ar": "التابع للجهد", "pr": "ڤولتيدج فولوَر"}, {"w": "buffer", "ar": "البافر (عازل بين المراحل)", "pr": "بافَر"}, {"w": "loading effect", "ar": "مشكلة التحميل", "pr": "لوودينج إفكت"}, {"w": "closed-loop gain", "ar": "التكبير في الحلقة المقفولة", "pr": "كلوزد لووب جين"}, {"w": "cascaded amplifiers", "ar": "مكبرات متصلة ورا بعض", "pr": "كاسكيدِد أمبليفايَرز"}, {"w": "stage", "ar": "مرحلة", "pr": "ستيدج"}, {"w": "overall gain", "ar": "التكبير الكلي", "pr": "أوفر أول جين"}, {"w": "saturation limit", "ar": "حد التشبع", "pr": "ساتشوريشن ليمِت"}, {"w": "summing amplifier", "ar": "جامع الإشارات (مكبر بيجمع كذا دخل)", "pr": "سامِنج أمبليفايَر"}, {"w": "weighted sum", "ar": "مجموع بأوزان", "pr": "ويتِد سَم"}, {"w": "weight", "ar": "وزن (نصيب الدخل في الخرج)", "pr": "ويت"}, {"w": "difference amplifier", "ar": "مكبر الفرق", "pr": "ديفرِنس أمبليفايَر"}, {"w": "differential input", "ar": "دخل فرقي (بين طرفين)", "pr": "ديفرِنشَل إِنبوت"}, {"w": "common-mode signal", "ar": "إشارة مشتركة بين الدخلين", "pr": "كومِن مود سيجنَل"}, {"w": "common-mode rejection", "ar": "رفض الإشارة المشتركة", "pr": "كومِن مود رِجيكشِن"}, {"w": "subtractor", "ar": "طارد (بيطرح)", "pr": "سَبتراكتور"}, {"w": "matched resistors", "ar": "مقاومات متطابقة النسب", "pr": "ماتشْت رِزيستَرز"}, {"w": "instrumentation amplifier", "ar": "مكبر الأجهزة (للإشارات الضعيفة)", "pr": "إنسترُمِنتيشِن أمبليفايَر"}, {"w": "virtual node", "ar": "عقدة افتراضية (v_a = v_b)", "pr": "فيرتشُوَل نود"}], "summary": "<p><b>الـ op amp</b> مصدر جهد بيتحكم فيه بالجهد: دخل صغير، خرج أكبر بمعامل A.</p><p><b>أطرافه:</b> دخل عاكس، دخل غير عاكس، خرج، وتغذية موجبة وسالبة. والخرج محصور بين −V_CC و +V_CC.</p><p><b>الموديل:</b> R_i على الدخل، مصدر A v_d، و R_o على الخرج، حيث v_d = v_1 − v_2.</p><p><b>المكبر المثالي:</b> A و R_i ما لا نهاية، R_o صفر ← قاعدتين: تيار الدخل صفر، والجهد بين الطرفين صفر (v_1 = v_2).</p><p><b>المكبر العاكس:</b> v_o/v_i = −R_f/R_1، والطرف العاكس عند الأرضي الافتراضي، وكل التيار بيمشي في R_f.</p><p><b>المكبر غير العاكس:</b> v_o/v_i = 1 + R_f/R_1.</p><p><b>التابع للجهد (البافر):</b> v_o = v_i والتكبير ١ — دخل مقاومته عالية وخرج مقاومته صفر، بيستخدم لعزل المراحل ومنع التحميل.</p><p><b>جامع الإشارات:</b> مكبر عاكس بدخلات كتير، v_o = −(R_f/R₁·v₁ + R_f/R₂·v₂ + …) — كل دخل بوزن R_f ÷ مقاومته.</p><p><b>مكبر الفرق:</b> بيضخم الفرق ويرفض المشترك؛ v_a = v_b مش صفر، والشرط R₁/R₂ = R₃/R₄ يخلي v_o = (R₂/R₁)(v₂ − v₁)، ولو المقاومات متساوية يبقى v_o = v₂ − v₁.</p><p><b>مكبر الأجهزة:</b> بافرين + مكبر فرق، تكبيره (R₂/R₁)(1 + 2R₃/R₄) — للإشارات الضعيفة جدًا.</p>", "points": ["الـ op amp = مصدر جهد بيتحكم فيه بالجهد، والخرج بيتحكم فيه الدخل مش العكس.", "الخرج v_o = A v_d، و A هو معامل التكبير.", "أطرافه خمسة: دخل عاكس، دخل غير عاكس، خرج، تغذية موجبة +V_CC، وتغذية سالبة −V_CC.", "جهد الفرق v_d = v_1 − v_2، وهو اللي المكبر بيكبره.", "موديل المكبر: مقاومة دخل R_i + مصدر A v_d + مقاومة خرج R_o.", "الخرج محصور بين −V_CC و +V_CC، ولو زاد المطلوب بيدخل في الإشباع.", "المكبر المثالي: A ما لا نهاية، R_i ما لا نهاية، R_o صفر.", "قاعدة التيار: التيار الداخل للطرفين = صفر (i_1 = i_2 = 0).", "قاعدة الجهد: الجهد بين الطرفين = صفر (v_1 = v_2).", "v_1 = v_2 بتتحقق بس مع تغذية سالبة من الخرج للطرف العاكس.", "في المكبر العاكس الطرف العاكس بيبقى أرضي افتراضي (صفر فولت).", "تكبير المكبر العاكس: v_o/v_i = −R_f/R_1، والإشارة سالبة (عكس).", "في المكبر العاكس كل التيار بيمشي في R_f لأن تيار الدخل صفر، فـ v_o = −i_s R_f.", "تكبير المكبر غير العاكس: v_o/v_i = 1 + R_f/R_1، موجب وأكبر من واحد دايمًا.", "التابع للجهد حالة خاصة من غير العاكس: R_f = 0 و R_1 مفتوحة ← v_o = v_i والتكبير ١.", "البافر دخل مقاومته عالية جدًا وخرج مقاومته صفر، وبيستخدم لعزل المراحل.", "مشكلة التحميل: حمل مقاومته صغيرة على خرج مقاومته كبيرة بينزّل الجهد، وحلها بافر بين المرحلتين.", "التكبير بيتحدد بنسبة المقاومتين، مش بنوع المكبر.", "أخطاء شائعة: نسيان الواحد في غير العاكس، وحساب التيار من v_i بدل (0 − v_i)/R_1، والاستهانة بالتابع للجهد.", "المكبرات المتصلة: خرج كل مرحلة = دخل اللي بعدها.", "التكبير الكلي = حاصل ضرب تكبيرات المراحل (A = A₁·A₂·A₃).", "مثال: مرحلة تكبيرها 5 ومرحلة 3.5 ودخل 20 mV → الخرج 350 mV.", "التيار بيتحدد بالحمل (فرق الجهد ÷ المقاومة) مش بالتكبير.", "لازم تختبر كل مرحلة لوحدها قبل ما تجمعهم — ممكن مرحلة تتشبع أو الحمل يسحب تيار أكبر من قدرة المكبر.", "جامع الإشارات = مكبر عاكس بدخلات كتير: الخرج = سالب مجموع (وزن × إشارة).", "وزن أي دخل = R_f ÷ مقاومة الدخل؛ و R_f بتظبط المقياس الكلي لكل القنوات.", "سبب إن كل دخل بيحسب لوحده: الطرف العاكس أرضي افتراضي، فتيار كل دخل = v_n/R_n والتيارات بتتجمع في R_f.", "مثال 5.6: 2 V على 5 kΩ و 1 V على 2.5 kΩ و R_f = 10 kΩ → v_o = −8 V (والتيار −4.8 mA).", "مكبر الفرق: بيضخم الفرق بين إدخالين ويرفض الإشارة المشتركة بينهم.", "في مكبر الفرق v_a = v_b لكن مش صفر — v_b جاي من مقسم R₃–R₄ على v_2 (غلطة شائعة إنك تفترضها أرضي).", "الصيغة العامة 5.18: v_o = (R₂/R₁)·[(1+R₁/R₂)/(1+R₃/R₄)]·v₂ − (R₂/R₁)·v₁.", "شرط رفض الإشارة المشتركة: R₁/R₂ = R₃/R₄، وبعدها v_o = (R₂/R₁)(v₂ − v₁).", "لو R₂ = R₁ و R₃ = R₄ → v_o = v₂ − v₁ (مكبر طرح صافي).", "تلات مستويات: 5.18 العام، 5.20 مع شرط الرفض، 5.21 مع تساوي المقاومات — كل واحد حالة خاصة من اللي قبله.", "مثال 5.7: عايزين v_o = −5v₁ + 3v₂ → R₂/R₁ = 5 و R₃ = R₄؛ اختيار 10 kΩ / 50 kΩ / 20 kΩ، أو مكبرين: عاكس (−3) + جامع.", "مكبر الأجهزة = بافرين + مكبر فرق، وتكبيره (R₂/R₁)(1 + 2R₃/R₄)."], "laws": [{"n": "Op amp output", "f": "v_o=A\\,v_d=A\\,(v_1-v_2)", "ar": "الخرج بدلالة فرق الطرفين"}, {"n": "Output limits", "f": "-V_{CC}\\le v_o\\le V_{CC}", "ar": "الخرج محصور بالتغذية (الإشباع)"}, {"n": "Ideal op amp rules", "f": "i_1=i_2=0,\\qquad v_1=v_2", "ar": "قاعدتي المكبر المثالي"}, {"n": "Inverting amplifier", "f": "\\frac{v_o}{v_i}=-\\frac{R_f}{R_1}", "ar": "تكبير المكبر العاكس"}, {"n": "Virtual ground", "f": "v_1=0\\ \\text{(inverting input)}", "ar": "الطرف العاكس عند صفر فولت"}, {"n": "Inverting current form", "f": "v_o=-i_s R_f", "ar": "الخرج بدلالة تيار المصدر"}, {"n": "Noninverting amplifier", "f": "\\frac{v_o}{v_i}=1+\\frac{R_f}{R_1}", "ar": "تكبير المكبر غير العاكس"}, {"n": "Voltage follower", "f": "v_o=v_i,\\qquad A_v=1", "ar": "التابع للجهد (البافر)"}, {"n": "Cascaded gain", "f": "A=A_1A_2A_3", "ar": "التكبير الكلي للمراحل المتصلة"}, {"n": "Summing amplifier", "f": "v_o=-\\left(\\frac{R_f}{R_1}v_1+\\frac{R_f}{R_2}v_2+\\frac{R_f}{R_3}v_3\\right)", "ar": "جامع الإشارات (5.15)"}, {"n": "Summing weight", "f": "\\text{weight}=\\frac{R_f}{R_n}", "ar": "وزن الدخل في الجامع"}, {"n": "Difference amplifier (general)", "f": "v_o=\\frac{R_2}{R_1}\\left(\\frac{1+R_1/R_2}{1+R_3/R_4}\\right)v_2-\\frac{R_2}{R_1}v_1", "ar": "الصيغة العامة (5.18)"}, {"n": "Rejection condition", "f": "\\frac{R_1}{R_2}=\\frac{R_3}{R_4}", "ar": "شرط رفض الإشارة المشتركة (5.19)"}, {"n": "Difference amplifier", "f": "v_o=\\frac{R_2}{R_1}(v_2-v_1)", "ar": "مكبر الفرق بعد الشرط (5.20)"}, {"n": "Subtractor", "f": "v_o=v_2-v_1", "ar": "طرح صافي لما R₂=R₁ و R₃=R₄ (5.21)"}, {"n": "Instrumentation amplifier", "f": "v_o=\\frac{R_2}{R_1}\\left(1+\\frac{2R_3}{R_4}\\right)(v_2-v_1)", "ar": "مكبر الأجهزة (مثال 5.8)"}], "exam": {"title": "اختبار الأوب أمب", "qs": [{"q": "An op amp is best described as:", "qAr": "الـ op amp هو إيه؟", "opts": [{"t": "a current-controlled current source"}, {"t": "a voltage-controlled voltage source"}, {"t": "a pure resistor"}, {"t": "an ideal inductor"}], "a": 1, "why": "الخرج جهد بيتحكم فيه بجهد الدخل."}, {"q": "An op amp has:", "qAr": "الـ op amp ليه كام طرف؟", "opts": [{"t": "two terminals only"}, {"t": "three terminals only"}, {"t": "four terminals"}, {"t": "five terminals: two inputs, an output and two supplies"}], "a": 3, "why": "دخل عاكس، دخل غير عاكس، خرج، وتغذية موجبة وسالبة."}, {"q": "For an ideal op amp the input resistance is:", "qAr": "مقاومة الدخل في المكبر المثالي؟", "opts": [{"t": "zero"}, {"t": "equal to R_o"}, {"t": "infinite"}, {"t": "equal to R_f"}], "a": 2, "why": "R_i ما لا نهاية ← تيار الدخل صفر."}, {"q": "For an ideal op amp the output resistance is:", "qAr": "مقاومة الخرج في المكبر المثالي؟", "opts": [{"t": "zero"}, {"t": "infinite"}, {"t": "equal to R_i"}, {"t": "equal to the load"}], "a": 0, "why": "R_o = 0 عشان يقدر يدي تيار من غير ما الجهد ينزل."}, {"q": "The two rules of an ideal op amp in the linear region are:", "qAr": "قاعدتي المكبر المثالي في المنطقة الخطية؟", "opts": [{"t": "i_1 = i_2 and v_1 = −v_2"}, {"t": "i_1 = i_2 = 0 and v_1 = v_2"}, {"t": "v_o = 0 and i_1 = i_2"}, {"t": "i_1 = i_2 = infinite and v_1 = v_2"}], "a": 1, "why": "تيار الدخل صفر، والجهد بين الطرفين صفر."}, {"q": "The gain of the inverting amplifier is:", "qAr": "تكبير المكبر العاكس؟", "opts": [{"t": "−R_f/R_1"}, {"t": "1 + R_f/R_1"}, {"t": "R_1/R_f"}, {"t": "R_f · R_1"}], "a": 0, "why": "v_o/v_i = −R_f/R_1، والإشارة سالبة."}, {"q": "The gain of the noninverting amplifier is:", "qAr": "تكبير المكبر غير العاكس؟", "opts": [{"t": "−R_f/R_1"}, {"t": "R_f/R_1"}, {"t": "1 − R_f/R_1"}, {"t": "1 + R_f/R_1"}], "a": 3, "why": "الدخل على الطرف الموجب، فالخرج موجب وأكبر من واحد."}, {"q": "The gain of a voltage follower is:", "qAr": "تكبير التابع للجهد؟", "opts": [{"t": "infinite"}, {"t": "R_f/R_1"}, {"t": "1"}, {"t": "zero"}], "a": 2, "why": "v_o = v_i، فالتكبير واحد."}, {"q": "The output voltage of an op amp is limited by:", "qAr": "الخرج بيتحدد بأيه؟", "opts": [{"t": "R_1 only"}, {"t": "the input resistance"}, {"t": "the feedback resistor"}, {"t": "the supply voltages ±V_CC"}], "a": 3, "why": "لو طلب أكتر من التغذية بيدخل إشباع."}, {"q": "In the inverting amplifier the inverting input is:", "qAr": "الطرف العاكس في المكبر العاكس بيبقى عند كام؟", "opts": [{"t": "at virtual ground (0 V)"}, {"t": "at v_i"}, {"t": "at v_o"}, {"t": "at V_CC"}], "a": 0, "why": "الطرف الموجب على الأرضي وv_1 = v_2 ← أرضي افتراضي."}, {"q": "A buffer is used between two stages because it:", "qAr": "ليه بنستخدم بافر بين مرحلتين؟", "opts": [{"t": "increases the gain a lot"}, {"t": "has high input resistance and zero output resistance, so it prevents loading"}, {"t": "converts voltage to current"}, {"t": "removes the feedback"}], "a": 1, "why": "بيمنع التحميل بين المراحل وياخد الإيدي إشارة كاملة."}, {"q": "In the inverting amplifier the current through R_1 equals:", "qAr": "التيار في R_1 بيتحسب إزاي؟", "opts": [{"t": "v_i/R_1"}, {"t": "v_o/R_f + v_i/R_1"}, {"t": "(0 − v_i)/R_1"}, {"t": "v_i · R_1"}], "a": 2, "why": "الطرف العاكس عند صفر فولت، فالتيار = (0 − v_i)/R_1."}, {"q": "In cascaded amplifiers, the overall gain equals:", "qAr": "في المكبرات المتصلة، التكبير الكلي بيساوي إيه؟", "opts": [{"t": "the sum of the gains"}, {"t": "the product of the gains"}, {"t": "the average of the gains"}, {"t": "the largest gain only"}], "a": 1, "why": "التكبير الكلي = حاصل ضرب التكبيرات."}, {"q": "In a cascade, the output of one stage is:", "qAr": "في المكبرات المتصلة، خرج المرحلة بيمثل إيه؟", "opts": [{"t": "the input of the next stage"}, {"t": "the supply voltage"}, {"t": "always saturated"}, {"t": "unrelated to the next stage"}], "a": 0, "why": "خرج كل مرحلة = دخل اللي بعدها."}, {"q": "A first stage has gain 5 and a second gain 3.5. With a 20 mV input, the output is:", "qAr": "مرحلة تكبيرها ٥ والتانية ٣.٥ ودخل ٢٠ mV — الخرج؟", "opts": [{"t": "350 mV"}, {"t": "100 mV"}, {"t": "70 mV"}, {"t": "8.5 mV"}], "a": 0, "why": "5 × 20 mV = 100 mV، وبعدها 3.5 × 100 mV = 350 mV."}, {"q": "Which limits the output of a multistage amplifier?", "qAr": "إيه اللي بيحدد خرج مكبر متعدد المراحل؟", "opts": [{"t": "the gain product only"}, {"t": "saturation and the load current limit"}, {"t": "the number of resistors"}, {"t": "the input frequency only"}], "a": 1, "why": "التشبع عند حدود التغذية + الحمل اللي بيسحب تيار أكبر من قدرة المكبر."}, {"q": "In a summing amplifier, the weight of each input equals:", "qAr": "في جامع الإشارات، وزن كل دخل بيساوي إيه؟", "opts": [{"t": "R_n/R_f"}, {"t": "R_f/R_n"}, {"t": "R_f·R_n"}, {"t": "always 1"}], "a": 1, "why": "الوزن = R_f ÷ مقاومة الدخل."}, {"q": "The output of a summing amplifier is:", "qAr": "خرج جامع الإشارات عبارة عن إيه؟", "opts": [{"t": "an inverted weighted sum of the inputs"}, {"t": "the average of the inputs"}, {"t": "the largest input only"}, {"t": "the difference of two inputs"}], "a": 0, "why": "الخرج سالب مجموع (وزن × إشارة) لكل قناة."}, {"q": "In a summing amplifier, why does each input contribute independently?", "qAr": "ليه كل دخل في الجامع بيحسب لوحده؟", "opts": [{"t": "because the output saturates"}, {"t": "because the inputs share one resistor"}, {"t": "because the inverting input is a virtual ground"}, {"t": "because the gain is infinite"}], "a": 2, "why": "الطرف العاكس أرضي افتراضي، فتيار كل دخل = v_n/R_n وما بيعتمدش على التاني."}, {"q": "v₁ = 2 V through 5 kΩ, v₂ = 1 V through 2.5 kΩ, R_f = 10 kΩ. The output is:", "qAr": "٢ فولت على ٥ كيلو، و١ فولت على ٢.٥ كيلو، و R_f = ١٠ كيلو — الخرج؟", "opts": [{"t": "−4 V"}, {"t": "+8 V"}, {"t": "−8 V"}, {"t": "−12 V"}], "a": 2, "why": "v_o = −(10/5×2 + 10/2.5×1) = −(4 + 4) = −8 V."}, {"q": "A difference amplifier amplifies ______ and rejects ______.", "qAr": "مكبر الفرق بيضخم إيه ويرفض إيه؟", "opts": [{"t": "the common signal; the difference"}, {"t": "the difference between the inputs; any signal common to both"}, {"t": "the larger input; the smaller one"}, {"t": "the sum; the difference"}], "a": 1, "why": "وظيفته: تكبير الفرق ورفض الإشارة المشتركة."}, {"q": "In the difference amplifier, the voltage at node a is:", "qAr": "في مكبر الفرق، جهد العقدة a بيساوي إيه؟", "opts": [{"t": "zero, like the inverting amplifier"}, {"t": "equal to v₁"}, {"t": "equal to v_b, and it is not zero"}, {"t": "equal to the output"}], "a": 2, "why": "v_a = v_b، وv_b جاي من مقسم R₃–R₄ على v_2 — مش صفر."}, {"q": "The condition for rejecting a common-mode signal is:", "qAr": "شرط رفض الإشارة المشتركة إيه؟", "opts": [{"t": "R₁/R₂ = R₃/R₄"}, {"t": "R₁ = R₂"}, {"t": "R₂ = R_f"}, {"t": "R₃ = 0"}], "a": 0, "why": "المعادلة 5.19: النسبتين متساويتين فيتلغى تأثير الإشارة المشتركة."}, {"q": "With R₂/R₁ = R₃/R₄, R₂ = 50 kΩ, R₁ = 10 kΩ, v₂ = 1.2 V and v₁ = 1 V, the output is:", "qAr": "مع شرط الرفض، وR₂=٥٠ كيلو وR₁=١٠ كيلو، وv₂=١.٢ فولت وv₁=١ فولت — الخرج؟", "opts": [{"t": "0 V"}, {"t": "−1 V"}, {"t": "1 V"}, {"t": "11 V"}], "a": 2, "why": "v_o = (R₂/R₁)(v₂ − v₁) = 5 × 0.2 = 1 V."}, {"q": "When R₂ = R₁ and R₃ = R₄, the difference amplifier becomes a:", "qAr": "لما R₂=R₁ و R₃=R₄، مكبر الفرق بيبقى إيه؟", "opts": [{"t": "subtractor with v_o = v₂ − v₁"}, {"t": "voltage follower"}, {"t": "summing amplifier"}, {"t": "comparator"}], "a": 0, "why": "المعادلة 5.21: v_o = v₂ − v₁."}, {"q": "The gain of the instrumentation amplifier is:", "qAr": "تكبير مكبر الأجهزة بيساوي إيه؟", "opts": [{"t": "(R₂/R₁)(1 + 2R₃/R₄)"}, {"t": "1 + R_f/R₁"}, {"t": "−R_f/R₁"}, {"t": "R₃/R₄"}], "a": 0, "why": "مثال 5.8: بافرين على الدخل + مكبر فرق، والتكبير بيزيد مع R₃."}]}}
        },

        {
          "n": 7,
          "t": "الدايود",
          "d": "الدايود: صمام اتجاه واحد للتيار · ملف المحاضرة",
          "dur": "70:22",
          "pages": 0,
          "parts": [
            {
              "name": "Part 1 · المقدمة",
              "dur": "7:07",
              "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__l5_p01.mp4"
            },
            {
              "name": "Part 2 · أشباه الموصلات",
              "dur": "11:50",
              "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__l5_p02.mp4"
            },
            {
              "name": "Part 3 · ١٦.٢ الوصلة pn",
              "dur": "12:15",
              "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__l5_p03.mp4"
            },
            {
              "name": "Part 4 · ١٦.٣ خصائص الدايود",
              "dur": "10:00",
              "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__l5_p04.mp4"
            },
            {
              "name": "Part 5 · ١٦.٤ المقومات",
              "dur": "16:43",
              "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__l5_p05.mp4"
            },
            {
              "name": "Part 6 · ١٦.٥ مصادر التغذية",
              "dur": "12:27",
              "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__l5_p06.mp4"
            }
          ],
          "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__l5_p01.mp4",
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
              "title": "اختبار الدايود",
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
          t:"المكثفات والملفات",
          d:"المكثفات والملفات: التخزين في المجال الكهربي والمغناطيسي · ملف المحاضرة",
          dur:"",
          pages:0,
          poster:"media/semi/l3-poster.jpg",
          ready:true,
          content:{"sharh": [{"h": "6.1 المكثف — The Capacitor"}, {"en": "A capacitor is a passive element designed to store energy in its electric field. It consists of two conducting plates separated by an insulator (or dielectric).", "ar": "المكثف عنصر خامل بيخزن طاقة في المجال الكهربي: لوحين موصلين بينهم عازل (dielectric).", "why": "مش بيولّد طاقة — بيخزنها ويرجّعها."}, {"h": "6.2 السعة — Capacitance"}, {"f": "C=\\frac{Q}{V} \\qquad C=\\frac{\\varepsilon A}{d}"}, {"note": "السعة بالفاراد (F) = كولوم/فولت. بتعتمد على مساحة اللوحين A والمسافة d ونوع العازل ε. الوحدات العملية: pF و nF و µF."}, {"h": "6.3 التيار والجهد — Current and Voltage"}, {"f": "i=C\\frac{dv}{dt} \\qquad v=\\frac{1}{C}\\int i\\,dt+v(t_0)"}, {"note": "التيار بيمر في المكثف لما الجهد يتغير. لو الجهد ثابت (DC) التيار = صفر، فالمكثف مفتوح على التيار المستمر. وجهد المكثف مينفعش يتغير فجأة."}, {"h": "6.4 الطاقة والتوالي والتوازي — Energy, Series and Parallel"}, {"f": "w=\\frac{1}{2}Cv^{2} \\qquad \\frac{1}{C_{eq}}=\\frac{1}{C_1}+\\frac{1}{C_2} \\qquad C_{eq}=C_1+C_2"}, {"note": "المكثفات عكس المقاومات: على التوالي بتتجمع بالمقلوب، وعلى التوازي بتتجمع مباشرة."}, {"h": "6.5 الملف — The Inductor"}, {"en": "An inductor is a passive element designed to store energy in its magnetic field.", "ar": "الملف عنصر خامل بيخزن طاقة في المجال المغناطيسي، ووحدته الهنري (H).", "why": "<b>v = L di/dt</b> — الجهد بيتولد لما التيار يتغير. والتيار في الملف مينفعش يتغير فجأة."}, {"f": "v=L\\frac{di}{dt} \\qquad i=\\frac{1}{L}\\int v\\,dt+i(t_0) \\qquad w=\\frac{1}{2}Li^{2}"}, {"note": "على التيار المستمر الملف بيبقى قصر (short)، لأن التيار ثابت فالجهد = صفر. والملفات على التوالي بتتجمع مباشرة وعلى التوازي بالمقلوب — زي المقاومات بالظبط."}], "words": [{"w": "capacitor", "ar": "مكثف", "pr": "كاباسيتَر"}, {"w": "capacitance", "ar": "السعة", "pr": "كاباسيتنس"}, {"w": "farad", "ar": "فاراد (وحدة السعة)", "pr": "فاراد"}, {"w": "dielectric", "ar": "العازل", "pr": "دايإلكتريك"}, {"w": "inductor", "ar": "ملف", "pr": "إندكتَر"}, {"w": "inductance", "ar": "الحث", "pr": "إندكتنس"}, {"w": "henry", "ar": "هنري (وحدة الحث)", "pr": "هِنري"}, {"w": "magnetic field", "ar": "المجال المغناطيسي", "pr": "ماجنِتِك فيلد"}, {"w": "electric field", "ar": "المجال الكهربي", "pr": "إلكتريك فيلد"}, {"w": "steady state", "ar": "الحالة المستقرة", "pr": "ستيدي ستيت"}, {"w": "open circuit", "ar": "دايرة مفتوحة", "pr": "أوبِن سيركِت"}, {"w": "short circuit", "ar": "قصر", "pr": "شورت سيركِت"}], "summary": "<p><b>عنصرين بيخزنوا طاقة:</b> المكثف في المجال الكهربي، والملف في المجال المغناطيسي.</p><p><b>المكثف:</b> C = Q/V، وi = C dv/dt، وw = ½Cv². جهد المكثف مبيتغيرش فجأة، وهو مفتوح على التيار المستمر.</p><p><b>الملف:</b> v = L di/dt، وw = ½Li². تيار الملف مبيتغيرش فجأة، وهو قصر على التيار المستمر.</p><p><b>التوالي والتوازي:</b> المكثفات عكس المقاومات، والملفات زي المقاومات.</p>", "points": ["المكثف بيخزن طاقة في المجال الكهربي، ووحدته الفاراد (F).", "C = Q/V، وC = εA/d (المساحة والمسافة والعازل).", "تيار المكثف: i = C dv/dt — بيتولد من تغير الجهد.", "جهد المكثف: v = (1/C)∫i dt + v(t₀) — مبيتغيرش فجأة.", "طاقة المكثف: w = ½Cv².", "المكثف مفتوح (open) على التيار المستمر بعد الشحن.", "المكثفات: توازي C_eq = C1 + C2، وتوالي 1/C_eq = 1/C1 + 1/C2 (عكس المقاومات).", "الملف بيخزن طاقة في المجال المغناطيسي، ووحدته الهنري (H).", "جهد الملف: v = L di/dt — بيتولد من تغير التيار.", "تيار الملف: i = (1/L)∫v dt + i(t₀) — مبيتغيرش فجأة.", "طاقة الملف: w = ½Li².", "الملف قصر (short) على التيار المستمر في الحالة المستقرة.", "الملفات: توالي L_eq = L1 + L2، وتوازي 1/L_eq = 1/L1 + 1/L2 (زي المقاومات).", "المكثف بيقاوم تغير الجهد، والملف بيقاوم تغير التيار."], "laws": [{"n": "Capacitance", "f": "C=\\frac{Q}{V}", "ar": "السعة = شحنة على جهد"}, {"n": "Plate capacitor", "f": "C=\\frac{\\varepsilon A}{d}", "ar": "سعة لوحين متوازيين"}, {"n": "Capacitor current", "f": "i=C\\frac{dv}{dt}", "ar": "تيار المكثف"}, {"n": "Capacitor voltage", "f": "v=\\frac{1}{C}\\int i\\,dt+v(t_0)", "ar": "جهد المكثف"}, {"n": "Capacitor energy", "f": "w=\\frac{1}{2}Cv^{2}", "ar": "طاقة المكثف"}, {"n": "Inductor voltage", "f": "v=L\\frac{di}{dt}", "ar": "جهد الملف"}, {"n": "Inductor current", "f": "i=\\frac{1}{L}\\int v\\,dt+i(t_0)", "ar": "تيار الملف"}, {"n": "Inductor energy", "f": "w=\\frac{1}{2}Li^{2}", "ar": "طاقة الملف"}], "exam": {"title": "اختبار المكثفات والملفات", "qs": [{"q": "A capacitor stores energy in its:", "qAr": "المكثف بيخزن الطاقة في إيه؟", "opts": [{"t": "resistance"}, {"t": "magnetic field"}, {"t": "electric field"}, {"t": "current"}], "a": 2, "why": "المجال الكهربي بين اللوحين."}, {"q": "The unit of capacitance is the:", "qAr": "وحدة السعة؟", "opts": [{"t": "farad (F)"}, {"t": "henry (H)"}, {"t": "ohm (Ω)"}, {"t": "coulomb (C)"}], "a": 0, "why": "C = Q/V، ووحدتها الفاراد."}, {"q": "The current through a capacitor is:", "qAr": "تيار المكثف؟", "opts": [{"t": "i = L di/dt"}, {"t": "i = C dv/dt"}, {"t": "i = v/R"}, {"t": "i = C v"}], "a": 1, "why": "بيتبع معدل تغير الجهد."}, {"q": "A capacitor in a dc circuit (steady state) behaves as:", "qAr": "المكثف على التيار المستمر؟", "opts": [{"t": "a voltage source"}, {"t": "a short circuit"}, {"t": "a resistor"}, {"t": "an open circuit"}], "a": 3, "why": "الجهد ثابت، فالتيار صفر."}, {"q": "Energy stored in a capacitor is:", "qAr": "طاقة المكثف؟", "opts": [{"t": "Cv"}, {"t": "½Cv²"}, {"t": "½Li²"}, {"t": "v²/R"}], "a": 1, "why": "بتعتمد على مربع الجهد."}, {"q": "The voltage across a capacitor:", "qAr": "جهد المكثف؟", "opts": [{"t": "equals the current"}, {"t": "can jump instantly"}, {"t": "is always zero"}, {"t": "cannot change abruptly"}], "a": 3, "why": "التغير المفاجئ محتاج تيار لا نهائي."}, {"q": "Capacitors in parallel:", "qAr": "المكثفات على التوازي؟", "opts": [{"t": "multiply"}, {"t": "add as reciprocals"}, {"t": "add directly"}, {"t": "subtract"}], "a": 2, "why": "عكس المقاومات: C_eq = C1 + C2."}, {"q": "Capacitors in series:", "qAr": "المكثفات على التوالي؟", "opts": [{"t": "equal the largest"}, {"t": "add directly"}, {"t": "multiply"}, {"t": "add as reciprocals"}], "a": 3, "why": "1/C_eq = 1/C1 + 1/C2."}, {"q": "An inductor stores energy in its:", "qAr": "الملف بيخزن الطاقة في إيه؟", "opts": [{"t": "resistance"}, {"t": "electric field"}, {"t": "magnetic field"}, {"t": "voltage"}], "a": 2, "why": "المجال المغناطيسي حول الملف."}, {"q": "The voltage across an inductor is:", "qAr": "جهد الملف؟", "opts": [{"t": "v = L di/dt"}, {"t": "v = C dv/dt"}, {"t": "v = iR"}, {"t": "v = L i"}], "a": 0, "why": "بيتبع معدل تغير التيار."}, {"q": "An inductor in a dc circuit (steady state) behaves as:", "qAr": "الملف على التيار المستمر؟", "opts": [{"t": "a short circuit"}, {"t": "an open circuit"}, {"t": "a capacitor"}, {"t": "a voltage source"}], "a": 0, "why": "التيار ثابت فالجهد صفر، فبيبقى زي السلك."}, {"q": "Inductors in series:", "qAr": "الملفات على التوالي؟", "opts": [{"t": "add as reciprocals"}, {"t": "add directly"}, {"t": "multiply"}, {"t": "divide"}], "a": 1, "why": "زي المقاومات: L_eq = L1 + L2."}]}}
        },
        {
          "n": 8,
          "t": "ليلة الامتحان",
          "d": "١٤ فيديوهات: المراجعة وحل الامتحانات",
          "dur": "271:08",
          "pages": 0,
          "parts": [{"name": "المفاهيم الأساسية", "dur": "10:15", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__e1_p02.mp4"}, {"name": "القوانين الأساسية", "dur": "9:41", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__e1_p03.mp4"}, {"name": "طرق التحليل", "dur": "6:17", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__e1_p04.mp4"}, {"name": "الأوب أمب", "dur": "6:55", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__e1_p07.mp4"}, {"name": "الترانزستور والذاكرة والدايود", "dur": "7:40", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__e1_p08.mp4"}, {"name": "حل امتحان ٢٠٢٢", "dur": "22:32", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__sol_2022.mp4"}, {"name": "حل امتحان ٢٠٢١", "dur": "34:09", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__sol_2021.mp4"}, {"name": "حل امتحان ٢٠١٨", "dur": "43:22", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__sol_2018.mp4"}, {"name": "حل امتحان ٢٠٢٥", "dur": "43:49", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__sol_2025.mp4?v=4"}, {"name": "أسئلة ٢٠١٨ اللي في المنهج", "dur": "12:07", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__q2018.mp4"}, {"name": "أسئلة ٢٠١٩ اللي في المنهج", "dur": "17:29", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__q2019.mp4"}, {"name": "ورقة التخلفات ٢٠١٩", "dur": "04:35", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__makeup2019.mp4"}, {"name": "أسئلة ٢٠٢٢ اللي في المنهج", "dur": "08:21", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__q2022.mp4"}, {"name": "أسئلة ٢٠٢٥ اللي في المنهج", "dur": "09:46", "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__q2025.mp4"}],
          "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__e1_p01.mp4",
          "poster": "media/semi/l3-poster.jpg",
          "ready": true,
          "examLinks": [],
          "content": {"sharh": [{"h": "المحاضرة دي عن إيه"}, {"note": "دي مش محاضرة جديدة — دي مراجعة ليلة الامتحان على المنهج كله، مقسومة ١٠ أجزاء: من الأساسيات، لشابتر شابتر، لآخر جزئين حل ورقة ٢٠٢١ وورقة ٢٠١٨ سؤال سؤال."}, {"list": ["الأجزاء ١–٣: الأساسيات وشابتر ١ وشابتر ٢.", "الأجزاء ٤–٨: شابتر ٣، والمكثف والملف، وشابتر ٦، والمكبر العملي، وشابتر ٨ و٩ والدايود.", "الأجزاء ٩–١٠: حل ورقتي ٢٠٢١ و٢٠١٨ — ودي أهم حاجة قبل الامتحان."]}, {"h": "الأساسيات من الصفر"}, {"en": "Voltage is the energy absorbed or expended as a unit charge moves through an element: v = dw/dq.", "ar": "الجهد = الطاقة لكل وحدة شحنة: v = dw/dq. وحدته الڤولت."}, {"en": "Current is the rate of charge flow: i = dq/dt.", "ar": "التيار = معدل مرور الشحنة: i = dq/dt. وحدته الأمبير."}, {"en": "Power is the rate of energy transfer: p = vi, and it is absorbed or supplied depending on the current direction.", "ar": "القدرة = حاصل ضرب الجهد في التيار: p = vi. لو التيار داخل من طرف الموجب يبقى العنصر بياخد قدرة (absorbed)، ولو خارج يبقى بيغذّي (supplied)."}, {"note": "مثال في الفيديو: q = 5t sin(4πt) مللي كولوم ← i = dq/dt = 5 sin(4πt) + 20πt cos(4πt) مللي أمبير، وعند t = 0.5 ثانية يطلع i = 10π = 31.4 مللي أمبير."}, {"en": "A dependent source has a value that depends on a voltage or current elsewhere in the circuit: VCVS, CCVS, VCCS, CCCS.", "ar": "المصدر التابع قيمته بتعتمد على جهد أو تيار في مكان تاني في الدايرة: VCVS و CCVS و VCCS و CCCS. المستقل قيمته ثابتة."}, {"note": "سؤال امتحان في الفيديو: احسب القدرة لكل عنصر وحدد absorbed ولا supplied — الحل -45 واط و18 واط و12 واط و15 واط. ابدأ دايمًا بتحديد اتجاه التيار والجهد."}, {"h": "المفاهيم الأساسية"}, {"list": ["الشحنة والتيار والجهد والقدرة والطاقة — وكل واحدة بوحدتها وتحويلاتها (ميكرو، مللي، كيلو).", "العنصر السلبي والعنصر الفعّال، وإشارة القدرة: موجب = بياخد، سالب = بيغذّي.", "المصادر المستقلة والتابعة، واتجاه مرجعي للتيار وآخر للجهد.", "الطاقة = تكامل القدرة على الزمن: w = ∫p dt."]}, {"note": "أي سؤال «احسب القدرة» بيبدأ بسؤالين: اتجاه التيار إيه؟ والجهد بين طرفين إيه؟ بعدهم الإشارة تبقى واضحة."}, {"h": "القوانين الأساسية"}, {"en": "Elements in series carry the same current, and their equivalent resistance is the sum: Req = R1 + R2 + ... + RN.", "ar": "عناصر على التوالي بيمر فيها نفس التيار، ومكافئها مجموع المقاومات."}, {"en": "The voltage divider gives vn = Rn/(R1+...+RN) × v.", "ar": "قانون مقسّم الجهد: الجهد على أي مقاومة = نسبتها من المجموع × الجهد الكلي."}, {"en": "Elements in parallel have the same voltage, and 1/Req = 1/R1 + 1/R2 + ...", "ar": "التوازي: نفس الجهد، ومقلوب المكافئ = مجموع المقلوبات."}, {"en": "KCL: the sum of currents entering a node is zero. KVL: the sum of voltages around a loop is zero.", "ar": "كيرشوف للتيار: مجموع التيارات الداخلة لعقدة = صفر. وكيرشوف للجهد: مجموع الجهود حول أي مسار مقفول = صفر."}, {"note": "مقسّم التيار: التيار في فرع = تيار الدخل × (مقاومة الفرع التاني ÷ مجموع المقاومتين). وتحويل نجمة-دلتا لما الدايرة تبقى مش توالي ولا توازي."}, {"h": "طرق التحليل"}, {"en": "Nodal analysis writes KCL at every non-reference node and solves for the node voltages.", "ar": "تحليل العُقد: بنكتب كيرشوف للتيار عند كل عقدة (ما عدا المرجع) والمجهول جهود العُقد."}, {"en": "Mesh analysis writes KVL for every mesh and solves for the mesh currents.", "ar": "تحليل الميش: بنكتب كيرشوف للجهد لكل مسار مقفول والمجهول تيارات الميش."}, {"note": "مثال محلول في الفيديو (نفس مسألة nodal): عقدة ١: v1/5 + (v1-v2)/2 = 2، وعقدة ٢: (v2-v1)/2 + v2/3 = 0 ← 7v1 - 5v2 = 20 و -3v1 + 5v2 = 0 ← v1 = 5 ڤولت و v2 = 3 ڤولت."}, {"list": ["لو فيه مصدر جهد بين عقدتين: supernode.", "لو فيه مصدر تيار مشترك بين ميشين: supermesh.", "اختار اللي معادلاته أقل: عُقد أقل من ميشات ← nodal، والعكس."]}, {"h": "الأوب أمب"}, {"en": "The ideal op amp has infinite gain and infinite input resistance, so v+ = v- and no current enters the inputs.", "ar": "المكبر المثالي: تكبير لا نهائي ومقاومة دخل لا نهائية ← v+ = v- والتيار الداخل للطرفين = صفر."}, {"en": "Inverting amplifier: vo = -(Rf/R1) vi.", "ar": "المكبر العاكس: الخرج = سالب نسبة مقاومة التغذية على مقاومة الدخل × الدخل."}, {"en": "Non-inverting amplifier: vo = (1 + Rf/R1) vi.", "ar": "غير العاكس: الخرج = (١ + Rf/R1) × الدخل."}, {"list": ["المكبر العاكس: الإشارة والدخل على نفس الطرف (السالبة) ← إشارة الخرج مقلوبة.", "الوحدة (buffer): الخرج = الدخل، بيستخدم عشان يعزل الحمل.", "الجامع (summing): مجموع الدخلات كل واحد بمقاومته.", "السؤال الشائع: احسب الكسب، وبعدها تيار الخرج والخسارة في المقاومات."]}, {"h": "الترانزستور والذاكرة والدايود"}, {"en": "For a transistor dc bias: IB = (VBB - VBE)/(RB + (β+1)RE), then IC = β IB and VCE = VCC - IC RC - IE RE.", "ar": "انحياز الترانزستور: من الدخل نحسب IB، وبعدها IC = β·IB، وبعدها VCE من معادلة مسار الخرج."}, {"note": "مثال الفيديو: 2N3904 و β = 200 و VCC = 30 ڤولت و R1 = 22k و R2 = 10k و RC = 1k و RE = 1k — المطلوب VB و VE و VC و VCE و IB و IE و IC."}, {"en": "MOSFET regions: cutoff when VGS < VT, ohmic/triode when VDS < VGS - VT, saturation when VDS >= VGS - VT.", "ar": "مناطق الـ MOSFET: قطع لو VGS < VT، ومقاومة متغيرة (ohmic) لو VDS أصغر من VGS - VT، وتشبع لو أكبر."}, {"en": "A diode conducts when forward biased with about 0.7 V across it (silicon), and blocks in reverse.", "ar": "الدايود بيوصّل في الأمامي بجهد ٠.٧ ڤولت عليه (سليكون)، وبيمنع في العكسي."}, {"note": "شابتر ٩ في الكتاب هو الذاكرة (SRAM و DRAM) — الفيديو بيعدي عليه مع الدايود في نفس الجزء."}, {"h": "ورقة ٢٠٢١ محلولة (كاملة)"}, {"list": ["سؤال ٢-أ: ميش بمعادلتين ← -45 + 18I1 - 12I2 = 0 و 24I2 - 12I1 = -30 ← I1 = 2.5 أمبير و I2 = 0 (الفرع التاني مش شايل تيار).", "سؤال ٤-ج: خلية DRAM = ترانزستور + مكثف تخزين، والـ address line على البوابة والـ bit line على المصرف، وأرخص وأبسط بت لكل بت، ومحتاجة refresh لأن المكثف بيفرغ.", "باقي الورقة: تراكب، وثيفينين ونورتون، وأوب أمب، وDAC، وCMOS — كلها محلولة في نفس الجزء."]}, {"note": "الورقة نفسها على الموقع في فهرس الامتحانات (فاينل ٢٠٢١) مع الإجابة النموذجية — حل الفيديو ده يتبص جنبها."}, {"h": "ورقة ٢٠١٨ محلولة (كاملة)"}, {"list": ["سؤال ٢ ب-٣: VGS = 3 ڤولت أكبر من VT، و VGS - VT = 2 ڤولت، و VDS = 1.5 ڤولت أصغر من 2 ← الترانزستور في منطقة ohmic/triode، و ID = (10 - 1.5)/630 = 13.5 مللي أمبير.", "سؤال ٩: تراكب بنودال — مصدر الجهد لوحده يدّي V1 = 1.38 ڤولت، ومصدر التيار لوحده يدّي V2 = 4.6 ڤولت ← V = 5.98 ڤولت.", "باقي الورقة: أساسيات أشباه الموصلات، وBJT، ودايود ومقوّم، وأوب أمب، وثيفينين ونورتون."]}, {"note": "ورقة ٢٠١٨ على الموقع في فهرس الامتحانات، ومعاها الإجابة النموذجية من فولدر الدرايف."}, {"h": "إزاي تستعمل المراجعة دي"}, {"list": ["لو الوقت ضيق: الجزء ١ (الأساسيات) + الجزء ٧ (المكبر) + الجزء ٨ (الترانزستور والدايود) + الجزئين ٩ و١٠ (الورق).", "لو معاك يوم: امشي بالترتيب ١ لحد ١٠ وخد كل جزء مع تبويب الشرح بتاع محاضرته.", "بعد كل جزء: افتح الاختبار هنا، وحل الورقة الحقيقية في فهرس الامتحانات بالوقت."]}], "summary": "<p><b>ليلة الامتحان</b> — مراجعة المنهج كله في ١٠ أجزاء، آخر جزئين حل ورقتي ٢٠٢١ و٢٠١٨.</p><p><b>الأساسيات (جزء ١):</b> v = dw/dq و i = dq/dt و p = vi، والعنصر بياخد قدرة لو التيار داخل من الموجب، والمصادر التابعة أربع أنواع VCVS و CCVS و VCCS و CCCS.</p><p><b>شابتر ١ و٢:</b> الشحنة والتيار والجهد والقدرة، والعنصر المستقل والتابع؛ وبعدها أوم والتوالي والتوازي ومقسّم الجهد ومقسّم التيار وكيرشوف ونجمة-دلتا.</p><p><b>شابتر ٣:</b> العُقد والميش والـ supernode والـ supermesh — والمثال المحلول: v1 = 5 و v2 = 3 ڤولت.</p><p><b>المكثف والملف:</b> i = C dv/dt و v = L di/dt، وفي الـ dc المكثف مفتوح والملف قفلة، والطاقة ½Cv² و ½Li².</p><p><b>شابتر ٦:</b> التراكب وثيفينين ونورتون وأقصى قدرة عند RL = Rth.</p><p><b>المكبر العملي:</b> v+ = v- والتيار صفر، والعاكس -Rf/R1 وغير العاكس 1+Rf/R1.</p><p><b>شابتر ٨ و٩ والدايود:</b> انحياز الترانزستور ومناطق الـ MOSFET والدايود ٠.٧.</p><p><b>الورقتين:</b> ٢٠٢١ (ميش I1 = 2.5 و I2 = 0، وخلية DRAM) و٢٠١٨ (MOSFET في ohmic و ID = 13.5 مللي أمبير، وتراكب V = 5.98 ڤولت).</p>", "points": ["v = dw/dq و i = dq/dt و p = vi — التلاتة دول أساس كل سؤال في الورقة الأولى.", "القدرة موجبة = العنصر بياخد، سالبة = بيغذّي. حدد اتجاه التيار والجهد قبل الإشارة.", "المصدر المستقل قيمته ثابتة، والتابع قيمته بتعتمد على جهد أو تيار في الدايرة (VCVS و CCVS و VCCS و CCCS).", "التوالي: نفس التيار، والمكافئ مجموع. التوازي: نفس الجهد، ومقلوب المكافئ مجموع المقلوبات.", "مقسّم الجهد: vn = Rn/ΣR × v. مقسّم التيار: Ii = I × (R الأخرى ÷ المجموع).", "كيرشوف: مجموع التيارات عند عقدة = صفر، ومجموع الجهود حول مسار مقفول = صفر.", "المكبر المثالي: v+ = v- والتيار الداخل صفر. العاكس -Rf/R1 وغير العاكس 1+Rf/R1.", "MOSFET: قطع لو VGS < VT، وohmic لو VDS < VGS - VT، وتشبع لو VDS أكبر.", "الترانزستور: IC = β·IB، و VCE = VCC - IC RC - IE RE.", "الدايود: ٠.٧ ڤولت في الأمامي، ومفتوح في العكسي (سليكون).", "ورقة ٢٠٢١: الميش يدّي I1 = 2.5 أمبير و I2 = 0، وخلية DRAM = ترانزستور + مكثف ومحتاجة refresh.", "ورقة ٢٠١٨: MOSFET في ohmic و ID = 13.5 مللي أمبير، والتراكب يدّي 5.98 ڤولت.", "قبل الامتحان: حل الورقتين بالوقت، وابدأ بالسؤال اللي متأكد منه."], "laws": [{"n": "التيار من الشحنة", "f": "i=\\frac{dq}{dt}", "ar": "معدل مرور الشحنة."}, {"n": "الجهد", "f": "v=\\frac{dw}{dq}", "ar": "الطاقة لكل وحدة شحنة."}, {"n": "القدرة", "f": "p=vi=\\frac{dw}{dt}", "ar": "موجبة = absorbed، سالبة = supplied."}, {"n": "مكافئ التوالي والتوازي", "f": "R_{eq}=R_1+R_2+\\cdots\\quad\\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2}+\\cdots", "ar": "توالي جمع، توازي مقلوبات."}, {"n": "مقسّم الجهد", "f": "v_n=\\frac{R_n}{R_1+R_2+\\cdots+R_N}\\,v", "ar": "الجهد على أي مقاومة بنسبتها."}, {"n": "كيرشوف", "f": "\\sum i_{node}=0\\qquad\\sum v_{loop}=0", "ar": "للتيار عند العقدة، وللجهد حول المسار."}, {"n": "تيار المكثف", "f": "i=C\\frac{dv}{dt}", "ar": "وبالتالي مفتوح في الـ dc."}, {"n": "جهد الملف", "f": "v=L\\frac{di}{dt}", "ar": "وبالتالي قفلة في الـ dc."}, {"n": "طاقة المكثف والملف", "f": "w_C=\\tfrac{1}{2}Cv^2\\qquad w_L=\\tfrac{1}{2}Li^2", "ar": "الطاقة المخزنة."}, {"n": "ثيفينين وأقصى قدرة", "f": "R_L=R_{th}\\Rightarrow P_{max}=\\frac{V_{th}^2}{4R_{th}}", "ar": "أقصى نقل قدرة."}, {"n": "كسب المكبر العملي", "f": "\\frac{v_o}{v_i}=-\\frac{R_f}{R_1}\\quad\\text{or}\\quad 1+\\frac{R_f}{R_1}", "ar": "عاكس أو غير عاكس."}, {"n": "انحياز الترانزستور", "f": "I_C=\\beta I_B\\qquad V_{CE}=V_{CC}-I_C R_C-I_E R_E", "ar": "من الدخل للخرج."}, {"n": "مناطق الـ MOSFET", "f": "V_{DS}<V_{GS}-V_T\\Rightarrow\\text{ohmic}", "ar": "ولو أكبر يبقى تشبع."}, {"n": "الدايود في الأمامي", "f": "V_D\\approx0.7\\text{ V (Si)}", "ar": "و٠.٣ للجرمانيوم."}], "words": [{"w": "charge", "ar": "الشحنة", "pr": "تشارج"}, {"w": "voltage", "ar": "الجهد", "pr": "ڤولتيج"}, {"w": "current", "ar": "التيار", "pr": "كارِنت"}, {"w": "power", "ar": "القدرة", "pr": "باوَر"}, {"w": "absorbed", "ar": "بياخد قدرة", "pr": "أبزوربد"}, {"w": "supplied", "ar": "بيغذّي قدرة", "pr": "سَپلايد"}, {"w": "dependent source", "ar": "مصدر تابع", "pr": "ديپِندِنت سورس"}, {"w": "node", "ar": "عقدة", "pr": "نود"}, {"w": "supernode", "ar": "عقدة مركبة", "pr": "سوپَرنود"}, {"w": "series", "ar": "توالي", "pr": "سيريز"}, {"w": "parallel", "ar": "توازي", "pr": "پارالِل"}, {"w": "voltage divider", "ar": "مقسّم الجهد", "pr": "ڤولتيج دِڤايدَر"}, {"w": "current divider", "ar": "مقسّم التيار", "pr": "كارِنت دِڤايدَر"}, {"w": "superposition", "ar": "التراكب", "pr": "سوپَرپوزيشِن"}, {"w": "Thevenin", "ar": "ثيفينين", "pr": "ثيفينين"}, {"w": "Norton", "ar": "نورتون", "pr": "نورتون"}, {"w": "maximum power transfer", "ar": "أقصى نقل قدرة", "pr": "ماكسيمَم باوَر ترانسفَر"}, {"w": "inverting amplifier", "ar": "المكبر العاكس", "pr": "إنڤيرتِنج أمپليفايَر"}, {"w": "non-inverting", "ar": "غير العاكس", "pr": "نون إنڤيرتِنج"}, {"w": "bias", "ar": "الانحياز", "pr": "بايَس"}, {"w": "cutoff", "ar": "القطع", "pr": "كت أوف"}, {"w": "saturation", "ar": "التشبع", "pr": "ساتشوريشِن"}, {"w": "ohmic region", "ar": "المنطقة الأومية", "pr": "أومِك ريجِن"}, {"w": "refresh", "ar": "إعادة الشحن", "pr": "ريفريش"}, {"w": "DRAM cell", "ar": "خلية الذاكرة الديناميكية", "pr": "دي رام سِل"}], "files": [], "exam": {"title": "اختبار ليلة الامتحان — مراجعة شاملة", "qs": [{"q": {"q": "Voltage is defined as:", "qAr": "الجهد بيتعرف إزاي؟", "why": "v = dw/dq — طاقة لكل وحدة شحنة."}, "opts": [{"t": "energy per unit charge"}, {"t": "charge per second"}, {"t": "power per unit time"}, {"t": "resistance times charge"}], "a": 0}, {"q": {"q": "A power of -45 W for an element means the element:", "qAr": "قدرة -٤٥ واط معناها إيه؟", "why": "الإشارة السالبة = بيغذّي قدرة."}, "opts": [{"t": "supplies 45 W"}, {"t": "absorbs 45 W"}, {"t": "has 45 ohm"}, {"t": "is broken"}], "a": 0}, {"q": {"q": "Elements in series always have the same:", "qAr": "عناصر على التوالي بينها إيه مشترك؟", "why": "نفس التيار بيمر فيها."}, "opts": [{"t": "current"}, {"t": "voltage"}, {"t": "power"}, {"t": "resistance"}], "a": 0}, {"q": {"q": "For an ideal op amp, the current into each input is:", "qAr": "في المكبر المثالي التيار الداخل للطرفين؟", "why": "مقاومة دخل لا نهائية ← التيار صفر."}, "opts": [{"t": "zero"}, {"t": "infinite"}, {"t": "equal to the output current"}, {"t": "half the input current"}], "a": 0}, {"q": {"q": "An inverting amplifier with Rf = 20k and R1 = 2k has a gain of:", "qAr": "مكبر عاكس بـ Rf=20k و R1=2k كسبه كام؟", "why": "-Rf/R1 = -10."}, "opts": [{"t": "-10"}, {"t": "10"}, {"t": "-11"}, {"t": "0.1"}], "a": 0}, {"q": {"q": "A MOSFET is in the ohmic region when:", "qAr": "الـ MOSFET في المنطقة الأومية إمتى؟", "why": "لما VDS أصغر من VGS - VT."}, "opts": [{"t": "VDS < VGS - VT"}, {"t": "VDS > VGS - VT"}, {"t": "VGS < VT"}, {"t": "VDS = 0 always"}], "a": 0}, {"q": {"q": "A DRAM cell stores a bit as:", "qAr": "خلية الـ DRAM بتخزن البت إزاي؟", "why": "شحنة على مكثف + ترانزستور، وعشان كده محتاجة refresh."}, "opts": [{"t": "charge on a capacitor"}, {"t": "current in an inductor"}, {"t": "magnetic field"}, {"t": "a fuse state"}], "a": 0}]}}
        },
        {
          "n": 9,
          "t": "ساعات على الامتحان",
          "d": "المكبر العملياتي Op Amp — شابتر ٥ و١٦ اللي علينا بس · شرح من الصفر",
          "dur": "33:17",
          "pages": 0,
          "video": "https://github.com/att645355/study/releases/download/media-v5/assets__semi__l9_opamp.mp4",
          "poster": "media/semi/l3-poster.jpg",
          "ready": true,
          "examLinks": [],
          "content": {
            "sharh": [
              {
                "h": "المحاضرة دي عن إيه"
              },
              {
                "note": "شرح المكبر العملياتي (Op Amp) من الصفر — شابتر ٥ و١٦ اللي علينا في المنهج بس، من غير أي زيادة."
              },
              {
                "h": "المكبر المثالي"
              },
              {
                "en": "For an ideal op amp the voltage difference between the two inputs is zero, and no current flows into either input.",
                "ar": "المكبر المثالي: v+ = v- والتيار الداخل للطرفين = صفر، لأن مقاومة الدخل لا نهائية والتكبير لا نهائي."
              },
              {
                "h": "أشهر دائرتين"
              },
              {
                "en": "Inverting amplifier: vo = -(Rf/R1) vi. Non-inverting: vo = (1 + Rf/R1) vi.",
                "ar": "المكبر العاكس: الخرج = سالب (Rf/R1) × الدخل. وغير العاكس: الخرج = (1 + Rf/R1) × الدخل."
              },
              {
                "note": "اتفرج على الفيديو مع ورقة وقلم — الجزء ده بيتسأل عليه في الامتحان كل سنة تقريبًا."
              }
            ],
            "summary": "<p><b>ساعات على الامتحان</b> — شرح المكبر العملياتي Op Amp من الصفر، شابتر ٥ و١٦ اللي علينا بس.</p><p><b>المكبر المثالي:</b> v+ = v- والتيار الداخل = صفر.</p><p><b>العاكس:</b> -Rf/R1. <b>غير العاكس:</b> 1 + Rf/R1.</p>",
            "points": [
              "المكبر المثالي: v+ = v- والتيار الداخل للطرفين صفر.",
              "المكبر العاكس: الكسب = -Rf/R1 (الخرج مقلوب).",
              "غير العاكس: الكسب = 1 + Rf/R1.",
              "الفيديو بيشرح من الصفر — شابتر ٥ و١٦ اللي علينا بس."
            ],
            "laws": [],
            "words": [],
            "files": [],
            "exam": {
              "title": "اختبار سريع على المكبر العملياتي",
              "qs": []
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
function scoreGet(c,l){try{var v=JSON.parse(localStorage.getItem('ma.score.'+key(c,l))||'null');return (v&&typeof v==='object'&&typeof v.s==='number')?v:null}catch(e){return null}}
function scoreSet(c,l,v){try{localStorage.setItem('ma.score.'+key(c,l),JSON.stringify(v))}catch(e){}}
function ansGet(c,l){try{return JSON.parse(localStorage.getItem('ma.ans.'+key(c,l))||'{}')||{}}catch(e){return {}}}
function ansSet(c,l,v){try{localStorage.setItem('ma.ans.'+key(c,l),JSON.stringify(v))}catch(e){}}
function lecNo(l){return l.tag?esc(l.tag):'محاضرة '+ar(l.n)}
function visLecs(c){return (c.lectures||[]).filter(function(l){return !l.hidden})}
function doneCount(c){var n=0;visLecs(c).forEach(function(l){if(isDone(c,l))n++});return n}
function contentReady(l){return !!(l.content&&((l.content.sharh&&l.content.sharh.length)||l.content.summary||(l.content.points&&l.content.points.length)||(l.content.exam&&l.content.exam.qs&&l.content.exam.qs.length)||(l.content.words&&l.content.words.length)))}

function thumb(c,size){
  return '<div class="mathumb'+(c.photo?' plogo':'')+'"><img loading="lazy" decoding="async" src="'+esc(c.logo)+'" alt=""></div>';
}

/* ---------- course list ---------- */
function coursesPage(){
  document.body.classList.add("ma-mode");
  document.title="الكورسات";
  var h='<div class="ma malight"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/\'">'+I.back+'</button>'
    +'</div>'
    +'<div class="mawrap"><div class="masec">بنك الامتحانات</div><div class="malist">'
    +'<div class="marow" onclick="location.href=\'exams/\'">'
      +'<div class="mathumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="width:22px;height:22px"><path d="M14 3.5H7.5A2 2 0 005.5 5.5v13a2 2 0 002 2h9a2 2 0 002-2V8z"/><path d="M14 3.5V8h4.5"/><path d="M9 12.5h6M9 16h4"/></svg></div>'
      +'<div class="marowtxt"><b>امتحانات فاينل وميدتيرم قديمة</b><small>٦ مواد · من ٢٠١٤ لـ٢٠٢٦</small></div>'
      +'<div class="marowacts"><span class="masoon">جديد</span></div>'
    +'</div></div>'
    +'<div class="masec">كورسات الكلية <span>'+ar(DATA.courses.length)+'</span></div><div class="malist">';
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
            +'<button class="mabtn primary" id="maResume">'+(resume?'<span>'+I.play+'</span>':'')+(resume?'كمّل من '+lecNo(resume):'متابعة')+'</button>'
            +'<button class="mabtn ghost'+(isFollow(c)?' on':'')+'" id="maFollow">'+I.heart+'<span>متابع</span></button>'
          +'</div>'
          +'<div class="maprog"><div class="maprogbar"><i style="width:'+pct+'%"></i></div><span>خلصت '+ar(dn)+' من '+ar(n)+'</span></div>'
        +'</div>'
        +'<div class="cover'+(c.photo?' plogo':'')+'"><img loading="lazy" decoding="async" src="'+esc(c.logo)+'" alt="'+esc(c.name)+'"></div>'
      +'</div>'
      +'<div class="masec">المحاضرات <span>'+(n?ar(n):'')+'</span></div>';
  if(!n){
    h+='<div class="maempty"><img class="'+(c.photo?'plogo':'')+'" src="'+esc(c.logo)+'" alt=""><b>المحتوى بيتجهز</b><p>أول ما تخلص المحاضرة الأولى هتلاقيها هنا: الشرح، أهم الكلمات، الملخص، أهم النقاط، ملفات المحاضرة، والاختبار.</p></div>';
  }else{
    h+='<div class="malist">';
    visLecs(c).forEach(function(l){
      var sc0=scoreGet(c,l);
      h+='<div class="marow'+(isDone(c,l)?' done':'')+'" onclick="location.hash=\'#/c/'+c.id+'/'+l.n+'\'">'
        +'<div class="mathumb'+(c.photo?' plogo':'')+'"><img loading="lazy" decoding="async" src="'+esc(c.logo)+'" alt="">'+(l.tag?'':'<span class="num">'+ar(l.n)+'</span>')+'</div>'
        +'<div class="marowtxt"><span class="lecno">'+lecNo(l)+'</span><b>'+esc(l.t)+'</b><small>'+esc(l.d)+'</small></div>'
        +'<div class="marowacts">'
          +(sc0?'<span class="mascore">'+ar(sc0.s)+'/'+ar(sc0.t)+'</span>':(isDone(c,l)?'<span class="madone">'+I.check+'</span>':''))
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
    +'<div><b>٣ · نختبر</b><span>ملخص وأهم نقاط واختبار على شكل الامتحان — سلّم الاختبار تتسجل درجتك وتتعلّم المحاضرة إنها خلصت.</span></div>'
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
      h+='<button class="mabtn ghost exshow" data-q="'+q.no+'">الإجابة النموذجية للسؤال</button></div>';
      h+='</div>';
    });
    h+='<div class="exgradebar"><button class="mabtn primary" id="exGrade">صحّح الامتحان وطلّع النتيجة</button>'
      +'<button class="mabtn ghost" id="exClear">امسح إجاباتي</button></div>';
    h+='<div class="exres" id="exRes" hidden></div>';
  }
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
  wire();
}

/* ---------- lecture page ---------- */
var TAB=0;
var TABS=["الشرح","أهم الكلمات","ملخص المحاضرة","أهم النقاط","القوانين","ملفات المحاضرة","الاختبار"];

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
  document.body.classList.add("ma-mode");
  document.title=l.t;
  TAB=0;
  var vis=visLecs(c), idx=vis.indexOf(l), next=vis[idx+1];
  if(idx<0){idx=c.lectures.indexOf(l);next=c.lectures[idx+1]}
  var meta=[];
  if(l.dur)meta.push(ar(l.dur));
  if(l.pages)meta.push(ar(l.pages)+' صفحة');
  meta.push(l.ready?'جاهزة':'المحتوى بيتجهز');
  var scLec=scoreGet(c,l); if(scLec)meta.push('درجة الاختبار: '+ar(scLec.s)+' من '+ar(scLec.t));

  var h='<div class="ma"><div class="matop">'
    +'<button class="macircle" onclick="location.hash=\'#/c/'+c.id+'\'">'+I.back+'</button>'
    +'<button class="macircle" data-favlec="'+key(c,l)+'" id="maTopFav" aria-label="مفضلة">'+I.heart+'</button>'
    +'</div><div class="mawrap narrow">'
    +'<div class="mavideo'+(l.yt&&!l.video?' yt':'')+'">';
  var mdir=c.dir||'media/semi';
  var vurl=l.video||(mdir+'/l'+l.n+'.mp4');
  if(l.video){
    h+='<video id="maVid" playsinline preload="metadata" data-cid="'+esc(c.id)+'" data-ln="'+esc(l.n)+'"'+(l.poster?' poster="'+esc(l.poster)+'"':'')+' src="'+esc(l.video)+'">'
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
      +((l.parts&&l.parts.length)?'<div class="maparts">'+partsRow(l)+'</div>':'');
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
    +'<div class="malecno">'+lecNo(l)+' · '+esc(c.name)+'</div>'
    +'<h1 class="malecTitle">'+esc(l.t)+'</h1>'
    +'<p class="malecSub">'+esc(l.d)+'</p>'
    +'<div class="malecmeta">'+meta.map(function(m){return '<span>'+esc(m)+'</span>'}).join('<span class="dotsep"></span>')+'</div>'
    +'<div class="malecacts">'
      +((l.examLinks&&l.examLinks.length)?l.examLinks.map(function(x){return '<button class="mabtn ghost" onclick="location.hash=\'#/c/'+c.id+'/x/'+x.y+'\'">'+esc(x.t)+'</button>'}).join(''):'')
      +(next?'<button class="mabtn ghost" onclick="location.hash=\'#/c/'+c.id+'/'+next.n+'\'">اللي بعدها · '+lecNo(next)+'</button>':'')
      +(l.parts&&l.parts.length?'<button class="mabtn ghost" id="maFromStart" type="button">من الأول</button>':'')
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
    renderMath(pane);
    if(i===6)setTimeout(examRestore,0)
    pane.style.animation="none";void pane.offsetWidth;pane.style.animation="";
    wire();
  }
  document.querySelectorAll(".matab").forEach(function(b){b.onclick=function(){showTab(+b.getAttribute("data-tab"))}});
  var _showTab=showTab;
  try{var ab=document.querySelector(".matab.on");if(ab&&ab.scrollIntoView)ab.scrollIntoView({inline:"center",block:"nearest"})}catch(e){}
  showTab(startTab);
  wire();
  if(startTab===6)examRestore();
  wireVideo();
  var fsb=document.getElementById("maFromStart");
  if(fsb)fsb.onclick=function(){
    var v=document.getElementById("maVid");if(!v)return;
    try{localStorage.removeItem("ma.pos."+((v.getAttribute("src")||"").split("?")[0]))}catch(e){}
    try{v.currentTime=0}catch(e){}
    v.play().catch(function(){});
  };
  var wantPart=startPart;
  if(!wantPart){try{wantPart=+localStorage.getItem("ma.last.part."+c.id+"."+l.n)||0}catch(e){}}
  if(wantPart>0){var pbs=document.querySelectorAll(".maparts .mapart:not(.ph)");if(pbs[wantPart-1])pbs[wantPart-1].click()}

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

function partsRow(l){
  var out='', g=l.groups||[];
  l.parts.forEach(function(pp,i){
    for(var k=0;k<g.length;k++){if(g[k].at===i)out+='<div class="mapartgrp">'+esc(g[k].t)+'</div>'}
    if(pp.ph){out+='<button type="button" class="mapart ph" disabled><b>'+esc(pp.name)+'</b><small>لسه</small></button>';return}
    out+='<button type="button" class="mapart'+(i===0?' on':'')+'" data-part="'+(i+1)+'" onclick="MA.maPart(this,\''+pp.video+'\','+(i+1)+')">'
      +'<b>'+esc(pp.name||('Part '+(i+1)))+'</b>'+(pp.dur?'<small>'+esc(pp.dur)+'</small>':'')+'</button>';
  });
  return out;
}
function maPart(btn,url,idx){
  var v=document.getElementById("maVid");if(!v||!url)return;
  v.src=url;v.load();
  try{
    var cid=v.getAttribute("data-cid")||"",ln=v.getAttribute("data-ln")||"";
    if(cid&&ln)localStorage.setItem("ma.last.part."+cid+"."+ln,String(idx||1));
    localStorage.setItem("ma.last",JSON.stringify({cid:cid,ln:ln,part:idx||1,at:Date.now()}));
  }catch(e){}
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
  var ek=key(c,l);
  if(!EXSHUF[ek]){try{EXSHUF[ek]=JSON.parse(localStorage.getItem("ma.shuf."+ek)||"null")}catch(e){}}
  if(!EXSHUF[ek]||!EXSHUF[ek].length){EXSHUF[ek]=balancedExam(ex.qs);try{localStorage.setItem("ma.shuf."+ek,JSON.stringify(EXSHUF[ek]))}catch(e){}}
  var sq=EXSHUF[ek];
  var h=(ex.title?'<div class="masec" style="margin:0 2px 12px">'+esc(ex.title)+'</div>':'');
  h+='<div class="maexbar" id="maExBar"></div>';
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
  h+='<div class="maexfoot"><button class="mabtn primary" id="maExSubmit" type="button">سلّم الاختبار</button>'
    +'<button class="mabtn ghost" id="maExAgain" type="button" hidden>أعد المحاولة</button></div>';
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
  var _sb=document.getElementById("maExSubmit"); if(_sb)_sb.onclick=function(){examSubmit()};
  var _ab=document.getElementById("maExAgain"); if(_ab)_ab.onclick=function(){examAgain()};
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
      // نحفظ الإجابة، والدرجة والتسليم في الاختبار
      if(c&&l&&l.content&&l.content.exam){var a0=ansGet(c,l);a0[qi]=pick;ansSet(c,l,a0);examPaint();}
    };
  });
}

/* ---------- exam result ---------- */
function exCtx(){
  var hp=location.hash.split("/");
  var c=courseById(hp[2]||""); if(!c)return null;
  var ln=String(hp[3]||"").split("?")[0], l=null;
  c.lectures.forEach(function(x){if(String(x.n)===ln)l=x});
  if(!l||!l.content||!l.content.exam||!l.content.exam.qs||!l.content.exam.qs.length)return null;
  return {c:c,l:l};
}
function examPaint(){
  var bar=document.getElementById("maExBar"); if(!bar)return;
  var ctx=exCtx(); if(!ctx)return;
  var c=ctx.c,l=ctx.l,n=l.content.exam.qs.length;
  var ans=ansGet(c,l),sc=scoreGet(c,l),done=0;
  for(var k in ans){if(ans.hasOwnProperty(k)&&ans[k]!=null)done++}
  var sub=document.getElementById("maExSubmit"), ag=document.getElementById("maExAgain");
  if(sc){
    var pct=sc.t?Math.round(sc.s/sc.t*100):0;
    bar.innerHTML='<div class="maexres'+(pct>=50?' ok':' bad')+'">'
      +'<span class="maexbig">'+ar(sc.s)+' من '+ar(sc.t)+'</span>'
      +'<span class="maexpct">'+ar(pct)+'%</span>'
      +'<span class="maextag">'+I.check+' خلصت — الدرجة محفوظة</span></div>';
    if(sub)sub.hidden=true; if(ag)ag.hidden=false;
  }else{
    bar.innerHTML='<div class="maexprog">جاوبت <b>'+ar(done)+'</b> من '+ar(n)+'</div>';
    if(sub)sub.hidden=false; if(ag)ag.hidden=true;
  }
}
function examRestore(){
  var ctx=exCtx(); if(!ctx)return;
  var pane=document.getElementById("maPane"); if(!pane)return;
  var ans=ansGet(ctx.c,ctx.l);
  pane.querySelectorAll(".maq").forEach(function(q){
    var qi=q.getAttribute("data-q"),pick=ans[qi];
    if(pick==null)return;
    q.classList.add("done");
    var a=+q.getAttribute("data-a");
    q.querySelectorAll(".maopt").forEach(function(x){
      var oi=+x.getAttribute("data-o");
      if(oi===a)x.classList.add("right");
      else if(oi===+pick)x.classList.add("wrong");
    });
  });
  examPaint();
}
function examSubmit(){
  var ctx=exCtx(); if(!ctx)return;
  var c=ctx.c,l=ctx.l,pane=document.getElementById("maPane"); if(!pane)return;
  var ans=ansGet(c,l),qs=pane.querySelectorAll(".maq"),correct=0,total=qs.length,blank=0;
  qs.forEach(function(q){
    var qi=q.getAttribute("data-q"),a=+q.getAttribute("data-a"),pick=ans[qi];
    if(pick==null)blank++;
    else if(+pick===a)correct++;
  });
  if(blank>0){
    var msg='فاضل '+ar(blank)+' سؤال مش مجاوب فيهم. لو سلّمت كده هيتحسبوا غلط. تسلّم برضه؟';
    if(!window.confirm(msg))return;
  }
  scoreSet(c,l,{s:correct,t:total,at:Date.now()});
  DONE[key(c,l)]=1; lsSet("ma.done",DONE);
  examPaint();
  var bar=document.getElementById("maExBar");
  if(bar&&bar.scrollIntoView){try{bar.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}}
}
function examAgain(){
  var ctx=exCtx(); if(!ctx)return;
  var c=ctx.c,l=ctx.l;
  ansSet(c,l,{});
  try{localStorage.removeItem("ma.score."+key(c,l))}catch(e){}
  try{localStorage.removeItem("ma.shuf."+key(c,l))}catch(e){}
  delete EXSHUF[key(c,l)];
  if(DONE[key(c,l)]){delete DONE[key(c,l)];lsSet("ma.done",DONE)}
  var pane=document.getElementById("maPane");
  if(pane){pane.innerHTML=paneHTML(c,l,6);renderMath(pane);wire();examRestore();}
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
      +'<div class="pthumb'+(c.photo?' plogo':'')+'"><img loading="lazy" decoding="async" src="'+esc(c.logo)+'" alt=""></div>'
      +'<div class="ptxt"><b>'+esc(lec.t)+'</b><small>'+esc(c.name)+(lec.d?' · '+esc(lec.d):'')+'</small></div>'
      +'<button class="maico fav'+(isFav({id:key(c,lec)})?' on':'')+'" data-favlec="'+key(c,lec)+'" aria-label="مفضلة">'+I.heart+'</button>'
      +'<button class="pplay" aria-label="تشغيل">'+I.play+'</button>'
      +'</div>';
  }else{
    h+='<div class="pbody"><div class="pthumb'+(c.photo?' plogo':'')+'"><img loading="lazy" decoding="async" src="'+esc(c.logo)+'" alt=""></div><div class="pempty">مفيش محاضرات لسه</div></div>';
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
      if(FAV[key(c,l)])rows.push({c:c,t:l.t,s:c.name+' · '+lecNo(l),fav:'data-favlec="'+key(c,l)+'"',hash:'#/c/'+c.id+'/'+l.n});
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
        +'<div class="mathumb'+(r.c.photo?' plogo':'')+'"><img loading="lazy" decoding="async" src="'+esc(r.c.logo)+'" alt=""></div>'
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


/* ---------- ديسكريت: كورس جديد في كورسات الكلية (محاضرة ١ — ٦ أجزاء) ---------- */
DATA.courses.push({
 "id": "discrete",
 "name": "ديسكريت",
 "en": "Discrete Mathematics",
 "tag": "مادة كلية",
 "dir": "media/discrete",
 "logo": "media/discrete/logo.png?v=2",
 "desc": "الرياضيات المتقطعة (CS 441) — الشرح من ملف المحاضرة نفسه: من الصفر، الملف سطر بسطر، سبورة، وأسئلة. المحاضرة الواحدة بتتقسم أجزاء على نفس الصفحة.",
 "slots": [],
 "exams": [],
 "lectures": [
  {
    "n": 1,
    "t": "المنطق والقضايا",
    "d": "منطق القضايا: القضية، الروابط المنطقية، جدول الصدق، التكافؤ · ملف المحاضرة (٦ أجزاء)",
    "dur": "49:01",
    "parts": [
      {
        "name": "Part 1 · من الصفر ١",
        "dur": "6:52",
        "video": "https://github.com/att645355/study/releases/download/media-v6/assets__discrete__l1_p1.mp4"
      },
      {
        "name": "Part 2 · من الصفر ٢",
        "dur": "9:45",
        "video": "https://github.com/att645355/study/releases/download/media-v6/assets__discrete__l1_p2.mp4"
      },
      {
        "name": "Part 3 · الملف سطر بسطر ١",
        "dur": "9:56",
        "video": "https://github.com/att645355/study/releases/download/media-v6/assets__discrete__l1_p3.mp4"
      },
      {
        "name": "Part 4 · الملف سطر بسطر ٢",
        "dur": "8:05",
        "video": "https://github.com/att645355/study/releases/download/media-v6/assets__discrete__l1_p4.mp4"
      },
      {
        "name": "Part 5 · السبورة",
        "dur": "6:57",
        "video": "https://github.com/att645355/study/releases/download/media-v6/assets__discrete__l1_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة",
        "dur": "7:22",
        "video": "https://github.com/att645355/study/releases/download/media-v6/assets__discrete__l1_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v6/assets__discrete__l1_p1.mp4",
    "poster": "media/discrete/l1-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [
        {
          "h": "المنطق والقضية (Logic and Proposition)"
        },
        {
          "list": [
            "المنطق (Logic):",
            "بيحدد لغة رسمية لتمثيل المعرفة ولعمل استنتاجات منطقية.",
            "بيساعدنا نفهم إزاي نبني حجة صحيحة.",
            "منطق القضايا (Propositional logic)",
            "التعريف: القضية (proposition) هي جملة تبقى إما صح (True) أو غلط (False)."
          ]
        },
        {
          "list": [
            "أمثلة:",
            "جامعة بيت موجودة في منطقة أوكلاند في بيتسبرج. (صح)",
            "5 + 2 = 8. (غلط)",
            "النهارده بتمطر. (يا صح يا غلط)",
            "إزيك؟ السؤال مش قضية.",
            "x+5=3 لأن x مش محددة، فمش صح ومش غلط.",
            "2 عدد أولي. (صح)"
          ]
        },
        {
          "note": "القضية جملة تقدر تقول عنها \"دي صح\" أو \"دي غلط\". الجملة اللي مينفعش تحكم عليها مش قضية."
        },
        {
          "note": "يعني: \"2 + 2 = 4\" قضية (صح). \"2 + 2 = 5\" قضية (غلط). \"إيه ده؟\" سؤال، مش قضية. \"x + 5 = 3\" مش قضية لأن x مجهولة."
        },
        {
          "note": "القضية لازم يبقى ليها قيمة صدق واحدة بالظبط. \"النهارده بتمطر\" قضية لأن في الواقع هي يا صح يا غلط، حتى لو إنت متعرفش دلوقتي."
        },
        {
          "note": "الأوامر والأسئلة والتعجب مش قضايا. والجمل اللي فيها متغير مش محدد (زي x أو \"هي\") مش قضايا لأن مفيش حاجة محددة نحكم عليها."
        },
        {
          "h": "النفي (Negation)"
        },
        {
          "list": [
            "التعريف: لو p قضية، فالجملة \"ليس صحيحا أن p\" هي قضية تانية اسمها نفي p (negation). بنرمز لها ¬p وبتتقرأ not p.",
            "جدول الصدق (truth table) بيعرض العلاقة بين قيم الصدق (T أو F) لقضايا مختلفة.",
            "p  ¬p",
            "T  F",
            "F  T"
          ]
        },
        {
          "note": "النفي بيقلب القيمة: لو p صح، يبقى ¬p غلط. ولو p غلط، يبقى ¬p صح."
        },
        {
          "note": "مثال: p = \"10 عدد أولي\" (غلط). يبقى ¬p = \"10 مش عدد أولي\" (صح)."
        },
        {
          "note": "عند النفي بنقول \"مش صحيح إن...\" قدام الجملة كلها. مثال: الجملة It is raining today — نفيها يبقى It is not raining today، يعني النهارده مش بتمطر."
        },
        {
          "note": "مثال تاني من السلايد: الجملة There are other life forms on other planets — نفيها يبقى It is not the case that there are other life forms on other planets، وده معناه إنه مش صحيح إن فيه كائنات حية على كواكب تانية."
        },
        {
          "h": "الربط: and و or و xor (Conjunction, Disjunction, Exclusive or)"
        },
        {
          "list": [
            "العطف (Conjunction): القضية \"p و q\" ورمزها p ∧ q، بتبقى صح لما p و q الاتنين صح، وغلط غير كده.",
            "الفصل (Disjunction): القضية \"p أو q\" ورمزها p ∨ q، بتبقى غلط لما الاتنين غلط، وصح غير كده.",
            "ملحوظة: الـ or هنا شاملة (inclusive)، يعني p ∨ q صح لما p أو q أو الاتنين صح.",
            "الـ XOR (exclusive or): القضية p xor q ورمزها p ⊕ q، بتبقى صح لما واحدة بس بالظبط من p و q صح، وغلط غير كده."
          ]
        },
        {
          "why": "<table style=\"border-collapse:collapse;width:100%;font-size:14px;margin:6px 0\"><tr><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">p</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">q</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">p ∧ q</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">p ∨ q</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">p ⊕ q</th></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td></tr></table>"
        },
        {
          "note": "∧ يعني \"و\": لازم الاتنين صح. ∨ يعني \"أو\": يكفي واحد صح. ⊕ يعني \"واحد بس\": لو الاتنين صح بتبقى غلط."
        },
        {
          "note": "ركز في الفرق بين ∨ و ⊕: لما p و q الاتنين T، الـ ∨ بتدي T لكن الـ ⊕ بتدي F."
        },
        {
          "note": "مثال: p = \"2 عدد أولي\" (T)، q = \"6 عدد أولي\" (F). يبقى p ∧ q = F (لأن q غلط)، و p ∨ q = T (لأن p صح)، و p ⊕ q = T (واحدة بس صح)."
        },
        {
          "note": "لو عدد الصفوف في الجدول: لقضيتين p و q في 4 صفوف. لو في n قضية بسيطة، عدد الصفوف 2^n."
        },
        {
          "h": "الاستلزام (Implication)"
        },
        {
          "list": [
            "التعريف: القضية \"p تستلزم q\" ورمزها p → q بتسمى implication. بتبقى غلط لما p صح و q غلط، وصح في باقي الحالات.",
            "في p → q، الـ p بتسمى الفرض (hypothesis) و q بتسمى النتيجة (conclusion).",
            "p → q بتتقرأ بطرق متعددة متكافئة: if p then q (لو p يبقى q)؛ p only if q (p فقط لو q)؛ p is sufficient for q (p كافية لـ q)؛ q whenever p (q كل ما p)."
          ]
        },
        {
          "why": "<table style=\"border-collapse:collapse;width:100%;font-size:14px;margin:6px 0\"><tr><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">p</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">q</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">p → q</th></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td></tr></table>"
        },
        {
          "list": [
            "أمثلة:",
            "لو فريق Steelers كسب Super Bowl سنة 2013 يبقى 2 عدد أولي. (غلط ثم صح) ← صح",
            "لو النهارده تلات يبقى 2 × 3 = 8. (صح ثم غلط) ← غلط"
          ]
        },
        {
          "note": "فكر فيها كوعد: \"لو p يحصل، أنا هعمل q\". الوعد بيتكسر بس في حالة واحدة: p حصل و q ماحصلش. وده الصف الوحيد اللي فيه F."
        },
        {
          "note": "لو p ماحصلش (غلط)، الوعد ما اتكسرش، فالنتيجة T."
        },
        {
          "note": "الحالة المحيرة: p غلط. بنقول إن p → q صح تلقائيا. مثال: \"لو الشمس بتطلع من الغرب، يبقى 2 + 2 = 5\" صح لأن الفرض غلط."
        },
        {
          "note": "الحالة العملية: لو عندك p → q وعايز تعرف قيمتها، اسأل: هل p صح و q غلط؟ لو أيوه يبقى F، غير كده T."
        },
        {
          "h": "العكس والمعاكس والمعكوس (Converse, Contrapositive, Inverse)"
        },
        {
          "list": [
            "الـ converse (العكس) لـ p → q هو q → p.",
            "الـ contrapositive (المعاكس الإيجابي) لـ p → q هو ¬q → ¬p.",
            "الـ inverse (المعكوس) لـ p → q هو ¬p → ¬q.",
            "مثال: لو تلجت، المرور بيمشي ببطء. p: تلجت، q: المرور بطيء.",
            "العكس: لو المرور بطيء يبقى تلجت.",
            "المعاكس الإيجابي: لو المرور مش بطيء يبقى ما تلجتش.",
            "المعكوس: لو ما تلجتش المرور بيمشي بسرعة."
          ]
        },
        {
          "note": "من p → q بتطلع تلات جمل: العكس q → p، والمعاكس ¬q → ¬p، والمعكوس ¬p → ¬q."
        },
        {
          "note": "المهم: المعاكس (contrapositive) له نفس قيمة الصدق بتاعة الجملة الأصلية دايما. أما العكس والمعكوس فلأ."
        },
        {
          "note": "أسهل طريقة تحفظ: المعاكس = اقلب مكان الطرفين واعمل نفي للاتنين. العكس = اقلب بس. المعكوس = نفي بس."
        },
        {
          "note": "مثال يوضح ليه العكس مش مكافئ: \"لو الحيوان كلب فهو حيوان\" صح. عكسها \"لو حيوان فهو كلب\" غلط."
        },
        {
          "h": "الاستلزام الثنائي وبناء جدول الصدق (Biconditional and Truth Tables)"
        },
        {
          "list": [
            "التعريف: الـ biconditional p ↔ q (بتتقرأ p لو وبس لو q) بتبقى صح لما p و q ليهم نفس قيمة الصدق، وغلط غير كده.",
            "بناء جدول الصدق. مثال: ابني جدول صدق لـ (p ∨ q) ∧ (¬p ∨ q)",
            "الأسهل إننا نقسم الجملة لقضايا بسيطة وقضايا وسيطة.",
            "الصفوف: كل التركيبات الممكنة لقيم القضايا البسيطة: عددها 2^n."
          ]
        },
        {
          "why": "<table style=\"border-collapse:collapse;width:100%;font-size:14px;margin:6px 0\"><tr><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">p</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">q</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">¬p</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">p ∨ q</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">¬p ∨ q</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center;direction:ltr\">(p ∨ q) ∧ (¬p ∨ q)</th></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center;direction:ltr\">F</td></tr></table>"
        },
        {
          "note": "p ↔ q صح لما الاتنين متفقين (الاتنين T أو الاتنين F)."
        },
        {
          "note": "لعمل جدول: اكتب كل الصفوف الممكنة للقضايا البسيطة، وبعدين اعمل عمود لكل جزء صغير، وآخر عمود للجملة الكاملة."
        },
        {
          "note": "الجدول اللي فوق: العمود الأخير طلع زي q بالظبط (T F T F? لاحظ: الصف 1 T، الصف 2 F، الصف 3 T، الصف 4 F). يعني (p ∨ q) ∧ (¬p ∨ q) ≡ q."
        },
        {
          "note": "نصيحة: ابدأ بالأعمدة الصغيرة (¬p) وبعدين الأقواس وبعدين الجملة الكاملة. وخلي بالك من ترتيب الصفوف T T، T F، F T، F F."
        },
        {
          "h": "Glossary (قاموس المصطلحات)"
        }
      ],
      "words": [
        {
          "w": "Logic",
          "ar": "المنطق",
          "pr": "لوجيك"
        },
        {
          "w": "Proposition",
          "ar": "قضية",
          "pr": "بروبوزيشن"
        },
        {
          "w": "Truth value",
          "ar": "قيمة الصدق",
          "pr": "ترووث فاليو"
        },
        {
          "w": "Truth table",
          "ar": "جدول الصدق",
          "pr": "ترووث تيبل"
        },
        {
          "w": "Negation (¬)",
          "ar": "النفي",
          "pr": "نيجيشن"
        },
        {
          "w": "Conjunction (∧)",
          "ar": "العطف (و)",
          "pr": "كونجانكشن"
        },
        {
          "w": "Disjunction (∨)",
          "ar": "الفصل (أو)",
          "pr": "ديسجانكشن"
        },
        {
          "w": "Exclusive or (⊕)",
          "ar": "أو الحصرية",
          "pr": "إكسكلوسيف أور"
        },
        {
          "w": "Implication (→)",
          "ar": "الاستلزام",
          "pr": "إمبليكيشن"
        },
        {
          "w": "Hypothesis",
          "ar": "الفرض",
          "pr": "هايبوثيسيس"
        },
        {
          "w": "Conclusion",
          "ar": "النتيجة",
          "pr": "كونكلوجن"
        },
        {
          "w": "Converse",
          "ar": "العكس",
          "pr": "كونفرس"
        },
        {
          "w": "Contrapositive",
          "ar": "المعاكس الإيجابي",
          "pr": "كونتراپوزتيف"
        },
        {
          "w": "Inverse",
          "ar": "المعكوس",
          "pr": "إنفرس"
        },
        {
          "w": "Biconditional (↔)",
          "ar": "الاستلزام الثنائي",
          "pr": "بايكونديشنال"
        },
        {
          "w": "Compound proposition",
          "ar": "قضية مركبة",
          "pr": "كومباوند بروبوزيشن"
        }
      ],
      "points": [
        "قضية = جملة صح أو غلط",
        "السؤال والأمر مش قضايا",
        "جملة فيها متغير مجهول مش قضية",
        "¬p عكس قيمة p",
        "جدول النفي: T تبقى F وF تبقى T",
        "∧: كلهم صح",
        "∨: واحد على الأقل صح",
        "⊕: واحد بس بالظبط صح",
        "p → q غلط في حالة واحدة بس: T ثم F",
        "p هي الفرض وq هي النتيجة",
        "Contrapositive ≡ الأصلية",
        "Converse و inverse مش بالضرورة مكافئين للأصلية",
        "↔ صح لما القيمتين متفقتين",
        "عدد الصفوف = 2^n",
        "جزّء الجملة لأعمدة صغيرة"
      ],
      "exam": {
        "title": "اختبار المحاضرة ١ — منطق القضايا",
        "qs": [
          {
            "q": "Which one is a proposition? (A proposition is a sentence that is either true or false)",
            "opts": [
              {
                "t": "How are you?",
                "tAr": "إزاي حالك؟"
              },
              {
                "t": "x + 5 = 3"
              },
              {
                "t": "5 + 2 = 8"
              },
              {
                "t": "Close the door.",
                "tAr": "اقفل الباب."
              }
            ],
            "a": 2,
            "why": "5 + 2 = 8 غلط، بس ليها قيمة صدق فتبقى قضية. x + 5 = 3 ملها قيمة صدق لحد ما نحدد x، فمش قضية. السؤال والأمر مش جمل ينفع نقول عليها صح أو غلط.",
            "qAr": "أنهي واحدة قضية؟ (القضية جملة إما صح أو غلط)"
          },
          {
            "q": "If p is true and q is false, what is $p\\wedge q$?",
            "opts": [
              {
                "t": "True",
                "tAr": "صح"
              },
              {
                "t": "False",
                "tAr": "غلط"
              },
              {
                "t": "It depends",
                "tAr": "بيختلف"
              },
              {
                "t": "Undefined",
                "tAr": "مش معرّفة"
              }
            ],
            "a": 1,
            "why": "الـ and بتطلع صح بس لما الطرفين الاتنين صح.",
            "qAr": "لو p صح و q غلط، تبقى $p\\wedge q$ إيه؟"
          },
          {
            "q": "If p is true and q is true, what is $p\\oplus q$ (exclusive or)?",
            "opts": [
              {
                "t": "True",
                "tAr": "صح"
              },
              {
                "t": "False",
                "tAr": "غلط"
              },
              {
                "t": "It depends",
                "tAr": "بيختلف"
              },
              {
                "t": "Undefined",
                "tAr": "مش معرّفة"
              }
            ],
            "a": 1,
            "why": "الـ or الحصرية بتطلع صح لما واحد بس من الطرفين يكون صح.",
            "qAr": "لو p صح و q صح، تبقى $p\\oplus q$ (الـ or الحصرية) إيه؟"
          },
          {
            "q": "When is $p\\rightarrow q$ false?",
            "opts": [
              {
                "t": "p false and q true",
                "tAr": "p غلط و q صح"
              },
              {
                "t": "p true and q false",
                "tAr": "p صح و q غلط"
              },
              {
                "t": "Both false",
                "tAr": "الاتنين غلط"
              },
              {
                "t": "Both true",
                "tAr": "الاتنين صح"
              }
            ],
            "a": 1,
            "why": "الاستلزام بيبقى غلط بس لما الفرض صح والنتيجة غلط.",
            "qAr": "إمتى $p\\rightarrow q$ تبقى غلط؟"
          },
          {
            "q": "Which sentence is the contrapositive of $p\\rightarrow q$?",
            "opts": [
              {
                "t": "$q\\rightarrow p$"
              },
              {
                "t": "$\\neg p\\rightarrow\\neg q$"
              },
              {
                "t": "$\\neg q\\rightarrow\\neg p$"
              },
              {
                "t": "$\\neg p\\rightarrow q$"
              }
            ],
            "a": 2,
            "why": "عكس النقيض بيقلب الترتيب وينفي الطرفين.",
            "qAr": "أنهي جملة هي عكس النقيض (contrapositive) لـ $p\\rightarrow q$؟"
          }
        ]
      }
    }
  },
  {
    "n": 2,
    "t": "التكافؤات والقوانين",
    "d": "قوانين التكافؤ وتمثيل الصدق في الكمبيوتر، دي مورجان، والإثبات بالتحويل · ملف المحاضرة (٦ أجزاء)",
    "dur": "42:25",
    "parts": [
      {
        "name": "Part 1 · من الصفر",
        "dur": "6:48",
        "video": "https://github.com/att645355/study/releases/download/media-v7/assets__discrete__l2_p1.mp4"
      },
      {
        "name": "Part 2 · القوانين",
        "dur": "7:19",
        "video": "https://github.com/att645355/study/releases/download/media-v7/assets__discrete__l2_p2.mp4"
      },
      {
        "name": "Part 3 · الملف",
        "dur": "8:09",
        "video": "https://github.com/att645355/study/releases/download/media-v7/assets__discrete__l2_p3.mp4"
      },
      {
        "name": "Part 4 · الملف",
        "dur": "6:46",
        "video": "https://github.com/att645355/study/releases/download/media-v7/assets__discrete__l2_p4.mp4"
      },
      {
        "name": "Part 5 · السبورة",
        "dur": "6:24",
        "video": "https://github.com/att645355/study/releases/download/media-v7/assets__discrete__l2_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة",
        "dur": "7:00",
        "video": "https://github.com/att645355/study/releases/download/media-v7/assets__discrete__l2_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v7/assets__discrete__l2_p1.mp4",
    "poster": "media/discrete/l2-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [
        {
          "h": "مراجعة سريعة وحساب قيمة قضية مركبة"
        },
        {
          "list": [
            "نفترض p: 2 عدد أولي ← T",
            "q: 6 عدد أولي ← F",
            "احسب قيمة القضايا اللي جاية:",
            "¬p: F",
            "p ∧ q: F",
            "p ∧ ¬q: T",
            "p ∨ q: T",
            "p ⊕ q: T",
            "p → q: F",
            "q → p: T"
          ]
        },
        {
          "note": "لما p = T و q = F: النفي بتاع p بيبقى F، والـ and بتطلع F لأن واحدة غلط، والـ or بتطلع T لأن واحدة صح، والـ implication p → q بتطلع F لأن p صح و q غلط. خد بالك من p ∧ ¬q: q غلط، فـ ¬q صح، والاتنين مع بعض (p صح و ¬q صح) يبقى T."
        },
        {
          "note": "q → p بتطلع T، مع إن p → q كانت F. السبب إن ترتيب الطرفين بيفرق في الاستلزام: هنا الفرض (q) غلط، والفرض الغلط بيخلي الاستلزام صح تلقائيا. ده أوضح مثال على إن p → q مش زي q → p."
        },
        {
          "h": "تمثيل True و False في الكمبيوتر (Bits and Bitwise Operations)"
        },
        {
          "list": [
            "محتاجين نمثل قيمتين: صح وغلط.",
            "الكمبيوتر بيمثل البيانات والبرامج بـ 0 و 1.",
            "بت واحد (bit) كفاية لتمثيل قيمتين: 0 (غلط) أو 1 (صح).",
            "المتغير اللي بياخد 0 أو 1 اسمه متغير بولياني (Boolean variable).",
            "التعريف: سلسلة البتات (bit string) هي سلسلة من صفر بت أو أكتر. طول السلسلة = عدد البتات فيها.",
            "أمثلة:",
            "1011 0011 ∨ 0110 1010 = 1111 1011",
            "1011 0011 ∧ 0110 1010 = 0010 0010",
            "1011 0011 ⊕ 0110 1010 = 1101 1001"
          ]
        },
        {
          "why": "<table style=\"border-collapse:collapse;width:100%;font-size:14px;margin:6px 0\"><tr><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center\">p</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center\">q</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center\">p ∨ q</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center\">p ∧ q</th></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">1</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">1</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">1</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">1</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">1</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">0</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">1</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">0</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">0</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">1</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">1</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">0</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">0</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">0</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">0</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">0</td></tr></table>"
        },
        {
          "note": "الـ OR في الكمبيوتر (bitwise or) بتحط 1 لو أي بت من الاتنين 1. والـ AND بتحط 1 بس لو الاتنين 1. والـ XOR بتحط 1 لو البتات مختلفة. شوف المثال: 1011 0011 مع 0110 1010، أول بت: 1 و 0 ← OR بتدي 1، AND بتدي 0، XOR بتدي 1."
        },
        {
          "note": "دي نفس جداول الصدق بالظبط، بس T بقت 1 و F بقت 0. يعني منطق القضايا هو أساس الدواير المنطقية (logic circuits) في المعالجات. الـ XOR مهم جدا في الكمبيوتر: بيستخدم في الجمع (adder) وفي التشفير."
        },
        {
          "h": "تطبيقات منطق القضايا (Translation and Inference)"
        },
        {
          "list": [
            "مثال: لو إنت أكبر من 13 سنة أو إنت مع والديك، يبقى تقدر تدخل فيلم PG-13.",
            "القضايا البسيطة:",
            "A = إنت أكبر من 13 سنة",
            "B = إنت مع والديك",
            "C = تقدر تدخل فيلم PG-13",
            "الترجمة: (A ∨ B) → C",
            "القاعدة العامة للترجمة: دوّر على الأنماط اللي بتقابل الروابط المنطقية، واستخدمها لتحديد القضايا البسيطة.",
            "مثال: تقدر تاخد قهوة مجانية لو إنت مسن وفوق كده يوم الثلاثاء.",
            "الخطوة 3: أعد كتابة الجملة بمنطق القضايا: (b ∧ c) → a"
          ]
        },
        {
          "list": [
            "نفترض قضيتين: p: إنت بتسوق أسرع من 65 ميل/ساعة ؛ q: هتاخد مخالفة سرعة.",
            "إنت مش بتسوق أسرع من 65. (¬p)",
            "إنت بتسوق أسرع من 65، بس مش هتاخد مخالفة. (p ∧ ¬q)",
            "هتاخد مخالفة لو سقت أسرع من 65. (p → q)",
            "لو مش سقت أسرع من 65 يبقى مش هتاخد مخالفة. (¬p → ¬q)",
            "السواقة أسرع من 65 كافية إنك تاخد مخالفة. (p → q)"
          ]
        },
        {
          "note": "الترجمة مش صعبة: كل رابطة في الكلام ليها رمز. \"و\" = ∧، \"أو\" = ∨، \"لو ... يبقى\" = →، \"مش\" = ¬. خد بالك من but و sufficient for لأنهم مش واضحين زي if/then: but معناها and، و sufficient for معناها إن الحاجة الأولى هي الفرض."
        },
        {
          "note": "مثال inference: عندنا (A ∨ B) → C، وعندنا A (إنت أكبر من 13). نستنتج إن C صح، لأن A لوحدها كفاية عشان الجزء الأول من الشرط يتحقق. التطبيقات دي مستخدمة في الذكاء الاصطناعي: الأنظمة الخبيرة (expert systems) زي MYCIN اللي بيشخص العدوى البكتيرية بقواعد منطقية، وأدوات إثبات النظريات (theorem provers)."
        },
        {
          "h": "التوتولوجي والتناقض (Tautology and Contradiction)"
        },
        {
          "list": [
            "القضية المركبة اللي بتبقى صح دايما لكل القيم الممكنة اسمها tautology (حشو صحيح).",
            "القضية المركبة اللي بتبقى غلط دايما اسمها contradiction (تناقض).",
            "القضية اللي مش tautology ومش contradiction اسمها contingency.",
            "مثال: p ∨ ¬p هي tautology.",
            "مثال: p ∧ ¬p هي contradiction."
          ]
        },
        {
          "why": "<table style=\"border-collapse:collapse;width:100%;font-size:14px;margin:6px 0\"><tr><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center\">p</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center\">¬p</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center\">p ∨ ¬p</th><th style=\"border:1px solid rgba(255,255,255,.25);padding:6px 8px;background:rgba(255,255,255,.06);text-align:center\">p ∧ ¬p</th></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">F</td></tr><tr><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">F</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">T</td><td style=\"border:1px solid rgba(255,255,255,.18);padding:5px 8px;text-align:center\">F</td></tr></table>"
        },
        {
          "note": "p ∨ ¬p صح دايما: لو p صح يبقى الجملة صح، ولو p غلط يبقى ¬p صح والجملة برضه صح. p ∧ ¬p غلط دايما: مستحيل p تبقى صح وغلط في نفس الوقت."
        },
        {
          "note": "الـ tautology أهم فكرة في الإثبات: لما نقول إن قضيتين متكافئين، معناها إن p ↔ q عبارة عن tautology. الـ contingency هي الحالة العادية: قيمة الجملة بتعتمد على قيم p و q."
        },
        {
          "h": "التكافؤ المنطقي وقوانين دي مورجان (Logical Equivalence)"
        },
        {
          "list": [
            "التعريف: p و q متكافئين منطقيا لو p ↔ q عبارة عن tautology (أو لو ليهم نفس جدول الصدق). الرمز p ⇔ q معناه إن p و q متكافئين.",
            "قوانين دي مورجان:",
            "1) ¬(p ∨ q) ⇔ ¬p ∧ ¬q",
            "2) ¬(p ∧ q) ⇔ ¬p ∨ ¬q",
            "مثال: انفي جملة \"الصيف في المكسيك بارد ومشمس\" بقوانين دي مورجان.",
            "الحل: \"الصيف في المكسيك مش بارد أو مش مشمس.\""
          ]
        },
        {
          "note": "دي مورجان بتقول: لما تنفي \"أو\"، بتقلبها \"و\" وتنفي كل جزء. ولما تنفي \"و\"، بتقلبها \"أو\" وتنفي كل جزء. المثال: \"بارد ومشمس\" نفيها \"مش بارد أو مش مشمس\" (مش \"مش بارد ومش مشمس\")."
        },
        {
          "note": "فكر فيها كده: عشان الجملة \"p أو q\" تبقى غلط، لازم الاتنين يبقوا غلط، يعني ¬p ∧ ¬q. التكافؤ مهم في الإثبات لأننا بنستبدل جزء من الجملة بجزء مكافئ ليه وبنكمل، زي ما بنعمل في الجبر بالظبط."
        },
        {
          "h": "أهم قوانين التكافؤ (Important Logical Equivalences)"
        },
        {
          "list": [
            "المحايدة (Identity): p ∧ T = p ؛ p ∨ F = p",
            "السيطرة (Domination): p ∨ T = T ؛ p ∧ F = F",
            "التكرار (Idempotent): p ∨ p = p ؛ p ∧ p = p",
            "النفي المزدوج: ¬(¬p) = p",
            "الإبدال (Commutative): p ∨ q = q ∨ p ؛ p ∧ q = q ∧ p",
            "التجميع (Associative): (p ∨ q) ∨ r = p ∨ (q ∨ r)",
            "التوزيع (Distributive): p ∨ (q ∧ r) = (p ∨ q) ∧ (p ∨ r)",
            "دي مورجان: ¬(p ∨ q) = ¬p ∧ ¬q",
            "قوانين مفيدة: p ∨ ¬p = T ؛ p ∧ ¬p = F ؛ p → q = (¬p ∨ q)"
          ]
        },
        {
          "note": "القوانين دي شبه قوانين الجبر: جمع وضرب وطرح. بدل ما تعمل جدول صدق طويل، تستخدمهم تحول الجملة لحد ما توصل لنتيجة. أهم قانون فيهم عمليا: p → q = ¬p ∨ q. ده اللي بيحول أي implication لـ or ونفي."
        },
        {
          "note": "مثال توزيع: p ∨ (q ∧ r) = (p ∨ q) ∧ (p ∨ r). بره زي جوه الجبر: a × (b + c) = a×b + a×c، بس هنا ∨ و ∧. قانون p → q = ¬p ∨ q هو اللي بيخلي كل الإثباتات بالاستلزام ممكنة، لأنه بيحول الاستلزام لصيغة أسهل في التحويل."
        },
        {
          "h": "إثبات باستخدام قوانين التكافؤ"
        },
        {
          "list": [
            "مثال: أثبت إن (p ∧ q) → p هي tautology.",
            "الإثبات: (لازم نورّي إن (p ∧ q) → p = T)",
            "(p ∧ q) → p = ¬(p ∧ q) ∨ p     (قانون مفيد)",
            "= [¬p ∨ ¬q] ∨ p     (دي مورجان)",
            "= [¬q ∨ ¬p] ∨ p     (إبدال)",
            "= ¬q ∨ [¬p ∨ p]     (تجميع)",
            "= ¬q ∨ [T]     (قانون مفيد)",
            "= T     (سيطرة)"
          ]
        },
        {
          "note": "الإثبات ده مجرد سلسلة تحويلات: كل سطر بنستبدل جزء بقانون مكافئ، لحد ما نوصل لـ T. الخطوة المهمة هي ¬p ∨ p = T، لأن أي حاجة أو نفيها صح دايما."
        },
        {
          "note": "بديل: تعمل جدول صدق لـ (p ∧ q) → p وتلاقيه T في كل الصفوف الأربعة. الطريقتين صح، بس التحويل بقوانين التكافؤ أسرع لو الجملة كبيرة. السلايد بتثبت كمان (p → q) ⇔ (¬q → ¬p) بنفس الطريقة: حوّل الاتنين لـ ¬p ∨ q."
        },
        {
          "h": "Glossary (قاموس المصطلحات)"
        }
      ],
      "words": [
        {
          "w": "Boolean variable",
          "ar": "متغير بولياني",
          "pr": "بوليان ڤاريابل"
        },
        {
          "w": "Bit string",
          "ar": "سلسلة بتات",
          "pr": "بت سترينج"
        },
        {
          "w": "Bitwise operation",
          "ar": "عملية على البتات",
          "pr": "بتوايز أوبريشن"
        },
        {
          "w": "Inference",
          "ar": "الاستنتاج",
          "pr": "إنفيرنس"
        },
        {
          "w": "Expert system",
          "ar": "نظام خبير",
          "pr": "إكسبرت سيستم"
        },
        {
          "w": "Tautology",
          "ar": "حشو صحيح (صح دايما)",
          "pr": "توتولوجي"
        },
        {
          "w": "Contradiction",
          "ar": "تناقض (غلط دايما)",
          "pr": "كونتراديكشن"
        },
        {
          "w": "Contingency",
          "ar": "قضية احتمالية",
          "pr": "كونتينجنسي"
        },
        {
          "w": "Logical equivalence",
          "ar": "التكافؤ المنطقي",
          "pr": "لوجيكال إيكويڤالنس"
        },
        {
          "w": "DeMorgan's Laws",
          "ar": "قوانين دي مورجان",
          "pr": "دي مورجان لوز"
        },
        {
          "w": "Identity law",
          "ar": "قانون المحايد",
          "pr": "أيدنتيتي لو"
        },
        {
          "w": "Domination law",
          "ar": "قانون السيطرة",
          "pr": "دومينيشن لو"
        },
        {
          "w": "Distributive law",
          "ar": "قانون التوزيع",
          "pr": "ديستريبيوتيف لو"
        }
      ],
      "points": [
        "عوّض بقيم p و q وطبّق تعريف كل رابطة",
        "p → q مش زي q → p",
        "bit = 0 أو 1",
        "OR = لو أي واحد 1، AND = لو الاتنين 1، XOR = لو مختلفين",
        "المتغير اللي بياخد 0/1 اسمه Boolean",
        "(A ∨ B) → C هي ترجمة \"لو A أو B يبقى C\"",
        "but = and",
        "لو عندك A و (A ∨ B) → C يبقى C صح",
        "tautology = صح دايما",
        "contradiction = غلط دايما",
        "contingency = بتعتمد على القيم",
        "¬(p ∨ q) = ¬p ∧ ¬q",
        "¬(p ∧ q) = ¬p ∨ ¬q",
        "النفي بيقلب الرابطة",
        "p → q = ¬p ∨ q",
        "¬(¬p) = p",
        "القوانين بتوفر عليك جدول الصدق",
        "الإثبات = تحويلات بقوانين لحد T",
        "أو جدول صدق",
        "(p ∧ q) → p هي tautology"
      ],
      "exam": {
        "title": "اختبار المحاضرة ٢ — التكافؤات والقوانين",
        "qs": [
          {
            "q": "In a Boolean variable, what does 1 (True) mean?",
            "opts": [
              {
                "t": "False",
                "tAr": "غلط"
              },
              {
                "t": "True",
                "tAr": "صح"
              },
              {
                "t": "Unknown",
                "tAr": "مش معروف"
              },
              {
                "t": "Not a value",
                "tAr": "مش قيمة"
              }
            ],
            "a": 1,
            "why": "في تمثيل الكمبيوتر 1 معناها صح، و0 معناها غلط.",
            "qAr": "الـ 1 (True) معناها إيه في متغير Boolean؟"
          },
          {
            "q": "What is $1010 \\vee 0101$ (bitwise or)?",
            "opts": [
              {
                "t": "0000"
              },
              {
                "t": "1010"
              },
              {
                "t": "1111"
              },
              {
                "t": "0101"
              }
            ],
            "a": 2,
            "why": "الـ or بت لو بت بتطلع 1 لو أي بت من الاتنين 1.",
            "qAr": "$1010 \\vee 0101$ (or بت لو بت) بتساوي إيه؟"
          },
          {
            "q": "What is $1010 \\oplus 0101$ (bitwise xor)?",
            "opts": [
              {
                "t": "0000"
              },
              {
                "t": "1010"
              },
              {
                "t": "1111"
              },
              {
                "t": "0101"
              }
            ],
            "a": 2,
            "why": "البتات مختلفة في كل خانة، فالنتيجة 1111.",
            "qAr": "$1010 \\oplus 0101$ (xor بت لو بت) بتساوي إيه؟"
          },
          {
            "q": "What is a compound proposition that is always false called?",
            "opts": [
              {
                "t": "Tautology",
                "tAr": "توتولوجي"
              },
              {
                "t": "Contradiction",
                "tAr": "تناقض"
              },
              {
                "t": "Contingency",
                "tAr": "احتمالية"
              },
              {
                "t": "Proposition",
                "tAr": "قضية"
              }
            ],
            "a": 1,
            "why": "التناقض بيبقى غلط في كل قيم الصدق.",
            "qAr": "القضية اللي دايمًا غلط اسمها إيه؟"
          },
          {
            "q": "Which one is De Morgan's law?",
            "opts": [
              {
                "t": "$\\neg(p\\vee q) \\equiv \\neg p \\wedge \\neg q$"
              },
              {
                "t": "$\\neg(p\\vee q) \\equiv \\neg p \\vee \\neg q$"
              },
              {
                "t": "$p\\rightarrow q \\equiv q\\rightarrow p$"
              },
              {
                "t": "$\\neg(\\neg p) \\equiv \\neg p$"
              }
            ],
            "a": 0,
            "why": "دي مورجان: نفي الـ or بيبقى and مع نفي الطرفين.",
            "qAr": "أنهي واحدة قانون دي مورجان؟"
          }
        ]
      }
    }
  },
  {
    "n": 3,
    "t": "منطق المحمولات",
    "d": "منطق المحمولات: المحمولات والمكممات والترجمة · ملف المحاضرة (٦ أجزاء)",
    "dur": "44:54",
    "parts": [
      {
        "name": "Part 1 · الشرح من الصفر",
        "dur": "6:28",
        "video": "https://github.com/att645355/study/releases/download/media-v8/assets__discrete__l3_p1.mp4"
      },
      {
        "name": "Part 2 · الملف صفحة صفحة (٣٥ شريحة)",
        "dur": "23:30",
        "video": "https://github.com/att645355/study/releases/download/media-v8/assets__discrete__l3_p2.mp4"
      },
      {
        "name": "Part 3 · السبورة",
        "dur": "3:21",
        "video": "https://github.com/att645355/study/releases/download/media-v8/assets__discrete__l3_p3.mp4"
      },
      {
        "name": "Part 4 · القواعد والأمثلة",
        "dur": "3:11",
        "video": "https://github.com/att645355/study/releases/download/media-v8/assets__discrete__l3_p4.mp4"
      },
      {
        "name": "Part 5 · حل المسائل",
        "dur": "4:50",
        "video": "https://github.com/att645355/study/releases/download/media-v8/assets__discrete__l3_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة + الملخص",
        "dur": "3:34",
        "video": "https://github.com/att645355/study/releases/download/media-v8/assets__discrete__l3_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v8/assets__discrete__l3_p1.mp4",
    "poster": "media/discrete/l3-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [
        {
          "h": "ليه منطق القضايا مش كفاية؟ (Limitations of Propositional Logic)"
        },
        {
          "list": [
            "منطق القضايا بيوصف العالم بقضايا بسيطة وتركيباتها المنطقية.",
            "القضايا البسيطة عادة بتشير لأشياء وخصائصها وعلاقاتها، بس ده مش ممثل بشكل صريح في منطق القضايا.",
            "مثال: \"جون طالب في جامعة بيت\". جون = شيء (object)، وطالب في بيت = خاصية (property).",
            "الأشياء والخصائص مخفية جوه الجملة، فمش ممكن نستنتج عنها.",
            "(1) الجمل اللي لازم تتكرر لأشياء كتير لازم تتكتب كلها واحدة واحدة.",
            "الحل: نكتب الجمل بمتغيرات — لو x متخرج من قسم الحاسب في بيت يبقى x عدّى cs441.",
            "(2) الجمل اللي بتحدد خاصية لمجموعة أشياء: كل العربيات الجديدة لازم تتسجل. بعض خريجي الحاسب بيتخرجوا بمرتبة شرف.",
            "الحل: نكتب الجمل بمكممات (quantifiers)."
          ]
        },
        {
          "note": "المشكلة إن منطق القضايا بيعامل الجملة كوحدة واحدة، زي \"جون طالب\". مش عارف إن جون ده شيء وإن \"طالب\" خاصية، فمش قادر يستنتج أي حاجة عن جون. ومش عارف يقول \"كل الطلبة\" أو \"بعض الطلبة\" من غير ما يكتب جملة لكل طالب بالاسم."
        },
        {
          "note": "التكرار مشكلة حقيقية: لو عندك 500 طالب، هتكتب 500 جملة. الحل: x متغير بدل الاسم، فيبقى عندك جملة واحدة. المجموعات (all / some) هي المشكلة التانية، وحلها المكممات: ∀ معناها \"لكل\"، و ∃ معناها \"يوجد\"."
        },
        {
          "h": "مكونات منطق المحمولات (Building Blocks)"
        },
        {
          "list": [
            "منطق المحمولات بيعالج قصور منطق القضايا: بيمثل الأشياء وخصائصها بشكل صريح، وبيسمح بجمل فيها متغيرات وبتكميم.",
            "الثابت (Constant): بيمثل شيء محدد. أمثلة: John، France، \"7\".",
            "المتغير (Variable): بيمثل شيء من نوع معين (بيحدده عالم الخطاب universe of discourse). أمثلة: x، y (عالم الخطاب ممكن يكون ناس أو طلبة أو أرقام).",
            "المحمول (Predicate): على متغير واحد أو اتنين أو أكتر، أو على ثوابت. بيمثل خصائص أو علاقات بين الأشياء. أمثلة: Red(car23)، student(x)، married(John,Ann)."
          ]
        },
        {
          "note": "الثابت زي الاسم: \"جون\". المتغير زي الحرف x اللي ممكن يبقى أي حد. المحمول زي \"طالب(x)\" — دالة بترجع صح أو غلط حسب اللي بتحطه فيها. المحمول ممكن ياخد أكتر من متغير: Older(John, Peter) معناها جون أكبر من بيتر."
        },
        {
          "note": "عالم الخطاب مهم جدا: student(x) معناها حاجة مختلفة لو x من الناس أو من الأرقام. لازم نحدد العالم قبل ما نحكم على الجملة. المحمولات بتدينا قوة تعبير أكتر من القضايا: بنقدر نكتب علاقات بين الأشياء، مش بس جمل جاهزة."
        },
        {
          "h": "المحمولات (Predicates)"
        },
        {
          "list": [
            "المحمول P(x) بيدي قيمة صح أو غلط لكل x حسب ما الخاصية بتنطبق عليه ولا لأ.",
            "نفترض Student(x) وعالم الخطاب ناس: Student(John) ← T، Student(Ann) ← T، Student(Jane) ← F.",
            "نفترض محمول P(x) معناه: x عدد أولي.",
            "P(2) T ؛ P(3) T ؛ P(4) F ؛ P(5) T ؛ P(6) F ؛ P(7) T.",
            "كل الجمل P(2)، P(3)، P(4)... قضايا. لكن هل P(x) قضية؟ لأ، لأن في بدائل كتير ممكنة.",
            "Older(John, Peter) معناها \"جون أكبر من بيتر\" — دي قضية لأنها يا صح يا غلط.",
            "لو Q(x,y) معناها \"x+5 > y\": Q(3,7) T ؛ Q(1,6) F ؛ Q(2,2) T ؛ لكن Q(3,y) قضية؟ لأ!"
          ]
        },
        {
          "note": "لما تحط قيمة مكان المتغير، المحمول بيبقى قضية. P(4) معناها \"4 عدد أولي\" ودي غلط. لكن P(x) لوحدها مش قضية، لأن x مش محددة، فمش نقدر نقول صح ولا غلط."
        },
        {
          "note": "Q(3,y): عارفين أول رقم بس، والتاني مجهول. عشان كده مش قضية. لو حطينا y = 7 يبقى Q(3,7) = 3+5 > 7 = 8 > 7 ← صح. خد بالك: المحمول اللي فيه متغير حر (مش متعين) مش قضية. ولما كل المتغيرات تتعين أو تتكمم، يبقى قضية."
        },
        {
          "h": "جمل مركبة في منطق المحمولات (Compound Statements)"
        },
        {
          "list": [
            "الجمل المركبة بتتكون بروابط منطقية.",
            "Student(Ann) ∧ Student(Jane) — الترجمة: \"آن وجين الاتنين طلبة\" — قضية: أيوه.",
            "Country(Sienna) ∨ River(Sienna) — الترجمة: \"سيينا دولة أو نهر\".",
            "CS-major(x) → Student(x) — الترجمة: \"لو x متخصص حاسب يبقى x طالب\" — قضية: لأ.",
            "منطق المحمولات بيسمح بالتعامل مع الأشياء والتعويض عنها بشكل صريح، وبيسمح بجمل مكممة فيها متغيرات بتتحول لجمل عن مجموعة أشياء."
          ]
        },
        {
          "note": "نفس الروابط (∧ ∨ → ¬) بس دلوقتي جواها محمولات. لو كل المتغيرات متعينة، الجملة بتبقى قضية. CS-major(x) → Student(x) فيها x حر، فمش قضية."
        },
        {
          "note": "الفرق الحقيقي بين منطق القضايا ومنطق المحمولات: هنا نقدر نستبدل قيم في x ونشوف النتيجة، ونقدر نكمم الجملة عشان تبقى قضية كاملة."
        },
        {
          "h": "المكمم الشامل (Universal Quantifier ∀)"
        },
        {
          "list": [
            "التعريف: التكميم الشامل لـ P(x) هو القضية: \"P(x) صح لكل قيم x في عالم الخطاب\". الرمز ∀x P(x) وبيتقرأ \"لكل x، P(x)\".",
            "لو P(x) معناها x > x - 1، وعالم الخطاب كل الأعداد الحقيقية: كل عدد أكبر من نفسه ناقص 1، يبقى ∀x P(x) صح.",
            "التكميم بيحول دالة قضية (propositional function) لقضية، بربط المتغير بمجموعة قيم من عالم الخطاب.",
            "∀x CS-major(x) → Student(x) — الترجمة: \"(لكل الناس) لو الشخص متخصص حاسب يبقى طالب\" — قضية: أيوه."
          ]
        },
        {
          "note": "∀ معناها \"لكل\". الجملة بتفضل صح طول ما كل عناصر عالم الخطاب بتحقق الشرط. عشان ∀x P(x) تبقى غلط، يكفي مثال واحد بس بيخالفها (counterexample)."
        },
        {
          "note": "∀x (x > x - 1) صح للأعداد الحقيقية. لكن ∀x (x > 5) غلط، لأن x = 2 مش أكبر من 5. التكميم هو اللي بيحول P(x) من \"دالة\" لقضية ليها قيمة صدق واحدة."
        },
        {
          "h": "المكمم الوجودي (Existential Quantifier ∃)"
        },
        {
          "list": [
            "التعريف: التكميم الوجودي لـ P(x) هو القضية \"يوجد عنصر في عالم الخطاب بحيث P(x) صح\". الرمز ∃x P(x) وبيتقرأ \"يوجد x بحيث P(x) صح\".",
            "مثال 1: لو T(x) معناها x > 5 والأعداد حقيقية: بما إن 10 > 5 صح، يبقى ∃x T(x) صح.",
            "مثال 2: لو Q(x) معناها x = x + 2 والأعداد حقيقية: مفيش عدد حقيقي أكبر من نفسه بـ 2، يبقى ∃x Q(x) غلط.",
            "∃x CS-Upitt-graduate(x) ∧ Honor-student(x) — \"يوجد شخص متخرج من قسم الحاسب في بيت وهو كمان طالب شرف\"."
          ]
        },
        {
          "note": "∃ معناها \"يوجد على الأقل واحد\". عشان تبقى صح، محتاج مثال واحد بس بيحقق الشرط. عشان تبقى غلط، لازم مفيش ولا عنصر بيحقق الشرط."
        },
        {
          "note": "∃x T(x) صح لأن 10 بتحقق الشرط. ∃x Q(x) غلط لأن مفيش عدد حقيقي x = x + 2 (ده معناه 0 = 2، مستحيل). لاحظ: ∃x (x > 5) صح، لكن ∀x (x > 5) غلط. المكمم بيغير معنى الجملة تماما."
        },
        {
          "h": "ملخص الجمل المكممة"
        },
        {
          "list": [
            "الجملة ∀x P(x): بتصح لما P(x) صح لكل x. وبتغلط لما يوجد x بحيث P(x) غلط.",
            "الجملة ∃x P(x): بتصح لما يوجد x بحيث P(x) صح. وبتغلط لما P(x) غلط لكل x.",
            "لو عناصر عالم الخطاب ممكن نعدها x1, x2, ..., xN: يبقى ∀x P(x) صح لما P(x1) ∧ P(x2) ∧ ... ∧ P(xN) صح؛ و ∃x P(x) صح لما P(x1) ∨ P(x2) ∨ ... ∨ P(xN) صح."
          ]
        },
        {
          "note": "∀ زي AND طويلة على كل العناصر، و ∃ زي OR طويلة على كل العناصر. دي أسهل طريقة تفتكر الفرق. ∀x P(x) غلط بمثال واحد. ∃x P(x) صح بمثال واحد."
        },
        {
          "note": "لو عالم الخطاب فاضي، ∀ بتبقى صح تلقائيا (مفيش حاجة تخالفها) و ∃ بتبقى غلط (مفيش حاجة تحققها). المكممات هي أساس كتابة التعريفات الرياضية: \"لكل epsilon يوجد delta\" وهكذا."
        },
        {
          "h": "Glossary (قاموس المصطلحات)"
        }
      ],
      "words": [
        {
          "w": "Predicate logic",
          "ar": "منطق المحمولات",
          "pr": "بريديكيت لوجيك"
        },
        {
          "w": "Constant",
          "ar": "ثابت",
          "pr": "كونستنت"
        },
        {
          "w": "Variable",
          "ar": "متغير",
          "pr": "ڤاريابل"
        },
        {
          "w": "Universe of discourse",
          "ar": "عالم الخطاب",
          "pr": "يونيڤيرس أوف ديسكورس"
        },
        {
          "w": "Predicate",
          "ar": "محمول",
          "pr": "بريديكيت"
        },
        {
          "w": "Quantifier",
          "ar": "مكمم",
          "pr": "كوانتيفاير"
        },
        {
          "w": "Universal quantifier ∀",
          "ar": "المكمم الشامل",
          "pr": "يونيڤيرسال كوانتيفاير"
        },
        {
          "w": "Existential quantifier ∃",
          "ar": "المكمم الوجودي",
          "pr": "إجزيسْتِنشال كوانتيفاير"
        },
        {
          "w": "Propositional function",
          "ar": "دالة قضية",
          "pr": "بروبوزيشنال فانكشن"
        },
        {
          "w": "Counterexample",
          "ar": "مثال مضاد",
          "pr": "كاونتر إجزامبل"
        }
      ],
      "points": [
        "منطق القضايا بيخفي الأشياء والخصائص",
        "الحل: متغيرات ومكممات",
        "Constant = شيء محدد",
        "Variable = شيء من نوع",
        "Predicate = خاصية أو علاقة بترجع صح/غلط",
        "P(x) لوحدها مش قضية",
        "P(2) قضية",
        "المتغير الحر بيمنع الجملة تبقى قضية",
        "نفس الروابط + محمولات",
        "متغير حر = مش قضية",
        "∀ = لكل",
        "مثال واحد مخالف يكفي يخليها غلط",
        "∃ = يوجد واحد على الأقل",
        "مثال واحد يكفي تصححها",
        "مفيش ولا مثال = غلط",
        "∀ = AND على الكل",
        "∃ = OR على الكل",
        "∀ بتغلط بمثال، ∃ بتصح بمثال"
      ],
      "exam": {
        "title": "اختبار المحاضرة ٣ — منطق المحمولات",
        "qs": [
          {
            "q": "What does $P(x)$ alone mean?",
            "opts": [
              {
                "t": "A proposition",
                "tAr": "قضية"
              },
              {
                "t": "A predicate with a free variable",
                "tAr": "محمول فيه متغير حر"
              },
              {
                "t": "A constant",
                "tAr": "ثابت"
              },
              {
                "t": "A quantifier",
                "tAr": "مكمم"
              }
            ],
            "a": 1,
            "why": "P(x) فيها متغير حر، فمش قضية.",
            "qAr": "$P(x)$ لوحدها معناها إيه؟"
          },
          {
            "q": "What does $\\forall x\\,P(x)$ mean?",
            "opts": [
              {
                "t": "P(x) is true for every x",
                "tAr": "P(x) صح لكل x"
              },
              {
                "t": "P(x) is true for one x",
                "tAr": "P(x) صح لواحد x"
              },
              {
                "t": "P(x) is false for every x",
                "tAr": "P(x) غلط لكل x"
              },
              {
                "t": "P(x) is never true",
                "tAr": "P(x) مش صح أبدًا"
              }
            ],
            "a": 0,
            "why": "المكمم الشامل معناه إن P(x) بتنطبق على كل x في المجال.",
            "qAr": "$\\forall x\\,P(x)$ معناها إيه؟"
          },
          {
            "q": "What does $\\exists x\\,P(x)$ mean?",
            "opts": [
              {
                "t": "P(x) is true for every x",
                "tAr": "P(x) صح لكل x"
              },
              {
                "t": "P(x) is true for at least one x",
                "tAr": "P(x) صح لواحد على الأقل"
              },
              {
                "t": "P(x) is false for every x",
                "tAr": "P(x) غلط لكل x"
              },
              {
                "t": "P(x) has no truth value",
                "tAr": "P(x) ملها قيمة"
              }
            ],
            "a": 1,
            "why": "المكمم الوجودي معناه فيه على الأقل x واحدة بتخلي P(x) صح.",
            "qAr": "$\\exists x\\,P(x)$ معناها إيه؟"
          },
          {
            "q": "What does a constant represent?",
            "opts": [
              {
                "t": "A specific object",
                "tAr": "شيء محدد"
              },
              {
                "t": "A property",
                "tAr": "خاصية"
              },
              {
                "t": "A relation",
                "tAr": "علاقة"
              },
              {
                "t": "A truth value",
                "tAr": "قيمة صدق"
              }
            ],
            "a": 0,
            "why": "الثابت شيء محدد زي أحمد أو الرقم 7.",
            "qAr": "الثابت (constant) بيمثل إيه؟"
          },
          {
            "q": "When is $\\forall x\\,P(x)$ false?",
            "opts": [
              {
                "t": "When P(x) is true for every x",
                "tAr": "لما P(x) صح لكل x"
              },
              {
                "t": "When some x makes P(x) false",
                "tAr": "لما فيه x بتخلي P(x) غلط"
              },
              {
                "t": "When some x makes P(x) true",
                "tAr": "لما فيه x بتخلي P(x) صح"
              },
              {
                "t": "When P(x) is never true",
                "tAr": "لما P(x) مش صح أبدًا"
              }
            ],
            "a": 1,
            "why": "مثال مضاد واحد كفاية عشان يخلي الجملة الشاملة غلط.",
            "qAr": "$\\forall x\\,P(x)$ تبقى غلط إمتى؟"
          }
        ]
      }
    }
  },
  {
    "n": 4,
    "t": "الترجمة بالمكممات والمكممات المتداخلة",
    "d": "ترجمة الجمل بالمكممات، قاعدة all و some، والمكممات المتداخلة · ملف المحاضرة (٦ أجزاء)",
    "dur": "28:38",
    "parts": [
      {
        "name": "Part 1 · الشرح من الصفر",
        "dur": "5:57",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l4_p1.mp4"
      },
      {
        "name": "Part 2 · الملف صفحة صفحة (٢٠ شريحة)",
        "dur": "11:37",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l4_p2.mp4"
      },
      {
        "name": "Part 3 · السبورة",
        "dur": "2:56",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l4_p3.mp4"
      },
      {
        "name": "Part 4 · القواعد والأمثلة",
        "dur": "2:02",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l4_p4.mp4"
      },
      {
        "name": "Part 5 · حل المسائل",
        "dur": "2:25",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l4_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة والملخص",
        "dur": "3:41",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l4_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l4_p1.mp4",
    "poster": "media/discrete/l4-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [
        {
          "h": "ترجمة الجمل بالمكممات (Translation with Quantifiers)"
        },
        {
          "list": [
            "الجملة: كل طلبة جامعة بيت أذكياء.",
            "لو عالم الخطاب هو طلبة بيت بس ← الترجمة: ∀x Smart(x)",
            "لو عالم الخطاب كل الطلبة: ∀x at(x,Upitt) → Smart(x)",
            "لو عالم الخطاب كل الناس: ∀x student(x) ∧ at(x,Upitt) → Smart(x)",
            "شخص في CMU ذكي. لو عالم الخطاب كل المنتسبين لـ CMU ← ∃x Smart(x)",
            "∃x at(x,CMU) ∧ Smart(x)"
          ]
        },
        {
          "note": "الترجمة بتتغير حسب عالم الخطاب. لو عالم الخطاب هو طلبة بيت بس، مش محتاج تحط شرط \"طالب في بيت\" لأن كله كده. لو عالم الخطاب كل الناس، لازم تحط الشرط student(x) ∧ at(x,Upitt) عشان تحدد مين المقصود."
        },
        {
          "note": "لاحظ إن جملة All Upitt students are smart بقت كده: ∀x (student(x) ∧ at(x,Upitt) → Smart(x)). يعني: لكل شخص، لو هو طالب وفي بيت، يبقى ذكي. أما جملة Someone at CMU is smart بقت كده: ∃x (at(x,CMU) ∧ Smart(x)). يعني: يوجد شخص في CMU وهو ذكي. هنا استخدمنا ∧ مش →."
        },
        {
          "h": "قاعدة عامة: all مع → و some مع ∧"
        },
        {
          "list": [
            "الجمل الشاملة عادة بترتبط بالاستلزام.",
            "كل S(x) هو P(x) ← ∀x (S(x) → P(x))",
            "لا يوجد S(x) هو P(x) ← ∀x (S(x) → ¬P(x))",
            "الجمل الوجودية عادة بترتبط بالعطف.",
            "بعض S(x) هو P(x) ← ∃x (S(x) ∧ P(x))",
            "بعض S(x) ليس P(x) ← ∃x (S(x) ∧ ¬P(x))"
          ]
        },
        {
          "note": "احفظ القاعدة: all ← →، some ← ∧. لو استخدمت ∧ مع all بتطلع جملة معناها إن كل حاجة في الدنيا هي S و P، وده غالبا مش المقصود. لو استخدمت → مع some بتطلع جملة ضعيفة: أي حاجة مش S بتحققها، فمش بتقول إن فيه S فعلا."
        },
        {
          "note": "مثال غلط شائع: ∀x (S(x) ∧ P(x)) معناها \"كل شيء في العالم هو S وهو P\"، أقوى بكتير من \"كل S هو P\". ومثال تاني: ∃x (S(x) → P(x)) بتصح بمجرد وجود شيء مش S، حتى لو مفيش ولا S. عشان كده بنستخدم ∧ مع ∃."
        },
        {
          "h": "المكممات المتداخلة (Nested Quantifiers)"
        },
        {
          "list": [
            "أحيانا محتاجين أكتر من مكمم عشان نعبر عن معنى جملة في منطق المحمولات.",
            "كل عدد حقيقي له عدد سالب بيقابله. لو x عدد حقيقي و y سالبه، و P(x,y) معناها \"x + y = 0\"، يبقى نكتب: ∀x ∃y P(x,y)",
            "يوجد شخص بيحب كل الناس. لو x و y ناس، و L(x,y) معناها \"x بيحب y\"، يبقى: ∃x ∀y L(x,y)"
          ]
        },
        {
          "note": "∀x ∃y P(x,y) معناها: لكل x، فيه y مناسب ليه. الـ y ممكن يتغير حسب x. ∃x ∀y L(x,y) معناها: فيه شخص واحد ثابت، بيحب أي y في الدنيا."
        },
        {
          "note": "ترتيب المكممات بيفرق. ∀x ∃y P(x,y) مش زي ∃y ∀x P(x,y). الأول بيقول \"لكل واحد فيه واحد يناسبه\"، والتاني بيقول \"فيه واحد واحد يناسب الكل\". لو المكممات من نفس النوع، الترتيب مش بيفرق: ∀x ∀y زي ∀y ∀x."
        },
        {
          "h": "ترتيب المكممات (Order of Quantifiers)"
        },
        {
          "list": [
            "ترتيب المكممات المتداخلة بيفرق لو المكممات من أنواع مختلفة.",
            "∀x∃y L(x,y) مش زي ∃y∀x L(x,y).",
            "∀x∃y L(x,y) بمعنى: كل واحد بيحب واحد (ممكن يكون مختلف لكل واحد).",
            "∃y∀x L(x,y) بمعنى: فيه واحد الناس كلها بتحبه.",
            "ترتيب المكممات مش بيفرق لو المكممات من نفس النوع.",
            "لكل x و y، لو x والد y يبقى y ابن x — ∀x∀y Parent(x,y) → Child(y,x) و ∀y∀x Parent(x,y) → Child(y,x)"
          ]
        },
        {
          "note": "جملة Everybody loves somebody مش زي جملة There is someone whom everybody loves. الأولى كل واحد عنده حبيبه، والتانية فيه شخص واحد محبوب من الكل. لكن \"لكل x و y\" مش بتفرق لو كتبت x الأول أو y الأول، لأنهم نفس النوع."
        },
        {
          "note": "عشان تفرق بينهم: اسأل \"مين اللي بيختار؟\". في ∀x∃y، كل x بيختار y بتاعه. في ∃y∀x، الـ y واحد ثابت والكل بيتعامل معاه. ده مهم في التعريفات الرياضية: \"لكل epsilon يوجد delta\" مش زي \"يوجد delta لكل epsilon\"."
        },
        {
          "h": "تمرين ترجمة (Translation Exercise)"
        },
        {
          "list": [
            "نفترض إن x و y ناس، و L(x,y) معناها \"x بيحب y\". ترجم:",
            "كل الناس بتحب ريموند. ← ∀x L(x,Raymond)",
            "كل واحد بيحب واحد. ← ∀x∃y L(x,y)",
            "فيه واحد كل الناس بتحبه. ← ∃y∀x L(x,y)",
            "فيه واحد ريموند مش بيحبه. ← ∃y ¬L(Raymond,y)",
            "فيه واحد محدش بيحبه. ← ∃y ∀x ¬L(x,y)"
          ]
        },
        {
          "note": "الخطوات: حدد المكممات من الكلام (everybody = ∀، somebody = ∃)، وبعدين حدد ترتيبهم، وبعدين حط النفي لو موجود. جملة Everybody loves Raymond بتبقى كده: ∀x L(x,Raymond). ريموند ثابت، وكل x بيحبه."
        },
        {
          "note": "خد بالك من جملة There is somebody whom no one loves: بتبقى ∃y ∀x ¬L(x,y). الـ y بره، والنفي جوه على العلاقة، مش على الوجود. لو كتبت ¬∃y ∀x L(x,y) معناها حاجة تانية: \"مش صحيح إن فيه واحد الكل بيحبه\"."
        },
        {
          "h": "Glossary (قاموس المصطلحات)"
        }
      ],
      "words": [
        {
          "w": "Translation",
          "ar": "الترجمة",
          "pr": "ترانزليشن"
        },
        {
          "w": "Nested quantifiers",
          "ar": "المكممات المتداخلة",
          "pr": "نيستد كوانتيفايرز"
        },
        {
          "w": "Order of quantifiers",
          "ar": "ترتيب المكممات",
          "pr": "أوردر أوف كوانتيفايرز"
        },
        {
          "w": "Domain of discourse",
          "ar": "عالم الخطاب",
          "pr": "دوماين أوف ديسكورس"
        },
        {
          "w": "Predicate",
          "ar": "محمول",
          "pr": "بريديكيت"
        },
        {
          "w": "Universal statement",
          "ar": "جملة شاملة",
          "pr": "يونيڤيرسال ستيتمنت"
        },
        {
          "w": "Existential statement",
          "ar": "جملة وجودية",
          "pr": "إجزيسْتِنشال ستيتمنت"
        }
      ],
      "points": [
        "عالم الخطاب بيحدد الترجمة",
        "all معناها ∀ + →",
        "some معناها ∃ + ∧",
        "all: ∀ + →",
        "some: ∃ + ∧",
        "no S is P: ∀ + → + ¬P",
        "∀x ∃y ≠ ∃y ∀x",
        "∀x ∀y = ∀y ∀x",
        "y ممكن يعتمد على x أو لأ حسب الترتيب",
        "∀x∃y: كل واحد له حاجة",
        "∃y∀x: حاجة واحدة للكل",
        "نفس النوع: الترتيب مش مهم",
        "everybody = ∀",
        "somebody = ∃",
        "خلي بالك من مكان النفي"
      ],
      "exam": {
        "title": "اختبار المحاضرة ٤ — الترجمة بالمكممات",
        "qs": [
          {
            "q": "How do you write «All students are smart»?",
            "opts": [
              {
                "t": "$\\forall x\\,(S(x)\\rightarrow P(x))$"
              },
              {
                "t": "$\\forall x\\,(S(x)\\wedge P(x))$"
              },
              {
                "t": "$\\exists x\\,(S(x)\\rightarrow P(x))$"
              },
              {
                "t": "$\\exists x\\,(S(x)\\wedge P(x))$"
              }
            ],
            "a": 0,
            "why": "الجمل الشاملة بتستخدم الاستلزام: لكل x، لو x طالب يبقى x شاطر.",
            "qAr": "«كل الطلبة شاطرين» بتتكتب إزاي؟"
          },
          {
            "q": "How do you write «Some students are smart»?",
            "opts": [
              {
                "t": "$\\forall x\\,(S(x)\\rightarrow P(x))$"
              },
              {
                "t": "$\\forall x\\,(S(x)\\wedge P(x))$"
              },
              {
                "t": "$\\exists x\\,(S(x)\\wedge P(x))$"
              },
              {
                "t": "$\\exists x\\,(S(x)\\rightarrow P(x))$"
              }
            ],
            "a": 2,
            "why": "الجمل الوجودية بتستخدم and: فيه x طالب وشاطر في نفس الوقت.",
            "qAr": "«بعض الطلبة شاطرين» بتتكتب إزاي؟"
          },
          {
            "q": "What does $\\exists y\\,\\forall x\\,L(x,y)$ mean?",
            "opts": [
              {
                "t": "Everyone loves someone",
                "tAr": "كل واحد بيحب حد"
              },
              {
                "t": "There is someone whom everyone loves",
                "tAr": "فيه حد كل الناس بتحبه"
              },
              {
                "t": "Nobody loves anyone",
                "tAr": "محدش بيحب حد"
              },
              {
                "t": "Everyone loves one particular person every day",
                "tAr": "كل الناس بتحب واحد بعينه كل يوم"
              }
            ],
            "a": 1,
            "why": "الـ y ثابتة والكل بيعملها L(x,y)، يعني فيه شخص كل الناس بتحبه.",
            "qAr": "$\\exists y\\,\\forall x\\,L(x,y)$ معناها إيه؟"
          },
          {
            "q": "When does the order of two quantifiers matter?",
            "opts": [
              {
                "t": "Never",
                "tAr": "عمره ما بيفرق"
              },
              {
                "t": "When they are the same type",
                "tAr": "لما يكونوا نفس النوع"
              },
              {
                "t": "When they are different types",
                "tAr": "لما يكونوا أنواع مختلفة"
              },
              {
                "t": "Always",
                "tAr": "دايمًا بيفرق"
              }
            ],
            "a": 2,
            "why": "الترتيب بيفرق بس لما المكممين أنواع مختلفة.",
            "qAr": "إمتى ترتيب المكممين بيفرق؟"
          },
          {
            "q": "How do you write «No S is P»?",
            "opts": [
              {
                "t": "$\\forall x\\,(S(x)\\rightarrow P(x))$"
              },
              {
                "t": "$\\forall x\\,(S(x)\\rightarrow\\neg P(x))$"
              },
              {
                "t": "$\\exists x\\,(S(x)\\wedge\\neg P(x))$"
              },
              {
                "t": "$\\neg\\forall x\\,P(x)$"
              }
            ],
            "a": 1,
            "why": "«مفيش S هي P» معناها كل S مش P.",
            "qAr": "«مفيش S هي P» بتتكتب إزاي؟"
          }
        ]
      }
    }
  },
  {
    "n": 6,
    "t": "طرق البرهان",
    "d": "باقي طرق الإثبات (Proof Methods) · ملف المحاضرة (٦ أجزاء)",
    "dur": "35:25",
    "parts": [
      {
        "name": "Part 1 · التأسيس",
        "dur": "7:18",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l6_p1.mp4"
      },
      {
        "name": "Part 2 · الملف صفحة صفحة",
        "dur": "14:47",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l6_p2.mp4"
      },
      {
        "name": "Part 3 · السبورة",
        "dur": "2:40",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l6_p3.mp4"
      },
      {
        "name": "Part 4 · القواعد",
        "dur": "3:00",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l6_p4.mp4"
      },
      {
        "name": "Part 5 · المسائل",
        "dur": "2:51",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l6_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة والملخص",
        "dur": "4:49",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l6_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l6_p1.mp4",
    "poster": "media/discrete/l6-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [
        {
          "h": "الإثبات بالتناقض (Proof by Contradiction)"
        },
        {
          "list": [
            "عايزين نثبت p → q. الطريقة الوحيدة لنفي (أو إبطال) p → q هي إننا نورّي إن (p ∧ ¬q) ممكن تبقى صح.",
            "لكن لو قدرنا نثبت إن q أو ¬p صح، يبقى ده بيتناقض مع (p ∧ ¬q) — وبالتالي p → q لازم تبقى صح.",
            "الإثبات بالتناقض: نورّي إن افتراض (p ∧ ¬q) بيوصل لـ q أو ¬p، وده بيعمل تناقض.",
            "مثال: افترض إن 3n + 2 فردي و n زوجي، يعني n = 2k. يبقى 3n + 2 = 3(2k) + 2 = 2(3k + 1). إذن 3n + 2 زوجي. ده تناقض مع افتراض إن 3n + 2 فردي. يبقى n فردي."
          ]
        },
        {
          "note": "الفكرة: افترض إن اللي عايز تثبته غلط. لو الافتراض ده وصل لنتيجة مستحيلة، يبقى الافتراض غلط، يبقى المطلوب صح. في المثال: افترضنا n زوجي وطلع إن 3n+2 زوجي، لكن إحنا عارفين إن 3n+2 فردي. تناقض."
        },
        {
          "note": "الفرق بين الإثبات غير المباشر والإثبات بالتناقض: غير المباشر بيثبت المعاكس مباشرة. التناقض بيفترض الفرض + نفي النتيجة، وبعدين يطلع أي تناقض. الاتنين بيشتغلوا في مسائل \"لو ... يبقى ...\" اللي صعب تثبتها مباشرة."
        },
        {
          "h": "الإثبات الفارغ والتافه (Vacuous and Trivial Proofs)"
        },
        {
          "list": [
            "الإثبات الفارغ (Vacuous proof): عايزين نورّي p → q. لو p (الفرض) غلط دايما، يبقى p → q صح دايما. السبب: F → q صح دايما، سواء q صح أو غلط.",
            "مثال: لو P(n) معناها \"لو n > 1 يبقى n^2 > n\" صح. أثبت P(0). عند n=0 الفرض غلط. يبقى P(0) صح دايما.",
            "الإثبات التافه (Trivial proof): لو النتيجة q صح دايما، يبقى p → q صح تلقائيا. السبب: p → T صح دايما، سواء p صح أو غلط.",
            "لو P(n) هي \"لو a >= b يبقى a^n >= b^n\". أثبت P(0). a^0 >= b^0 هي 1 = 1، وده صح تلقائيا."
          ]
        },
        {
          "note": "vacuous: الفرض مستحيل، فالوعد مش هيتكسر أبدا. trivial: النتيجة مضمونة، فالوعد هيتحقق مهما كان الفرض. الاتنين شكلهم غريب بس منطقيا صح 100%."
        },
        {
          "note": "مثال vacuous: \"لو 1 = 2 يبقى القمر جبنة\" صح، لأن الفرض مستحيل. مثال trivial: \"لو بتمطر يبقى 2 + 2 = 4\" صح، لأن النتيجة صح دايما."
        },
        {
          "h": "الإثبات بالحالات (Proof by Cases)"
        },
        {
          "list": [
            "عايزين نورّي p1 ∨ p2 ∨ … ∨ pn → q. لاحظ إنها مكافئة لـ (p1 → q) ∧ (p2 → q) ∧ … ∧ (pn → q).",
            "p1 ∨ p2 ∨ … ∨ pn → q = ¬(p1 ∨ p2 ∨ … ∨ pn) ∨ q = (¬p1 ∧ ¬p2 ∧ … ∧ ¬pn) ∨ q = (¬p1 ∨ q) ∧ (¬p2 ∨ q) ∧ … ∧ (¬pn ∨ q) = (p1 → q) ∧ (p2 → q) ∧ … ∧ (pn → q)",
            "مثال: أثبت إن |x||y| = |xy|. 4 حالات: x >= 0 و y >= 0 ؛ x >= 0 و y < 0 ؛ x < 0 و y >= 0 ؛ x < 0 و y < 0.",
            "x >= 0 و y >= 0: xy > 0 و |xy| = xy = |x||y| ؛ x >= 0 و y < 0: xy < 0 و |xy| = -xy = x(-y) = |x||y| ؛ وكل الحالات اتثبتت."
          ]
        },
        {
          "note": "لو المسألة بتتقسم لحالات، أثبت كل حالة لوحدها. لو كل الحالات صح، يبقى الجملة الكلية صح. مثال القيمة المطلقة: لأن إشارة x و y بتأثر على إشارة xy، لازم نفصل 4 حالات."
        },
        {
          "note": "ليها ليه؟ لأن p1 ∨ p2 → q معناها \"لو أي حالة من الحالات حصلت، يبقى q\". وده نفس إن كل حالة لوحدها بتؤدي لـ q. لاحظ إننا استخدمنا قوانين التكافؤ (De Morgan والتوزيع) عشان نورّي التكافؤ."
        },
        {
          "h": "إثبات التكافؤ (Proof of Equivalence)"
        },
        {
          "list": [
            "عايزين نثبت p ↔ q، يعني \"p لو وبس لو q\". لاحظ إن p ↔ q مكافئة لـ [(p → q) ∧ (q → p)]. لازم الاتجاهين يتحققوا.",
            "مثال: العدد فردي لو وبس لو n^2 فردي.",
            "إثبات (p → q): لو n فردي يبقى n^2 فردي. بنستخدم إثبات مباشر. نفترض n فردي، يبقى n = 2k + 1. إذن n^2 = (2k+1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1. يبقى n^2 فردي.",
            "إثبات (q → p): لو n^2 فردي يبقى n فردي. بنستخدم إثبات غير مباشر (¬p → ¬q) وهو المعاكس. n زوجي يعني n = 2k، يبقى n^2 = 4k^2 = 2(2k^2). يبقى n^2 زوجي."
          ]
        },
        {
          "note": "أي if and only if محتاج اتجاهين: الاتجاه الأول (p → q) والاتجاه التاني (q → p). لو أثبت واحد بس، يبقى الإثبات ناقص. في المثال: الأول مباشر (فردي ← مربع فردي)، والتاني غير مباشر (زوجي ← مربع زوجي)."
        },
        {
          "note": "الاتجاه التاني بنثبته بالمعاكس: بدل \"n^2 فردي يبقى n فردي\"، أثبت \"n زوجي يبقى n^2 زوجي\". لما الاتنين يتحققوا، يبقى p ↔ q صح. ده اللي بيخلي \"فردي\" و\"مربعه فردي\" نفس الحاجة."
        },
        {
          "h": "الإثباتات بالمكممات (Proofs with Quantifiers)"
        },
        {
          "list": [
            "إثبات الوجود (Existence proof): جمل فيها مكمم وجودي. بنائي (Constructive): لاقي مثال (بالدوران) بيثبت إن الجملة صح. غير بنائي (Nonconstructive): ورّي إن الجملة صح من غير ما يكون عندك المثال نفسه. عادة بيعتمد على الإثبات بالتناقض — انفي الجملة الوجودية وورّي إنها بتوصل لتناقض.",
            "الجمل المكممة بشكل شامل: أثبت إن الخاصية صح لكل الأمثلة، وده ممكن يكون صعب. الإثبات بالحالات ممكن يساعد بتقسيم الإثبات لمجموعات مختلفة.",
            "الأمثلة المضادة (Counterexamples): بتستخدم لإبطال الجمل الشاملة. زي الإثباتات البنائية للجمل الوجودية."
          ]
        },
        {
          "note": "عشان تثبت \"يوجد x بحيث P(x)\": كفاية تلاقي x واحد. ده إثبات بنائي. عشان تثبت \"لكل x، P(x)\": لازم تثبتها للكل، ومش كفاية مثال. وعشان تبطلها: مثال واحد مضاد كفاية."
        },
        {
          "note": "الإثبات غير البنائي غريب شوية: بتثبت إن فيه حاجة موجودة من غير ما تقول هي إيه. مثلا: بتقول لو مفيش، هيحصل تناقض. الأمثلة المضادة أهم أداة في الرياضيات: لما تلاقي مثال بيخالف الجملة، الجملة بتبقى غلط فورا."
        },
        {
          "h": "Glossary (قاموس المصطلحات)"
        }
      ],
      "words": [
        {
          "w": "Vacuous proof",
          "ar": "الإثبات الفارغ",
          "pr": "ڤاكيووس پروف"
        },
        {
          "w": "Trivial proof",
          "ar": "الإثبات التافه",
          "pr": "تريڤيال پروف"
        },
        {
          "w": "Proof by cases",
          "ar": "الإثبات بالحالات",
          "pr": "پروف باي كيسز"
        },
        {
          "w": "Proof of equivalence",
          "ar": "إثبات التكافؤ",
          "pr": "پروف أوف إيكويڤالنس"
        },
        {
          "w": "Existence proof",
          "ar": "إثبات الوجود",
          "pr": "إجزيسْتِنس پروف"
        },
        {
          "w": "Constructive",
          "ar": "بنائي",
          "pr": "كونستركتيڤ"
        },
        {
          "w": "Nonconstructive",
          "ar": "غير بنائي",
          "pr": "نون كونستركتيڤ"
        },
        {
          "w": "Counterexample",
          "ar": "مثال مضاد",
          "pr": "كاونتر إجزامبل"
        }
      ],
      "points": [
        "افترض p ∧ ¬q",
        "طلّع تناقض",
        "يبقى p → q صح",
        "vacuous: الفرض غلط دايما ← الجملة صح",
        "trivial: النتيجة صح دايما ← الجملة صح",
        "قسّم لحالات",
        "اثبت كل حالة",
        "لو كلهم صح يبقى الكل صح",
        "p ↔ q = اتجاهين",
        "كل اتجاه ممكن بطريقة مختلفة",
        "لازم الاتنين",
        "∃: مثال واحد كفاية",
        "∀: لازم الكل",
        "مثال مضاد يبطل ∀"
      ],
      "exam": {
        "title": "اختبار المحاضرة ٦ — طرق البرهان",
        "qs": [
          {
            "q": "When does a vacuous proof work?",
            "opts": [
              {
                "t": "When the conclusion is always true",
                "tAr": "لما النتيجة صح دايمًا"
              },
              {
                "t": "When the hypothesis is always false",
                "tAr": "لما الفرض غلط دايمًا"
              },
              {
                "t": "When both p and q are true",
                "tAr": "لما p و q الاتنين صح"
              },
              {
                "t": "When the hypothesis is always true",
                "tAr": "لما الفرض صح دايمًا"
              }
            ],
            "a": 1,
            "why": "لو الفرض غلط دايمًا، الاستلزام بيبقى صح دايمًا.",
            "qAr": "الإثبات الفارغ (vacuous proof) بيشتغل إمتى؟"
          },
          {
            "q": "When does a trivial proof work?",
            "opts": [
              {
                "t": "When the hypothesis is always false",
                "tAr": "لما الفرض غلط دايمًا"
              },
              {
                "t": "When the conclusion is always true",
                "tAr": "لما النتيجة صح دايمًا"
              },
              {
                "t": "When both p and q are false",
                "tAr": "لما p و q الاتنين غلط"
              },
              {
                "t": "When the implication is false",
                "tAr": "لما الاستلزام غلط"
              }
            ],
            "a": 1,
            "why": "لو النتيجة صح دايمًا، الاستلزام يبقى صح مهما كانت p.",
            "qAr": "الإثبات التافه (trivial proof) بيشتغل إمتى؟"
          },
          {
            "q": "When is a proof by cases useful?",
            "opts": [
              {
                "t": "When the statement splits into separate cases",
                "tAr": "لما الجملة بتنقسم لحالات منفصلة"
              },
              {
                "t": "When the statement is a tautology",
                "tAr": "لما الجملة توتولوجي"
              },
              {
                "t": "When there is no conclusion",
                "tAr": "لما مفيش نتيجة"
              },
              {
                "t": "When the hypothesis is false",
                "tAr": "لما الفرض غلط"
              }
            ],
            "a": 0,
            "why": "كل حالة بتثبت لوحدها ولازم كل الحالات تتغطى.",
            "qAr": "الإثبات بالحالات بيفيد إمتى؟"
          },
          {
            "q": "To prove $p\\leftrightarrow q$, what must you prove?",
            "opts": [
              {
                "t": "$p\\rightarrow q$ only",
                "tAr": "$p\\rightarrow q$ بس"
              },
              {
                "t": "$q\\rightarrow p$ only",
                "tAr": "$q\\rightarrow p$ بس"
              },
              {
                "t": "Both $p\\rightarrow q$ and $q\\rightarrow p$",
                "tAr": "الاتنين $p\\rightarrow q$ و$q\\rightarrow p$"
              },
              {
                "t": "$\\neg p\\rightarrow\\neg q$"
              }
            ],
            "a": 2,
            "why": "التكافؤ محتاج الاتجاهين مع بعض.",
            "qAr": "عشان نثبت $p\\leftrightarrow q$ لازم نثبت إيه؟"
          },
          {
            "q": "What does a constructive existence proof do?",
            "opts": [
              {
                "t": "It produces an example that satisfies the statement",
                "tAr": "بيطلع مثال بيحقق الجملة"
              },
              {
                "t": "It produces a contradiction",
                "tAr": "بيطلع تناقض"
              },
              {
                "t": "It covers every case",
                "tAr": "بيغطي كل الحالات"
              },
              {
                "t": "It shows the hypothesis is false",
                "tAr": "بيوضح إن الفرض غلط"
              }
            ],
            "a": 0,
            "why": "البنائي معناه إنك تلاقي المثال نفسه.",
            "qAr": "الإثبات الوجودي البنائي (constructive) بيعمل إيه؟"
          }
        ]
      }
    }
  },
  {
    "n": 7,
    "t": "المجموعات",
    "d": "المجموعات (Sets) والعمليات عليها · ملف المحاضرة (٦ أجزاء)",
    "dur": "36:49",
    "parts": [
      {
        "name": "Part 1 · التأسيس",
        "dur": "6:30",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l7_p1.mp4"
      },
      {
        "name": "Part 2 · الملف صفحة صفحة",
        "dur": "17:33",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l7_p2.mp4"
      },
      {
        "name": "Part 3 · السبورة",
        "dur": "3:27",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l7_p3.mp4"
      },
      {
        "name": "Part 4 · القواعد",
        "dur": "2:15",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l7_p4.mp4"
      },
      {
        "name": "Part 5 · المسائل",
        "dur": "2:55",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l7_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة والملخص",
        "dur": "4:10",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l7_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l7_p1.mp4",
    "poster": "media/discrete/l7-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [
        {
          "h": "المجموعة وتعريفها (Set)"
        },
        {
          "list": [
            "كتير من التركيبات المتقطعة (discrete structures) بتبني بالمجموعات. المجموعات = تجميعة من الأشياء. أمثلة على تركيبات متقطعة بتتبني بالمجموعات: التوافيق (Combinations)، والعلاقات (Relations)، والرسوم البيانية (Graphs).",
            "التعريف: المجموعة هي تجميعة غير مرتبة من الأشياء. الأشياء دي بتسمى عناصر (elements) أو أعضاء (members). (ده تعريف كانتور البسيط)",
            "أمثلة: حروف العلة في الأبجدية الإنجليزية V = { a, e, i, o, u }",
            "أول سبعة أعداد أولية X = { 2, 3, 5, 7, 11, 13, 17 }"
          ]
        },
        {
          "note": "المجموعة زي كيس فيه حاجات. الترتيب مش مهم، والتكرار مش مهم. اللي يهم هو: إيه الحاجات اللي جواها. بنساويها بحروف كبيرة: A، B، S. وبنكتب العناصر بين قوسين { }."
        },
        {
          "note": "\"غير مرتبة\" معناها إن {1,2,3} هي نفسها {3,2,1}. لكن لو الترتيب مهم، بنستخدم n-tuple (هنشوفها بعدين). المجموعات هي أساس كل حاجة في الرياضيات المتقطعة: العلاقات والدوال والرسوم كلها مبنية عليها."
        },
        {
          "h": "طرق كتابة المجموعة (Representing Sets)"
        },
        {
          "list": [
            "بنكتب المجموعة بطريقتين: 1) بسرد (تعداد) العناصر. 2) بالتعريف بالخاصية، باستخدام صيغة باني المجموعة {x | x له الخاصية P}.",
            "مثال: الأعداد الزوجية بين 50 و 63. 1) E = {50, 52, 54, 56, 58, 60, 62} 2) E = {x | 50 <= x < 63، x عدد صحيح زوجي}",
            "لو تعداد العناصر صعب، بنستخدم النقط الثلاث (...) . مثال: مجموعة الأعداد الصحيحة بين 1 و 100: A = {1,2,3 …, 100}",
            "مجموعات مهمة: N = {0,1,2,3, …} ؛ Z = {…, -2,-1,0,1,2, …} ؛ Z+ = {1,2,3, …} ؛ Q = {p/q | p ∈ Z، q ∈ Z، q ≠ 0} ؛ R"
          ]
        },
        {
          "note": "طريقة السرد: تكتب كل العناصر. طريقة الخاصية: تكتب الشرط اللي العنصر لازم يحققه. الأعداد الزوجية بين 50 و 63 ممكن نكتبها كلها، أو نكتب الشرط: أكبر من أو يساوي 50 وأصغر من 63 وزوجي."
        },
        {
          "note": "خد بالك: 50 <= x < 63 معناها x ممكن 50 لكن مش 63. عشان كده آخر عنصر في السرد 62 مش 64. المجموعات المهمة لازم تحفظها: N الأعداد الطبيعية، Z الصحيحة، Z+ الموجبة، Q النسبية، R الحقيقية."
        },
        {
          "h": "مفارقة راسل (Russell's Paradox)"
        },
        {
          "list": [
            "تعريف كانتور البسيط للمجموعات بيوصل لمفارقة راسل: خد S = {x | x ∉ x}، وهي مجموعة المجموعات اللي مش عضو في نفسها.",
            "السؤال: المجموعة S نفسها بتنتمي لفين؟ هل S ∈ S ولا S ∉ S؟",
            "لو S ∈ S: يبقى S مش بتحقق الشرط، فيبقى لازم S ∉ S. ولو S ∉ S: يبقى S داخلة في المجموعة S، فـ S ∉ S مش صح.",
            "مفارقة: مش قادرين نقرر هل S بتنتمي لنفسها ولا لأ. رد راسل: نظرية الأنواع (theory of types) — بتستخدم لمجموعات المجموعات."
          ]
        },
        {
          "note": "الفكرة: مجموعة بتحتوي على كل المجموعات اللي مش بتحتوي على نفسها. لو سألت: هل هي بتحتوي على نفسها؟ أي إجابة بتؤدي لنقيضها. ده بيبين إن تعريف \"مجموعة من أي حاجة\" فيه مشكلة منطقية."
        },
        {
          "note": "الحل في الرياضيات الحديثة: نظرية المجموعات المسلماتية (axiomatic set theory) بتمنع تكوين مجموعات ضخمة زي دي. مش محتاج تحفظ المفارقة، بس لازم تفهم إن التعريف البسيط مش كافي."
        },
        {
          "h": "تساوي المجموعات والمجموعات الخاصة"
        },
        {
          "list": [
            "التعريف: مجموعتين متساويتين لو وبس لو ليهم نفس العناصر.",
            "{1,2,3} = {3,1,2} = {1,2,1,3,2}",
            "ملحوظة: التكرار مش بيضيف حاجة جديدة للمجموعة، فبنشيله. وترتيب العناصر مش بيضيف حاجة.",
            "مثال: هل {1,2,3,4} و {1,2,2,4} متساويين؟ لأ!",
            "مجموعات خاصة: المجموعة الشاملة (universal set) رمزها U: كل الأشياء اللي تحت الدراسة. المجموعة الخالية (empty set) رمزها ∅ أو { }."
          ]
        },
        {
          "note": "المجموعة مش بتاعت ترتيب ولا تكرار. المهم: نفس العناصر ولا لأ. {1,2,3,4} فيها 4، والتانية فيها 2 مكررة وبتحتاج 3، فمش متساويين."
        },
        {
          "note": "U هي \"كل حاجة في الموضوع اللي بنتكلم فيه\". لو بنتكلم عن أرقام، U ممكن تكون كل الأعداد الصحيحة. ∅ هي المجموعة اللي مفيهاش ولا عنصر. ليها خصائص غريبة، هنشوفها في المحاضرة الجاية."
        },
        {
          "h": "المجموعة الجزئية (Subset)"
        },
        {
          "list": [
            "التعريف: المجموعة A جزئية من B لو وبس لو كل عنصر في A موجود كمان في B. بنستخدم A ⊆ B.",
            "طريقة تانية: ∀x (x ∈ A → x ∈ B)",
            "نظرية: المجموعة الخالية جزئية من أي مجموعة. الإثبات: لازم نورّي ∀x (x ∈ ∅ → x ∈ S). وبما إن المجموعة الخالية مفيهاش أي عنصر، فـ x ∈ ∅ غلط دايما. فالاستلزام صح دايما.",
            "نظرية: أي مجموعة S جزئية من نفسها. ∀x (x ∈ S → x ∈ S) وده صح تلقائيا.",
            "المجموعة الجزئية الحقيقية (proper subset): A جزئية حقيقية من B لو A ⊆ B و A ≠ B. الرمز A ⊂ B."
          ]
        },
        {
          "note": "A ⊆ B معناها: أي حاجة في A موجودة في B. مثال: {1,2} ⊆ {1,2,3}. ⊂ معناها جزئية بس مش متساوية: {1,2} ⊂ {1,2,3}. لكن {1,2} مش ⊂ لـ {1,2}."
        },
        {
          "note": "∅ ⊆ S لأي S لأن مفيش عنصر في ∅ يخالف الشرط. ده مثال على الإثبات الفارغ (vacuous proof) اللي شفناه. ملحوظة مهمة: مجموعتين متساويتين لو كل واحدة جزئية من التانية. دي طريقة شائعة لإثبات تساوي المجموعات."
        },
        {
          "h": "الكاردينالية ومجموعة القوى (Cardinality and Power Set)"
        },
        {
          "list": [
            "التعريف: لو S فيها بالظبط n عنصر مختلف، و n عدد صحيح غير سالب، بنقول إن S مجموعة منتهية (finite) وإن n هي كاردينالية S. الكاردينالية رمزها |S|.",
            "V = {1,2,3,4,5} ← |V| = 5 ؛ A = {1,2,3,4, …, 20} ← |A| = 20 ؛ |∅| = 0",
            "المجموعة اللانهائية (infinite) هي اللي مش منتهية. مجموعة الأعداد الطبيعية مجموعة لا نهائية.",
            "التعريف: لو S مجموعة، مجموعة القوى (power set) بتاعتها هي مجموعة كل المجموعات الجزئية منها. رمزها P(S).",
            "P(∅) = {∅}، |P(∅)| = 1 ؛ P({1}) = {∅, {1}}، |P({1})| = 2 ؛ P({1,2}) = {∅, {1}, {2}, {1,2}}، |P({1,2})| = 4 ؛ P({1,2,3}) فيها 8 عناصر",
            "لو S فيها |S| = n يبقى |P(S)| = 2^n"
          ]
        },
        {
          "note": "الكاردينالية = عدد العناصر. |{a,b,c}| = 3. المجموعة الخالية |∅| = 0. مجموعة القوى = كل المجموعات الجزئية الممكنة. لو عندك {1,2}، الجزئيات: ∅، {1}، {2}، {1,2}. عددهم 4."
        },
        {
          "note": "القانون |P(S)| = 2^n جه من إن كل عنصر عندك فيه اختيارين: تحطه في الجزئية أو لأ. فعدد الاختيارات 2 × 2 × ... = 2^n. خد بالك: P(∅) = {∅} فيها عنصر واحد، لأن ∅ نفسها جزئية من ∅. لكن ∅ فيها صفر عناصر."
        },
        {
          "h": "الـ n-tuple وحاصل الضرب الديكارتي (Cartesian Product)"
        },
        {
          "list": [
            "المجموعات بتستخدم لتمثيل تجميعات غير مرتبة. الـ n-tuple المرتب بيستخدم لتمثيل تجميعة مرتبة.",
            "التعريف: الـ n-tuple المرتب (x1, x2, ..., xN) هو التجميعة المرتبة اللي فيها x1 كأول عنصر، و x2 كتاني عنصر، و xN كالـ N. مثال: إحداثيات نقطة في المستوى (12, 16).",
            "التعريف: لو S و T مجموعتين، حاصل الضرب الديكارتي S × T هو مجموعة كل الأزواج المرتبة (s,t) بحيث s ∈ S و t ∈ T. S × T = {(s,t) | s ∈ S ∧ t ∈ T}.",
            "S = {1,2} و T = {a,b,c} ← S × T = {(1,a), (1,b), (1,c), (2,a), (2,b), (2,c)} ؛ T × S = {(a,1), (a,2), (b,1), (b,2), (c,1), (c,2)} ؛ ملحوظة: S × T ≠ T × S",
            "|S × T| = |S| × |T|",
            "التعريف: أي مجموعة جزئية من حاصل الضرب الديكارتي A × B اسمها علاقة (relation) من A لـ B."
          ]
        },
        {
          "note": "(1,2) مش زي (2,1). الترتيب مهم في الزوج المرتب. حاصل الضرب الديكارتي: خد كل عنصر من S مع كل عنصر من T. لو |S| = 2 و |T| = 3، يبقى عندك 6 أزواج."
        },
        {
          "note": "S × T ≠ T × S لأن الأزواج بتبقى معكوسة. (1,a) مش زي (a,1). العلاقة (relation) هي أي مجموعة جزئية من A × B. يعني أي قاعدة بتربط عناصر A بعناصر B. ده أساس قواعد البيانات."
        },
        {
          "h": "عمليات المجموعات (Set Operations)"
        },
        {
          "list": [
            "التعريف: اتحاد A و B، رمزه A ∪ B، هو المجموعة اللي فيها العناصر اللي في A أو في B أو في الاتنين. A ∪ B = {x | x ∈ A ∨ x ∈ B}.",
            "A = {1,2,3,6} و B = {2,4,6,9} ← A ∪ B = {1,2,3,4,6,9}",
            "التعريف: تقاطع A و B، رمزه A ∩ B، هو المجموعة اللي فيها العناصر اللي في A وفي B الاتنين. A ∩ B = {x | x ∈ A ∧ x ∈ B}. A ∩ B = {2, 6}",
            "التعريف: مجموعتين اسمهم منفصلتين (disjoint) لو تقاطعهم فاضي. A = {1,2,3,6} و B = {4,7,8} منفصلتين؟ أيوه.",
            "كاردينالية الاتحاد: |A ∪ B| = |A| + |B| - |A ∩ B| — ليه؟ عشان نصلح العد المكرر. القاعدة الأعم: مبدأ التضمين والاستبعاد (inclusion and exclusion).",
            "التعريف: الفرق بين A و B، رمزه A - B، هو المجموعة اللي فيها العناصر اللي في A ومش في B. مثال: A = {1,2,3,5,7} و B = {1,5,6,8} ← A - B = {2,3,7}"
          ]
        },
        {
          "note": "∪ = كل حاجة في أي واحدة منهم. ∩ = اللي في الاتنين بس. - = اللي في الأولى بس. A ∪ B = {1,2,3,4,6,9}: خدنا كل العناصر من غير تكرار. A ∩ B = {2,6}: العناصر المشتركة."
        },
        {
          "note": "قانون الكاردينالية: |A ∪ B| = |A| + |B| - |A ∩ B|. السبب: لو جمعت |A| + |B|، العناصر المشتركة بتتحسب مرتين، فنطرحها مرة. مثال: |A| = 4 و |B| = 4 و |A ∩ B| = 2، يبقى |A ∪ B| = 4 + 4 - 2 = 6. والعد: {1,2,3,4,6,9} فيها 6 عناصر. صح."
        },
        {
          "h": "Glossary (قاموس المصطلحات)"
        }
      ],
      "words": [
        {
          "w": "Set",
          "ar": "مجموعة",
          "pr": "سيت"
        },
        {
          "w": "Element / member",
          "ar": "عنصر / عضو",
          "pr": "إليمينت"
        },
        {
          "w": "Set builder notation",
          "ar": "صيغة باني المجموعة",
          "pr": "سيت بيلدر نوتيشن"
        },
        {
          "w": "Universal set U",
          "ar": "المجموعة الشاملة",
          "pr": "يونيڤيرسال سيت"
        },
        {
          "w": "Empty set ∅",
          "ar": "المجموعة الخالية",
          "pr": "إمبتي سيت"
        },
        {
          "w": "Subset ⊆",
          "ar": "مجموعة جزئية",
          "pr": "سبسيت"
        },
        {
          "w": "Proper subset ⊂",
          "ar": "جزئية حقيقية",
          "pr": "بروبر سبسيت"
        },
        {
          "w": "Cardinality |S|",
          "ar": "الكاردينالية",
          "pr": "كارديناليتي"
        },
        {
          "w": "Power set P(S)",
          "ar": "مجموعة القوى",
          "pr": "پاور سيت"
        },
        {
          "w": "n-tuple",
          "ar": "الـ n-tuple المرتب",
          "pr": "إن تيوبل"
        },
        {
          "w": "Cartesian product",
          "ar": "حاصل الضرب الديكارتي",
          "pr": "كارتيزيان پروداكت"
        },
        {
          "w": "Union ∪",
          "ar": "الاتحاد",
          "pr": "يونيون"
        },
        {
          "w": "Intersection ∩",
          "ar": "التقاطع",
          "pr": "إنترسيكشن"
        },
        {
          "w": "Disjoint",
          "ar": "منفصلتين",
          "pr": "ديسچوينت"
        },
        {
          "w": "Set difference",
          "ar": "الفرق",
          "pr": "سيت ديفرنس"
        }
      ],
      "points": [
        "المجموعة = تجميعة أشياء",
        "الترتيب مش مهم",
        "بنكتبها بـ { }",
        "سرد أو خاصية",
        "N, Z, Z+, Q, R",
        "خلي بالك من الحدود (<= و <)",
        "S = مجموعة المجموعات اللي مش بتحتوي نفسها",
        "أي إجابة بتؤدي لتناقض",
        "الحل: نظرية الأنواع",
        "نفس العناصر = نفس المجموعة",
        "التكرار والترتيب مش مهمين",
        "U = الكل، ∅ = فاضي",
        "A ⊆ B: كل عناصر A في B",
        "∅ ⊆ أي مجموعة",
        "⊂: جزئية حقيقية (مش متساوية)",
        "|S| = عدد العناصر",
        "|P(S)| = 2^n",
        "P(∅) فيها عنصر واحد",
        "n-tuple: مرتب",
        "S × T: كل الأزواج",
        "|S × T| = |S| × |T|",
        "S × T ≠ T × S",
        "∪: في أي واحدة",
        "∩: في الاتنين",
        "A - B: في A بس",
        "|A ∪ B| = |A| + |B| - |A ∩ B|"
      ],
      "exam": {
        "title": "اختبار المحاضرة ٧ — المجموعات",
        "qs": [
          {
            "q": "Which of these sets equals {1,2,3}?",
            "opts": [
              {
                "t": "{1,2}"
              },
              {
                "t": "{3,1,2}"
              },
              {
                "t": "{1,2,4}"
              },
              {
                "t": "{1,2,2}"
              }
            ],
            "a": 1,
            "why": "المجموعة مش مرتبة، فـ {3,1,2} هي نفس المجموعة.",
            "qAr": "أنهي مجموعة من دول تساوي {1,2,3}؟"
          },
          {
            "q": "Is the empty set a subset of every set?",
            "opts": [
              {
                "t": "Yes",
                "tAr": "أيوه"
              },
              {
                "t": "No",
                "tAr": "لأ"
              },
              {
                "t": "Only of finite sets",
                "tAr": "بس من المجموعات المحدودة"
              },
              {
                "t": "Only of itself",
                "tAr": "بس من نفسها"
              }
            ],
            "a": 0,
            "why": "المجموعة الخالية مفيهاش عناصر، فشرط المجموعة الجزئية بيتحقق.",
            "qAr": "هل المجموعة الخالية مجموعة جزئية من كل مجموعة؟"
          },
          {
            "q": "If $|S| = 3$, what is $|P(S)|$?",
            "opts": [
              {
                "t": "3"
              },
              {
                "t": "6"
              },
              {
                "t": "8"
              },
              {
                "t": "9"
              }
            ],
            "a": 2,
            "why": "مجموعة القوى عدد عناصرها 2 أس n.",
            "qAr": "لو $|S| = 3$، تبقى $|P(S)|$ كام؟"
          },
          {
            "q": "$A=\\{1,2,3\\}$ and $B=\\{3,4\\}$. What is $A\\cap B$?",
            "opts": [
              {
                "t": "{1,2}"
              },
              {
                "t": "{3}"
              },
              {
                "t": "{1,2,3,4}"
              },
              {
                "t": "{}"
              }
            ],
            "a": 1,
            "why": "التقاطع فيه العناصر اللي موجودة في المجموعتين.",
            "qAr": "$A=\\{1,2,3\\}$ و$B=\\{3,4\\}$. تبقى $A\\cap B$ إيه؟"
          },
          {
            "q": "$A=\\{1,2,3\\}$ and $B=\\{3,4\\}$. What is $A-B$?",
            "opts": [
              {
                "t": "{1,2}"
              },
              {
                "t": "{3}"
              },
              {
                "t": "{4}"
              },
              {
                "t": "{1,2,4}"
              }
            ],
            "a": 0,
            "why": "الفرق بياخد عناصر A اللي مش موجودة في B.",
            "qAr": "$A=\\{1,2,3\\}$ و$B=\\{3,4\\}$. تبقى $A-B$ إيه؟"
          }
        ]
      }
    }
  },
  {
    "n": 8,
    "t": "المجموعات والدوال",
    "d": "متممات المجموعات والدوال (Sets and Functions) · ملف المحاضرة (٦ أجزاء)",
    "dur": "38:47",
    "parts": [
      {
        "name": "Part 1 · التأسيس",
        "dur": "6:18",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l8_p1.mp4"
      },
      {
        "name": "Part 2 · الملف صفحة صفحة",
        "dur": "19:31",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l8_p2.mp4"
      },
      {
        "name": "Part 3 · السبورة",
        "dur": "3:27",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l8_p3.mp4"
      },
      {
        "name": "Part 4 · القواعد",
        "dur": "2:18",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l8_p4.mp4"
      },
      {
        "name": "Part 5 · المسائل",
        "dur": "3:11",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l8_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة والملخص",
        "dur": "4:03",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l8_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l8_p1.mp4",
    "poster": "media/discrete/l8-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [
        {
          "h": "المتمم (Complement of a Set)"
        },
        {
          "list": [
            "التعريف: U هي المجموعة الشاملة: كل الأشياء اللي تحت الدراسة.",
            "التعريف: متمم المجموعة A، رمزه Ā، هو متمم A بالنسبة لـ U. طريقة تانية: Ā = {x | x ∉ A}",
            "مثال: U = {1,2,3,4,5,6,7,8} و A = {1,3,5,7} ← Ā = {2,4,6,8}",
            "الفرق: A = {1,2,3,6} و B = {2,4,6,9} ← A - B = {1,3} ؛ B - A = {4,9}"
          ]
        },
        {
          "note": "المتمم = كل حاجة في U مش في A. زي ما لو U كل الأرقام من 1 لـ 8، ومتمم الأرقام الفردية هي الأرقام الزوجية. الفرق A - B بيشيل من A اللي موجود في B. لو A فيها 6 و B فيها 6، الـ 6 بتتشال من A - B."
        },
        {
          "note": "خد بالك: A - B مش زي B - A. في المثال: A - B = {1,3}، لكن B - A = {4,9}. المتمم بيعتمد على U. لو غيرت U، المتمم بيتغير. لو U = {1,2,3} و A = {1}، يبقى Ā = {2,3}."
        },
        {
          "h": "متطابقات المجموعات (Set Identities)"
        },
        {
          "list": [
            "متطابقات المجموعات (زي التكافؤات المنطقية بالظبط)",
            "المحايد: A ∪ ∅ = A ؛ A ∩ U = A",
            "السيطرة: A ∪ U = U ؛ A ∩ ∅ = ∅",
            "التكرار: A ∪ A = A ؛ A ∩ A = A",
            "المتمم المزدوج: متمم متمم A = A",
            "الإبدال: A ∪ B = B ∪ A ؛ A ∩ B = B ∩ A",
            "التجميع: A ∪ (B ∪ C) = (A ∪ B) ∪ C",
            "التوزيع: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) ؛ A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)",
            "دي مورجان: متمم (A ∩ B) = Ā ∪ B̄ ؛ متمم (A ∪ B) = Ā ∩ B̄",
            "الامتصاص: A ∪ (A ∩ B) = A ؛ A ∩ (A ∪ B) = A",
            "قوانين المتمم: A ∪ Ā = U ؛ A ∩ Ā = ∅",
            "متطابقات المجموعات ممكن تثبت بجداول العضوية (membership tables)."
          ]
        },
        {
          "note": "كل قانون في المنطق ليه نسخة في المجموعات: ∨ بقت ∪، و ∧ بقت ∩، و T بقت U، و F بقت ∅. دي مورجان للمجموعات: متمم التقاطع = اتحاد المتممين. ومتمم الاتحاد = تقاطع المتممين."
        },
        {
          "note": "جدول العضوية: بتكتب كل احتمال لعضوية عنصر (في A؟ في B؟)، وبعدين تشوف هو في الطرفين ولا لأ. لو النتيجة نفسها، يبقى المجموعتين متساويتين. الامتصاص قانون غريب شكله: A ∪ (A ∩ B) = A. المنطق: أي حاجة في A أو في (A و B) هي في A أصلا."
        },
        {
          "h": "الاتحادات والتقاطعات العامة (Generalized Unions and Intersections)"
        },
        {
          "list": [
            "التعريف: اتحاد تجميعة من المجموعات هو المجموعة اللي فيها العناصر اللي بتنتمي لمجموعة واحدة على الأقل من التجميعة. ∪(i=1..n) Ai = {A1 ∪ A2 ∪ ... ∪ An}",
            "مثال: لو Ai = {1,2,...,i} لكل i من 1 لـ n ← ∪(i=1..n) Ai = {1,2,...,n}",
            "التعريف: تقاطع تجميعة من المجموعات هو المجموعة اللي فيها العناصر اللي بتنتمي لكل المجموعات في التجميعة. ∩(i=1..n) Ai = {A1 ∩ A2 ∩ ... ∩ An}",
            "لو Ai = {1,2,...,i} لكل i ← ∩(i=1..n) Ai = {1}"
          ]
        },
        {
          "note": "الاتحاد العام = كل حاجة ظهرت في أي مجموعة. التقاطع العام = اللي موجود في كل المجموعات. في المثال: A1 = {1}، A2 = {1,2}، A3 = {1,2,3}. الاتحاد = {1,2,3}، والتقاطع = {1} (لأن 1 بس موجود في الكل)."
        },
        {
          "note": "الرمز ∪ و ∩ بيتكتبوا بشكل عام للـ n مجموعة. في الرياضيات المتقطعة ده بيستخدم في تعريفات كتير. لاحظ: التقاطع بيبقى أصغر أو يساوي أصغر مجموعة، والاتحاد بيبقى أكبر أو يساوي أكبر مجموعة."
        },
        {
          "h": "تمثيل المجموعات في الكمبيوتر (Computer Representation of Sets)"
        },
        {
          "list": [
            "إزاي نمثل المجموعات في الكمبيوتر؟ حل: هيكل بيانات زي قائمة. حل أحسن: نخصص بت لكل عنصر في المجموعة الشاملة، والبت يبقى 1 لو العنصر موجود و 0 لو مش موجود.",
            "كل العناصر الممكنة: U = {1,2,3,4,5} ؛ لو A = {2,5} ← A = 01001 ؛ لو B = {1,5} ← B = 10001",
            "الاتحاد بيتمثل بـ bitwise or: A ∨ B = 11001",
            "التقاطع بيتمثل بـ bitwise and: A ∧ B = 00001",
            "المتمم بيتمثل بـ bitwise negation: Ā = 10110"
          ]
        },
        {
          "note": "كل بت بتمثل عنصر. 01001 معناها: العنصر التاني والخامس موجودين، والباقي لأ. الاتحاد بـ OR، التقاطع بـ AND، المتمم بـ NOT. نفس عمليات المنطق اللي شفناها في Class 2."
        },
        {
          "note": "01001 و 10001: OR بتدي 11001 (العناصر 1 و 2 و 5). AND بتدي 00001 (العنصر 5 بس). NOT لـ 01001 بتدي 10110. الطريقة دي سريعة جدا في الكمبيوتر: عمليات بت واحدة، بدل مقارنة قوائم طويلة."
        },
        {
          "h": "الدوال (Functions)"
        },
        {
          "list": [
            "التعريف: لو A و B مجموعتين، الدالة من A لـ B، رمزها f : A → B، هي إسناد عنصر واحد بالظبط من B لكل عنصر في A. بنكتب f(a) = b.",
            "تمثيل الدوال: 1) نكتب الإسنادات صريحة. 2) بصيغة مختصرة.",
            "مثال 1: A = {1,2,3} و B = {a,b,c}، والدالة f: 1→c، 2→a، 3→c. هل f دالة؟ أيوه، كل عنصر في A مسند لعنصر من B.",
            "مثال 2: g معرّفة 1→b و 1→c. هل g دالة؟ لأ، لأن g(1) مسندة لـ c و b مع بعض.",
            "مثال 3: A = {0..9}، B = {0,1,2}، h(x) = x mod 3"
          ]
        },
        {
          "note": "الدالة لازم تسند لكل عنصر في A عنصر واحد بس. لو عنصر ليه أكتر من إسناد، مش دالة. mod 3 معناها باقي القسمة على 3: 7 mod 3 = 1، لأن 7 = 2×3 + 1."
        },
        {
          "note": "كل عنصر في A لازم يبقى ليه إسناد. لو عنصر في A مفيهوش إسناد، مش دالة. ممكن عنصرين في A يروحوا لنفس العنصر في B (زي 1→c و 3→c). ده مسموح في الدالة العادية."
        },
        {
          "h": "مجال ومدى الدالة (Domain, Codomain, Range)"
        },
        {
          "list": [
            "لو f دالة من A لـ B: بنقول إن A هي مجال (domain) f، و B هي المجال المقابل (codomain) f.",
            "لو f(a) = b: يبقى b صورة (image) a، و a أصل (pre-image) b.",
            "المدى (range) بتاع f هو مجموعة كل صور عناصر A. كمان بنقول إن f بتحول A لـ B.",
            "مثال: A = {1,2,3}، B = {a,b,c}، f: 1→c، 2→a، 3→c. صورة 1؟ c. أصل a؟ 2. المجال {1,2,3}. المجال المقابل {a,b,c}. المدى {a,c}.",
            "صورة مجموعة جزئية: f(S) = {f(s) | s ∈ S}. لو S = {1,3} يبقى صورة f(S) = {c}."
          ]
        },
        {
          "note": "المجال = اللي بتدخل. المدى = اللي بيطلع فعلا. المجال المقابل = اللي ممكن يطلع. في المثال: المدى {a,c} بس، لأن b مفيش حاجة بتروح ليه."
        },
        {
          "note": "المدى دايما مجموعة جزئية من المجال المقابل. ممكن يكون أصغر، زي هنا: المدى {a,c} ⊂ {a,b,c}. صورة مجموعة: خد كل عناصر المجموعة، شوف صورهم، واجمعهم في مجموعة."
        },
        {
          "h": "الدوال المتقابلة والشاملة (Injective, Surjective, Bijective)"
        },
        {
          "list": [
            "التعريف: الدالة f اسمها واحد-لواحد (one-to-one أو injective) لو وبس لو f(x) = f(y) معناها x = y لكل x و y في مجال f. والاسم التاني للدالة دي: injection.",
            "طريقة تانية: الدالة واحد-لواحد لو وبس لو f(x) ≠ f(y) كل ما x ≠ y.",
            "مثال: 1→c، 2→a، 3→c مش واحد-لواحد لأن f(1) = f(3) = c و 1 ≠ 3. مثال: g : Z → Z، g(x) = 2x - 1 واحد-لواحد: لو 2a - 1 = 2b - 1 يبقى a = b.",
            "التعريف: الدالة f من A لـ B اسمها شاملة (onto أو surjective) لو وبس لو لكل b ∈ B فيه عنصر a ∈ A بحيث f(a) = b. يعني كل عناصر المجال المقابل مغطاة.",
            "التعريف: الدالة f اسمها تقابل (bijection) لو هي واحد-لواحد وشاملة في نفس الوقت.",
            "ملحوظة: لو f دالة من مجموعة A لنفسها و A منتهية، يبقى f واحد-لواحد لو وبس لو شاملة. ده مش صح لو A لا نهائية. f : Z → Z، f(z) = 2z واحد-لواحد بس مش شاملة (3 مفيش ليه أصل)."
          ]
        },
        {
          "note": "injective: مفيش عنصرين بيروحوا لنفس الحاجة. surjective: كل حاجة في B فيه حاجة بتروح ليه. bijective: الاتنين. g(x) = 2x - 1 واحد-لواحد لأن لو خرجين متساويين يبقى الدخلين متساويين."
        },
        {
          "note": "f(z) = 2z على الأعداد الصحيحة: واحد-لواحد (كل z بيدي خرج مختلف)، لكن مش شاملة لأن الأعداد الفردية مش بتيجي من أي z صحيح. القاعدة \"واحد-لواحد = شاملة\" للمجموعات المنتهية بس. للانهائية بتفشل."
        },
        {
          "h": "Glossary (قاموس المصطلحات)"
        }
      ],
      "words": [
        {
          "w": "Complement",
          "ar": "المتمم",
          "pr": "كومپليمينت"
        },
        {
          "w": "Set identity",
          "ar": "متطابقة مجموعات",
          "pr": "سيت أيدنتيتي"
        },
        {
          "w": "Membership table",
          "ar": "جدول العضوية",
          "pr": "ميمبرشيب تيبل"
        },
        {
          "w": "Absorption law",
          "ar": "قانون الامتصاص",
          "pr": "أبسورپشن لو"
        },
        {
          "w": "Generalized union",
          "ar": "الاتحاد العام",
          "pr": "چينيرالايزد يونيون"
        },
        {
          "w": "Bit string",
          "ar": "سلسلة بتات",
          "pr": "بت سترينج"
        },
        {
          "w": "Function f: A → B",
          "ar": "دالة",
          "pr": "فانكشن"
        },
        {
          "w": "Domain",
          "ar": "المجال",
          "pr": "دوماين"
        },
        {
          "w": "Codomain",
          "ar": "المجال المقابل",
          "pr": "كودوماين"
        },
        {
          "w": "Range",
          "ar": "المدى",
          "pr": "رينچ"
        },
        {
          "w": "Image",
          "ar": "صورة",
          "pr": "إيميج"
        },
        {
          "w": "Pre-image",
          "ar": "أصل",
          "pr": "پري إيميج"
        },
        {
          "w": "Injective",
          "ar": "واحد-لواحد",
          "pr": "إنجكتيڤ"
        },
        {
          "w": "Surjective",
          "ar": "شاملة",
          "pr": "سيرچكتيڤ"
        },
        {
          "w": "Bijective",
          "ar": "تقابل",
          "pr": "بايجكتيڤ"
        }
      ],
      "points": [
        "Ā = كل حاجة في U مش في A",
        "A - B ≠ B - A",
        "نفس قوانين المنطق بس بـ ∪ ∩",
        "متمم (A ∩ B) = Ā ∪ B̄",
        "الامتصاص: A ∪ (A ∩ B) = A",
        "اتحاد عام: في أي مجموعة",
        "تقاطع عام: في كل المجموعات",
        "المثال: اتحاد = {1..n}، تقاطع = {1}",
        "بت لكل عنصر",
        "OR = اتحاد، AND = تقاطع",
        "NOT = متمم",
        "لكل عنصر في A عنصر واحد في B",
        "إسنادين لعنصر = مش دالة",
        "f(a) = b",
        "domain = الداخل",
        "codomain = الممكن",
        "range = اللي طلع فعلا",
        "injective: مفيش تكرار في الخرج",
        "surjective: كل B مغطى",
        "bijection: الاتنين مع بعض"
      ],
      "exam": {
        "title": "اختبار المحاضرة ٨ — المجموعات والدوال",
        "qs": [
          {
            "q": "$U=\\{1,2,3,4,5\\}$ and $A=\\{1,3\\}$. What is the complement of $A$?",
            "opts": [
              {
                "t": "{1,3}"
              },
              {
                "t": "{2,4,5}"
              },
              {
                "t": "{1,2,3,4,5}"
              },
              {
                "t": "{}"
              }
            ],
            "a": 1,
            "why": "التتميم فيه عناصر U اللي مش في A.",
            "qAr": "$U=\\{1,2,3,4,5\\}$ و$A=\\{1,3\\}$. تبقى مجموعة التتميم بتاعة $A$ إيه؟"
          },
          {
            "q": "Which one is De Morgan's law for sets?",
            "opts": [
              {
                "t": "$\\overline{A\\cap B}=\\overline{A}\\cup\\overline{B}$"
              },
              {
                "t": "$\\overline{A\\cap B}=\\overline{A}\\cap\\overline{B}$"
              },
              {
                "t": "$A\\cap B=B\\cap A$"
              },
              {
                "t": "$A\\cup A=A$"
              }
            ],
            "a": 0,
            "why": "تتميم التقاطع = اتحاد التتميمين.",
            "qAr": "أنهي واحدة قانون دي مورجان للمجموعات؟"
          },
          {
            "q": "In the bit-string representation of sets, union is represented by:",
            "opts": [
              {
                "t": "bitwise and",
                "tAr": "and بت لو بت"
              },
              {
                "t": "bitwise or",
                "tAr": "or بت لو بت"
              },
              {
                "t": "bitwise not",
                "tAr": "not بت لو بت"
              },
              {
                "t": "bitwise xor",
                "tAr": "xor بت لو بت"
              }
            ],
            "a": 1,
            "why": "الاتحاد بيستخدم or بت لو بت.",
            "qAr": "في تمثيل المجموعات ببتات، الاتحاد بيتمثل بـ:"
          },
          {
            "q": "A function must assign to each element of A:",
            "opts": [
              {
                "t": "no element of B",
                "tAr": "مفيش عنصر من B"
              },
              {
                "t": "exactly one element of B",
                "tAr": "عنصر واحد بالظبط من B"
              },
              {
                "t": "at least two elements of B",
                "tAr": "عنصرين على الأقل من B"
              },
              {
                "t": "any number of elements of B",
                "tAr": "أي عدد من عناصر B"
              }
            ],
            "a": 1,
            "why": "كل عنصر في A بياخد عنصر واحد بالظبط من B.",
            "qAr": "الدالة لازم تحدد لكل عنصر في A إيه؟"
          },
          {
            "q": "A function that is both one-to-one and onto is called:",
            "opts": [
              {
                "t": "injection",
                "tAr": "دالة متقابلة داخليًا (injection)"
              },
              {
                "t": "surjection",
                "tAr": "دالة شاملة (surjection)"
              },
              {
                "t": "bijection",
                "tAr": "تقابل (bijection)"
              },
              {
                "t": "relation",
                "tAr": "علاقة"
              }
            ],
            "a": 2,
            "why": "التقابل معناه واحدة-لواحد وشاملة مع بعض.",
            "qAr": "الدالة اللي واحدة-لواحد وشاملة في نفس الوقت اسمها إيه؟"
          }
        ]
      }
    }
  },
  {
    "n": 9,
    "t": "الدوال",
    "d": "الدوال — التزايد والعكس والتركيب (Functions) · ملف المحاضرة (٦ أجزاء)",
    "dur": "36:16",
    "parts": [
      {
        "name": "Part 1 · التأسيس",
        "dur": "5:29",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l9_p1.mp4"
      },
      {
        "name": "Part 2 · الملف صفحة صفحة",
        "dur": "19:25",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l9_p2.mp4"
      },
      {
        "name": "Part 3 · السبورة",
        "dur": "2:57",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l9_p3.mp4"
      },
      {
        "name": "Part 4 · القواعد",
        "dur": "2:07",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l9_p4.mp4"
      },
      {
        "name": "Part 5 · المسائل",
        "dur": "2:40",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l9_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة والملخص",
        "dur": "3:38",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l9_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l9_p1.mp4",
    "poster": "media/discrete/l9-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [
        {
          "h": "الدالة والمجال والمدى (Functions: Domain, Codomain, Range)"
        },
        {
          "list": [
            "التعريف: لو A و B مجموعتين، الدالة من A لـ B، رمزها f : A → B، هي إسناد عنصر واحد بالظبط من B لكل عنصر في A.",
            "لو A = {1,2,3} و B = {a,b,c}، f: 1→c، 2→a، 3→c: صورة 1 هي c، وأصل a هو 2. المجال {1,2,3}. المجال المقابل {a,b,c}. المدى {a,c}.",
            "صورة مجموعة جزئية: f(S) = {f(s) | s ∈ S}. لو S = {1,3} يبقى f(S) = {c}."
          ]
        },
        {
          "note": "المجال = الداخل، المجال المقابل = الممكن، المدى = اللي طلع فعلا. المدى هنا {a,c} لأن b مفيش حاجة بتروح ليه."
        },
        {
          "note": "المدى دايما جزئية من المجال المقابل. لو المدى = المجال المقابل، يبقى الدالة شاملة (onto). الصورة والعكس: صورة 1 هي c، وأصل c هو 1 أو 3 (لأن الاتنين بيروحوا لـ c)."
        },
        {
          "h": "الأنواع الثلاثة: واحد-لواحد، شامل، تقابل"
        },
        {
          "list": [
            "واحد-لواحد (injective): f(x) = f(y) معناها x = y. طريقة تانية: f(x) ≠ f(y) كل ما x ≠ y.",
            "مثال: 1→c، 2→a، 3→c مش واحد-لواحد. g : Z → Z، g(x) = 2x - 1 واحد-لواحد.",
            "شاملة (surjective): لكل b ∈ B فيه a ∈ A بحيث f(a) = b. يعني كل عناصر المجال المقابل مغطاة.",
            "تقابل (bijection): واحد-لواحد وشاملة في نفس الوقت.",
            "نظرية: لو f دالة f: A → A من مجموعة A لنفسها و A منتهية، يبقى f واحد-لواحد لو وبس لو شاملة.",
            "مثال: g : W → W (الأعداد الكلية)، g(n) = floor(n/2). 0→0، 1→0، 2→1، 3→1. الدالة شاملة بس مش واحد-لواحد."
          ]
        },
        {
          "note": "floor(n/2) معناها أقرب عدد صحيح أصغر من أو يساوي n/2. فـ 1/2 = 0.5، والـ floor بتاعها 0. شاملة لأن 0 و 1 و 2 و 3 كلهم بيطلعوا. مش واحد-لواحد لأن 0 و 1 الاتنين بيروحوا لـ 0."
        },
        {
          "note": "القاعدة \"واحد-لواحد = شاملة\" بتشتغل بس لو الدالة من مجموعة لنفسها وهي منتهية. في المثال ده A = W لا نهائية، فالقاعدة مش بتشتغل. ده مهم في الامتحانات: لازم تلاحظ هل المجموعة منتهية ولا لأ."
        },
        {
          "h": "دوال على الأعداد الحقيقية (Functions on Real Numbers)"
        },
        {
          "list": [
            "التعريف: لو f1 و f2 دوال من A لـ R (الأعداد الحقيقية)، يبقى f1 + f2 و f1 * f2 دوال من A لـ R معرّفة بـ (f1 + f2)(x) = f1(x) + f2(x) ؛ (f1 * f2)(x) = f1(x) × f2(x).",
            "لو f1(x) = x - 1 و f2(x) = x^3 + 1: يبقى (f1 + f2)(x) = x^3 + x ؛ و (f1 × f2)(x) = x^4 - x^3 + x - 1.",
            "متزايدة تماما (strictly increasing): f(x) > f(y) كل ما x > y. ومتناقصة تماما (strictly decreasing): f(x) < f(y) كل ما x > y.",
            "مثال: g : R → R، g(x) = 2x - 1. لو x > y يبقى 2x > 2y، وبالتالي 2x - 1 > 2y - 1. يبقى g متزايدة تماما.",
            "ملحوظة: الدوال المتزايدة تماما والمتناقصة تماما هي واحد-لواحد."
          ]
        },
        {
          "note": "جمع وضرب الدوال: بتجمع أو تضرب القيم عند نفس x. مش بتجمع الدوال نفسها. متزايدة تماما: كل ما x يكبر، الخرج يكبر. 2x - 1 بتزيد لأن المعامل 2 موجب."
        },
        {
          "note": "مثال الضرب: (x-1)(x^3+1) = x^4 + x - x^3 - 1 = x^4 - x^3 + x - 1. ده فك أقواس عادي. المتزايدة والمتناقصة تماما واحد-لواحد: لو الخرج مختلف، الدخل لازم يكون مختلف. عكس الـ one-to-one بالظبط."
        },
        {
          "h": "دالة الهوية والدالة العكسية (Identity and Inverse Functions)"
        },
        {
          "list": [
            "التعريف: لو A مجموعة، دالة الهوية (identity function) على A هي iA: A → A بحيث iA(x) = x. لو A = {1,2,3} يبقى iA(1) = 1، iA(2) = 2، iA(3) = 3.",
            "التعريف: لو f تقابل (bijection) من A لـ B، الدالة العكسية لـ f هي الدالة اللي بتسند لكل b من B العنصر الوحيد a في A اللي f(a) = b. رمزها f⁻¹. يعني f⁻¹(b) = a لما f(a) = b. لو الدالة العكسية موجودة، f اسمها قابلة للعكس (invertible).",
            "ملحوظة: لو f مش تقابل، مش ممكن نعرّف الدالة العكسية.",
            "لو f مش واحد-لواحد: عنصر في B بيروح ليه عنصرين مختلفين — العكس مش دالة.",
            "لو f مش شاملة: عنصر في B مش مسند لأي حاجة — العكس مش دالة.",
            "لو g : R → R، g(x) = 2x - 1: y = 2x - 1 ← y + 1 = 2x ← (y+1)/2 = x. نعرّف g⁻¹(y) = (y+1)/2. اختبار: g(3) = 5 و g⁻¹(5) = 3 ؛ g(10) = 19 و g⁻¹(19) = 10."
          ]
        },
        {
          "note": "دالة الهوية بترجع نفس الدخل زي ما هو. عكسها هي نفسها. عشان تلاقي العكس: خلي y = f(x)، وحل لـ x بدلالة y. في المثال: y = 2x - 1، يبقى x = (y+1)/2."
        },
        {
          "note": "ليه لازم تقابل؟ لو مش واحد-لواحد، عنصر في B هيبقى ليه أكتر من أصل، فمش هنعرف نختار. لو مش شاملة، عنصر في B مش هيلاقي أصل. اختبار العكس: g(g⁻¹(x)) = x و g⁻¹(g(x)) = x. لو الاتنين صح، العكس صح."
        },
        {
          "h": "تركيب الدوال (Composition of Functions)"
        },
        {
          "list": [
            "التعريف: لو f دالة من A لـ B و g دالة من B لـ C، تركيب الدالتين g و f، رمزه g∘f، معرّف بـ (g∘f)(a) = g(f(a)).",
            "لو A = {1,2,3}، g : A → A (1→3، 2→1، 3→2)، f: A → B (1→b، 2→a، 3→d): يبقى f∘g: 1→d، 2→b، 3→a.",
            "لو f(x) = 2x و g(x) = x^2: (f∘g)(x) = f(g(x)) = f(x^2) = 2x^2 ؛ (g∘f)(x) = g(f(x)) = g(2x) = (2x)^2 = 4x^2",
            "ملحوظة: ترتيب التركيب مهم.",
            "(f∘f⁻¹)(x) = x و (f⁻¹∘f)(x) = x لكل x."
          ]
        },
        {
          "note": "g∘f معناها: ابدأ بـ f الأول، وبعدين g. يعني g(f(x)). في المثال: f(x) = 2x و g(x) = x^2. f∘g = 2x^2، لكن g∘f = 4x^2. مختلفين!"
        },
        {
          "note": "f∘g معناها f(g(x)) — لاحظ إن الدالة اللي على اليمين بتتنفذ الأول. تركيب الدالة مع عكسها بيرجع x: f(f⁻¹(x)) = x. ده أسهل اختبار إن العكس صح."
        },
        {
          "h": "دوال مهمة: floor و ceiling"
        },
        {
          "list": [
            "دالة الأرضية (floor) بتسند للعدد الحقيقي x أكبر عدد صحيح أصغر من أو يساوي x. رمزها floor(x).",
            "دالة السقف (ceiling) بتسند للعدد الحقيقي x أصغر عدد صحيح أكبر من أو يساوي x. رمزها ceil(x).",
            "دوال مهمة تانية: المضروب (Factorial): n! = n(n-1) ... بحيث 1! = 1."
          ]
        },
        {
          "note": "floor بتقرب لتحت: floor(2.7) = 2، floor(2) = 2، floor(-1.2) = -2. ceil بتقرب لفوق: ceil(2.1) = 3، ceil(2) = 2، ceil(-1.2) = -1."
        },
        {
          "note": "خد بالك من الأعداد السالبة: floor(-1.2) = -2 مش -1، لأن -2 أصغر من -1.2. المضروب: 5! = 5×4×3×2×1 = 120. و 0! = 1 (بالاتفاق)."
        },
        {
          "h": "Glossary (قاموس المصطلحات)"
        }
      ],
      "words": [
        {
          "w": "Identity function",
          "ar": "دالة الهوية",
          "pr": "أيدنتيتي فانكشن"
        },
        {
          "w": "Inverse function",
          "ar": "الدالة العكسية",
          "pr": "إنڤيرس فانكشن"
        },
        {
          "w": "Invertible",
          "ar": "قابلة للعكس",
          "pr": "إنڤيرتيبل"
        },
        {
          "w": "Composition g∘f",
          "ar": "تركيب الدوال",
          "pr": "كومپوزيشن"
        },
        {
          "w": "Strictly increasing",
          "ar": "متزايدة تماما",
          "pr": "ستريكتلي إنكريسينج"
        },
        {
          "w": "Strictly decreasing",
          "ar": "متناقصة تماما",
          "pr": "ستريكتلي ديكريسنج"
        },
        {
          "w": "Floor function",
          "ar": "دالة الأرضية",
          "pr": "فلور فانكشن"
        },
        {
          "w": "Ceiling function",
          "ar": "دالة السقف",
          "pr": "سيلينج فانكشن"
        },
        {
          "w": "Factorial",
          "ar": "المضروب",
          "pr": "فاكتوريال"
        },
        {
          "w": "Bijection",
          "ar": "تقابل",
          "pr": "بايجكتيڤ"
        }
      ],
      "points": [
        "domain / codomain / range",
        "range ⊆ codomain",
        "صورة وأصل",
        "injective: مفيش خرجين متساويين لدخلين مختلفين",
        "surjective: كل المجال المقابل مغطى",
        "bijection = الاتنين",
        "f1 + f2 و f1 × f2 دوال جديدة",
        "متزايدة: x أكبر ← f(x) أكبر",
        "متزايدة/متناقصة تماما ← واحد-لواحد",
        "iA(x) = x",
        "العكس موجود بس للتقابل",
        "الخطوة: y = f(x) وحل لـ x",
        "(g∘f)(a) = g(f(a))",
        "الترتيب مهم",
        "f∘f⁻¹ = x",
        "floor: لتحت",
        "ceil: لفوق",
        "n! = n × (n-1) × ... × 1"
      ],
      "exam": {
        "title": "اختبار المحاضرة ٩ — الدوال",
        "qs": [
          {
            "q": "A function that is one-to-one but not onto on an infinite set:",
            "opts": [
              {
                "t": "does not exist",
                "tAr": "مش موجودة"
              },
              {
                "t": "exists, e.g. f(z) = 2z on the integers",
                "tAr": "موجودة، زي f(z) = 2z على الأعداد الصحيحة"
              },
              {
                "t": "exists only on finite sets",
                "tAr": "موجودة بس على المجموعات المحدودة"
              },
              {
                "t": "is always a bijection",
                "tAr": "دايمًا تقابل"
              }
            ],
            "a": 1,
            "why": "f(z) = 2z واحدة-لواحد، بس الأعداد الفردية ملهاش سابق.",
            "qAr": "دالة واحدة-لواحد بس مش شاملة على مجموعة غير محدودة:"
          },
          {
            "q": "What does the identity function iA(x) equal?",
            "opts": [
              {
                "t": "0"
              },
              {
                "t": "1"
              },
              {
                "t": "x"
              },
              {
                "t": "A"
              }
            ],
            "a": 2,
            "why": "دالة الهوية بترجع نفس المدخل.",
            "qAr": "دالة الهوية iA(x) بتساوي إيه؟"
          },
          {
            "q": "An inverse function exists only if f is:",
            "opts": [
              {
                "t": "one-to-one",
                "tAr": "واحدة-لواحد"
              },
              {
                "t": "onto",
                "tAr": "شاملة"
              },
              {
                "t": "a bijection",
                "tAr": "تقابل"
              },
              {
                "t": "increasing",
                "tAr": "متزايدة"
              }
            ],
            "a": 2,
            "why": "العكس محتاج تقابل عشان يبقى دالة.",
            "qAr": "الدالة العكسية بتوجد بس لو f كانت إيه؟"
          },
          {
            "q": "$f(x)=2x$ and $g(x)=x^2$. What is $(f\\circ g)(x)$?",
            "opts": [
              {
                "t": "$2x^2$"
              },
              {
                "t": "$4x^2$"
              },
              {
                "t": "$x^2+2x$"
              },
              {
                "t": "$2x$"
              }
            ],
            "a": 0,
            "why": "f(g(x)) = 2 × (x^2) = 2x^2.",
            "qAr": "$f(x)=2x$ و$g(x)=x^2$. تبقى $(f\\circ g)(x)$ إيه؟"
          },
          {
            "q": "What is floor(2.9)?",
            "opts": [
              {
                "t": "2"
              },
              {
                "t": "3"
              },
              {
                "t": "2.9"
              },
              {
                "t": "0"
              }
            ],
            "a": 0,
            "why": "الـ floor هو أكبر عدد صحيح أقل من أو يساوي 2.9.",
            "qAr": "floor(2.9) بتساوي كام؟"
          }
        ]
      }
    }
  },
  {
    "n": 10,
    "t": "المتتابعات والمجاميع",
    "d": "المتتابعات والمجاميع · ملف المحاضرة (٦ أجزاء)",
    "dur": "31:07",
    "parts": [
      {
        "name": "Part 1 · التأسيس",
        "dur": "5:56",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l10_p1.mp4"
      },
      {
        "name": "Part 2 · الملف صفحة صفحة",
        "dur": "13:48",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l10_p2.mp4"
      },
      {
        "name": "Part 3 · السبورة",
        "dur": "3:00",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l10_p3.mp4"
      },
      {
        "name": "Part 4 · القواعد",
        "dur": "2:07",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l10_p4.mp4"
      },
      {
        "name": "Part 5 · المسائل",
        "dur": "2:22",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l10_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة والملخص",
        "dur": "3:54",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l10_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l10_p1.mp4",
    "poster": "media/discrete/l10-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [],
      "words": [],
      "points": [],
      "exam": {
        "title": "",
        "qs": []
      }
    }
  },
  {
    "n": 11,
    "t": "العد والمصفوفات",
    "d": "العد والمصفوفات · ملف المحاضرة (٦ أجزاء)",
    "dur": "33:22",
    "parts": [
      {
        "name": "Part 1 · التأسيس",
        "dur": "5:35",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l11_p1.mp4"
      },
      {
        "name": "Part 2 · الملف صفحة صفحة",
        "dur": "17:16",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l11_p2.mp4"
      },
      {
        "name": "Part 3 · السبورة",
        "dur": "3:12",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l11_p3.mp4"
      },
      {
        "name": "Part 4 · القواعد",
        "dur": "1:47",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l11_p4.mp4"
      },
      {
        "name": "Part 5 · المسائل",
        "dur": "2:22",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l11_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة والملخص",
        "dur": "3:10",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l11_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l11_p1.mp4",
    "poster": "media/discrete/l11-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [],
      "words": [],
      "points": [],
      "exam": {
        "title": "",
        "qs": []
      }
    }
  },
  {
    "n": 25,
    "t": "الجرافات",
    "d": "الجرافات · ملف المحاضرة (٦ أجزاء)",
    "dur": "29:17",
    "parts": [
      {
        "name": "Part 1 · التأسيس",
        "dur": "4:47",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l25_p1.mp4"
      },
      {
        "name": "Part 2 · الملف صفحة صفحة",
        "dur": "15:17",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l25_p2.mp4"
      },
      {
        "name": "Part 3 · السبورة",
        "dur": "2:34",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l25_p3.mp4"
      },
      {
        "name": "Part 4 · القواعد",
        "dur": "1:49",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l25_p4.mp4"
      },
      {
        "name": "Part 5 · المسائل",
        "dur": "1:39",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l25_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة والملخص",
        "dur": "3:11",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l25_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l25_p1.mp4",
    "poster": "media/discrete/l25-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [],
      "words": [],
      "points": [],
      "exam": {
        "title": "",
        "qs": []
      }
    }
  },
  {
    "n": 26,
    "t": "الجرافات ٢",
    "d": "الجرافات ٢ · ملف المحاضرة (٦ أجزاء)",
    "dur": "26:10",
    "parts": [
      {
        "name": "Part 1 · التأسيس",
        "dur": "4:32",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l26_p1.mp4"
      },
      {
        "name": "Part 2 · الملف صفحة صفحة",
        "dur": "12:26",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l26_p2.mp4"
      },
      {
        "name": "Part 3 · السبورة",
        "dur": "2:30",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l26_p3.mp4"
      },
      {
        "name": "Part 4 · القواعد",
        "dur": "1:54",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l26_p4.mp4"
      },
      {
        "name": "Part 5 · المسائل",
        "dur": "2:07",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l26_p5.mp4"
      },
      {
        "name": "Part 6 · الأسئلة والملخص",
        "dur": "2:40",
        "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l26_p6.mp4"
      }
    ],
    "video": "https://github.com/att645355/study/releases/download/media-v9/assets__discrete__l26_p1.mp4",
    "poster": "media/discrete/l26-poster.jpg",
    "ready": true,
    "content": {
      "sharh": [],
      "words": [],
      "points": [],
      "exam": {
        "title": "",
        "qs": []
      }
    }
  },
{
  "n": 90,
  "tag": "حل الأسئلة",
  "t": "حل محاضرة ٢ — المنطق",
  "d": "حل أسئلة الامتحانات · 23:36",
  "dur": "23:36",
  "video": "https://github.com/att645355/study/releases/download/media-v11/assets__discrete__sol_l2.mp4",
  "ready": true,
  "content": {
    "sharh": [],
    "words": [],
    "points": [],
    "exam": {
      "title": "",
      "qs": []
    }
  }
},
{
  "n": 91,
  "tag": "حل الأسئلة",
  "t": "حل ٨ و٩ — الدوال",
  "d": "حل أسئلة الامتحانات · 15:05",
  "dur": "15:05",
  "video": "https://github.com/att645355/study/releases/download/media-v11/assets__discrete__sol_l89.mp4",
  "ready": true,
  "content": {
    "sharh": [],
    "words": [],
    "points": [],
    "exam": {
      "title": "",
      "qs": []
    }
  }
},
{
  "n": 92,
  "tag": "حل الأسئلة",
  "t": "حل ٣ و٤ — المحمولات",
  "d": "حل أسئلة الامتحانات · 10:14",
  "dur": "10:14",
  "video": "https://github.com/att645355/study/releases/download/media-v11/assets__discrete__sol_l34.mp4",
  "ready": true,
  "content": {
    "sharh": [],
    "words": [],
    "points": [],
    "exam": {
      "title": "",
      "qs": []
    }
  }
},
{
  "n": 93,
  "tag": "حل الأسئلة",
  "t": "حل ٧ — المجموعات",
  "d": "حل أسئلة الامتحانات · 7:35",
  "dur": "7:35",
  "video": "https://github.com/att645355/study/releases/download/media-v11/assets__discrete__sol_l7.mp4",
  "ready": true,
  "content": {
    "sharh": [],
    "words": [],
    "points": [],
    "exam": {
      "title": "",
      "qs": []
    }
  }
},
{
  "n": 94,
  "tag": "حل الأسئلة",
  "t": "حل ١٠ و١١ و٢٥ و٢٦",
  "d": "حل أسئلة الامتحانات · 7:36",
  "dur": "7:36",
  "video": "https://github.com/att645355/study/releases/download/media-v11/assets__discrete__sol_sgr.mp4",
  "ready": true,
  "content": {
    "sharh": [],
    "words": [],
    "points": [],
    "exam": {
      "title": "",
      "qs": []
    }
  }
},
{
  "n": 95,
  "tag": "حل الأسئلة",
  "t": "حل ٦ و١٢ — العلاقات وجبر بول",
  "d": "حل أسئلة الامتحانات · 9:38",
  "dur": "9:38",
  "video": "https://github.com/att645355/study/releases/download/media-v11/assets__discrete__sol_l612.mp4",
  "ready": true,
  "content": {
    "sharh": [],
    "words": [],
    "points": [],
    "exam": {
      "title": "",
      "qs": []
    }
  }
},
{
  "n": 96,
  "tag": "ليلة الامتحان",
  "t": "المنهج كله — مراجعة قبل الامتحان",
  "d": "ليلة الامتحان · 1:26:13",
  "dur": "1:26:13",
  "video": "https://github.com/att645355/study/releases/download/media-v11/assets__discrete__exam_night.mp4",
  "ready": true,
  "content": {
    "sharh": [],
    "words": [],
    "points": [],
    "exam": {
      "title": "",
      "qs": []
    }
  }
}
 ]
});

/* ---------- expose ---------- */
window.MA={coursesPage:coursesPage,coursePage:coursePage,lecturePage:lecturePage,favPage:favPage,maPart:maPart,examPage:examPage,examsIndexPage:examsIndexPage};
})();
