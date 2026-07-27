// ============================================================
// colors-backgrounds.js
// خصائص الألوان والخلفيات (Colors & Backgrounds) في CSS
// تتحكم في ألوان النصوص والخلفيات، الصور الخلفية، وحجمها وموضعها
// ============================================================

const colorsBackgroundsData = [
    {
        tag: "color",
        description: "يحدد لون النص الأمامي للعنصر",
        properties: [
            {
                name: "color",
                description: "الخاصية الرئيسية لتحديد لون النص، يمكن استخدام أي نظام ألوان",
                values: [
                    { value: "black", description: "أسود (#000000)" },
                    { value: "white", description: "أبيض (#ffffff)" },
                    { value: "red", description: "أحمر (#ff0000)" },
                    { value: "green", description: "أخضر (#00ff00)" },
                    { value: "blue", description: "أزرق (#0000ff)" },
                    { value: "transparent", description: "شفاف" },
                    { value: "currentColor", description: "لون العنصر الأب" },
                    { value: "#333333", description: "رمادي غامق (Hex)" },
                    { value: "rgb(255, 0, 0)", description: "أحمر (RGB)" },
                    { value: "rgba(255, 0, 0, 0.5)", description: "أحمر شفاف 50% (RGBA)" },
                    { value: "hsl(0, 100%, 50%)", description: "أحمر (HSL)" },
                    { value: "hsla(0, 100%, 50%, 0.5)", description: "أحمر شفاف 50% (HSLA)" },
                    { value: "lab(50% 80 40)", description: "نظام ألوان Lab الحديث" },
                    { value: "lch(50% 80 20)", description: "نظام ألوان LCH الحديث" },
                    { value: "color(display-p3 1 0 0)", description: "نظام ألوان Display P3 (ألوان أوسع)" }
                ],
                freeInput: true
            },
            {
                name: "color-scheme",
                description: "يخبر المتصفح بأنماط الألوان (فاتح/داكن) التي يدعمها العنصر لضبط عناصر واجهة المستخدم الافتراضية مثل شريط التمرير تلقائياً",
                values: [
                    { value: "normal", description: "لا تفضيل محدد (افتراضي)" },
                    { value: "light", description: "يدعم الوضع الفاتح فقط" },
                    { value: "dark", description: "يدعم الوضع الداكن فقط" },
                    { value: "light dark", description: "يدعم كلا الوضعين، يتبع تفضيل النظام" }
                ],
                freeInput: true
            },
            {
                name: "forced-color-adjust",
                description: "يتحكم في إمكانية تجاوز المتصفح لألوان العنصر عند تفعيل وضع الألوان القسري (Forced Colors mode) لإمكانية الوصول",
                values: [
                    { value: "auto", description: "يسمح للمتصفح بتعديل الألوان (افتراضي)" },
                    { value: "none", description: "يحافظ على الألوان الأصلية للعنصر" }
                ]
            }
        ]
    },
    {
        tag: "background",
        description: "اختصار لتحديد خصائص الخلفية دفعة واحدة (اللون، الصورة، الحجم، الموضع، التكرار، إلخ)",
        properties: [
            {
                name: "background",
                description: "الخاصية المختصرة للخلفية، تجمع كل الخصائص في سطر واحد",
                values: [
                    { value: "transparent", description: "خلفية شفافة (افتراضي)" },
                    { value: "red", description: "خلفية حمراء" },
                    { value: "url('bg.png')", description: "صورة خلفية" },
                    { value: "linear-gradient(red, blue)", description: "تدرج لوني من الأحمر إلى الأزرق" },
                    { value: "url('bg.png') no-repeat center/cover", description: "صورة في المنتصف دون تكرار، تغطي العنصر" },
                    { value: "url('bg.png') repeat-y right", description: "صورة مكررة عمودياً في الجهة اليمنى" },
                    { value: "white url('bg.png') fixed", description: "خلفية بيضاء مع صورة ثابتة لا تتحرك عند التمرير" }
                ],
                freeInput: true
            },
            {
                name: "background-color",
                description: "يحدد لون خلفية العنصر، يمكن استخدام أي لون أو شفافية",
                values: [
                    { value: "transparent", description: "خلفية شفافة (افتراضي)" },
                    { value: "#ffffff", description: "أبيض" },
                    { value: "rgba(0, 0, 255, 0.3)", description: "أزرق شفاف 30%" }
                ],
                freeInput: true
            },
            {
                name: "background-image",
                description: "يحدد صورة أو تدرجاً لونياً كخلفية للعنصر",
                values: [
                    { value: "none", description: "بدون صورة خلفية (افتراضي)" },
                    { value: "url('image.jpg')", description: "صورة من ملف" },
                    { value: "linear-gradient(red, blue)", description: "تدرج خطي من الأحمر إلى الأزرق" },
                    { value: "radial-gradient(circle, red, blue)", description: "تدرج شعاعي دائري" },
                    { value: "conic-gradient(red, blue, green)", description: "تدرج مخروطي" },
                    { value: "repeating-linear-gradient(red 0%, blue 20%)", description: "تدرج خطي متكرر" },
                    { value: "url('image1.jpg'), url('image2.jpg')", description: "صور خلفية متعددة (طبقات)" },
                    { value: "url('image.jpg'), linear-gradient(red, blue)", description: "صورة فوق تدرج لوني" }
                ],
                freeInput: true
            },
            {
                name: "background-repeat",
                description: "يحدد كيف تتكرر صورة الخلفية (أفقياً، عمودياً، أو لا تتكرر)",
                values: [
                    { value: "repeat", description: "تتكرر في كلا الاتجاهين (افتراضي)" },
                    { value: "no-repeat", description: "لا تتكرر، تظهر مرة واحدة" },
                    { value: "repeat-x", description: "تتكرر أفقياً فقط (يمين ويسار)" },
                    { value: "repeat-y", description: "تتكرر عمودياً فقط (أعلى وأسفل)" },
                    { value: "round", description: "تتكرر وتتمدد لتملأ الفراغ بدون قص" },
                    { value: "space", description: "تتكرر مع توزيع متساوٍ بين النسخ" }
                ]
            },
            {
                name: "background-position",
                description: "يحدد مكان ظهور صورة الخلفية داخل العنصر",
                values: [
                    { value: "0% 0%", description: "أعلى اليسار (افتراضي)" },
                    { value: "center", description: "المنتصف" },
                    { value: "50% 50%", description: "المنتصف" },
                    { value: "right top", description: "أعلى اليمين" },
                    { value: "left bottom", description: "أسفل اليسار" },
                    { value: "10px 20px", description: "10 بكسل من اليسار، 20 بكسل من الأعلى" },
                    { value: "50% 100%", description: "أسفل المنتصف" }
                ],
                freeInput: true
            },
            {
                name: "background-position-x",
                description: "يحدد الموضع الأفقي لصورة الخلفية فقط (مستقل عن الموضع العمودي)",
                values: [
                    { value: "left", description: "أقصى اليسار" },
                    { value: "center", description: "المنتصف أفقياً" },
                    { value: "right", description: "أقصى اليمين" },
                    { value: "25%", description: "ربع المسافة من اليسار" }
                ],
                freeInput: true
            },
            {
                name: "background-position-y",
                description: "يحدد الموضع الرأسي لصورة الخلفية فقط (مستقل عن الموضع الأفقي)",
                values: [
                    { value: "top", description: "أعلى" },
                    { value: "center", description: "المنتصف عمودياً" },
                    { value: "bottom", description: "أسفل" },
                    { value: "25%", description: "ربع المسافة من الأعلى" }
                ],
                freeInput: true
            },
            {
                name: "background-size",
                description: "يحدد حجم صورة الخلفية (تكبير، تصغير، أو تغطية العنصر)",
                values: [
                    { value: "auto", description: "الحجم الطبيعي للصورة (افتراضي)" },
                    { value: "100px 100px", description: "حجم ثابت 100×100 بكسل" },
                    { value: "50% 50%", description: "نصف حجم العنصر" },
                    { value: "cover", description: "تكبر الصورة لتغطي العنصر بالكامل (قد تُقص)" },
                    { value: "contain", description: "تكبر الصورة لتلائم العنصر مع الحفاظ على نسبها" }
                ],
                freeInput: true
            },
            {
                name: "background-attachment",
                description: "يحدد هل تتحرك صورة الخلفية مع تمرير الصفحة أم تبقى ثابتة",
                values: [
                    { value: "scroll", description: "تتحرك مع تمرير الصفحة (افتراضي)" },
                    { value: "fixed", description: "تبقى ثابتة في مكانها عند التمرير (تأثير بارالاكس)" },
                    { value: "local", description: "تتحرك مع تمرير محتوى العنصر نفسه" }
                ]
            },
            {
                name: "background-clip",
                description: "يحدد إلى أي مدى تمتد الخلفية (تشمل الحواف، الهوامش الداخلية، أو المحتوى فقط)",
                values: [
                    { value: "border-box", description: "تمتد الخلفية إلى الحواف الخارجية (افتراضي)" },
                    { value: "padding-box", description: "تمتد الخلفية إلى الهوامش الداخلية فقط" },
                    { value: "content-box", description: "تمتد الخلفية إلى المحتوى فقط" },
                    { value: "text", description: "تظهر الخلفية خلف النص فقط (تأثير قطع النص)" }
                ]
            },
            {
                name: "background-origin",
                description: "يحدد النقطة المرجعية لبداية صورة الخلفية (من الحواف، الهوامش، أم المحتوى)",
                values: [
                    { value: "border-box", description: "تبدأ من الحواف الخارجية" },
                    { value: "padding-box", description: "تبدأ من الهوامش الداخلية (افتراضي)" },
                    { value: "content-box", description: "تبدأ من المحتوى" }
                ]
            },
            {
                name: "opacity",
                description: "يحدد شفافية العنصر بأكمله (النص والخلفية والحواف)، من 0 (شفاف بالكامل) إلى 1 (معتم)",
                values: [
                    { value: "1", description: "معتم بالكامل (افتراضي)" },
                    { value: "0.5", description: "شفاف 50%" },
                    { value: "0", description: "شفاف بالكامل (غير مرئي)" },
                    { value: "0.75", description: "شفاف 25%" }
                ],
                freeInput: true
            },
            {
                name: "accent-color",
                description: "يحدد لون المميز لعناصر النموذج مثل مربعات الاختيار وأزرار الراديو والقوائم المنسدلة",
                values: [
                    { value: "auto", description: "يستخدم المتصفح لونه الافتراضي" },
                    { value: "red", description: "لون أحمر لعناصر النموذج" },
                    { value: "#007bff", description: "لون أزرق مخصص" }
                ],
                freeInput: true
            },
            {
                name: "background-blend-mode",
                description: "يحدد كيفية مزج طبقات الخلفية المتعددة مع بعضها (عند وجود أكثر من صورة خلفية)",
                values: [
                    { value: "normal", description: "مزج عادي (افتراضي)" },
                    { value: "multiply", description: "ضرب الألوان" },
                    { value: "screen", description: "شاشة (تفتيح)" },
                    { value: "overlay", description: "تراكب" },
                    { value: "darken", description: "تغميق" },
                    { value: "lighten", description: "تفتيح" },
                    { value: "color-dodge", description: "تفتيح الألوان" },
                    { value: "color-burn", description: "حرق الألوان" },
                    { value: "hard-light", description: "ضوء صلب" },
                    { value: "soft-light", description: "ضوء ناعم" },
                    { value: "difference", description: "فرق" },
                    { value: "exclusion", description: "استثناء" },
                    { value: "hue", description: "تدرج لوني" },
                    { value: "saturation", description: "تشبع" },
                    { value: "color", description: "لون" },
                    { value: "luminosity", description: "إضاءة" }
                ]
            },
            {
                name: "isolation",
                description: "يخلق سياق تركيب منفصل للعنصر، يمنع تأثير خلفيته على العناصر الفرعية (مهم مع mix-blend-mode)",
                values: [
                    { value: "auto", description: "لا سياق منفصل (افتراضي)" },
                    { value: "isolate", description: "يخلق سياق تركيب منفصل" }
                ]
            },
            {
                name: "mix-blend-mode",
                description: "يحدد كيفية مزج لون العنصر مع لون الخلفية أو العناصر التي خلفه",
                values: [
                    { value: "normal", description: "مزج عادي (افتراضي)" },
                    { value: "multiply", description: "ضرب الألوان" },
                    { value: "screen", description: "شاشة (تفتيح)" },
                    { value: "overlay", description: "تراكب" },
                    { value: "darken", description: "تغميق" },
                    { value: "lighten", description: "تفتيح" },
                    { value: "color-dodge", description: "تفتيح الألوان" },
                    { value: "color-burn", description: "حرق الألوان" },
                    { value: "hard-light", description: "ضوء صلب" },
                    { value: "soft-light", description: "ضوء ناعم" },
                    { value: "difference", description: "فرق" },
                    { value: "exclusion", description: "استثناء" },
                    { value: "hue", description: "تدرج لوني" },
                    { value: "saturation", description: "تشبع" },
                    { value: "color", description: "لون" },
                    { value: "luminosity", description: "إضاءة" }
                ]
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.colorsBackgroundsData = colorsBackgroundsData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = colorsBackgroundsData;
}