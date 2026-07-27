// ============================================================
// lists-tables.js
// خصائص القوائم والجداول (Lists & Tables) في CSS
// تتحكم في تنسيق القوائم (المرتبة وغير المرتبة) والجداول
// ============================================================

const listsTablesData = [
    {
        tag: "lists",
        description: "خصائص تنسيق القوائم (Lists)",
        properties: [
            {
                name: "list-style-type",
                description: "يحدد نوع علامة التعداد في القوائم (نقطة، رقم، حرف، رمز، إلخ)",
                values: [
                    { value: "disc", description: "دائرة مملوءة (افتراضي للقوائم غير المرتبة)" },
                    { value: "circle", description: "دائرة فارغة" },
                    { value: "square", description: "مربع مملوء" },
                    { value: "decimal", description: "أرقام (1، 2، 3...)" },
                    { value: "decimal-leading-zero", description: "أرقام بصفر بادئ (01، 02، 03...)" },
                    { value: "lower-roman", description: "أرقام رومانية صغيرة (i، ii، iii...)" },
                    { value: "upper-roman", description: "أرقام رومانية كبيرة (I، II، III...)" },
                    { value: "lower-alpha", description: "حروف صغيرة (a، b، c...)" },
                    { value: "upper-alpha", description: "حروف كبيرة (A، B، C...)" },
                    { value: "lower-greek", description: "حروف يونانية صغيرة" },
                    { value: "lower-latin", description: "حروف لاتينية صغيرة" },
                    { value: "upper-latin", description: "حروف لاتينية كبيرة" },
                    { value: "armenian", description: "ترقيم أرمني" },
                    { value: "georgian", description: "ترقيم جورجي" },
                    { value: "cjk-ideographic", description: "ترقيم صيني/ياباني/كوري" },
                    { value: "hebrew", description: "ترقيم عبري" },
                    { value: "hiragana", description: "ترقيم هيراغانا ياباني" },
                    { value: "katakana", description: "ترقيم كاتاكانا ياباني" },
                    { value: "none", description: "بدون علامة تعداد" },
                    { value: "\"→ \"", description: "نص أو رمز مخصص كعلامة تعداد (يوضع بين علامتي اقتباس)" }
                ],
                freeInput: true
            },
            {
                name: "list-style-position",
                description: "يحدد موقع علامة التعداد (داخل العنصر أم خارجه)",
                values: [
                    { value: "outside", description: "خارج العنصر (افتراضي)" },
                    { value: "inside", description: "داخل العنصر (على يسار النص)" }
                ]
            },
            {
                name: "list-style-image",
                description: "يستخدم صورة كعلامة تعداد بدلاً من النمط الافتراضي",
                values: [
                    { value: "none", description: "بدون صورة (افتراضي)" },
                    { value: "url('bullet.png')", description: "صورة مخصصة كعلامة تعداد" }
                ],
                freeInput: true
            },
            {
                name: "list-style",
                description: "اختصار لـ list-style-type و list-style-position و list-style-image",
                values: [
                    { value: "disc outside", description: "دائرة خارج العنصر (افتراضي)" },
                    { value: "circle inside", description: "دائرة داخل العنصر" },
                    { value: "square outside url('bullet.png')", description: "مربع مع صورة" },
                    { value: "none", description: "بدون علامة تعداد" }
                ],
                freeInput: true
            },
            {
                name: "marker",
                description: "يحدد أنماطاً لعلامات التعداد (مستخدم مع list-style)",
                values: [
                    { value: "none", description: "بدون علامة" },
                    { value: "auto", description: "تلقائي" }
                ]
            }
        ]
    },
    {
        tag: "tables",
        description: "خصائص تنسيق الجداول (Tables)",
        properties: [
            {
                name: "border-collapse",
                description: "يحدد هل تتحد حواف الخلايا المتجاورة في جدول واحد أم تبقى منفصلة",
                values: [
                    { value: "separate", description: "حواف منفصلة مع مسافة بينها (افتراضي)" },
                    { value: "collapse", description: "حواف متحدة في خط واحد" }
                ]
            },
            {
                name: "border-spacing",
                description: "يحدد المسافة بين حواف الخلايا في الجدول (عند استخدام border-collapse: separate)",
                values: [
                    { value: "0", description: "بدون مسافة (افتراضي)" },
                    { value: "2px", description: "مسافة 2 بكسل بين الخلايا" },
                    { value: "5px 10px", description: "5 بكسل أفقياً، 10 بكسل عمودياً" }
                ],
                freeInput: true
            },
            {
                name: "caption-side",
                description: "يحدد موقع عنوان الجدول (فوق الجدول أم تحته)",
                values: [
                    { value: "top", description: "فوق الجدول (افتراضي)" },
                    { value: "bottom", description: "تحت الجدول" }
                ]
            },
            {
                name: "empty-cells",
                description: "يحدد هل تظهر حواف الخلايا الفارغة في الجدول أم لا",
                values: [
                    { value: "show", description: "تظهر حواف الخلايا الفارغة (افتراضي)" },
                    { value: "hide", description: "تخفي حواف الخلايا الفارغة" }
                ]
            },
            {
                name: "table-layout",
                description: "يحدد كيفية حساب عرض أعمدة الجدول (تلقائي حسب المحتوى أو ثابت)",
                values: [
                    { value: "auto", description: "يحسب المتصفح العرض تلقائياً حسب المحتوى (افتراضي)" },
                    { value: "fixed", description: "عرض ثابت، العمود الأول يحدد العرض، يحسن الأداء" }
                ]
            },
            {
                name: "vertical-align",
                description: "يحدد المحاذاة الرأسية لمحتوى خلايا الجدول (أو العناصر السطرية عموماً) بالنسبة لسطر النص المحيط",
                values: [
                    { value: "baseline", description: "محاذاة حسب خط الأساس (افتراضي)" },
                    { value: "top", description: "أعلى الخلية" },
                    { value: "middle", description: "منتصف الخلية" },
                    { value: "bottom", description: "أسفل الخلية" },
                    { value: "sub", description: "كنص منخفض (subscript)" },
                    { value: "super", description: "كنص مرتفع (superscript)" }
                ],
                freeInput: true
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.listsTablesData = listsTablesData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = listsTablesData;
}