// ============================================================
// components-data.js
// عناصر مكونات الويب (قوالب، فتحات)
// شرح الوظيفة (ماذا يفعل) وليس المعنى
// ============================================================

const componentsData = [
    // ============================================================
    // عناصر مكونات الويب
    // ============================================================

    // -------- template --------
    {
        tag: "template",
        description: "يخزن قالب HTML مخفي لا يظهر في الصفحة، يستخدم لإنشاء عناصر HTML متكررة بواسطة JavaScript دون تكرار الكود، يسهل إنشاء محتوى ديناميكي",
        attributes: [
            {
                name: "shadowrootmode",
                description: "يحدد وضع Shadow DOM للقالب، يسمح بإنشاء مكونات معزولة لا تتأثر بتنسيقات الصفحة الرئيسية",
                values: [
                    { value: "open", description: "يسمح بالوصول إلى Shadow DOM من خلال JavaScript" },
                    { value: "closed", description: "يمنع الوصول إلى Shadow DOM من خلال JavaScript" }
                ]
            },
            {
                name: "shadowrootdelegatesfocus",
                description: "يجعل التركيز (focus) ينتقل تلقائياً لأول عنصر قابل للتركيز داخل Shadow DOM عند التركيز على المكون نفسه",
                values: [
                    { value: "", description: "يفعّل تفويض التركيز (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "shadowrootclonable",
                description: "يسمح بنسخ Shadow DOM الخاص بالمكون عند استخدام cloneNode، بدونها لا يُنسخ محتوى الـ Shadow DOM مع العنصر",
                values: [
                    { value: "", description: "يسمح بالنسخ (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "shadowrootserializable",
                description: "يسمح بتضمين محتوى Shadow DOM عند حفظ أو تسلسل الصفحة (مثل قراءة innerHTML)، مفيد عند الحاجة لحفظ حالة المكون",
                values: [
                    { value: "", description: "يسمح بالتسلسل (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            }
        ]
    },

    // -------- slot --------
    {
        tag: "slot",
        description: "يحدد مكاناً في قالب المكون يمكنك إدخال محتوى مخصص فيه، يسهل إنشاء مكونات ويب قابلة لإعادة الاستخدام بمحتوى مختلف",
        attributes: [
            {
                name: "name",
                description: "يحدد اسم الفتحة التي ستستقبل المحتوى المخصص في المكون، يسمح بوضع محتوى مختلف في أماكن مختلفة من المكون",
                values: [
                    { value: "header", description: "فتحة مخصصة لوضع محتوى في أعلى المكون" },
                    { value: "content", description: "فتحة مخصصة لوضع المحتوى الرئيسي" },
                    { value: "footer", description: "فتحة مخصصة لوضع محتوى في أسفل المكون" }
                ],
                freeInput: true
            }
        ]
    },

    // ============================================================
    // عناصر قديمة ومهجورة (Shadow DOM v0) - للتوثيق فقط
    // ============================================================

    // -------- content --------
    {
        tag: "content",
        description: "عنصر قديم من الجيل الأول لـ Shadow DOM (v0)، كان يحدد مكان إسقاط محتوى المستخدم داخل القالب، مهجور تماماً واستُبدل بعنصر slot الأكثر مرونة",
        attributes: [
            {
                name: "select",
                description: "كان يحدد باستخدام محدد CSS أي عناصر من محتوى المستخدم يتم إسقاطها في هذا المكان تحديداً",
                values: [
                    { value: "*", description: "يسقط جميع العناصر (الافتراضي)" },
                    { value: ".title", description: "يسقط العناصر التي تحمل الفئة title فقط" },
                    { value: "h1, h2", description: "يسقط عناصر العناوين h1 وh2 فقط" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- shadow --------
    {
        tag: "shadow",
        description: "عنصر قديم من الجيل الأول لـ Shadow DOM (v0)، كان يُستخدم لتضمين محتوى Shadow Root أقدم داخل شجرة ظل جديدة (تركيب متعدد الطبقات)، مهجور تماماً ولا بديل مباشر له لأن Shadow DOM الحديث لا يدعم هذا التركيب المتعدد",
        attributes: []
    }
];

// تصدير البيانات
if (typeof window !== 'undefined') {
    window.componentsData = componentsData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = componentsData;
}