// ============================================================
// interaction-ui.js
// خصائص التفاعل وواجهة المستخدم (Interaction & UI) في CSS
// تتحكم في سلوك العناصر مع المستخدم مثل المؤشر، التمرير، اللمس، والاختيار
// ============================================================

const interactionUIData = [
    {
        tag: "cursor",
        description: "يحدد شكل مؤشر الفأرة عند تمريره فوق العنصر",
        properties: [
            {
                name: "cursor",
                description: "الخاصية الرئيسية لتحديد شكل المؤشر",
                values: [
                    { value: "auto", description: "يحدد المتصفح الشكل المناسب (افتراضي)" },
                    { value: "default", description: "مؤشر عادي (سهم)" },
                    { value: "pointer", description: "يد (تشير إلى رابط قابل للنقر)" },
                    { value: "text", description: "مؤشر نص (I-beam) لحقول النص" },
                    { value: "wait", description: "ساعة رملية (في انتظار التحميل)" },
                    { value: "progress", description: "سهم مع ساعة صغيرة (خلفية)" },
                    { value: "crosshair", description: "تقاطع (+)" },
                    { value: "move", description: "أسهم متقاطعة (للنقل)" },
                    { value: "not-allowed", description: "دائرة بخط مائل (ممنوع)" },
                    { value: "no-drop", description: "يد مع دائرة ممنوعة" },
                    { value: "grab", description: "يد مفتوحة (للإمساك)" },
                    { value: "grabbing", description: "يد مغلقة (للسحب)" },
                    { value: "zoom-in", description: "عدسة مكبرة مع علامة +" },
                    { value: "zoom-out", description: "عدسة مكبرة مع علامة -" },
                    { value: "help", description: "سهم مع علامة استفهام" },
                    { value: "copy", description: "سهم مع علامة + (لنسخ)" },
                    { value: "alias", description: "سهم مع منحنى (لإنشاء اختصار)" },
                    { value: "context-menu", description: "سهم مع قائمة صغيرة" },
                    { value: "cell", description: "مؤشر جدول (اختيار خلية)" },
                    { value: "col-resize", description: "سهمان أفقياً (لتغيير عرض العمود)" },
                    { value: "row-resize", description: "سهمان عمودياً (لتغيير ارتفاع الصف)" },
                    { value: "e-resize", description: "سهم إلى اليمين" },
                    { value: "w-resize", description: "سهم إلى اليسار" },
                    { value: "n-resize", description: "سهم إلى الأعلى" },
                    { value: "s-resize", description: "سهم إلى الأسفل" },
                    { value: "ne-resize", description: "سهم إلى أعلى اليمين" },
                    { value: "nw-resize", description: "سهم إلى أعلى اليسار" },
                    { value: "se-resize", description: "سهم إلى أسفل اليمين" },
                    { value: "sw-resize", description: "سهم إلى أسفل اليسار" },
                    { value: "ew-resize", description: "سهمان يمين ويسار" },
                    { value: "ns-resize", description: "سهمان أعلى وأسفل" },
                    { value: "nesw-resize", description: "سهمان قطريان" },
                    { value: "nwse-resize", description: "سهمان قطريان معاكسان" },
                    { value: "url('cursor.png') 10 10, auto", description: "مؤشر مخصص من صورة مع نقطة مرجعية" }
                ],
                freeInput: true
            },
            {
                name: "pointer-events",
                description: "يتحكم في استجابة العنصر لأحداث الفأرة واللمس (النقر، التمرير، إلخ)",
                values: [
                    { value: "auto", description: "يتفاعل العنصر مع الأحداث (افتراضي)" },
                    { value: "none", description: "يتجاهل العنصر جميع الأحداث، تمر الأحداث إلى العناصر التي خلفه" },
                    { value: "visiblePainted", description: "يتفاعل فقط إذا كان العنصر مرئياً" },
                    { value: "visibleFill", description: "يتفاعل مع الحشوة فقط" },
                    { value: "visibleStroke", description: "يتفاعل مع الحد فقط" },
                    { value: "painted", description: "يتفاعل إذا كان مرسوماً" },
                    { value: "fill", description: "يتفاعل مع منطقة الحشوة" },
                    { value: "stroke", description: "يتفاعل مع منطقة الحد" },
                    { value: "all", description: "يتفاعل مع جميع المناطق" }
                ]
            },
            {
                name: "user-select",
                description: "يتحكم في قدرة المستخدم على تحديد النص بالماوس",
                values: [
                    { value: "auto", description: "يترك المتصفح يقرر (افتراضي)" },
                    { value: "none", description: "يمنع تحديد النص تماماً" },
                    { value: "text", description: "يسمح بتحديد النص" },
                    { value: "all", description: "يسمح بتحديد الكل بنقرة واحدة" }
                ]
            },
            {
                name: "scroll-behavior",
                description: "يحدد سلوك التمرير عند الانتقال إلى روابط داخلية (سلس أم فوري)",
                values: [
                    { value: "auto", description: "تمرير فوري (افتراضي)" },
                    { value: "smooth", description: "تمرير سلس ومتدحرج" }
                ]
            },
            {
                name: "scroll-snap-type",
                description: "يحدد نوع التثبيت عند التمرير (يوقف التمرير عند نقاط محددة)",
                values: [
                    { value: "none", description: "بدون تثبيت (افتراضي)" },
                    { value: "x", description: "تثبيت على المحور الأفقي" },
                    { value: "y", description: "تثبيت على المحور العمودي" },
                    { value: "both", description: "تثبيت على كلا المحورين" },
                    { value: "x mandatory", description: "تثبيت إجباري على المحور الأفقي" },
                    { value: "y proximity", description: "تثبيت قريب على المحور العمودي" }
                ]
            },
            {
                name: "scroll-snap-align",
                description: "يحدد نقطة التثبيت للعنصر داخل الحاوية (يُستخدم مع scroll-snap-type)",
                values: [
                    { value: "none", description: "بدون تثبيت (افتراضي)" },
                    { value: "start", description: "يثبت العنصر عند بداية الحاوية" },
                    { value: "end", description: "يثبت العنصر عند نهاية الحاوية" },
                    { value: "center", description: "يثبت العنصر في منتصف الحاوية" }
                ]
            },
            {
                name: "scroll-snap-stop",
                description: "يحدد ما إذا كان التمرير يجب أن يتوقف عند كل نقطة تثبيت أو يمكن تجاوزها",
                values: [
                    { value: "normal", description: "يمكن تجاوز نقاط التثبيت (افتراضي)" },
                    { value: "always", description: "يجب التوقف عند كل نقطة تثبيت" }
                ]
            },
            {
                name: "overscroll-behavior",
                description: "يتحكم في سلوك التمرير عند الوصول إلى نهاية المحتوى (منع انتقال التمرير للعنصر الأب)",
                values: [
                    { value: "auto", description: "سلوك تمرير طبيعي (افتراضي)" },
                    { value: "contain", description: "يمنع انتقال التمرير إلى الأب، لكن يسمح بتأثيرات المتصفح" },
                    { value: "none", description: "يمنع انتقال التمرير إلى الأب ويمنع تأثيرات المتصفح" }
                ]
            },
            {
                name: "overscroll-behavior-x",
                description: "يتحكم في سلوك التمرير الأفقي عند الوصول إلى النهاية",
                values: [
                    { value: "auto", description: "طبيعي (افتراضي)" },
                    { value: "contain", description: "يمنع انتقال التمرير" },
                    { value: "none", description: "يمنع انتقال التمرير والتأثيرات" }
                ]
            },
            {
                name: "overscroll-behavior-y",
                description: "يتحكم في سلوك التمرير العمودي عند الوصول إلى النهاية",
                values: [
                    { value: "auto", description: "طبيعي (افتراضي)" },
                    { value: "contain", description: "يمنع انتقال التمرير" },
                    { value: "none", description: "يمنع انتقال التمرير والتأثيرات" }
                ]
            },
            {
                name: "touch-action",
                description: "يتحكم في كيفية استجابة العنصر للتفاعلات اللمسية (مثل التكبير والتمرير)",
                values: [
                    { value: "auto", description: "يسمح بجميع التفاعلات اللمسية (افتراضي)" },
                    { value: "none", description: "يمنع جميع التفاعلات اللمسية" },
                    { value: "pan-x", description: "يسمح بالتمرير الأفقي فقط" },
                    { value: "pan-y", description: "يسمح بالتمرير العمودي فقط" },
                    { value: "manipulation", description: "يسمح بالتمرير والتكبير، يمنع النقر المزدوج للتكبير" },
                    { value: "pan-x pan-y", description: "يسمح بالتمرير في كلا الاتجاهين" },
                    { value: "pinch-zoom", description: "يسمح بالتكبير باللمس" }
                ]
            },
            {
                name: "will-change",
                description: "يخبر المتصفح مسبقاً بأن خاصية معينة ستتغير، لتحسين الأداء وجعل التحريك أكثر سلاسة",
                values: [
                    { value: "auto", description: "لا تحسين مسبق (افتراضي)" },
                    { value: "transform", description: "سيتم تغيير التحويلات (التدوير، التكبير، النقل)" },
                    { value: "opacity", description: "سيتم تغيير الشفافية" },
                    { value: "top, left", description: "سيتم تغيير الموضع" },
                    { value: "scroll-position", description: "سيتم تغيير موضع التمرير" },
                    { value: "contents", description: "سيتم تغيير المحتوى" },
                    { value: "transform, opacity", description: "سيتم تغيير التحويلات والشفافية" }
                ],
                freeInput: true
            },
            {
                name: "caret-color",
                description: "يحدد لون مؤشر النص الوامض (Caret) في حقول الإدخال",
                values: [
                    { value: "auto", description: "لون تلقائي (افتراضي)" },
                    { value: "red", description: "مؤشر أحمر" },
                    { value: "#007bff", description: "مؤشر أزرق مخصص" }
                ],
                freeInput: true
            },
            {
                name: "accent-color",
                description: "يحدد لون المميز لعناصر النموذج (مربعات الاختيار، أزرار الراديو، شريط التمرير)",
                values: [
                    { value: "auto", description: "لون تلقائي (افتراضي)" },
                    { value: "green", description: "لون أخضر لعناصر النموذج" }
                ],
                freeInput: true
            },
            {
                name: "appearance",
                description: "يتحكم في استخدام أو إزالة التصميم الافتراضي الخاص بنظام التشغيل/المتصفح لعناصر النموذج (مثل الأزرار والقوائم المنسدلة)",
                values: [
                    { value: "auto", description: "يستخدم المظهر الافتراضي للمتصفح (افتراضي)" },
                    { value: "none", description: "يزيل المظهر الافتراضي بالكامل، يتيح تصميم العنصر من الصفر" },
                    { value: "menulist-button", description: "مظهر يشبه زر قائمة منسدلة" },
                    { value: "textfield", description: "مظهر حقل نص بسيط" }
                ],
                freeInput: true
            },
            {
                name: "scrollbar-width",
                description: "يحدد عرض شريط التمرير (دعم قياسي بديل عن أنماط ::-webkit-scrollbar غير القياسية)",
                values: [
                    { value: "auto", description: "العرض الافتراضي لشريط التمرير في المتصفح" },
                    { value: "thin", description: "شريط تمرير أنحف" },
                    { value: "none", description: "إخفاء شريط التمرير مع بقاء إمكانية التمرير" }
                ]
            },
            {
                name: "scrollbar-color",
                description: "يحدد لون شريط التمرير ولون مساره (thumb ثم track)",
                values: [
                    { value: "auto", description: "الألوان الافتراضية للمتصفح (افتراضي)" },
                    { value: "#888 #eee", description: "لون المقبض رمادي غامق، لون المسار رمادي فاتح" },
                    { value: "rebeccapurple lightgray", description: "ألوان مخصصة بأسماء" }
                ],
                freeInput: true
            },
            {
                name: "field-sizing",
                description: "يسمح لعناصر الإدخال والنماذج (مثل textarea) بتغيير حجمها تلقائياً حسب المحتوى بدلاً من حجم ثابت",
                values: [
                    { value: "fixed", description: "حجم ثابت لا يتغير حسب المحتوى (افتراضي)" },
                    { value: "content", description: "يتمدد الحقل تلقائياً حسب طول المحتوى المدخل" }
                ]
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.interactionUIData = interactionUIData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = interactionUIData;
}