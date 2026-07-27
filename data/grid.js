// ============================================================
// grid.js
// خصائص شبكة CSS Grid
// تتيح إنشاء تخطيطات معقدة باستخدام صفوف وأعمدة مع تحكم دقيق في مواقع العناصر
// ============================================================

const gridData = [
    {
        tag: "grid-container",
        description: "خصائص الحاوية الشبكية (Grid Container)",
        properties: [
            {
                name: "grid-template-columns",
                description: "يحدد عدد وعرض الأعمدة في الشبكة",
                values: [
                    { value: "none", description: "بدون أعمدة محددة (افتراضي)" },
                    { value: "100px 200px 100px", description: "ثلاثة أعمدة بعرض 100، 200، 100 بكسل" },
                    { value: "1fr 2fr 1fr", description: "ثلاثة أعمدة بنسب مرنة (fr = جزء من المساحة المتاحة)" },
                    { value: "repeat(3, 1fr)", description: "ثلاثة أعمدة متساوية باستخدام repeat" },
                    { value: "100px auto 200px", description: "عمود ثابت، عمود تلقائي، عمود ثابت" },
                    { value: "minmax(100px, 1fr)", description: "عمود بحد أدنى 100 بكسل وحد أقصى مرن" },
                    { value: "fit-content(200px)", description: "عمود يتناسب مع المحتوى بحد أقصى 200 بكسل" },
                    { value: "subgrid", description: "يرث أعمدة الشبكة الأب" },
                    { value: "repeat(auto-fill, minmax(150px, 1fr))", description: "نمط شائع للتخطيط المتجاوب: يملأ أكبر عدد ممكن من الأعمدة بعرض 150px على الأقل، ويترك أعمدة فارغة إن وُجدت مساحة" },
                    { value: "repeat(auto-fit, minmax(150px, 1fr))", description: "مثل auto-fill لكن يمدد الأعمدة الموجودة لملء الفراغ بدلاً من ترك أعمدة فارغة" }
                ],
                freeInput: true
            },
            {
                name: "grid-template-rows",
                description: "يحدد عدد وارتفاع الصفوف في الشبكة",
                values: [
                    { value: "none", description: "بدون صفوف محددة (افتراضي)" },
                    { value: "100px 200px 100px", description: "ثلاثة صفوف بارتفاع 100، 200، 100 بكسل" },
                    { value: "1fr 2fr 1fr", description: "ثلاثة صفوف بنسب مرنة" },
                    { value: "repeat(3, 1fr)", description: "ثلاثة صفوف متساوية" },
                    { value: "auto 1fr auto", description: "صف تلقائي، صف مرن، صف تلقائي" },
                    { value: "minmax(100px, 1fr)", description: "صف بحد أدنى 100 بكسل وحد أقصى مرن" }
                ],
                freeInput: true
            },
            {
                name: "grid-template-areas",
                description: "يحدد أسماء لمناطق الشبكة لتسهيل وضع العناصر فيها",
                values: [
                    { value: "none", description: "بدون مناطق محددة (افتراضي)" },
                    { value: "'header header header' 'sidebar main main' 'footer footer footer'", description: "شبكة 3×3 بأسماء مناطق" },
                    { value: "'header header' 'main sidebar' 'footer footer'", description: "شبكة 3×2 بأسماء مناطق" }
                ],
                freeInput: true
            },
            {
                name: "grid-template",
                description: "اختصار لـ grid-template-rows و grid-template-columns و grid-template-areas معاً",
                values: [
                    { value: "none", description: "بدون قالب (افتراضي)" },
                    { value: "100px 1fr / 1fr 2fr", description: "صفوف 100px و 1fr، أعمدة 1fr و 2fr" },
                    { value: "'header header' 100px 'main sidebar' 1fr / 1fr 2fr", description: "قالب كامل مع مناطق" }
                ],
                freeInput: true
            },
            {
                name: "grid",
                description: "الاختصار الشامل الذي يجمع كل خصائص القوالب (grid-template-*) وخصائص التوليد التلقائي (grid-auto-*) في تصريح واحد",
                values: [
                    { value: "none", description: "بدون قالب (افتراضي)" },
                    { value: "100px 1fr / 1fr 2fr", description: "نفس صيغة grid-template" },
                    { value: "auto-flow / 1fr 1fr 1fr", description: "أعمدة محددة مع صفوف تُنشأ تلقائياً" }
                ],
                freeInput: true
            },
            {
                name: "grid-auto-columns",
                description: "يحدد عرض الأعمدة التي تُنشأ تلقائياً (عند وضع عناصر خارج الشبكة المحددة)",
                values: [
                    { value: "auto", description: "عرض تلقائي حسب المحتوى (افتراضي)" },
                    { value: "100px", description: "عرض ثابت 100 بكسل" },
                    { value: "1fr", description: "عمود مرن" },
                    { value: "minmax(100px, 1fr)", description: "بين 100 بكسل ومرن" }
                ],
                freeInput: true
            },
            {
                name: "grid-auto-rows",
                description: "يحدد ارتفاع الصفوف التي تُنشأ تلقائياً",
                values: [
                    { value: "auto", description: "ارتفاع تلقائي حسب المحتوى (افتراضي)" },
                    { value: "100px", description: "ارتفاع ثابت 100 بكسل" },
                    { value: "1fr", description: "صف مرن" }
                ],
                freeInput: true
            },
            {
                name: "grid-auto-flow",
                description: "يحدد كيفية ترتيب العناصر التي لم تحدد مواقعها (صف تلو صف أم عمود تلو عمود)",
                values: [
                    { value: "row", description: "ترتيب صف تلو صف (افتراضي)" },
                    { value: "column", description: "ترتيب عمود تلو عمود" },
                    { value: "row dense", description: "ترتيب صف تلو صف مع ملء الفراغات" },
                    { value: "column dense", description: "ترتيب عمود تلو عمود مع ملء الفراغات" }
                ]
            },
            {
                name: "gap",
                description: "يحدد المسافة بين صفوف وأعمدة الشبكة",
                values: [
                    { value: "0", description: "بدون مسافات (افتراضي)" },
                    { value: "10px", description: "مسافة 10 بكسل بين الصفوف والأعمدة" },
                    { value: "10px 20px", description: "10 بكسل بين الصفوف، 20 بكسل بين الأعمدة" }
                ],
                freeInput: true
            },
            {
                name: "row-gap",
                description: "يحدد المسافة بين صفوف الشبكة فقط",
                values: [
                    { value: "0", description: "بدون مسافة (افتراضي)" },
                    { value: "10px", description: "مسافة 10 بكسل بين الصفوف" }
                ],
                freeInput: true
            },
            {
                name: "column-gap",
                description: "يحدد المسافة بين أعمدة الشبكة فقط",
                values: [
                    { value: "0", description: "بدون مسافة (افتراضي)" },
                    { value: "10px", description: "مسافة 10 بكسل بين الأعمدة" }
                ],
                freeInput: true
            },
            {
                name: "justify-items",
                description: "يحدد محاذاة العناصر أفقياً داخل خلايا الشبكة",
                values: [
                    { value: "stretch", description: "تمتد لملء الخلية (افتراضي)" },
                    { value: "start", description: "محاذاة إلى بداية الخلية" },
                    { value: "end", description: "محاذاة إلى نهاية الخلية" },
                    { value: "center", description: "محاذاة إلى منتصف الخلية" }
                ]
            },
            {
                name: "align-items",
                description: "يحدد محاذاة العناصر عمودياً داخل خلايا الشبكة",
                values: [
                    { value: "stretch", description: "تمتد لملء الخلية (افتراضي)" },
                    { value: "start", description: "محاذاة إلى بداية الخلية" },
                    { value: "end", description: "محاذاة إلى نهاية الخلية" },
                    { value: "center", description: "محاذاة إلى منتصف الخلية" }
                ]
            },
            {
                name: "place-items",
                description: "اختصار لـ align-items و justify-items معاً",
                values: [
                    { value: "center", description: "وسّط أفقياً وعمودياً" },
                    { value: "start end", description: "محاذاة إلى البداية عمودياً والنهاية أفقياً" }
                ],
                freeInput: true
            },
            {
                name: "justify-content",
                description: "يحدد محاذاة الشبكة ككل أفقياً عندما تكون أصغر من الحاوية",
                values: [
                    { value: "start", description: "محاذاة إلى البداية (افتراضي)" },
                    { value: "end", description: "محاذاة إلى النهاية" },
                    { value: "center", description: "محاذاة إلى المنتصف" },
                    { value: "stretch", description: "تمتد لملء الحاوية" },
                    { value: "space-between", description: "توزع بالتساوي" },
                    { value: "space-around", description: "توزع مع مسافات حولها" },
                    { value: "space-evenly", description: "توزع بمسافات متساوية" }
                ]
            },
            {
                name: "align-content",
                description: "يحدد محاذاة الشبكة ككل عمودياً عندما تكون أصغر من الحاوية",
                values: [
                    { value: "start", description: "محاذاة إلى البداية (افتراضي)" },
                    { value: "end", description: "محاذاة إلى النهاية" },
                    { value: "center", description: "محاذاة إلى المنتصف" },
                    { value: "stretch", description: "تمتد لملء الحاوية" },
                    { value: "space-between", description: "توزع بالتساوي" },
                    { value: "space-around", description: "توزع مع مسافات حولها" },
                    { value: "space-evenly", description: "توزع بمسافات متساوية" }
                ]
            },
            {
                name: "place-content",
                description: "اختصار لـ align-content و justify-content معاً",
                values: [
                    { value: "center", description: "وسّط أفقياً وعمودياً" },
                    { value: "start end", description: "بداية عمودياً ونهاية أفقياً" }
                ],
                freeInput: true
            }
        ]
    },
    {
        tag: "grid-items",
        description: "خصائص العناصر داخل الشبكة (Grid Items)",
        properties: [
            {
                name: "grid-column-start",
                description: "يحدد بداية العمود الذي سيبدأ منه العنصر",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "1", description: "يبدأ من العمود الأول" },
                    { value: "span 2", description: "يمتد على عمودين" }
                ],
                freeInput: true
            },
            {
                name: "grid-column-end",
                description: "يحدد نهاية العمود الذي سينتهي عنده العنصر",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "3", description: "ينتهي عند العمود الثالث" },
                    { value: "span 2", description: "يمتد على عمودين" }
                ],
                freeInput: true
            },
            {
                name: "grid-column",
                description: "اختصار لـ grid-column-start و grid-column-end",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "1 / 3", description: "يبدأ من العمود 1 وينتهي عند العمود 3" },
                    { value: "1 / span 2", description: "يبدأ من العمود 1 ويمتد عمودين" }
                ],
                freeInput: true
            },
            {
                name: "grid-row-start",
                description: "يحدد بداية الصف الذي سيبدأ منه العنصر",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "1", description: "يبدأ من الصف الأول" },
                    { value: "span 2", description: "يمتد على صفين" }
                ],
                freeInput: true
            },
            {
                name: "grid-row-end",
                description: "يحدد نهاية الصف الذي سينتهي عنده العنصر",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "3", description: "ينتهي عند الصف الثالث" },
                    { value: "span 2", description: "يمتد على صفين" }
                ],
                freeInput: true
            },
            {
                name: "grid-row",
                description: "اختصار لـ grid-row-start و grid-row-end",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "1 / 3", description: "يبدأ من الصف 1 وينتهي عند الصف 3" },
                    { value: "1 / span 2", description: "يبدأ من الصف 1 ويمتد صفين" }
                ],
                freeInput: true
            },
            {
                name: "grid-area",
                description: "يحدد موقع العنصر في الشبكة إما باستخدام اسم منطقة أو باستخدام خطوط البداية والنهاية",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "header", description: "يوضع في المنطقة المسماة 'header'" },
                    { value: "1 / 1 / 3 / 3", description: "صف البداية / عمود البداية / صف النهاية / عمود النهاية" }
                ],
                freeInput: true
            },
            {
                name: "justify-self",
                description: "يتجاوز محاذاة العنصر أفقياً داخل خليته (تختلف عن justify-items)",
                values: [
                    { value: "auto", description: "يتبع justify-items (افتراضي)" },
                    { value: "stretch", description: "يمتد لملء الخلية" },
                    { value: "start", description: "محاذاة إلى بداية الخلية" },
                    { value: "end", description: "محاذاة إلى نهاية الخلية" },
                    { value: "center", description: "محاذاة إلى منتصف الخلية" }
                ]
            },
            {
                name: "align-self",
                description: "يتجاوز محاذاة العنصر عمودياً داخل خليته (تختلف عن align-items)",
                values: [
                    { value: "auto", description: "يتبع align-items (افتراضي)" },
                    { value: "stretch", description: "يمتد لملء الخلية" },
                    { value: "start", description: "محاذاة إلى بداية الخلية" },
                    { value: "end", description: "محاذاة إلى نهاية الخلية" },
                    { value: "center", description: "محاذاة إلى منتصف الخلية" }
                ]
            },
            {
                name: "place-self",
                description: "اختصار لـ align-self و justify-self معاً",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "center", description: "وسّط أفقياً وعمودياً" },
                    { value: "start end", description: "بداية عمودياً ونهاية أفقياً" }
                ],
                freeInput: true
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.gridData = gridData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = gridData;
}