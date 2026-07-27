// ============================================================
// misc.js
// خصائص CSS المتنوعة (Miscellaneous)
// تشمل خصائص لا تندرج تحت تصنيف محدد بوضوح مثل التدرجات، المؤثرات، والتكامل مع SVG
// ============================================================

const miscData = [
    {
        tag: "gradients",
        description: "التدرجات اللونية (تُستخدم كقيم لـ background-image و border-image وغيرها)",
        properties: [
            {
                name: "linear-gradient",
                description: "تدرج لوني خطي في اتجاه معين (أفقي، عمودي، أو بزاوية)",
                values: [
                    { value: "linear-gradient(red, blue)", description: "تدرج من الأحمر إلى الأزرق (أفقي)" },
                    { value: "linear-gradient(to right, red, blue)", description: "تدرج من اليسار إلى اليمين" },
                    { value: "linear-gradient(45deg, red, blue)", description: "تدرج بزاوية 45 درجة" },
                    { value: "linear-gradient(red 0%, blue 50%, green 100%)", description: "تدرج بثلاثة ألوان مع نسب" },
                    { value: "linear-gradient(to bottom, rgba(255,0,0,0), rgba(255,0,0,1))", description: "تدرج شفاف إلى معتم" },
                    { value: "repeating-linear-gradient(red 0%, blue 20%)", description: "تدرج خطي متكرر" }
                ],
                freeInput: true
            },
            {
                name: "radial-gradient",
                description: "تدرج لوني شعاعي (دائري أو بيضاوي) يبدأ من نقطة مركزية",
                values: [
                    { value: "radial-gradient(circle, red, blue)", description: "تدرج شعاعي دائري" },
                    { value: "radial-gradient(ellipse, red, blue)", description: "تدرج شعاعي بيضاوي" },
                    { value: "radial-gradient(circle at 20% 50%, red, blue)", description: "تدرج دائري مركزه 20% من اليسار" },
                    { value: "radial-gradient(circle closest-side, red, blue)", description: "يتوقف عند أقرب حافة" },
                    { value: "radial-gradient(circle farthest-corner, red, blue)", description: "يمتد لأبعد زاوية" },
                    { value: "repeating-radial-gradient(circle, red 0%, blue 20%)", description: "تدرج شعاعي متكرر" }
                ],
                freeInput: true
            },
            {
                name: "conic-gradient",
                description: "تدرج لوني مخروطي (يدور حول نقطة مركزية مثل قطاع الدائرة)",
                values: [
                    { value: "conic-gradient(red, blue)", description: "تدرج مخروطي من الأحمر إلى الأزرق" },
                    { value: "conic-gradient(from 45deg, red, blue)", description: "يبدأ من زاوية 45 درجة" },
                    { value: "conic-gradient(at 50% 50%, red, blue)", description: "مركزه في المنتصف" },
                    { value: "conic-gradient(red 0%, blue 50%, green 100%)", description: "تدرج مخروطي بثلاثة ألوان" },
                    { value: "repeating-conic-gradient(red 0%, blue 20%)", description: "تدرج مخروطي متكرر" }
                ],
                freeInput: true
            }
        ]
    },
    {
        tag: "svg",
        description: "خصائص خاصة بتكامل CSS مع SVG (الرسوميات المتجهية)",
        properties: [
            {
                name: "fill",
                description: "يحدد لون تعبئة الشكل في SVG (يمكن استخدامه في CSS للعناصر SVG)",
                values: [
                    { value: "none", description: "بدون تعبئة" },
                    { value: "red", description: "لون أحمر" },
                    { value: "url('#gradient')", description: "تعبئة بتدرج لوني معرف في SVG" }
                ],
                freeInput: true
            },
            {
                name: "stroke",
                description: "يحدد لون حدود الشكل في SVG",
                values: [
                    { value: "none", description: "بدون حدود" },
                    { value: "black", description: "حدود سوداء" },
                    { value: "url('#gradient')", description: "حدود بتدرج لوني" }
                ],
                freeInput: true
            },
            {
                name: "stroke-width",
                description: "يحدد سمك حدود الشكل في SVG",
                values: [
                    { value: "1", description: "سمك 1 بكسل" },
                    { value: "2px", description: "سمك 2 بكسل" },
                    { value: "0.5", description: "سمك 0.5 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "stroke-linecap",
                description: "يحدد شكل نهايات الخطوط في SVG",
                values: [
                    { value: "butt", description: "نهاية حادة (افتراضي)" },
                    { value: "round", description: "نهاية دائرية" },
                    { value: "square", description: "نهاية مربعة" }
                ]
            },
            {
                name: "stroke-linejoin",
                description: "يحدد شكل التقاء الخطوط في الزوايا في SVG",
                values: [
                    { value: "miter", description: "زاوية حادة (افتراضي)" },
                    { value: "round", description: "زاوية دائرية" },
                    { value: "bevel", description: "زاوية مشطوفة" }
                ]
            },
            {
                name: "stroke-dasharray",
                description: "يحدد نمط الخط المتقطع في SVG (طول الشرطة والفراغ)",
                values: [
                    { value: "none", description: "بدون تقطيع" },
                    { value: "5", description: "شرطة 5 بكسل، فراغ 5 بكسل" },
                    { value: "10 5", description: "شرطة 10 بكسل، فراغ 5 بكسل" },
                    { value: "10 5 2 5", description: "نمط معقد" }
                ],
                freeInput: true
            },
            {
                name: "stroke-dashoffset",
                description: "يحدد إزاحة بداية نمط الخط المتقطع في SVG",
                values: [
                    { value: "0", description: "بدون إزاحة (افتراضي)" },
                    { value: "5px", description: "إزاحة 5 بكسل" }
                ],
                freeInput: true
            }
        ]
    },
    {
        tag: "math",
        description: "الدوال الرياضية في CSS (تُستخدم في أي قيمة رقمية)",
        properties: [
            {
                name: "calc()",
                description: "يجري عمليات حسابية (جمع، طرح، ضرب، قسمة) بين قيم مختلفة",
                values: [
                    { value: "calc(100% - 20px)", description: "طرح 20 بكسل من 100%" },
                    { value: "calc(100vh - 60px)", description: "طرح 60 بكسل من ارتفاع النافذة" },
                    { value: "calc(1rem + 2px)", description: "جمع rem و بكسل" },
                    { value: "calc((100% - 40px) / 3)", description: "قسمة بعد الطرح" }
                ],
                freeInput: true
            },
            {
                name: "min()",
                description: "تأخذ أصغر قيمة من بين عدة قيم (تشبه Math.min)",
                values: [
                    { value: "min(100px, 50%)", description: "أصغر بين 100 بكسل و 50%" },
                    { value: "min(2rem, 24px)", description: "أصغر بين 2rem و 24 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "max()",
                description: "تأخذ أكبر قيمة من بين عدة قيم (تشبه Math.max)",
                values: [
                    { value: "max(100px, 50%)", description: "أكبر بين 100 بكسل و 50%" },
                    { value: "max(2rem, 24px)", description: "أكبر بين 2rem و 24 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "clamp()",
                description: "تحدد قيمة بين حد أدنى وحد أقصى (توسيط القيم)",
                values: [
                    { value: "clamp(200px, 50%, 400px)", description: "بين 200 و400 بكسل، تفضل 50%" },
                    { value: "clamp(12px, 2vw, 24px)", description: "حجم خط يتغير مع الشاشة بين 12 و24" }
                ],
                freeInput: true
            },
            {
                name: "round()",
                description: "تقرب القيمة إلى أقرب رقم صحيح أو إلى مضاعف معين",
                values: [
                    { value: "round(2.3)", description: "تقريب إلى 2" },
                    { value: "round(2.7)", description: "تقريب إلى 3" },
                    { value: "round(5px, 10px)", description: "تقريب 5 بكسل إلى أقرب مضاعف 10 (تصبح 10)" }
                ],
                freeInput: true
            },
            {
                name: "sin()",
                description: "تحسب جيب الزاوية (بالراديان أو الدرجات)",
                values: [
                    { value: "sin(45deg)", description: "جيب 45 درجة" },
                    { value: "sin(0.5rad)", description: "جيب 0.5 راديان" }
                ],
                freeInput: true
            },
            {
                name: "cos()",
                description: "تحسب جيب تمام الزاوية",
                values: [
                    { value: "cos(45deg)", description: "جيب تمام 45 درجة" },
                    { value: "cos(0.5rad)", description: "جيب تمام 0.5 راديان" }
                ],
                freeInput: true
            },
            {
                name: "tan()",
                description: "تحسب ظل الزاوية",
                values: [
                    { value: "tan(45deg)", description: "ظل 45 درجة" }
                ],
                freeInput: true
            },
            {
                name: "sqrt()",
                description: "تحسب الجذر التربيعي للقيمة",
                values: [
                    { value: "sqrt(16)", description: "جذر 16 = 4" }
                ],
                freeInput: true
            },
            {
                name: "pow()",
                description: "تحسب القوة (الأس) لقيمة",
                values: [
                    { value: "pow(2, 3)", description: "2 أس 3 = 8" }
                ],
                freeInput: true
            },
            {
                name: "abs()",
                description: "تحسب القيمة المطلقة (تجاهل الإشارة السالبة)",
                values: [
                    { value: "abs(-10px)", description: "تصبح 10 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "sign()",
                description: "ترجع 1 للقيم الموجبة، -1 للقيم السالبة، 0 للصفر",
                values: [
                    { value: "sign(-5px)", description: "ترجع -1" }
                ],
                freeInput: true
            }
        ]
    },
    {
        tag: "environment",
        description: "خصائص ودوال متعلقة بالبيئة المحيطة بالصفحة (مثل المسافات الآمنة في الشاشات)",
        properties: [
            {
                name: "env()",
                description: "تأخذ قيمة من بيئة المتصفح (مثل المسافات الآمنة للشاشات المقطوعة)",
                values: [
                    { value: "env(safe-area-inset-top)", description: "المسافة الآمنة من الأعلى (للشاشات المقطوعة)" },
                    { value: "env(safe-area-inset-bottom)", description: "المسافة الآمنة من الأسفل" },
                    { value: "env(safe-area-inset-left)", description: "المسافة الآمنة من اليسار" },
                    { value: "env(safe-area-inset-right)", description: "المسافة الآمنة من اليمين" }
                ],
                freeInput: true
            }
        ]
    },
    {
        tag: "pseudo-classes",
        description: "الفئات الزائفة (Pseudo-classes) الشائعة التي تؤثر على التنسيق",
        properties: [
            {
                name: ":hover",
                description: "يطبق التنسيق عند تمرير الماوس فوق العنصر",
                values: [
                    { value: "background-color: red", description: "يتغير لون الخلفية عند التمرير" }
                ],
                freeInput: true
            },
            {
                name: ":active",
                description: "يطبق التنسيق عند الضغط على العنصر (أثناء النقر)",
                values: [
                    { value: "transform: scale(0.95)", description: "يتقلص العنصر قليلاً عند النقر" }
                ],
                freeInput: true
            },
            {
                name: ":focus",
                description: "يطبق التنسيق عندما يكون العنصر في حالة التركيز (مثل حقل إدخال)",
                values: [
                    { value: "outline: 2px solid blue", description: "يظهر إطار أزرق عند التركيز" }
                ],
                freeInput: true
            },
            {
                name: ":visited",
                description: "يطبق التنسيق على الروابط التي تمت زيارتها",
                values: [
                    { value: "color: purple", description: "لون الرابط يصبح بنفسجياً" }
                ],
                freeInput: true
            },
            {
                name: ":link",
                description: "يطبق التنسيق على الروابط غير المُزارة",
                values: [
                    { value: "color: blue", description: "لون الرابط أزرق" }
                ],
                freeInput: true
            },
            {
                name: ":disabled",
                description: "يطبق التنسيق على العناصر المعطلة (disabled)",
                values: [
                    { value: "opacity: 0.5", description: "يخفي العنصر نصفياً" }
                ],
                freeInput: true
            },
            {
                name: ":checked",
                description: "يطبق التنسيق على مربعات الاختيار وأزرار الراديو المحددة",
                values: [
                    { value: "accent-color: green", description: "لون المميز يصبح أخضر" }
                ],
                freeInput: true
            },
            {
                name: ":nth-child()",
                description: "يحدد عناصر بناءً على ترتيبها بين إخوتها",
                values: [
                    { value: ":nth-child(odd)", description: "العناصر الفردية" },
                    { value: ":nth-child(2n)", description: "العناصر الزوجية" },
                    { value: ":nth-child(3n+1)", description: "1، 4، 7، ..." }
                ],
                freeInput: true
            },
            {
                name: ":not()",
                description: "ينفي تطبيق التنسيق على عناصر معينة",
                values: [
                    { value: ":not(.special)", description: "جميع العناصر ما عدا ذات الصنف special" }
                ],
                freeInput: true
            },
            {
                name: ":focus-visible",
                description: "يطبق تنسيق التركيز فقط عندما يكون ظاهراً للمستخدم بحكم المتصفح (مثل التنقل بلوحة المفاتيح)، وليس عند النقر بالماوس، فيمنع ظهور إطارات التركيز غير المرغوبة عند الضغط بالفأرة",
                values: [
                    { value: "outline: 3px solid blue", description: "إطار تركيز واضح عند التنقل بلوحة المفاتيح فقط" }
                ],
                freeInput: true
            },
            {
                name: ":focus-within",
                description: "يطبق التنسيق على عنصر أب عندما يكون هو نفسه أو أي عنصر بداخله في حالة تركيز",
                values: [
                    { value: "border-color: blue", description: "تلوين حدود النموذج بأكمله عند التركيز على أي حقل بداخله" }
                ],
                freeInput: true
            },
            {
                name: ":is()",
                description: "دالة تجميع (Matches-Any) تُبسّط كتابة عدة محددات معاً بدل تكرارها، لا تؤثر على مستوى التحديد (specificity) بشكل موحّد بل تأخذ أعلى تحديد بين العناصر",
                values: [
                    { value: ":is(h1, h2, h3)", description: "يطبق نفس التنسيق على h1 وh2 وh3 معاً" },
                    { value: "article :is(h1, h2)", description: "أي h1 أو h2 داخل article" }
                ],
                freeInput: true
            },
            {
                name: ":where()",
                description: "مثل :is() تماماً في الوظيفة، لكن مستوى تحديدها (specificity) يبقى صفراً دائماً، مما يسهّل تجاوزها لاحقاً",
                values: [
                    { value: ":where(h1, h2, h3)", description: "تجميع محددات بدون زيادة قوة التحديد" }
                ],
                freeInput: true
            },
            {
                name: ":has()",
                description: "يختار عنصراً بناءً على وجود عناصر معينة بداخله (يُعرف بـ 'المحدد الأب')، عكس اتجاه معظم المحددات الأخرى",
                values: [
                    { value: "div:has(> img)", description: "أي div يحتوي مباشرة على صورة" },
                    { value: "label:has(input:checked)", description: "تنسيق label عندما يكون input بداخله محدداً" }
                ],
                freeInput: true
            },
            {
                name: ":first-child / :last-child",
                description: "يختار العنصر إن كان الأول أو الأخير بين إخوته من نفس النوع أو أي نوع",
                values: [
                    { value: ":first-child", description: "أول عنصر بين إخوته" },
                    { value: ":last-child", description: "آخر عنصر بين إخوته" },
                    { value: ":only-child", description: "العنصر الوحيد لأبيه (بدون إخوة)" }
                ],
                freeInput: true
            },
            {
                name: ":nth-of-type() / :first-of-type / :last-of-type",
                description: "مثل nth-child لكنها تحسب فقط بين الإخوة من نفس نوع العنصر (وليس كل الإخوة)",
                values: [
                    { value: ":nth-of-type(2)", description: "ثاني عنصر من نفس النوع بين إخوته" },
                    { value: ":first-of-type", description: "أول عنصر من نفس النوع" },
                    { value: ":last-of-type", description: "آخر عنصر من نفس النوع" }
                ],
                freeInput: true
            },
            {
                name: ":empty",
                description: "يختار العناصر التي لا تحتوي على أي محتوى أو عناصر فرعية (حتى النصوص الفارغة)",
                values: [
                    { value: "display: none", description: "إخفاء العناصر الفارغة تماماً" }
                ],
                freeInput: true
            },
            {
                name: ":target",
                description: "يختار العنصر الذي يطابق معرّف (id) الرابط الحالي في شريط العنوان (بعد #)",
                values: [
                    { value: "background: yellow", description: "تمييز القسم المستهدف بلون خلفية عند الانتقال إليه برابط" }
                ],
                freeInput: true
            },
            {
                name: ":required / :optional",
                description: "يختاران حقول النموذج الإلزامية أو الاختيارية على التوالي",
                values: [
                    { value: ":required { border-color: red; }", description: "تمييز الحقول الإلزامية" },
                    { value: ":optional { border-color: gray; }", description: "تمييز الحقول الاختيارية" }
                ],
                freeInput: true
            },
            {
                name: ":valid / :invalid",
                description: "يختاران حقول النموذج بناءً على نجاح أو فشل التحقق من صحة قيمتها (مثل بريد إلكتروني صحيح)",
                values: [
                    { value: ":valid { border-color: green; }", description: "حدود خضراء عند إدخال صحيح" },
                    { value: ":invalid { border-color: red; }", description: "حدود حمراء عند إدخال غير صحيح" }
                ],
                freeInput: true
            },
            {
                name: ":placeholder-shown",
                description: "يختار حقل الإدخال عندما يكون النص المؤقت (placeholder) ظاهراً فيه (أي الحقل فارغ)",
                values: [
                    { value: "border-color: gray", description: "تنسيق مختلف عندما يكون الحقل فارغاً" }
                ],
                freeInput: true
            },
            {
                name: ":read-only / :read-write",
                description: "يختاران العناصر القابلة للتعديل أو غير القابلة (مثل input بخاصية readonly)",
                values: [
                    { value: ":read-only { background: #eee; }", description: "خلفية رمادية للحقول غير القابلة للتعديل" }
                ],
                freeInput: true
            },
            {
                name: ":root",
                description: "يختار العنصر الجذري للمستند (وهو عنصر html)، يُستخدم غالباً لتعريف المتغيرات المخصصة عالمياً",
                values: [
                    { value: ":root { --main-color: blue; }", description: "تعريف متغير مخصص عام" }
                ],
                freeInput: true
            },
            {
                name: ":lang()",
                description: "يختار العناصر بناءً على لغة المحتوى المحددة (عبر سمة lang في HTML)",
                values: [
                    { value: ":lang(ar)", description: "العناصر التي لغتها العربية" },
                    { value: ":lang(en)", description: "العناصر التي لغتها الإنجليزية" }
                ],
                freeInput: true
            }
        ]
    },
    {
        tag: "pseudo-elements",
        description: "العناصر الزائفة (Pseudo-elements) الشائعة",
        properties: [
            {
                name: "::before",
                description: "يُنشئ عنصراً افتراضياً قبل محتوى العنصر الأصلي",
                values: [
                    { value: "content: '?'", description: "يضيف نجمة قبل النص" }
                ],
                freeInput: true
            },
            {
                name: "::after",
                description: "يُنشئ عنصراً افتراضياً بعد محتوى العنصر الأصلي",
                values: [
                    { value: "content: '?'", description: "يضيف نجمة بعد النص" }
                ],
                freeInput: true
            },
            {
                name: "::first-letter",
                description: "يطبق تنسيقاً على الحرف الأول من النص",
                values: [
                    { value: "font-size: 2em", description: "تكبير الحرف الأول" }
                ],
                freeInput: true
            },
            {
                name: "::first-line",
                description: "يطبق تنسيقاً على السطر الأول من النص",
                values: [
                    { value: "font-weight: bold", description: "جعل السطر الأول سميكاً" }
                ],
                freeInput: true
            },
            {
                name: "::selection",
                description: "يطبق تنسيقاً على النص المحدد من قبل المستخدم",
                values: [
                    { value: "background: yellow", description: "خلفية صفراء للنص المحدد" }
                ],
                freeInput: true
            },
            {
                name: "::placeholder",
                description: "يطبق تنسيقاً على النص المؤقت في حقول الإدخال",
                values: [
                    { value: "color: gray", description: "لون النص المؤقت رمادي" }
                ],
                freeInput: true
            },
            {
                name: "::marker",
                description: "يطبق تنسيقاً على علامات التعداد في القوائم",
                values: [
                    { value: "color: red", description: "لون علامة التعداد أحمر" }
                ],
                freeInput: true
            },
            {
                name: "::backdrop",
                description: "يطبق تنسيقاً على الخلفية التي يضعها المتصفح تلقائياً خلف العناصر في وضع ملء الشاشة (fullscreen) أو خلف عنصر <dialog>",
                values: [
                    { value: "background: rgba(0,0,0,0.7)", description: "تعتيم الصفحة خلف نافذة حوار مفتوحة" }
                ],
                freeInput: true
            },
            {
                name: "::file-selector-button",
                description: "يطبق تنسيقاً على زر اختيار الملف داخل حقل input من نوع file",
                values: [
                    { value: "background: #007bff; color: white;", description: "تخصيص شكل زر اختيار الملف" }
                ],
                freeInput: true
            },
            {
                name: "::part()",
                description: "يتيح تنسيق أجزاء داخلية من مكوّن ويب (Web Component) تم وسمها بسمة part من خارج الشجرة الظلية (Shadow DOM)",
                values: [
                    { value: "my-component::part(button) { color: red; }", description: "تنسيق جزء 'button' داخل مكوّن ويب مخصص" }
                ],
                freeInput: true
            }
        ]
    },
    {
        tag: "at-rules",
        description: "قواعد @ (At-Rules) وهي تعليمات خاصة في CSS تبدأ بـ @ وتتحكم في كيفية تطبيق الأنماط بشكل شرطي أو تعرّف موارد خارجية",
        properties: [
            {
                name: "@media",
                description: "يطبق مجموعة من الأنماط فقط عند تحقق شرط معين متعلق بجهاز العرض (العرض، الاتجاه، تفضيل المستخدم للوضع الداكن، إلخ)، وهو أساس التصميم المتجاوب (Responsive Design)",
                values: [
                    { value: "@media (max-width: 768px) { ... }", description: "أنماط تُطبق فقط على الشاشات بعرض 768 بكسل فأقل" },
                    { value: "@media (prefers-color-scheme: dark) { ... }", description: "أنماط للوضع الداكن حسب تفضيل النظام" },
                    { value: "@media print { ... }", description: "أنماط خاصة بالطباعة فقط" },
                    { value: "@media (orientation: landscape) { ... }", description: "أنماط عند اتجاه الشاشة الأفقي" }
                ],
                freeInput: true
            },
            {
                name: "@supports",
                description: "يطبق الأنماط فقط إذا كان متصفح المستخدم يدعم خاصية CSS معينة، مفيد للتحسين التدريجي (Progressive Enhancement)",
                values: [
                    { value: "@supports (display: grid) { ... }", description: "أنماط تُطبق فقط إذا كان المتصفح يدعم CSS Grid" },
                    { value: "@supports not (display: grid) { ... }", description: "أنماط بديلة للمتصفحات التي لا تدعم Grid" }
                ],
                freeInput: true
            },
            {
                name: "@container",
                description: "مشابه لـ @media لكنه يطبق الأنماط بناءً على حجم عنصر حاوٍ (container) محدد بدلاً من حجم الشاشة بأكملها، ويتطلب تعريف container-type على الأب أولاً",
                values: [
                    { value: "@container (min-width: 400px) { ... }", description: "أنماط تُطبق عندما يكون عرض الحاوية 400 بكسل فأكثر" }
                ],
                freeInput: true
            },
            {
                name: "@font-face",
                description: "يُعرّف خطاً مخصصاً يمكن تحميله من ملف وربطه باسم لاستخدامه في font-family",
                values: [
                    { value: "@font-face { font-family: 'MyFont'; src: url('font.woff2'); }", description: "تعريف خط مخصص من ملف woff2" }
                ],
                freeInput: true
            },
            {
                name: "@import",
                description: "يستورد ملف CSS خارجي آخر داخل ملف الأنماط الحالي، ويُفضّل عادة استخدام <link> بدلاً منه لأسباب أداء",
                values: [
                    { value: "@import url('theme.css');", description: "استيراد ملف أنماط آخر" },
                    { value: "@import url('print.css') print;", description: "استيراد ملف أنماط خاص بالطباعة فقط" }
                ],
                freeInput: true
            },
            {
                name: "@keyframes",
                description: "يُعرّف مراحل حركة (animation) يمكن استدعاؤها لاحقاً باستخدام animation-name",
                values: [
                    { value: "@keyframes fade { from {opacity:0;} to {opacity:1;} }", description: "تعريف حركة تلاشي" }
                ],
                freeInput: true
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.miscData = miscData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = miscData;
}