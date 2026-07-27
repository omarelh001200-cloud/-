// ============================================================
// flexbox.js
// خصائص Flexbox في CSS
// تتيح ترتيب العناصر في حاوية مرنة بسهولة مع التحكم في الاتجاه، المحاذاة، التوزيع، والترتيب
// ============================================================

const flexboxData = [
    {
        tag: "flex-container",
        description: "خصائص الحاوية المرنة (Flex Container) التي تحوي العناصر المرنة",
        properties: [
            {
                name: "flex-direction",
                description: "يحدد اتجاه ترتيب العناصر داخل الحاوية المرنة (أفقي أو عمودي، وطبيعي أو معكوس)",
                values: [
                    { value: "row", description: "أفقي من اليسار إلى اليمين (افتراضي)" },
                    { value: "row-reverse", description: "أفقي من اليمين إلى اليسار (معكوس)" },
                    { value: "column", description: "عمودي من الأعلى إلى الأسفل" },
                    { value: "column-reverse", description: "عمودي من الأسفل إلى الأعلى (معكوس)" }
                ]
            },
            {
                name: "flex-wrap",
                description: "يحدد هل تنتقل العناصر إلى سطر جديد عندما لا تتسع في السطر الحالي أم لا",
                values: [
                    { value: "nowrap", description: "لا تنتقل، تبقى في سطر واحد (افتراضي)" },
                    { value: "wrap", description: "تنتقل إلى سطر جديد عند عدم التوسع" },
                    { value: "wrap-reverse", description: "تنتقل إلى سطر جديد في الاتجاه المعكوس" }
                ]
            },
            {
                name: "flex-flow",
                description: "اختصار لـ flex-direction و flex-wrap معاً في سطر واحد",
                values: [
                    { value: "row nowrap", description: "أفقي بدون انتقال (افتراضي)" },
                    { value: "row wrap", description: "أفقي مع انتقال" },
                    { value: "column wrap-reverse", description: "عمودي مع انتقال معكوس" }
                ],
                freeInput: true
            },
            {
                name: "justify-content",
                description: "يحدد كيفية توزيع العناصر على المحور الرئيسي (الأفقي في row، العمودي في column)",
                values: [
                    { value: "flex-start", description: "تتجمع العناصر في البداية (افتراضي)" },
                    { value: "flex-end", description: "تتجمع العناصر في النهاية" },
                    { value: "center", description: "تتجمع العناصر في المنتصف" },
                    { value: "space-between", description: "توزع بالتساوي، أول عنصر في البداية وآخر في النهاية" },
                    { value: "space-around", description: "توزع مع مسافات متساوية حول كل عنصر" },
                    { value: "space-evenly", description: "توزع مع مسافات متساوية بين العناصر وحولها" }
                ]
            },
            {
                name: "align-items",
                description: "يحدد كيفية محاذاة العناصر على المحور المتقاطع (العمودي في row، الأفقي في column)",
                values: [
                    { value: "stretch", description: "تمتد العناصر لتملأ المحور المتقاطع (افتراضي)" },
                    { value: "flex-start", description: "محاذاة إلى بداية المحور المتقاطع" },
                    { value: "flex-end", description: "محاذاة إلى نهاية المحور المتقاطع" },
                    { value: "center", description: "محاذاة إلى منتصف المحور المتقاطع" },
                    { value: "baseline", description: "محاذاة حسب خط الأساس للنص" }
                ]
            },
            {
                name: "align-content",
                description: "يحدد كيفية توزيع الصفوف المتعددة على المحور المتقاطع (عند استخدام wrap)",
                values: [
                    { value: "stretch", description: "تمتد الصفوف لتملأ المحور المتقاطع (افتراضي)" },
                    { value: "flex-start", description: "تتجمع الصفوف في البداية" },
                    { value: "flex-end", description: "تتجمع الصفوف في النهاية" },
                    { value: "center", description: "تتجمع الصفوف في المنتصف" },
                    { value: "space-between", description: "توزع الصفوف بالتساوي" },
                    { value: "space-around", description: "توزع الصفوف مع مسافات متساوية حول كل صف" },
                    { value: "space-evenly", description: "توزع الصفوف مع مسافات متساوية بينها وحولها" }
                ]
            },
            {
                name: "gap",
                description: "يحدد المسافة بين العناصر المرنة داخل الحاوية (على المحورين الرئيسي والمتقاطع)",
                values: [
                    { value: "0", description: "بدون مسافات (افتراضي)" },
                    { value: "10px", description: "مسافة 10 بكسل بين العناصر" },
                    { value: "10px 20px", description: "مسافة 10 بكسل بين الصفوف، 20 بكسل بين الأعمدة" }
                ],
                freeInput: true
            },
            {
                name: "row-gap",
                description: "يحدد المسافة بين صفوف العناصر المرنة فقط",
                values: [
                    { value: "0", description: "بدون مسافة (افتراضي)" },
                    { value: "10px", description: "مسافة 10 بكسل بين الصفوف" }
                ],
                freeInput: true
            },
            {
                name: "column-gap",
                description: "يحدد المسافة بين أعمدة العناصر المرنة فقط",
                values: [
                    { value: "0", description: "بدون مسافة (افتراضي)" },
                    { value: "10px", description: "مسافة 10 بكسل بين الأعمدة" }
                ],
                freeInput: true
            },
            {
                name: "place-content",
                description: "اختصار لـ align-content و justify-content معاً في خاصية واحدة (align أولاً ثم justify)",
                values: [
                    { value: "center", description: "محاذاة المحتوى في المنتصف على المحورين" },
                    { value: "space-between center", description: "align-content: space-between، justify-content: center" },
                    { value: "flex-start flex-end", description: "align-content: flex-start، justify-content: flex-end" }
                ],
                freeInput: true
            }
        ]
    },
    {
        tag: "flex-items",
        description: "خصائص العناصر المرنة (Flex Items) داخل الحاوية",
        properties: [
            {
                name: "flex-grow",
                description: "يحدد قدرة العنصر على النمو وملء المساحة الزائدة في الحاوية (قيمة رقمية)",
                values: [
                    { value: "0", description: "لا ينمو (افتراضي)" },
                    { value: "1", description: "ينمو ليأخذ المساحة الزائدة" },
                    { value: "2", description: "ينمو بمقدار ضعف العناصر ذات القيمة 1" }
                ],
                freeInput: true
            },
            {
                name: "flex-shrink",
                description: "يحدد قدرة العنصر على الانكماش عندما تضيق المساحة في الحاوية",
                values: [
                    { value: "1", description: "ينكمش عند الحاجة (افتراضي)" },
                    { value: "0", description: "لا ينكمش أبداً" },
                    { value: "2", description: "ينكمش بمقدار ضعف العناصر ذات القيمة 1" }
                ],
                freeInput: true
            },
            {
                name: "flex-basis",
                description: "يحدد الحجم الأساسي للعنصر قبل توزيع المساحة الزائدة (بديل عن العرض/الارتفاع)",
                values: [
                    { value: "auto", description: "يعتمد على حجم المحتوى (افتراضي)" },
                    { value: "0", description: "حجم أساسي صفر" },
                    { value: "100px", description: "حجم أساسي 100 بكسل" },
                    { value: "50%", description: "نصف حجم الحاوية" },
                    { value: "content", description: "حجم أساسي يعتمد على المحتوى (مثل max-content تقريباً)" },
                    { value: "min-content", description: "أصغر حجم ممكن للمحتوى" },
                    { value: "max-content", description: "الحجم الكامل للمحتوى بدون التفاف" }
                ],
                freeInput: true
            },
            {
                name: "flex",
                description: "اختصار لـ flex-grow، flex-shrink، flex-basis في سطر واحد",
                values: [
                    { value: "0 1 auto", description: "لا ينمو، ينكمش، حجم تلقائي (افتراضي)" },
                    { value: "1", description: "flex: 1 1 0 (ينمو وينكمش مع حجم أساسي صفر)" },
                    { value: "2 0 100px", description: "ينمو بمقدار 2، لا ينكمش، حجم أساسي 100 بكسل" },
                    { value: "auto", description: "flex: 1 1 auto (ينمو وينكمش)" }
                ],
                freeInput: true
            },
            {
                name: "align-self",
                description: "يتجاوز محاذاة العنصر على المحور المتقاطع (تختلف عن align-items الخاصة بالحاوية)",
                values: [
                    { value: "auto", description: "يتبع align-items الخاصة بالحاوية (افتراضي)" },
                    { value: "stretch", description: "يمتد ليملأ المحور المتقاطع" },
                    { value: "flex-start", description: "محاذاة إلى البداية" },
                    { value: "flex-end", description: "محاذاة إلى النهاية" },
                    { value: "center", description: "محاذاة إلى المنتصف" },
                    { value: "baseline", description: "محاذاة حسب خط الأساس" }
                ]
            },
            {
                name: "order",
                description: "يحدد ترتيب ظهور العنصر بين العناصر الأخرى (القيمة الأصغر تظهر أولاً)",
                values: [
                    { value: "0", description: "الترتيب الطبيعي (افتراضي)" },
                    { value: "1", description: "يظهر بعد العناصر ذات الترتيب 0" },
                    { value: "-1", description: "يظهر قبل العناصر ذات الترتيب 0" }
                ],
                freeInput: true
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.flexboxData = flexboxData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = flexboxData;
}