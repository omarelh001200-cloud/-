// ============================================================
// box-model.js
// خصائص نموذج الصندوق (Box Model) في CSS
// تتحكم في أبعاد العنصر والهوامش والحواف والمسافات الداخلية
// ============================================================

const boxModelData = [
    {
        tag: "width",
        description: "يحدد عرض العنصر، يمكن أن يكون ثابتاً أو نسبياً أو معتمداً على المحتوى",
        properties: [
            {
                name: "width",
                description: "الخاصية الرئيسية لتحديد العرض",
                values: [
                    { value: "auto", description: "يحسب المتصفح العرض تلقائياً (افتراضي)" },
                    { value: "100px", description: "عرض ثابت 100 بكسل" },
                    { value: "50%", description: "نصف عرض العنصر الأب" },
                    { value: "100vw", description: "العرض الكامل لنافذة المتصفح" },
                    { value: "max-content", description: "العرض حسب حجم المحتوى الداخلي بدون التفاف" },
                    { value: "min-content", description: "أصغر عرض يمكن أن يأخذه المحتوى قبل الالتفاف" },
                    { value: "fit-content", description: "عرض يناسب المحتوى لكن لا يتجاوز حجم الأب" },
                    { value: "stretch", description: "يتمدد ليملأ العرض المتاح بالكامل (مرادف لـ 100%)" },
                    { value: "clamp(200px, 50%, 400px)", description: "عرض بين 200 و400 بكسل، 50% من الأب" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع العنصر، يمكن أن يكون ثابتاً أو نسبياً أو معتمداً على المحتوى",
                values: [
                    { value: "auto", description: "يحسب المتصفح الارتفاع تلقائياً حسب المحتوى (افتراضي)" },
                    { value: "100px", description: "ارتفاع ثابت 100 بكسل" },
                    { value: "50%", description: "نصف ارتفاع العنصر الأب" },
                    { value: "100vh", description: "الارتفاع الكامل لنافذة المتصفح" },
                    { value: "max-content", description: "الارتفاع حسب حجم المحتوى الداخلي بدون التفاف" },
                    { value: "min-content", description: "أصغر ارتفاع يمكن أن يأخذه المحتوى" },
                    { value: "fit-content", description: "ارتفاع يناسب المحتوى لكن لا يتجاوز حجم الأب" },
                    { value: "stretch", description: "يتمدد ليملأ الارتفاع المتاح بالكامل" }
                ],
                freeInput: true
            },
            {
                name: "min-width",
                description: "يحدد أقل عرض يمكن أن يأخذه العنصر، لا يمكن أن يصغر عنه مهما قل المحتوى",
                values: [
                    { value: "0", description: "بدون حد أدنى (افتراضي)" },
                    { value: "200px", description: "لا يمكن أن يقل العرض عن 200 بكسل" },
                    { value: "50%", description: "لا يقل عن نصف عرض الأب" }
                ],
                freeInput: true
            },
            {
                name: "max-width",
                description: "يحدد أكبر عرض يمكن أن يأخذه العنصر، لا يمكن أن يكبر عنه مهما زاد المحتوى",
                values: [
                    { value: "none", description: "بدون حد أقصى (افتراضي)" },
                    { value: "800px", description: "لا يمكن أن يزيد العرض عن 800 بكسل" },
                    { value: "100%", description: "لا يزيد عن عرض الأب" }
                ],
                freeInput: true
            },
            {
                name: "min-height",
                description: "يحدد أقل ارتفاع يمكن أن يأخذه العنصر، لا يمكن أن يصغر عنه مهما قل المحتوى",
                values: [
                    { value: "0", description: "بدون حد أدنى (افتراضي)" },
                    { value: "100px", description: "لا يمكن أن يقل الارتفاع عن 100 بكسل" },
                    { value: "50%", description: "لا يقل عن نصف ارتفاع الأب" }
                ],
                freeInput: true
            },
            {
                name: "max-height",
                description: "يحدد أكبر ارتفاع يمكن أن يأخذه العنصر، لا يمكن أن يكبر عنه مهما زاد المحتوى",
                values: [
                    { value: "none", description: "بدون حد أقصى (افتراضي)" },
                    { value: "400px", description: "لا يمكن أن يزيد الارتفاع عن 400 بكسل" },
                    { value: "100%", description: "لا يزيد عن ارتفاع الأب" }
                ],
                freeInput: true
            },
            {
                name: "aspect-ratio",
                description: "يحدد نسبة العرض إلى الارتفاع للعنصر تلقائياً، مفيد للصور والفيديوهات المتجاوبة بدون الحاجة لحيل padding-top القديمة",
                values: [
                    { value: "auto", description: "نسبة طبيعية حسب المحتوى (افتراضي)" },
                    { value: "16 / 9", description: "نسبة عرض إلى ارتفاع شائعة للفيديو" },
                    { value: "1 / 1", description: "مربع تماماً" },
                    { value: "4 / 3", description: "نسبة تقليدية للصور" }
                ],
                freeInput: true
            },
            {
                name: "box-sizing",
                description: "يحدد كيف تُحسب أبعاد العنصر: هل تشمل width/height الحواف والمسافات الداخلية أم لا",
                values: [
                    { value: "content-box", description: "width/height تخص المحتوى فقط، تُضاف padding وborder فوقها (افتراضي)" },
                    { value: "border-box", description: "width/height تشمل padding وborder، فلا يزيد الحجم الكلي عنها (الأكثر استخداماً عملياً)" }
                ]
            },
            {
                name: "box-decoration-break",
                description: "يحدد كيفية تطبيق الخلفية والحدود والظلال عند تقسيم العنصر عبر عدة أسطر أو أعمدة أو صفحات",
                values: [
                    { value: "slice", description: "يعامل العنصر كقطعة واحدة مقسّمة (افتراضي)" },
                    { value: "clone", description: "يكرر الخلفية والحدود على كل جزء كأنه عنصر مستقل" }
                ]
            },
            {
                name: "margin",
                description: "يحدد المسافة الخارجية للعنصر، تفصله عن العناصر المجاورة له",
                values: [
                    { value: "0", description: "بدون هوامش" },
                    { value: "10px", description: "هامش 10 بكسل من جميع الجهات" },
                    { value: "10px 20px", description: "top و bottom = 10px، right و left = 20px" },
                    { value: "10px 20px 30px", description: "top=10px, right=20px, bottom=30px, left=20px" },
                    { value: "10px 20px 30px 40px", description: "top=10px, right=20px, bottom=30px, left=40px" },
                    { value: "auto", description: "يقسم الهامش تلقائياً لتوسيط العنصر أفقياً" }
                ],
                freeInput: true
            },
            {
                name: "margin-top",
                description: "يحدد المسافة الخارجية من الجهة العلوية للعنصر",
                values: [
                    { value: "0", description: "بدون هامش علوي" },
                    { value: "10px", description: "هامش علوي 10 بكسل" },
                    { value: "auto", description: "يتحكم المتصفح بالهامش" }
                ],
                freeInput: true
            },
            {
                name: "margin-right",
                description: "يحدد المسافة الخارجية من الجهة اليمنى للعنصر",
                values: [
                    { value: "0", description: "بدون هامش أيمن" },
                    { value: "10px", description: "هامش أيمن 10 بكسل" },
                    { value: "auto", description: "يتحكم المتصفح بالهامش" }
                ],
                freeInput: true
            },
            {
                name: "margin-bottom",
                description: "يحدد المسافة الخارجية من الجهة السفلية للعنصر",
                values: [
                    { value: "0", description: "بدون هامش سفلي" },
                    { value: "10px", description: "هامش سفلي 10 بكسل" },
                    { value: "auto", description: "يتحكم المتصفح بالهامش" }
                ],
                freeInput: true
            },
            {
                name: "margin-left",
                description: "يحدد المسافة الخارجية من الجهة اليسرى للعنصر",
                values: [
                    { value: "0", description: "بدون هامش أيسر" },
                    { value: "10px", description: "هامش أيسر 10 بكسل" },
                    { value: "auto", description: "يتحكم المتصفح بالهامش" }
                ],
                freeInput: true
            },
            {
                name: "margin-block",
                description: "يحدد الهوامش الخارجية في اتجاه الكتلة (الرأسي في اللغات الأفقية) بدلاً من top/bottom",
                values: [
                    { value: "10px", description: "هامش 10 بكسل في اتجاه الكتلة (أعلى وأسفل)" },
                    { value: "10px 20px", description: "بداية الكتلة=10px، نهاية الكتلة=20px" }
                ],
                freeInput: true
            },
            {
                name: "margin-inline",
                description: "يحدد الهوامش الخارجية في اتجاه الخط (الأفقي في اللغات الأفقية) بدلاً من left/right",
                values: [
                    { value: "10px", description: "هامش 10 بكسل في اتجاه الخط (يمين ويسار)" },
                    { value: "10px 20px", description: "بداية الخط=10px، نهاية الخط=20px" }
                ],
                freeInput: true
            },
            {
                name: "padding",
                description: "يحدد المسافة الداخلية للعنصر بين المحتوى والحواف، تزيد من حجم العنصر من الداخل",
                values: [
                    { value: "0", description: "بدون مسافات داخلية" },
                    { value: "10px", description: "مسافة 10 بكسل من جميع الجهات" },
                    { value: "10px 20px", description: "top و bottom = 10px، right و left = 20px" },
                    { value: "10px 20px 30px", description: "top=10px, right=20px, bottom=30px, left=20px" },
                    { value: "10px 20px 30px 40px", description: "top=10px, right=20px, bottom=30px, left=40px" }
                ],
                freeInput: true
            },
            {
                name: "padding-top",
                description: "يحدد المسافة الداخلية من الجهة العلوية",
                values: [
                    { value: "0", description: "بدون مسافة داخلية علوية" },
                    { value: "10px", description: "مسافة داخلية 10 بكسل من الأعلى" }
                ],
                freeInput: true
            },
            {
                name: "padding-right",
                description: "يحدد المسافة الداخلية من الجهة اليمنى",
                values: [
                    { value: "0", description: "بدون مسافة داخلية يمنى" },
                    { value: "10px", description: "مسافة داخلية 10 بكسل من اليمين" }
                ],
                freeInput: true
            },
            {
                name: "padding-bottom",
                description: "يحدد المسافة الداخلية من الجهة السفلية",
                values: [
                    { value: "0", description: "بدون مسافة داخلية سفلية" },
                    { value: "10px", description: "مسافة داخلية 10 بكسل من الأسفل" }
                ],
                freeInput: true
            },
            {
                name: "padding-left",
                description: "يحدد المسافة الداخلية من الجهة اليسرى",
                values: [
                    { value: "0", description: "بدون مسافة داخلية يسرى" },
                    { value: "10px", description: "مسافة داخلية 10 بكسل من اليسار" }
                ],
                freeInput: true
            },
            {
                name: "padding-block",
                description: "يحدد المسافات الداخلية في اتجاه الكتلة (الرأسي) بدلاً من top/bottom",
                values: [
                    { value: "10px", description: "مسافة 10 بكسل في اتجاه الكتلة (أعلى وأسفل)" },
                    { value: "10px 20px", description: "بداية الكتلة=10px، نهاية الكتلة=20px" }
                ],
                freeInput: true
            },
            {
                name: "padding-inline",
                description: "يحدد المسافات الداخلية في اتجاه الخط (الأفقي) بدلاً من left/right",
                values: [
                    { value: "10px", description: "مسافة 10 بكسل في اتجاه الخط (يمين ويسار)" },
                    { value: "10px 20px", description: "بداية الخط=10px، نهاية الخط=20px" }
                ],
                freeInput: true
            },
            {
                name: "border",
                description: "اختصار لتحديد عرض الحافة ونمطها ولونها دفعة واحدة",
                values: [
                    { value: "none", description: "بدون حافة (افتراضي)" },
                    { value: "1px solid black", description: "حافة سوداء سمك 1 بكسل صلبة" },
                    { value: "2px dashed red", description: "حافة حمراء سمك 2 بكسل متقطعة" },
                    { value: "3px dotted blue", description: "حافة زرقاء سمك 3 بكسل منقطة" },
                    { value: "4px double green", description: "حافة خضراء سمك 4 بكسل مزدوجة" },
                    { value: "5px groove gray", description: "حافة رمادية سمك 5 بكسل ذات تجويف" }
                ],
                freeInput: true
            },
            {
                name: "border-width",
                description: "يحدد سمك الحافة (بالبكسل أو الكلمات المفتاحية)",
                values: [
                    { value: "thin", description: "سمك رفيع (عادة 1 بكسل)" },
                    { value: "medium", description: "سمك متوسط (عادة 3 بكسل)" },
                    { value: "thick", description: "سمك سميك (عادة 5 بكسل)" },
                    { value: "2px", description: "سمك 2 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "border-style",
                description: "يحدد نمط الحافة (صلبة، متقطعة، منقطة، إلخ)",
                values: [
                    { value: "none", description: "بدون حافة" },
                    { value: "solid", description: "خط صلب متصل" },
                    { value: "dashed", description: "خط متقطع بشرطات" },
                    { value: "dotted", description: "خط منقط بنقاط" },
                    { value: "double", description: "خط مزدوج" },
                    { value: "groove", description: "خط ذو تجويف ثلاثي الأبعاد" },
                    { value: "ridge", description: "خط بارز ثلاثي الأبعاد" },
                    { value: "inset", description: "خط غائر ثلاثي الأبعاد" },
                    { value: "outset", description: "خط بارز للخارج ثلاثي الأبعاد" },
                    { value: "hidden", description: "يخفي الحافة (مشابه لـ none لكن يظهر في الجداول)" }
                ]
            },
            {
                name: "border-color",
                description: "يحدد لون الحافة",
                values: [
                    { value: "transparent", description: "لون شفاف" },
                    { value: "black", description: "أسود" },
                    { value: "#ff0000", description: "أحمر" },
                    { value: "rgb(255, 0, 0)", description: "أحمر" },
                    { value: "hsl(0, 100%, 50%)", description: "أحمر" }
                ],
                freeInput: true
            },
            {
                name: "border-radius",
                description: "يجعل زوايا الحافة مستديرة، يحدد نصف قطر الانحناء",
                values: [
                    { value: "0", description: "زوايا حادة (افتراضي)" },
                    { value: "10px", description: "انحناء 10 بكسل في جميع الزوايا" },
                    { value: "10px 20px", description: "قطر علوي أيسر=10px، علوي أيمن=20px، سفلي أيمن=10px، سفلي أيسر=20px" },
                    { value: "10px 20px 30px", description: "قطر علوي أيسر=10px، علوي أيمن=20px، سفلي أيمن=30px، سفلي أيسر=20px" },
                    { value: "10px 20px 30px 40px", description: "قطر كل زاوية على حدة" },
                    { value: "50%", description: "يجعل العنصر دائرياً بالكامل (إذا كان مربعاً)" }
                ],
                freeInput: true
            },
            {
                name: "border-image",
                description: "يستخدم صورة كحافة للعنصر بدلاً من اللون الصلب",
                values: [
                    { value: "none", description: "بدون صورة حافة (افتراضي)" },
                    { value: "url('border.png') 30 repeat", description: "صورة متكررة كحافة" },
                    { value: "url('border.png') 30 stretch", description: "صورة متمددة كحافة" },
                    { value: "linear-gradient(red, blue) 30 stretch", description: "تدرج لوني كحافة" }
                ],
                freeInput: true
            },
            {
                name: "outline",
                description: "اختصار لتحديد مخطط خارجي للعنصر (يظهر خارج الحافة ولا يأخذ مساحة)",
                values: [
                    { value: "none", description: "بدون مخطط (افتراضي)" },
                    { value: "2px solid red", description: "مخطط أحمر سمك 2 بكسل صلبة" },
                    { value: "3px dashed blue", description: "مخطط أزرق سمك 3 بكسل متقطع" }
                ],
                freeInput: true
            },
            {
                name: "outline-width",
                description: "يحدد سمك المخطط الخارجي",
                values: [
                    { value: "thin", description: "سمك رفيع" },
                    { value: "medium", description: "سمك متوسط" },
                    { value: "thick", description: "سمك سميك" },
                    { value: "3px", description: "سمك 3 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "outline-style",
                description: "يحدد نمط المخطط الخارجي",
                values: [
                    { value: "none", description: "بدون مخطط" },
                    { value: "solid", description: "خط صلب" },
                    { value: "dashed", description: "متقطع" },
                    { value: "dotted", description: "منقط" },
                    { value: "double", description: "مزدوج" },
                    { value: "groove", description: "تجويف" },
                    { value: "ridge", description: "بارز" },
                    { value: "inset", description: "غائر" },
                    { value: "outset", description: "بارز للخارج" }
                ]
            },
            {
                name: "outline-color",
                description: "يحدد لون المخطط الخارجي",
                values: [
                    { value: "invert", description: "لون معكوس من خلفية العنصر لضمان الرؤية" },
                    { value: "red", description: "أحمر" }
                ],
                freeInput: true
            },
            {
                name: "outline-offset",
                description: "يحدد المسافة بين المخطط الخارجي وحافة العنصر، تظهر فجوة بينهما",
                values: [
                    { value: "0", description: "بدون فجوة (افتراضي)" },
                    { value: "5px", description: "فجوة 5 بكسل بين الحافة والمخطط" },
                    { value: "-2px", description: "يتداخل المخطط مع الحافة (قيمة سالبة)" }
                ],
                freeInput: true
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.boxModelData = boxModelData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = boxModelData;
}