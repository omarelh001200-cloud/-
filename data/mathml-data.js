// ============================================================
// mathml-data.js
// عناصر المعادلات الرياضية (MathML)
// شرح الوظيفة (ماذا يفعل) وليس المعنى
// ============================================================

const mathmlData = [
    // ============================================================
    // عناصر MathML الأساسية
    // ============================================================

    // -------- math --------
    {
        tag: "math",
        description: "يحدد منطقة لكتابة المعادلات الرياضية، يعرض الرموز والعمليات الحسابية بشكل احترافي",
        attributes: [
            {
                name: "xmlns",
                description: "يحدد مساحة الأسماء للرسم، يخبر المتصفح بأن هذه معادلة MathML ليتعامل معها بشكل صحيح",
                values: [
                    { value: "http://www.w3.org/1998/Math/MathML", description: "مساحة أسماء MathML" }
                ]
            },
            {
                name: "display",
                description: "يحدد إن كانت المعادلة تعرض ضمن سطر النص أو في كتلة منفصلة بحجم أكبر",
                values: [
                    { value: "inline", description: "تعرض المعادلة ضمن سطر النص (الافتراضي)" },
                    { value: "block", description: "تعرض المعادلة في سطر منفصل وبحجم أكبر، مناسب للمعادلات الرئيسية" }
                ]
            }
        ]
    },

    // -------- mi --------
    {
        tag: "mi",
        description: "يعرض معرفاً رياضياً مثل متغير (x، y، z)، يظهر بخط مائل لتمييز المتغيرات",
        attributes: [
            {
                name: "mathvariant",
                description: "يغير شكل المتغير الرياضي، يجعله عادياً أو غامقاً أو مائلاً",
                values: [
                    { value: "normal", description: "متغير عادي" },
                    { value: "bold", description: "متغير غامق" },
                    { value: "italic", description: "متغير مائل (الافتراضي)" }
                ]
            }
        ]
    },

    // -------- mo --------
    {
        tag: "mo",
        description: "يعرض عاملاً رياضياً مثل + أو - أو =، يظهر الرموز الحسابية والعلائقية",
        attributes: [
            {
                name: "form",
                description: "يحدد شكل العامل حسب موقعه (بادئ، متوسط، لاحق)، يغير شكل الرمز حسب السياق",
                values: [
                    { value: "prefix", description: "عامل بادئ (مثل - في -5)" },
                    { value: "infix", description: "عامل متوسط (مثل + في 2+3)" },
                    { value: "postfix", description: "عامل لاحق (مثل ! في 5!)" }
                ]
            },
            {
                name: "fence",
                description: "يحدد أن العامل هو قوس أو فاصل، يعامله كأداة تجميع",
                values: [
                    { value: "true", description: "عامل تجميعي (قوس)" },
                    { value: "false", description: "عامل عادي" }
                ]
            },
            {
                name: "separator",
                description: "يحدد أن العامل هو فاصل (مثل الفاصلة)، يعامله كمحدد بين العناصر",
                values: [
                    { value: "true", description: "عامل فاصل" },
                    { value: "false", description: "عامل عادي" }
                ]
            }
        ]
    },

    // -------- mn --------
    {
        tag: "mn",
        description: "يعرض عدداً رياضياً (0-9، كسور، أعداد عشرية)، يمثل القيم الرقمية في المعادلات",
        attributes: [
            {
                name: "mathvariant",
                description: "يغير شكل العدد المعروض، يجعله عادياً أو غامقاً",
                values: [
                    { value: "normal", description: "عدد عادي (الافتراضي)" },
                    { value: "bold", description: "عدد غامق" }
                ]
            }
        ]
    },

    // -------- mtext --------
    {
        tag: "mtext",
        description: "يعرض نصاً عادياً داخل المعادلة الرياضية، يستخدم للتعليقات أو الشروحات",
        attributes: [
            {
                name: "mathvariant",
                description: "يغير شكل النص الرياضي، يجعله عادياً أو غامقاً",
                values: [
                    { value: "normal", description: "نص عادي" },
                    { value: "bold", description: "نص غامق" }
                ]
            }
        ]
    },

    // -------- mfrac --------
    {
        tag: "mfrac",
        description: "يعرض كسراً رياضياً، يضع بسطاً فوق مقام مع خط فاصل بينهما",
        attributes: [
            {
                name: "linethickness",
                description: "يحدد سمك خط الكسر، يتحكم في ظهور خط الفصل بين البسط والمقام",
                values: [
                    { value: "thin", description: "خط رفيع" },
                    { value: "medium", description: "خط متوسط (الافتراضي)" },
                    { value: "thick", description: "خط سميك" },
                    { value: "0", description: "بدون خط (تظهر كسلسلة)" }
                ],
                freeInput: true
            },
            {
                name: "numalign",
                description: "يحدد محاذاة البسط في الكسر، يتحكم في مكان ظهور البسط",
                values: [
                    { value: "left", description: "محاذاة لليسار" },
                    { value: "center", description: "محاذاة للوسط (الافتراضي)" },
                    { value: "right", description: "محاذاة لليمين" }
                ]
            },
            {
                name: "denomalign",
                description: "يحدد محاذاة المقام في الكسر، يتحكم في مكان ظهور المقام",
                values: [
                    { value: "left", description: "محاذاة لليسار" },
                    { value: "center", description: "محاذاة للوسط (الافتراضي)" },
                    { value: "right", description: "محاذاة لليمين" }
                ]
            }
        ]
    },

    // -------- msqrt --------
    {
        tag: "msqrt",
        description: "يعرض جذراً تربيعياً، يضع رمز الجذر فوق المحتوى ويمده فوقه بخط",
        attributes: []
    },

    // -------- mroot --------
    {
        tag: "mroot",
        description: "يعرض جذراً بأي درجة (تكعيبي، رباعي...) مع رقم صغير يحدد درجة الجذر، على عكس msqrt المخصص للجذر التربيعي فقط",
        attributes: []
    },

    // -------- mrow --------
    {
        tag: "mrow",
        description: "يجمع عناصر MathML في صف واحد، يضمن ظهورها جنباً إلى جنب في نفس السطر",
        attributes: []
    },

    // -------- msub --------
    {
        tag: "msub",
        description: "يعرض رمزاً مع نص منخفض (سفلي)، مثل x₁ أو H₂O في الكيمياء",
        attributes: [
            {
                name: "subscriptshift",
                description: "يضبط موضع النص المنخفض رأسياً، يرفع أو يخفض النص السفلي",
                values: [
                    { value: "0.5ex", description: "إزاحة نصف ارتفاع الحرف" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- msup --------
    {
        tag: "msup",
        description: "يعرض رمزاً مع نص مرتفع (علوي)، مثل x² أو الأسس في الرياضيات",
        attributes: [
            {
                name: "superscriptshift",
                description: "يضبط موضع النص المرتفع رأسياً، يرفع أو يخفض النص العلوي",
                values: [
                    { value: "0.5ex", description: "إزاحة نصف ارتفاع الحرف" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- msubsup --------
    {
        tag: "msubsup",
        description: "يعرض رمزاً مع نص منخفض ونص مرتفع معاً، مثل ترميز المتسلسلات",
        attributes: [
            {
                name: "subscriptshift",
                description: "يضبط موضع النص المنخفض رأسياً، يتحكم في مكان النص السفلي",
                values: [
                    { value: "0.5ex", description: "إزاحة نصف ارتفاع الحرف" }
                ],
                freeInput: true
            },
            {
                name: "superscriptshift",
                description: "يضبط موضع النص المرتفع رأسياً، يتحكم في مكان النص العلوي",
                values: [
                    { value: "0.5ex", description: "إزاحة نصف ارتفاع الحرف" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- munder --------
    {
        tag: "munder",
        description: "يضع رمزاً أسفل تعبير رياضي، مثل وضع حد أدنى أسفل المجموع",
        attributes: []
    },

    // -------- mover --------
    {
        tag: "mover",
        description: "يضع رمزاً فوق تعبير رياضي، مثل وضع حد أقصى فوق المجموع",
        attributes: []
    },

    // -------- munderover --------
    {
        tag: "munderover",
        description: "يضع رمزاً أسفل وفوق تعبير رياضي معاً، مثل وضع حدود دنيا وعليا",
        attributes: []
    },

    // -------- mfenced --------
    {
        tag: "mfenced",
        description: "يضع أقواساً أو حدوداً حول تعبير رياضي، يحدد نطاق المعادلة",
        attributes: [
            {
                name: "open",
                description: "يحدد رمز الفتح (قوس، براكيت، قيمة مطلقة)، يحدد بداية التجميع",
                values: [
                    { value: "(", description: "قوس دائري فتح" },
                    { value: "[", description: "قوس مربع فتح" },
                    { value: "{", description: "قوس معقوف فتح" },
                    { value: "|", description: "قيمة مطلقة فتح" }
                ]
            },
            {
                name: "close",
                description: "يحدد رمز الإغلاق (قوس، براكيت، قيمة مطلقة)، يحدد نهاية التجميع",
                values: [
                    { value: ")", description: "قوس دائري إغلاق" },
                    { value: "]", description: "قوس مربع إغلاق" },
                    { value: "}", description: "قوس معقوف إغلاق" },
                    { value: "|", description: "قيمة مطلقة إغلاق" }
                ]
            },
            {
                name: "separators",
                description: "يحدد الرموز الفاصلة بين العناصر داخل الأقواس (مثل الفاصلة)، يحدد كيفية فصل العناصر",
                values: [
                    { value: ",", description: "فاصلة للفصل" },
                    { value: ";", description: "فاصلة منقوطة للفصل" }
                ]
            }
        ]
    },

    // -------- menclose --------
    {
        tag: "menclose",
        description: "يحيط التعبير الرياضي بإطار أو شكل محدد، يبرز المعادلة أو يجمعها",
        attributes: [
            {
                name: "notation",
                description: "يحدد شكل الإطار المحيط (مستطيل، دائرة، خط مائل)، يتحكم في شكل التجميع",
                values: [
                    { value: "box", description: "إطار مستطيل" },
                    { value: "circle", description: "إطار دائري" },
                    { value: "line", description: "خط مائل" },
                    { value: "dash", description: "إطار متقطع" }
                ]
            }
        ]
    },

    // -------- ms --------
    {
        tag: "ms",
        description: "يعرض سلسلة نصية في المعادلة، يستخدم للنصوص التي ليست رموزاً رياضية",
        attributes: [
            {
                name: "lquote",
                description: "يحدد علامة الاقتباس اليمنى، يحدد بداية النص المقتبس",
                values: [
                    { value: "'", description: "اقتباس مفرد" },
                    { value: '"', description: "اقتباس مزدوج" }
                ]
            },
            {
                name: "rquote",
                description: "يحدد علامة الاقتباس اليسرى، يحدد نهاية النص المقتبس",
                values: [
                    { value: "'", description: "اقتباس مفرد" },
                    { value: '"', description: "اقتباس مزدوج" }
                ]
            }
        ]
    },

    // -------- mtable --------
    {
        tag: "mtable",
        description: "ينشئ جدولاً أو مصفوفة رياضية من صفوف وأعمدة، يستخدم لعرض المصفوفات وأنظمة المعادلات",
        attributes: [
            {
                name: "align",
                description: "يحدد محاذاة الجدول رأسياً بالنسبة للسطر المحيط به",
                values: [
                    { value: "axis", description: "يحاذي الجدول حسب محور الوسط (الافتراضي)" },
                    { value: "top", description: "يحاذي من الأعلى" },
                    { value: "bottom", description: "يحاذي من الأسفل" }
                ]
            },
            {
                name: "columnalign",
                description: "يحدد محاذاة محتوى كل الأعمدة داخل الجدول",
                values: [
                    { value: "left", description: "محاذاة لليسار" },
                    { value: "center", description: "محاذاة للوسط (الافتراضي)" },
                    { value: "right", description: "محاذاة لليمين" }
                ]
            }
        ]
    },

    // -------- mtr --------
    {
        tag: "mtr",
        description: "يمثل صفاً واحداً داخل جدول mtable الرياضي، يحتوي على خلايا mtd لهذا الصف",
        attributes: []
    },

    // -------- mtd --------
    {
        tag: "mtd",
        description: "يمثل خلية واحدة داخل صف mtr في الجدول الرياضي، تحمل قيمة أو تعبيراً واحداً من المصفوفة",
        attributes: [
            {
                name: "columnspan",
                description: "يوسع الخلية لتغطي عدداً من الأعمدة، يدمج خلايا عدة أعمدة في خلية واحدة",
                values: [
                    { value: "2", description: "يمتد على عمودين" }
                ],
                freeInput: true
            },
            {
                name: "rowspan",
                description: "يوسع الخلية لتغطي عدداً من الصفوف، يدمج خلايا عدة صفوف في خلية واحدة",
                values: [
                    { value: "2", description: "يمتد على صفين" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- mspace --------
    {
        tag: "mspace",
        description: "يضيف مسافة فارغة بأبعاد محددة داخل المعادلة، يستخدم للتحكم اليدوي بالمسافات بين الرموز",
        attributes: [
            {
                name: "width",
                description: "يحدد عرض المسافة الفارغة",
                values: [
                    { value: "1em", description: "مسافة بعرض حرف واحد تقريباً" },
                    { value: "0.5em", description: "مسافة بعرض نصف حرف" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع المسافة الفارغة فوق خط الأساس",
                values: [
                    { value: "1ex", description: "ارتفاع بمقدار ارتفاع حرف صغير" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- mphantom --------
    {
        tag: "mphantom",
        description: "يحجز نفس مساحة محتواه دون أن يظهره فعلياً، يستخدم لمحاذاة عناصر معادلة أخرى بشكل دقيق",
        attributes: []
    },

    // -------- mstyle --------
    {
        tag: "mstyle",
        description: "يطبق إعدادات تنسيق مشتركة (اللون، الحجم) على كل ما بداخله من عناصر المعادلة دفعة واحدة",
        attributes: [
            {
                name: "mathcolor",
                description: "يحدد لون كل الرموز والنصوص داخل هذا العنصر",
                values: [
                    { value: "red", description: "لون أحمر" },
                    { value: "#3498db", description: "لون أزرق" }
                ],
                freeInput: true
            },
            {
                name: "mathsize",
                description: "يحدد حجم كل الرموز والنصوص داخل هذا العنصر",
                values: [
                    { value: "small", description: "حجم صغير" },
                    { value: "normal", description: "حجم عادي (الافتراضي)" },
                    { value: "big", description: "حجم كبير" }
                ]
            }
        ]
    }
];

// تصدير البيانات
if (typeof window !== 'undefined') {
    window.mathmlData = mathmlData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = mathmlData;
}