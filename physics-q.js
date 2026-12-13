/* أسئلة أشباه موصلات — أسئلة الكتاب (من فصول الكتاب اللي في ماتريل أشباه) + أسئلة مشابهة
   كل سؤال: en (الإنجليزي زي ما هو) / ar (الترجمة) / a (الإجابة والشرح بالعربي)
   src: مصدر السؤال لو من الكتاب. لو مش موجود يبقى سؤال مشابه مكتوب على نفس نمط المحاضرة. */
window.PHYSQ = {

1: [
 {src:"الكتاب — Ch1، مسألة 1.36",
  en:"A battery may be rated in ampere-hours (Ah). A lead-acid battery is rated at 160 Ah. (a) What is the maximum current it can supply for 40 h? (b) How many days will it last if it is discharged at 1 mA?",
  ar:"البطارية بتتقاس بالأمبير-ساعة. بطارية رصاص حمضية مكتوب عليها 160 Ah. (أ) أقصى تيار تقدر تديه لمدة 40 ساعة كام؟ (ب) تعيش كام يوم لو بتتفضى بتيار 1 مللي أمبير؟",
  a:"(أ) التيار = السعة ÷ الزمن = 160 ÷ 40 = 4 أمبير.\n(ب) 1 مللي أمبير = 0.001 أمبير، فالزمن = 160 ÷ 0.001 = 160,000 ساعة. نقسم على 24: 160,000 ÷ 24 ≈ 6666.7 يوم، يعني حوالي 18.3 سنة.\nالفكرة: الأمبير-ساعة = تيار × زمن، فأي واحد فيهم بيتجاب من التاني."},

 {src:"الكتاب — Ch1، مسألة 1.37",
  en:"A unit of power often used for electric motors is the horsepower (hp), which equals 746 W. A small electric car is equipped with a 40-hp electric motor. How much energy does the motor deliver in one hour, assuming the motor is operating at maximum power for the whole time?",
  ar:"الحصان الميكانيكي (hp) = 746 وات. عربية كهربائية صغيرة فيها موتور 40 حصان. لو شغال بأقصى قدرة لمدة ساعة، الطاقة اللي بيسلمها كام؟",
  a:"القدرة = 40 × 746 = 29,840 وات = 29.84 كيلو وات.\nالطاقة = القدرة × الزمن = 29.84 كيلو وات × 1 ساعة = 29.84 كيلو وات ساعة (kWh).\nوبالجول: 29,840 × 3600 = 107,424,000 جول ≈ 107.4 ميجا جول.\nخد بالك: الوات وحدة قدرة، والكيلو وات ساعة وحدة طاقة — عشان كده بنضرب في الزمن."},

 {en:"A current of 3 A flows through a wire for 2 minutes. How much charge has passed through the wire?",
  ar:"تيار 3 أمبير بيمر في سلك لمدة دقيقتين. كام شحنة عدّت في السلك؟",
  a:"الشحنة q = التيار i × الزمن t، والزمن لازم بالثانية: 2 دقيقة = 120 ثانية.\nq = 3 × 120 = 360 كولوم."},

 {en:"A 12 V source delivers 2.5 A to a load for 30 seconds. Find the power delivered and the energy consumed.",
  ar:"مصدر 12 فولت بيدي 2.5 أمبير لحمل لمدة 30 ثانية. أوجد القدرة المسلّمة والطاقة المستهلكة.",
  a:"القدرة p = v × i = 12 × 2.5 = 30 وات.\nالطاقة w = p × t = 30 × 30 = 900 جول."}
],

2: [
 {en:"A 12 V source is connected across a 4 Ω and a 6 Ω resistor in series. Find the current and the voltage across each resistor.",
  ar:"مصدر 12 فولت موصّل على مقاومتين 4 أوم و6 أوم على التوالي. أوجد التيار والجهد على كل مقاومة.",
  a:"في التوالي: المقاومة المكافئة R = 4 + 6 = 10 أوم، والتيار واحد في الاتنين.\nالتيار i = v ÷ R = 12 ÷ 10 = 1.2 أمبير.\nالجهد على 4 أوم = 1.2 × 4 = 4.8 فولت، وعلى 6 أوم = 1.2 × 6 = 7.2 فولت.\nتحقق: 4.8 + 7.2 = 12 فولت، ومجموع الجهود = جهد المصدر."},

 {en:"A 6 Ω and a 3 Ω resistor are connected in parallel across a 9 V source. Find the equivalent resistance, the total current, and the current in each resistor.",
  ar:"مقاومتين 6 أوم و3 أوم على التوازي على مصدر 9 فولت. أوجد المقاومة المكافئة والتيار الكلي والتيار في كل مقاومة.",
  a:"المكافئة: 1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6، يبقى R = 2 أوم.\nالتيار الكلي = 9 ÷ 2 = 4.5 أمبير.\nفي التوازي الجهد واحد على الاتنين (9 فولت): التيار في 6 أوم = 9 ÷ 6 = 1.5 أمبير، وفي 3 أوم = 9 ÷ 3 = 3 أمبير.\nتحقق: 1.5 + 3 = 4.5 أمبير."},

 {en:"In a single loop, a 10 V source is connected to a 2 Ω and a 3 Ω resistor in series. Using KVL, find the current and the voltage drop across each resistor.",
  ar:"في حلقة واحدة، مصدر 10 فولت موصّل على 2 أوم و3 أوم على التوالي. باستخدام قانون كيرشوف للجهد، أوجد التيار والجهد على كل مقاومة.",
  a:"KVL: مجموع الجهود حول الحلقة المغلقة = صفر، يعني جهد المصدر = مجموع الجهود على المقاومات.\nالمقاومة الكلية = 2 + 3 = 5 أوم، والتيار = 10 ÷ 5 = 2 أمبير.\nالجهد على 2 أوم = 2 × 2 = 4 فولت، وعلى 3 أوم = 2 × 3 = 6 فولت.\nتحقق: 4 + 6 = 10 فولت."},

 {en:"A current of 2 A enters a node and splits into two branches of 4 Ω and 12 Ω in parallel. Find the current in each branch.",
  ar:"تيار 2 أمبير داخل على عقدة وبيتفرّع على فرعين 4 أوم و12 أوم على التوازي. أوجد التيار في كل فرع.",
  a:"أول حاجة نجيب المقاومة المكافئة: 1/R = 1/4 + 1/12 = 3/12 + 1/12 = 4/12، يبقى R = 3 أوم.\nالجهد على العقدة = 2 × 3 = 6 فولت (وهو نفسه على الفرعين).\nالتيار في 4 أوم = 6 ÷ 4 = 1.5 أمبير، وفي 12 أوم = 6 ÷ 12 = 0.5 أمبير.\nتحقق: 1.5 + 0.5 = 2 أمبير (KCL عند العقدة)."}
],

3: [
 {en:"A 12 V source is connected through a 4 Ω resistor to node A. From node A, a 6 Ω resistor and a 12 Ω resistor are connected to ground. Use nodal analysis to find the voltage at node A.",
  ar:"مصدر 12 فولت موصّل من خلال مقاومة 4 أوم للعقدة A. ومن العقدة A فيه مقاومة 6 أوم ومقاومة 12 أوم نازلين للأرضي. استخدم تحليل العقد لإيجاد جهد العقدة A.",
  a:"نكتب KCL عند العقدة A (مجموع التيارات الخارجة = صفر):\n(VA − 12)/4 + VA/6 + VA/12 = 0\nنضرب في 12: 3(VA − 12) + 2VA + VA = 0\n3VA − 36 + 3VA = 0 ← 6VA = 36 ← VA = 6 فولت."},

 {en:"At node A, a 10 V source is connected through 5 Ω and a 20 V source is connected through 10 Ω. A 10 Ω resistor connects node A to ground. Find VA.",
  ar:"عند العقدة A: مصدر 10 فولت موصّل من خلال 5 أوم، ومصدر 20 فولت من خلال 10 أوم، ومقاومة 10 أوم نازلة للأرضي. أوجد جهد العقدة A.",
  a:"KCL عند A:\n(VA − 10)/5 + (VA − 20)/10 + VA/10 = 0\nنضرب في 10: 2(VA − 10) + (VA − 20) + VA = 0\n2VA − 20 + VA − 20 + VA = 0 ← 4VA = 40 ← VA = 10 فولت."},

 {en:"In a circuit, node A is at 8 V and node B is at 2 V, and a 6 Ω resistor connects them. Find the current through the resistor and its direction.",
  ar:"في دايرة، العقدة A عند 8 فولت والعقدة B عند 2 فولت، وبينهم مقاومة 6 أوم. أوجد التيار في المقاومة واتجاهه.",
  a:"فرق الجهد = 8 − 2 = 6 فولت.\nالتيار = 6 ÷ 6 = 1 أمبير.\nالاتجاه من الجهد الأعلى للأقل، يعني من A إلى B."}
],

4: [
 {en:"Two meshes share a 4 Ω resistor. Mesh 1 has a 10 V source with a 2 Ω resistor; mesh 2 has a 6 Ω resistor. Use mesh analysis to find i1 and i2.",
  ar:"حلقتين بينهم مقاومة مشتركة 4 أوم. الحلقة الأولى فيها مصدر 10 فولت ومقاومة 2 أوم، والحلقة التانية فيها مقاومة 6 أوم. استخدم التحليل الشبكي لإيجاد i1 وi2.",
  a:"معادلة الحلقة 1: 2·i1 + 4(i1 − i2) = 10 ← 6i1 − 4i2 = 10\nمعادلة الحلقة 2: 6·i2 + 4(i2 − i1) = 0 ← −4i1 + 10i2 = 0 ← i2 = 0.4·i1\nنعوّض: 6i1 − 1.6i1 = 10 ← 4.4i1 = 10 ← i1 = 2.27 أمبير، وi2 = 0.909 أمبير.\nالتيار في المقاومة المشتركة = i1 − i2 = 1.36 أمبير."},

 {en:"A 24 V source feeds two series resistors of 8 Ω and 4 Ω. A 12 Ω resistor is connected in parallel with the 4 Ω one. Find the total current drawn from the source.",
  ar:"مصدر 24 فولت بيغذي مقاومتين على التوالي 8 أوم و4 أوم، وفيه مقاومة 12 أوم على التوازي مع الـ4 أوم. أوجد التيار الكلي من المصدر.",
  a:"التوازي أولًا: 4 || 12 = (4×12)/(4+12) = 48/16 = 3 أوم.\nالمكافئة الكلية = 8 + 3 = 11 أوم.\nالتيار الكلي = 24 ÷ 11 ≈ 2.18 أمبير."},

 {en:"Use KCL at a node where three branches meet: two currents of 3 A and 1.5 A enter, and one branch leaves. Find the leaving current.",
  ar:"عند عقدة بتلتقي فيها تلات فروع: تيارين داخلين 3 أمبير و1.5 أمبير، وفرع خارج واحد. أوجد التيار الخارج.",
  a:"KCL: مجموع الداخل = مجموع الخارج.\n3 + 1.5 = 4.5 أمبير خارجين."}
],

5: [
 {en:"A 12 V source feeds a 4 Ω resistor connected to node A. From node A, a 6 Ω resistor goes to ground, and a 2 A current source feeds node A. Use superposition to find VA.",
  ar:"مصدر 12 فولت بيغذي مقاومة 4 أوم موصولة بالعقدة A، ومن A فيه 6 أوم للأرضي، ومصدر تيار 2 أمبير بيدخل على العقدة A. استخدم مبدأ التراكب لإيجاد VA.",
  a:"الخطوة 1 — نشيل مصدر التيار (نخليه مفتوح): الدايرة بقت مقسّم جهد 4 و6.\nVA1 = 12 × 6/(4+6) = 12 × 0.6 = 7.2 فولت.\nالخطوة 2 — نشيل مصدر الجهد (نقصّره) ونسيب مصدر التيار: المقاومتين بقوا على التوازي 4 || 6 = 2.4 أوم.\nVA2 = 2 × 2.4 = 4.8 فولت.\nالنتيجة = 7.2 + 4.8 = 12 فولت."},

 {en:"Explain why superposition cannot be used to find the power in a resistor directly.",
  ar:"اشرح ليه مبدأ التراكب مينفعش نحسب بيه القدرة في مقاومة على طول.",
  a:"لأن القدرة = i²R أو v²/R، يعني علاقة تربيعية مش خطية.\nلو حسبت القدرة من كل مصدر لوحده وجمعتهم، الناتج مش هو القدرة الحقيقية، لأن (i1 + i2)² ≠ i1² + i2².\nالصح: تجمع التيارات أو الجهود الأول (دي خطية)، وبعدها تحسب القدرة من الناتج النهائي."},

 {en:"Two sources act on the same 10 Ω resistor: source 1 alone produces 3 A through it, source 2 alone produces 1 A in the opposite direction. What is the actual current?",
  ar:"مصدرين بيأثروا على نفس المقاومة 10 أوم: المصدر الأول لوحده بيعمل 3 أمبير، والتاني لوحده بيعمل 1 أمبير في الاتجاه العكسي. التيار الفعلي كام؟",
  a:"بنجمع جبريًا مع مراعاة الاتجاه: 3 − 1 = 2 أمبير في اتجاه المصدر الأول.\nوالقدرة = i²R = 2² × 10 = 40 وات."}
],

6: [
 {en:"Find the Thevenin equivalent (Vth and Rth) of a 12 V source with a 4 Ω and a 6 Ω resistor in series, where the output is taken across the 6 Ω resistor.",
  ar:"أوجد مكافئ ثيفينين (Vth وRth) لمصدر 12 فولت مع مقاومتين 4 أوم و6 أوم على التوالي، والمخرج مأخوذ على طرفي مقاومة 6 أوم.",
  a:"Vth = جهد الدائرة المفتوحة على 6 أوم = 12 × 6/(4+6) = 7.2 فولت.\nRth = المقاومة المكافئة والمصدر مقصّر = 4 || 6 = 2.4 أوم.\nيعني الدايرة كلها تتختصر لمصدر 7.2 فولت في سلسلة مع 2.4 أوم."},

 {en:"For the Thevenin circuit above (Vth = 7.2 V, Rth = 2.4 Ω), what load resistance gives maximum power transfer, and what is that power?",
  ar:"في دايرة ثيفينين اللي فوق (7.2 فولت و2.4 أوم)، إيه قيمة حمل RL اللي بتدي أقصى نقل قدرة، وكام القدرة دي؟",
  a:"أقصى نقل قدرة بيحصل لما RL = Rth = 2.4 أوم.\nالقدرة = Vth² ÷ (4·Rth) = (7.2)² ÷ (4 × 2.4) = 51.84 ÷ 9.6 = 5.4 وات.\nملاحظة: نص قدرة المصدر بتتضيّع على Rth ونص بيوصل للحمل، وده طبيعي في حالة أقصى نقل قدرة."},

 {en:"A circuit has a Thevenin voltage of 10 V and Rth = 5 Ω. Find the load current when RL = 5 Ω and when RL = 20 Ω.",
  ar:"دايرة ثيفينين جهدها 10 فولت وRth = 5 أوم. أوجد تيار الحمل لما RL = 5 أوم ولما RL = 20 أوم.",
  a:"RL = 5: التيار = 10 ÷ (5+5) = 1 أمبير.\nRL = 20: التيار = 10 ÷ (5+20) = 0.4 أمبير.\nخد بالك: الحمل الأكبر بياخد تيار أقل، والقدرة على الحمل مش بتزيد على طول — ليها قمة عند RL = Rth."}
],

7: [
 {en:"An ideal inverting op amp has Rf = 20 kΩ and Rin = 5 kΩ, with vin = 1 V. Find the output voltage.",
  ar:"مضخم تشغيلي عاكس مثالي فيه Rf = 20 كيلو أوم وRin = 5 كيلو أوم، ودخل 1 فولت. أوجد جهد الخرج.",
  a:"التكبير = −Rf/Rin = −20/5 = −4.\nالخرج = −4 × 1 = −4 فولت.\nالإشارة السالبة معناها إن الخرج معكوس (١٨٠ درجة) بالنسبة للدخل."},

 {en:"An ideal non-inverting amplifier has Rf = 30 kΩ and R1 = 10 kΩ, with vin = 0.5 V. Find the gain and the output voltage.",
  ar:"مضخم تشغيلي غير عاكس مثالي فيه Rf = 30 كيلو أوم وR1 = 10 كيلو أوم، ودخل 0.5 فولت. أوجد التكبير وجهد الخرج.",
  a:"التكبير = 1 + Rf/R1 = 1 + 30/10 = 4.\nالخرج = 4 × 0.5 = 2 فولت.\nفي غير العاكس الخرج بيطلع بنفس إشارة الدخل."},

 {en:"What does the virtual short (virtual ground) concept mean in an ideal op amp, and why does it hold?",
  ar:"إيه معنى القصر الافتراضي (الأرضي الافتراضي) في المضخم المثالي، وليه بيتحقق؟",
  a:"معناه إن جهد الطرفين الموجب والسالب متساويين تقريبًا، مع إنهم مش موصّلين ببعض.\nالسبب: التكبير اللانهائي مع خرج محدود يخلي فرق الجهد بين الطرفين صفر تقريبًا، والتيار الداخل للطرفين صفر (مقاومة دخل لانهائية).\nعشان كده في العاكس الطرف السالب بيبقى عند جهد الأرضي تقريبًا، ومنها بنكتب معادلات التيار بسهولة."}
],

8: [
 {en:"A summing amplifier has Rf = 20 kΩ and two inputs through 10 kΩ resistors: V1 = 1 V and V2 = 2 V. Find the output voltage.",
  ar:"مضخم جمع فيه Rf = 20 كيلو أوم ودخلين كل واحد داخل بمقاومة 10 كيلو أوم: V1 = 1 فولت وV2 = 2 فولت. أوجد جهد الخرج.",
  a:"في مضخم الجمع: Vout = −Rf × (V1/R1 + V2/R2)\n= −20 × (1/10 + 2/10) = −20 × 0.3 = −6 فولت.\nلو عايز الناتج موجب، تحط مرحلة عاكس بعدها أو تستخدم مضخم فرق."},

 {en:"A non-inverting amplifier with Rf = 90 kΩ and R1 = 10 kΩ is fed with a 0.2 V signal. Find the output.",
  ar:"مضخم غير عاكس فيه Rf = 90 كيلو أوم وR1 = 10 كيلو أوم، ودخل 0.2 فولت. أوجد الخرج.",
  a:"التكبير = 1 + 90/10 = 10.\nالخرج = 10 × 0.2 = 2 فولت.\nلو الخرج طلع أكبر من جهد التغذية، المضخم بيتشبع وبيقصّ الإشارة — ده مش تكبير حقيقي."},

 {en:"Why is a buffer (voltage follower) used between two circuits?",
  ar:"ليه بنستخدم بافر (متابع جهد) بين دايرتين؟",
  a:"البافر تكبيره 1، فبيطلع نفس الجهد اللي داخل عليه، بس بمقاومة خرج صغيرة.\nالفايدة: بيمنع الدايرة التانية إنها تسحب تيار من الأولى وتغيّر جهدها (مشكلة التحميل).\nبيتحقق لما نوصل الخرج بالطرف السالب مباشرة — ده أقوى عزل بين المراحل."}
],

9: [
 {en:"A 5 V source is connected in series with a 10 Ω resistor and a diode. Using the ideal diode model, find the current.",
  ar:"مصدر 5 فولت موصّل على التوالي مع مقاومة 10 أوم ودايود. باستخدام نموذج الدايود المثالي، أوجد التيار.",
  a:"في النموذج المثالي الدايود في حالة التوصيل بيبقى زي سلك، فالجهد عليه صفر.\nالتيار = 5 ÷ 10 = 0.5 أمبير.\nلو الدايود في اتجاه عكسي، التيار = صفر."},

 {en:"Repeat the previous problem using the constant-voltage-drop model with Vd = 0.7 V.",
  ar:"أعد المسألة اللي فاتت باستخدام نموذج الهبوط الثابت 0.7 فولت.",
  a:"الدايود بياخد 0.7 فولت من الجهد، فالباقي على المقاومة = 5 − 0.7 = 4.3 فولت.\nالتيار = 4.3 ÷ 10 = 0.43 أمبير.\nالفرق بين النموذجين = 0.07 أمبير، وده يبان أكتر لما جهد المصدر يبقى صغير."},

 {en:"A bridge rectifier is fed from a transformer whose secondary peak voltage is 20 V. What peak inverse voltage (PIV) must each diode withstand?",
  ar:"مقوّم قنطرة بيتغذى من محوّل أقصى جهد ثانوي فيه 20 فولت. كل دايود لازم يتحمل كام جهد عكسي (PIV)؟",
  a:"في قنطرة التوحيد، كل دايود بيشوف أقصى جهد عكسي = أقصى جهد ثانوي (Vm) = 20 فولت.\nللمقارنة: في التوحيد بنصف موجة بمحوّل ذي نقطة وسط، الجهد العكسي = 2Vm.\nعشان كده القنطرة بتسمح بدايودات بجهد عكسي أقل لنفس الخرج."}
],

10: [
 {en:"A 10 μF capacitor is charged to 10 V. Find the stored charge and the stored energy.",
  ar:"مكثف 10 ميكرو فاراد اتشحن لـ10 فولت. أوجد الشحنة المخزنة والطاقة المخزنة.",
  a:"الشحنة q = C·V = 10×10⁻⁶ × 10 = 100 ميكرو كولوم.\nالطاقة = ½ C V² = 0.5 × 10×10⁻⁶ × 100 = 500 ميكرو جول = 0.5 مللي جول."},

 {en:"The current through a 2 mH inductor changes at a rate of 100 A/s. Find the voltage across it.",
  ar:"التيار في ملف 2 مللي هينري بيتغير بمعدل 100 أمبير في الثانية. أوجد الجهد على الملف.",
  a:"v = L × (di/dt) = 2×10⁻³ × 100 = 0.2 فولت.\nالملف بيعارض تغيّر التيار: كل ما التغير أسرع، الجهد أكبر."},

 {en:"An RC circuit has R = 10 kΩ and C = 10 μF. Find the time constant and the time to reach about 63% of the final voltage.",
  ar:"دايرة RC فيها R = 10 كيلو أوم وC = 10 ميكرو فاراد. أوجد الثابت الزمني والزمن اللي بيوصل فيه الجهد لـ63% من قيمته النهائية.",
  a:"الثابت الزمني τ = R·C = 10×10³ × 10×10⁻⁶ = 0.1 ثانية.\nبعد τ واحد الجهد بيوصل لحوالي 63% من النهائي، وبعد 5τ بيعتبر وصل (99.3%).\nيعني هنا: 0.1 ثانية لـ63%، ونص ثانية تقريبًا للشحن الكامل."}
]

};
