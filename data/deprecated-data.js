// ============================================================
// deprecated-data.js
// العناصر المهملة (تحذير - لا تستخدمها)
// شرح الوظيفة السابقة ولماذا تم إهمالها
// ============================================================

const deprecatedData = [
    // ============================================================
    // عناصر مهملة - تحذير من الاستخدام
    // ============================================================

    // -------- center --------
    {
        tag: "center",
        description: "⚠️ عنصر مهمل - كان يوسّط المحتوى أفقياً في الصفحة، استُبدل بخاصية text-align: center في CSS",
        attributes: [],
        deprecated: true,
        replacement: "استخدم CSS: text-align: center"
    },

    // -------- font --------
    {
        tag: "font",
        description: "⚠️ عنصر مهمل - كان يحدد لون وحجم ونوع الخط، استُبدل بخاصيات CSS مثل color, font-size, font-family",
        attributes: [
            { name: "color", description: "لون النص (اسم لون أو كود hex)، استُبدل بخاصية color في CSS", values: [], freeInput: true },
            { name: "face", description: "نوع الخط المستخدم للنص، استُبدل بخاصية font-family في CSS", values: [], freeInput: true },
            { name: "size", description: "حجم الخط من 1 إلى 7، استُبدل بخاصية font-size في CSS", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم CSS: color, font-size, font-family"
    },

    // -------- big --------
    {
        tag: "big",
        description: "⚠️ عنصر مهمل - كان يكبّر حجم النص، استُبدل بخاصية font-size في CSS",
        attributes: [],
        deprecated: true,
        replacement: "استخدم CSS: font-size: larger"
    },

    // -------- strike --------
    {
        tag: "strike",
        description: "⚠️ عنصر مهمل - كان يشطب النص، استُبدل بعنصر s أو del أو خاصية text-decoration في CSS",
        attributes: [],
        deprecated: true,
        replacement: "استخدم <s> أو <del> أو CSS: text-decoration: line-through"
    },

    // -------- tt --------
    {
        tag: "tt",
        description: "⚠️ عنصر مهمل - كان يعرض نصاً بخط أحادي التباعد (Teletype)، استُبدل بعنصر code أو خاصية font-family في CSS",
        attributes: [],
        deprecated: true,
        replacement: "استخدم <code> أو CSS: font-family: monospace"
    },

    // -------- marquee --------
    {
        tag: "marquee",
        description: "⚠️ عنصر مهمل - كان يجعل النص يتحرك عبر الشاشة (نص متحرك)، غير موصى به إطلاقاً ويسبب إزعاجاً للمستخدمين",
        attributes: [
            { name: "behavior", description: "نمط الحركة", values: [
                { value: "scroll", description: "يمرّ ويختفي ثم يعاود من البداية" },
                { value: "slide", description: "ينزلق مرة واحدة ثم يتوقف عند الحافة" },
                { value: "alternate", description: "يتحرك ذهاباً وإياباً" }
            ] },
            { name: "direction", description: "اتجاه الحركة", values: [
                { value: "left", description: "يتحرك نحو اليسار" },
                { value: "right", description: "يتحرك نحو اليمين" },
                { value: "up", description: "يتحرك للأعلى" },
                { value: "down", description: "يتحرك للأسفل" }
            ] },
            { name: "scrollamount", description: "سرعة الحركة (عدد البكسلات في كل خطوة)", values: [], freeInput: true },
            { name: "scrolldelay", description: "التأخير بالميلي ثانية بين كل خطوة حركة", values: [], freeInput: true },
            { name: "loop", description: "عدد مرات تكرار الحركة، -1 يعني تكرار لا نهائي", values: [], freeInput: true },
            { name: "bgcolor", description: "لون خلفية الشريط المتحرك", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم CSS animations أو JavaScript للحركة"
    },

    // -------- applet --------
    {
        tag: "applet",
        description: "⚠️ عنصر مهمل - كان يضمّن تطبيقات Java Applet، أزيل من المعايير الحديثة لعدم أمانها وضعف أدائها",
        attributes: [
            { name: "code", description: "مسار ملف الـ class الخاص بالتطبيق المصغّر", values: [], freeInput: true },
            { name: "codebase", description: "مسار المجلد الذي يحتوي ملفات التطبيق المصغّر", values: [], freeInput: true },
            { name: "archive", description: "مسار ملف أرشيف jar يحتوي كل ملفات التطبيق", values: [], freeInput: true },
            { name: "width", description: "عرض منطقة عرض التطبيق بالبكسل", values: [], freeInput: true },
            { name: "height", description: "ارتفاع منطقة عرض التطبيق بالبكسل", values: [], freeInput: true },
            { name: "alt", description: "نص بديل يظهر إن تعذّر تشغيل التطبيق", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم JavaScript أو WebAssembly"
    },

    // -------- frame --------
    {
        tag: "frame",
        description: "⚠️ عنصر مهمل - كان يمثل إطاراً واحداً داخل frameset، استُبدل بـ iframe لتضمين محتوى آخر",
        attributes: [
            { name: "src", description: "عنوان الصفحة المعروضة داخل هذا الإطار", values: [], freeInput: true },
            { name: "name", description: "اسم الإطار لاستهدافه من الروابط أو النماذج", values: [], freeInput: true },
            { name: "noresize", description: "يمنع المستخدم من تغيير حجم الإطار بالسحب", values: [{ value: "", description: "يمنع تغيير الحجم" }], isBoolean: true },
            { name: "scrolling", description: "إظهار أو إخفاء أشرطة التمرير داخل الإطار", values: [
                { value: "yes", description: "يظهر أشرطة التمرير دائماً" },
                { value: "no", description: "يمنع أشرطة التمرير نهائياً" },
                { value: "auto", description: "يظهرها فقط عند الحاجة" }
            ] },
            { name: "marginwidth", description: "الهامش الأفقي بالبكسل داخل الإطار", values: [], freeInput: true },
            { name: "marginheight", description: "الهامش الرأسي بالبكسل داخل الإطار", values: [], freeInput: true },
            { name: "frameborder", description: "إظهار أو إخفاء حدود الإطار (1 أو 0)", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم <iframe>"
    },

    // -------- frameset --------
    {
        tag: "frameset",
        description: "⚠️ عنصر مهمل - كان يقسّم النافذة إلى عدة إطارات، استُبدل بـ iframe أو CSS Grid/Flexbox للتقسيم",
        attributes: [
            { name: "rows", description: "يقسّم النافذة أفقياً إلى صفوف بارتفاعات محددة (بكسل أو نسبة مئوية)", values: [], freeInput: true },
            { name: "cols", description: "يقسّم النافذة عمودياً إلى أعمدة بعروض محددة (بكسل أو نسبة مئوية)", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم <iframe> أو CSS Grid/Flexbox"
    },

    // -------- noframes --------
    {
        tag: "noframes",
        description: "⚠️ عنصر مهمل - كان محتوى بديلاً للمتصفحات التي لا تدعم frameset، أصبح غير ضروري مع إهمال frameset",
        attributes: [],
        deprecated: true,
        replacement: "استخدم <noscript> للبدائل عند الحاجة"
    },

    // -------- acronym --------
    {
        tag: "acronym",
        description: "⚠️ عنصر مهمل - كان يعرض اختصاراً يظهر شرحه الكامل عند تمرير الماوس، استُبدل بعنصر abbr الذي يؤدي نفس الغرض بشكل موحّد",
        attributes: [
            { name: "title", description: "الشرح الكامل للاختصار الذي يظهر عند تمرير الماوس", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم <abbr>"
    },

    // -------- dir --------
    {
        tag: "dir",
        description: "⚠️ عنصر مهمل - كان ينشئ قائمة أدلة أو ملفات، فقد استخدامه المميز واستُبدل بعنصر ul العادي",
        attributes: [
            { name: "compact", description: "يعرض القائمة بتباعد أضيق بين العناصر", values: [{ value: "", description: "يفعّل العرض المضغوط" }], isBoolean: true }
        ],
        deprecated: true,
        replacement: "استخدم <ul>"
    },

    // -------- basefont --------
    {
        tag: "basefont",
        description: "⚠️ عنصر مهمل - كان يحدد حجم ولون ونوع الخط الافتراضي لكامل الصفحة، استُبدل بخصائص CSS على body",
        attributes: [
            { name: "size", description: "حجم الخط الافتراضي من 1 إلى 7", values: [], freeInput: true },
            { name: "color", description: "لون الخط الافتراضي لكل الصفحة", values: [], freeInput: true },
            { name: "face", description: "نوع الخط الافتراضي لكل الصفحة", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم CSS: font-family, font-size, color على body"
    },

    // -------- isindex --------
    {
        tag: "isindex",
        description: "⚠️ عنصر مهمل - كان يضيف حقل بحث بسيطاً تلقائياً في الصفحة دون الحاجة لنموذج، استُبدل بنموذج form وinput عاديين",
        attributes: [
            { name: "prompt", description: "النص الذي يظهر بجانب حقل البحث كتوجيه للمستخدم", values: [], freeInput: true },
            { name: "action", description: "عنوان الصفحة التي تستقبل عبارة البحث المدخلة", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم <form> مع <input type=\"search\">"
    },

    // -------- nobr --------
    {
        tag: "nobr",
        description: "⚠️ عنصر مهمل - كان يمنع التفاف النص إلى سطر جديد، استُبدل بخاصية white-space: nowrap في CSS",
        attributes: [],
        deprecated: true,
        replacement: "استخدم CSS: white-space: nowrap"
    },

    // -------- xmp --------
    {
        tag: "xmp",
        description: "⚠️ عنصر مهمل - كان يعرض نصاً بتنسيقه الأصلي دون تفسير وسوم HTML بداخله، استُبدل بعنصر pre مع ترميز الأحرف الخاصة",
        attributes: [],
        deprecated: true,
        replacement: "استخدم <pre> مع ترميز &lt; و&gt;"
    },

    // -------- blink --------
    {
        tag: "blink",
        description: "⚠️ عنصر مهمل - كان يجعل النص يومض ويختفي بالتناوب، لم يكن معياراً قياسياً قط وأزيل تماماً لإزعاجه الشديد للمستخدمين",
        attributes: [],
        deprecated: true,
        replacement: "تجنب الوميض نهائياً، أو استخدم CSS animation بحذر شديد إن لزم"
    },

    // -------- keygen --------
    {
        tag: "keygen",
        description: "⚠️ عنصر مهمل - كان ينشئ زوج مفاتيح تشفير (عام وخاص) للتحقق من الهوية داخل النماذج، أزيل لضعف أمانه",
        attributes: [
            { name: "name", description: "اسم الحقل عند إرسال النموذج", values: [], freeInput: true },
            { name: "challenge", description: "نص تحدٍّ يُوقَّع بالمفتاح الخاص عند إنشاء الزوج", values: [], freeInput: true },
            { name: "keytype", description: "نوع خوارزمية المفتاح المُنشأ", values: [{ value: "rsa", description: "خوارزمية RSA" }] }
        ],
        deprecated: true,
        replacement: "استخدم واجهة Web Crypto API عبر JavaScript"
    },

    // -------- bgsound --------
    {
        tag: "bgsound",
        description: "⚠️ عنصر مهمل - كان يشغل ملفاً صوتياً في الخلفية تلقائياً عند فتح الصفحة (خاص بمتصفح Internet Explorer القديم)، استُبدل بعنصر audio",
        attributes: [
            { name: "src", description: "مسار الملف الصوتي المراد تشغيله", values: [], freeInput: true },
            { name: "loop", description: "عدد مرات تكرار التشغيل، -1 يعني تكرار لا نهائي", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم <audio> بحذر عند الحاجة للتشغيل التلقائي"
    },

    // -------- menuitem --------
    {
        tag: "menuitem",
        description: "⚠️ عنصر مهمل - كان يمثل عنصراً في قائمة سياقية أو شريط أدوات (مع menu type=\"context\")، طُبّق في فايرفوكس فقط ثم أُزيل من المعيار تماماً",
        attributes: [
            { name: "type", description: "نوع عنصر القائمة", values: [
                { value: "command", description: "أمر عادي قابل للنقر" },
                { value: "checkbox", description: "خيار قابل للتفعيل والإلغاء" },
                { value: "radio", description: "خيار ضمن مجموعة اختيار واحد" }
            ] },
            { name: "label", description: "النص الظاهر لعنصر القائمة", values: [], freeInput: true },
            { name: "icon", description: "مسار أيقونة تظهر بجانب النص", values: [], freeInput: true },
            { name: "disabled", description: "تعطيل عنصر القائمة عن الاستخدام", values: [{ value: "", description: "يعطّل العنصر" }], isBoolean: true },
            { name: "checked", description: "تحديد عنصر checkbox أو radio افتراضياً", values: [{ value: "", description: "محدد افتراضياً" }], isBoolean: true },
            { name: "radiogroup", description: "اسم المجموعة التي ينتمي إليها عنصر radio", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم قائمة سياق المتصفح الأصلية أو ابنِ قائمة مخصصة بـ HTML وCSS وJavaScript"
    },

    // -------- spacer --------
    {
        tag: "spacer",
        description: "⚠️ عنصر مهمل - عنصر خاص بمتصفح نتسكيب القديم كان يضيف مسافة فارغة غير مرئية للتحكم بتباعد التخطيط، أُزيل تماماً",
        attributes: [
            { name: "type", description: "شكل المسافة", values: [
                { value: "horizontal", description: "مسافة أفقية" },
                { value: "vertical", description: "مسافة رأسية" },
                { value: "block", description: "مسافة بعرض وارتفاع معاً" }
            ] },
            { name: "size", description: "حجم المسافة بالبكسل عند النوع horizontal أو vertical", values: [], freeInput: true },
            { name: "width", description: "عرض المسافة عند النوع block", values: [], freeInput: true },
            { name: "height", description: "ارتفاع المسافة عند النوع block", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم CSS: margin أو padding أو gap"
    },

    // -------- multicol --------
    {
        tag: "multicol",
        description: "⚠️ عنصر مهمل - عنصر خاص بمتصفح نتسكيب القديم كان يقسّم النص إلى عدة أعمدة تلقائياً، كان سابقاً لعصره ثم أُزيل",
        attributes: [
            { name: "cols", description: "عدد الأعمدة المطلوب تقسيم النص إليها", values: [], freeInput: true },
            { name: "gutter", description: "المسافة الفاصلة بين الأعمدة بالبكسل", values: [], freeInput: true },
            { name: "width", description: "عرض كل عمود بالبكسل", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم CSS: column-count أو column-width"
    },

    // -------- listing --------
    {
        tag: "listing",
        description: "⚠️ عنصر مهمل - من أقدم عناصر HTML على الإطلاق (أقدم من pre)، كان يعرض نصاً أحادي التباعد يحافظ على المسافات، أُهمل منذ HTML 3.2",
        attributes: [],
        deprecated: true,
        replacement: "استخدم <pre> أو <code>"
    },

    // -------- plaintext --------
    {
        tag: "plaintext",
        description: "⚠️ عنصر مهمل وخطير - كان يعرض كل ما بعده في المستند كنص عادي حرفياً متجاهلاً أي وسوم HTML لاحقة، ولا يمكن إغلاقه (يكسر بقية الصفحة)، أُزيل تماماً لخطورته",
        attributes: [],
        deprecated: true,
        replacement: "استخدم <pre> مع ترميز الأحرف الخاصة &lt; و&gt;"
    },

    // -------- layer --------
    {
        tag: "layer",
        description: "⚠️ عنصر مهمل - عنصر خاص بمتصفح نتسكيب 4 القديم كان ينشئ طبقة محتوى قابلة للتموضع والتحريك، لم يدعمه أي متصفح آخر وأُزيل تماماً",
        attributes: [
            { name: "src", description: "مسار محتوى خارجي يُحمَّل داخل الطبقة", values: [], freeInput: true },
            { name: "left", description: "موضع الطبقة أفقياً بالبكسل", values: [], freeInput: true },
            { name: "top", description: "موضع الطبقة رأسياً بالبكسل", values: [], freeInput: true },
            { name: "width", description: "عرض الطبقة بالبكسل", values: [], freeInput: true },
            { name: "height", description: "ارتفاع الطبقة بالبكسل", values: [], freeInput: true },
            { name: "z-index", description: "ترتيب تراكب الطبقة فوق أو تحت طبقات أخرى", values: [], freeInput: true },
            { name: "visibility", description: "إظهار أو إخفاء الطبقة", values: [
                { value: "show", description: "تظهر الطبقة" },
                { value: "hide", description: "تختفي الطبقة" }
            ] },
            { name: "bgcolor", description: "لون خلفية الطبقة", values: [], freeInput: true }
        ],
        deprecated: true,
        replacement: "استخدم <div> مع CSS: position: absolute/relative"
    },

    // -------- ilayer --------
    {
        tag: "ilayer",
        description: "⚠️ عنصر مهمل - النسخة السطرية (inline) من عنصر layer الخاص بنتسكيب 4 القديم، أُزيل تماماً مع بقية عناصر الطبقات",
        attributes: [],
        deprecated: true,
        replacement: "استخدم <span> مع CSS: position: relative"
    },

    // -------- noembed --------
    {
        tag: "noembed",
        description: "⚠️ عنصر مهمل - كان يعرض محتوى بديلاً للمتصفحات التي لا تدعم عنصر embed، أصبح غير ضروري مع الدعم الواسع لـ embed وobject",
        attributes: [],
        deprecated: true,
        replacement: "استخدم محتوى بديلاً داخل <object> نفسه"
    },

    // -------- command --------
    {
        tag: "command",
        description: "⚠️ عنصر مهمل - كان مقترحاً في مسودات HTML5 المبكرة لتمثيل أمر (زر أو مربع اختيار) يمكن استدعاؤه من قوائم أو أشرطة أدوات، أُزيل قبل أن يُطبَّق فعلياً في أي متصفح رئيسي",
        attributes: [
            { name: "type", description: "نوع الأمر", values: [
                { value: "command", description: "أمر عادي" },
                { value: "checkbox", description: "أمر قابل للتفعيل والإلغاء" },
                { value: "radio", description: "أمر ضمن مجموعة اختيار واحد" }
            ] },
            { name: "label", description: "النص الظاهر للأمر", values: [], freeInput: true },
            { name: "icon", description: "مسار أيقونة الأمر", values: [], freeInput: true },
            { name: "disabled", description: "تعطيل الأمر عن الاستخدام", values: [{ value: "", description: "يعطّل الأمر" }], isBoolean: true },
            { name: "checked", description: "تحديد الأمر افتراضياً عند النوع checkbox أو radio", values: [{ value: "", description: "محدد افتراضياً" }], isBoolean: true }
        ],
        deprecated: true,
        replacement: "استخدم <button> أو عناصر ARIA المناسبة"
    },

    // -------- rb --------
    {
        tag: "rb",
        description: "⚠️ عنصر مهمل - كان يحدد صراحة النص الأساسي (Ruby Base) داخل عنصر ruby، أُلغي من معيار HTML الحديث لأن النص الموضوع مباشرة داخل ruby يُعامل تلقائياً كنص أساسي دون الحاجة له",
        attributes: [],
        deprecated: true,
        replacement: "ضع النص مباشرة داخل <ruby> بدون الحاجة لعنصر إضافي"
    }
];

// تصدير البيانات
if (typeof window !== 'undefined') {
    window.deprecatedData = deprecatedData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = deprecatedData;
}
