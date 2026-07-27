// ============================================================
// global-attributes-data.js
// السمات العامة (Global Attributes) — تُدمج تلقائياً مع خصائص كل عنصر
// أي عنصر HTML تقريباً يقبل هذه السمات بغض النظر عن نوعه
// ============================================================

const globalAttributesData = [
    {
        name: "id",
        description: "يعطي العنصر معرّفاً فريداً في كامل الصفحة، يُستخدم للربط معه من CSS أو JavaScript أو كوجهة رابط داخلي (#id)",
        values: [],
        freeInput: true
    },
    {
        name: "class",
        description: "يربط العنصر بواحد أو أكثر من أصناف CSS لتنسيقه، يمكن وضع عدة أصناف مفصولة بمسافة",
        values: [],
        freeInput: true
    },
    {
        name: "style",
        description: "يطبّق تنسيق CSS مباشرة على هذا العنصر فقط دون الحاجة لملف أو وسم style منفصل",
        values: [],
        freeInput: true
    },
    {
        name: "title",
        description: "نص إضافي يظهر كتلميح (tooltip) عند تمرير الماوس فوق العنصر، يفيد أيضاً في الشرح لقارئ الشاشة",
        values: [],
        freeInput: true
    },
    {
        name: "lang",
        description: "يحدد لغة محتوى هذا العنصر تحديداً (قد تختلف عن لغة الصفحة)، يساعد قارئ الشاشة والمتصفح على النطق والترجمة الصحيحة",
        values: [
            { value: "ar", description: "العربية" },
            { value: "en", description: "الإنجليزية" },
            { value: "fr", description: "الفرنسية" }
        ],
        freeInput: true
    },
    {
        name: "dir",
        description: "يحدد اتجاه النص داخل هذا العنصر، من اليمين لليسار أو العكس، بغض النظر عن اتجاه الصفحة العام",
        values: [
            { value: "rtl", description: "من اليمين إلى اليسار (العربية، الفارسية...)" },
            { value: "ltr", description: "من اليسار إلى اليمين (الإنجليزية...)" },
            { value: "auto", description: "يترك المتصفح يحدد الاتجاه تلقائياً حسب محتوى النص" }
        ]
    },
    {
        name: "tabindex",
        description: "يحدد ترتيب العنصر عند التنقل بمفتاح Tab، أو يجعله قابلاً للتركيز عليه إن لم يكن كذلك أصلاً",
        values: [
            { value: "0", description: "قابل للتركيز، بترتيب طبيعي حسب مكانه في المستند" },
            { value: "-1", description: "قابل للتركيز برمجياً فقط (عبر JavaScript) وليس بـ Tab" },
            { value: "1", description: "يُركَّز عليه أولاً عند الضغط على Tab" }
        ],
        freeInput: true
    },
    {
        name: "hidden",
        description: "يخفي العنصر بالكامل من العرض (كأنه غير موجود في الصفحة)، بديل سريع لعرض: none في CSS",
        values: [
            { value: "", description: "يخفي العنصر (يكتب بدون قيمة)" }
        ],
        isBoolean: true
    },
    {
        name: "draggable",
        description: "يحدد إن كان يمكن سحب العنصر بالماوس (خاصية Drag and Drop)",
        values: [
            { value: "true", description: "يسمح بسحب العنصر" },
            { value: "false", description: "يمنع سحب العنصر" }
        ]
    },
    {
        name: "contenteditable",
        description: "يجعل محتوى العنصر قابلاً للتحرير مباشرة من قبل المستخدم داخل المتصفح، مثل محرر نصوص مصغّر",
        values: [
            { value: "true", description: "يسمح بتحرير المحتوى" },
            { value: "false", description: "يمنع التحرير" },
            { value: "plaintext-only", description: "يسمح بالتحرير كنص عادي فقط دون تنسيقات" }
        ]
    },
    {
        name: "spellcheck",
        description: "يحدد إن كان المتصفح يفحص الأخطاء الإملائية في نص هذا العنصر (يظهر خط أحمر متعرج تحت الأخطاء)",
        values: [
            { value: "true", description: "يفعّل التدقيق الإملائي" },
            { value: "false", description: "يلغي التدقيق الإملائي" }
        ]
    },
    {
        name: "translate",
        description: "يخبر أدوات الترجمة الآلية (مثل ترجمة جوجل) إن كان يجب ترجمة محتوى هذا العنصر أم تركه كما هو (مثل أسماء العلامات التجارية)",
        values: [
            { value: "yes", description: "يسمح بترجمة المحتوى" },
            { value: "no", description: "يمنع ترجمة المحتوى (أسماء أعلام، أكواد...)" }
        ]
    },
    {
        name: "accesskey",
        description: "يحدد اختصار لوحة مفاتيح (حرفاً واحداً) للوصول السريع إلى هذا العنصر أو تفعيله (عادة مع Alt أو Alt+Shift حسب المتصفح)",
        values: [],
        freeInput: true
    },
    {
        name: "data-*",
        description: "سمة مخصّصة لتخزين بيانات إضافية داخل العنصر نفسه لاستخدامها لاحقاً في JavaScript، يمكن تسمية الجزء بعد data- بأي اسم مثل data-id أو data-status",
        values: [],
        freeInput: true
    },
    {
        name: "role",
        description: "يحدد الدور الوظيفي أو الدلالي للعنصر لقارئات الشاشة (ARIA)، مفيد خاصة عند استخدام عناصر عامة مثل div بدل عناصر HTML الدلالية",
        values: [
            { value: "button", description: "يُعامل العنصر كزر" },
            { value: "navigation", description: "يُعامل العنصر كقسم تنقل" },
            { value: "banner", description: "يُعامل العنصر كترويسة رئيسية للصفحة" },
            { value: "alert", description: "يُعامل العنصر كتنبيه يُعلن فوراً لقارئ الشاشة" },
            { value: "dialog", description: "يُعامل العنصر كنافذة حوار" },
            { value: "presentation", description: "يخبر قارئ الشاشة بتجاهل الدلالة الافتراضية للعنصر تماماً" }
        ],
        freeInput: true
    },
    {
        name: "aria-label",
        description: "يعطي العنصر تسمية نصية يقرأها قارئ الشاشة، تُستخدم عندما لا يوجد نص مرئي واضح يشرح وظيفة العنصر (مثل زر أيقونة فقط)",
        values: [],
        freeInput: true
    },
    {
        name: "aria-hidden",
        description: "يخفي العنصر عن قارئات الشاشة فقط مع بقائه مرئياً بصرياً، يفيد لإخفاء عناصر زخرفية بحتة مثل الأيقونات",
        values: [
            { value: "true", description: "يخفي العنصر عن قارئ الشاشة" },
            { value: "false", description: "يبقيه ظاهراً لقارئ الشاشة" }
        ]
    },
    {
        name: "aria-live",
        description: "يخبر قارئ الشاشة بمراقبة هذا العنصر وإعلان أي تغيير يطرأ على محتواه تلقائياً دون الحاجة لإعادة تركيز المستخدم عليه",
        values: [
            { value: "polite", description: "يعلن التغيير بعد انتهاء ما يقرأه قارئ الشاشة حالياً" },
            { value: "assertive", description: "يقاطع القراءة الحالية ليعلن التغيير فوراً" },
            { value: "off", description: "لا يعلن أي تغيير" }
        ]
    },
    {
        name: "aria-describedby",
        description: "يربط العنصر بعنصر آخر (عبر معرّفه id) يحتوي على نص وصفي إضافي يقرأه قارئ الشاشة",
        values: [],
        freeInput: true
    },
    {
        name: "aria-expanded",
        description: "يخبر قارئ الشاشة إن كان عنصر قابل للطي (كقائمة منسدلة أو أكورديون) مفتوحاً حالياً أم مغلقاً",
        values: [
            { value: "true", description: "العنصر مفتوح/موسّع حالياً" },
            { value: "false", description: "العنصر مطوي/مغلق حالياً" }
        ]
    },
    {
        name: "slot",
        description: "يحدد اسم الفتحة (slot) داخل مكوّن ويب (Web Component) التي يجب أن يظهر هذا العنصر داخلها",
        values: [],
        freeInput: true
    },
    {
        name: "inert",
        description: "يعطّل العنصر وكل ما بداخله بالكامل، يمنع التركيز عليه والنقر وقراءته من قارئ الشاشة، يفيد لتعطيل محتوى خلف نافذة حوار مفتوحة",
        values: [
            { value: "", description: "يعطّل العنصر (يكتب بدون قيمة)" }
        ],
        isBoolean: true
    },
    {
        name: "popover",
        description: "يحوّل العنصر إلى نافذة منبثقة (popover) حديثة يمكن إظهارها وإخفاؤها دون JavaScript إضافي أو مكتبات خارجية",
        values: [
            { value: "auto", description: "تُغلق تلقائياً عند النقر خارجها أو فتح popover آخر" },
            { value: "manual", description: "لا تُغلق إلا يدوياً عبر كود أو زر مخصص" }
        ]
    },
    {
        name: "exportparts",
        description: "يسمح بتصدير أجزاء داخلية (parts) من مكوّن ويب لتنسيقها من CSS خارج ذلك المكوّن",
        values: [],
        freeInput: true
    },
    {
        name: "itemscope",
        description: "يبدأ نطاق بيانات مصغّرة (Microdata) جديداً حول هذا العنصر، يُستخدم عادة مع itemtype لمساعدة محركات البحث على فهم المحتوى",
        values: [
            { value: "", description: "يفعّل نطاق البيانات المصغرة (يكتب بدون قيمة)" }
        ],
        isBoolean: true
    },
    {
        name: "itemtype",
        description: "يحدد نوع البيانات المصغّرة لهذا العنصر حسب مفردات schema.org، يُستخدم مع itemscope",
        values: [
            { value: "https://schema.org/Product", description: "منتج" },
            { value: "https://schema.org/Article", description: "مقال" },
            { value: "https://schema.org/Person", description: "شخص" }
        ],
        freeInput: true
    },
    {
        name: "itemprop",
        description: "يحدد اسم خاصية بيانات مصغّرة لهذا العنصر ضمن نطاق itemscope المحيط به، مثل name أو price أو description",
        values: [],
        freeInput: true
    }
];

// تصدير البيانات
if (typeof window !== 'undefined') {
    window.globalAttributesData = globalAttributesData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = globalAttributesData;
}
