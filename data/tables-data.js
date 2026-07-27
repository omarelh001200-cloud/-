// ============================================================
// tables-data.js
// عناصر الجداول وبياناتها
// شرح الوظيفة (ماذا يفعل) وليس المعنى
// ============================================================

const tablesData = [
    // ============================================================
    // عناصر الجداول الأساسية
    // ============================================================

    // -------- table --------
    {
        tag: "table",
        description: "ينشئ جدولاً لعرض البيانات بشكل منظم في صفوف وأعمدة، يسهل مقارنة المعلومات وقراءتها",
        attributes: [
            {
                name: "border",
                description: "يضيف حدوداً حول الجدول وخلاياه، يظهرها بشكل واضح (يفضل استخدام CSS بدلاً منه)",
                values: [
                    { value: "1", description: "يظهر حدوداً رفيعة" },
                    { value: "2", description: "يظهر حدوداً متوسطة" },
                    { value: "0", description: "بدون حدود (افتراضي)" }
                ],
                freeInput: true
            },
            {
                name: "summary",
                description: "يضيف وصفاً نصياً للجدول للمكفوفين، يساعد في فهم محتوى الجدول دون رؤيته",
                values: [
                    { value: "جدول يوضح المبيعات الشهرية", description: "وصف الجدول" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "يحدد عرض الجدول بالبكسل أو النسبة المئوية، يتحكم في حجم الجدول المعروض",
                values: [
                    { value: "100%", description: "عرض كامل للصفحة" },
                    { value: "800", description: "عرض 800 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "cellpadding",
                description: "يحدد المسافة الداخلية بين حدود الخلية ومحتواها بالبكسل (يفضل استخدام CSS بدلاً منه)",
                values: [
                    { value: "5", description: "مسافة داخلية صغيرة" },
                    { value: "10", description: "مسافة داخلية متوسطة" }
                ],
                freeInput: true
            },
            {
                name: "cellspacing",
                description: "يحدد المسافة بين الخلايا المتجاورة بالبكسل (يفضل استخدام CSS بدلاً منه)",
                values: [
                    { value: "0", description: "بدون مسافة بين الخلايا" },
                    { value: "5", description: "مسافة صغيرة بين الخلايا" }
                ],
                freeInput: true
            },
            {
                name: "align",
                description: "خاصية قديمة كانت تحدد محاذاة الجدول كاملاً بالنسبة للنص المحيط به، استُبدلت بخاصية float أو margin في CSS",
                values: [
                    { value: "left", description: "يحاذي الجدول لليسار ويلتف النص حوله من اليمين" },
                    { value: "center", description: "يوسط الجدول في الصفحة" },
                    { value: "right", description: "يحاذي الجدول لليمين ويلتف النص حوله من اليسار" }
                ]
            },
            {
                name: "bgcolor",
                description: "خاصية قديمة كانت تحدد لون خلفية الجدول كاملاً، استُبدلت بخاصية background-color في CSS",
                values: [
                    { value: "#f0f0f0", description: "لون رمادي فاتح جداً" },
                    { value: "yellow", description: "لون أصفر" }
                ],
                freeInput: true
            },
            {
                name: "frame",
                description: "خاصية قديمة كانت تحدد أي جوانب الإطار الخارجي للجدول تظهر، استُبدلت بخاصية border في CSS",
                values: [
                    { value: "box", description: "يظهر الإطار من جميع الجهات" },
                    { value: "above", description: "يظهر الإطار من الأعلى فقط" },
                    { value: "below", description: "يظهر الإطار من الأسفل فقط" },
                    { value: "hsides", description: "يظهر الإطار من الأعلى والأسفل" },
                    { value: "vsides", description: "يظهر الإطار من اليمين واليسار" },
                    { value: "void", description: "لا يظهر أي إطار خارجي" }
                ]
            },
            {
                name: "rules",
                description: "خاصية قديمة كانت تحدد أي الخطوط الداخلية بين الخلايا تظهر، استُبدلت بخاصية border على th/td في CSS",
                values: [
                    { value: "rows", description: "يظهر خطوطاً أفقية بين الصفوف فقط" },
                    { value: "cols", description: "يظهر خطوطاً عمودية بين الأعمدة فقط" },
                    { value: "all", description: "يظهر خطوطاً بين جميع الصفوف والأعمدة" },
                    { value: "none", description: "لا يظهر أي خطوط داخلية" }
                ]
            },
            {
                name: "bordercolor",
                description: "خاصية قديمة غير معيارية (مدعومة جزئياً) كانت تحدد لون حدود الجدول، استُبدلت بخاصية border-color في CSS",
                values: [
                    { value: "#999999", description: "لون رمادي متوسط" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "خاصية قديمة كانت تحدد ارتفاع الجدول بالبكسل أو النسبة المئوية، استُبدلت بخاصية height في CSS",
                values: [
                    { value: "400", description: "ارتفاع 400 بكسل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- caption --------
    {
        tag: "caption",
        description: "يضيف عنواناً وصفياً للجدول يظهر في أعلاه، يوضح موضوع الجدول ومحتواه للقارئ",
        attributes: [
            {
                name: "align",
                description: "خاصية قديمة كانت تحدد مكان ظهور العنوان بالنسبة للجدول، استُبدلت بخاصية caption-side في CSS",
                values: [
                    { value: "top", description: "يظهر العنوان أعلى الجدول (الافتراضي)" },
                    { value: "bottom", description: "يظهر العنوان أسفل الجدول" },
                    { value: "left", description: "يظهر العنوان على يسار الجدول" },
                    { value: "right", description: "يظهر العنوان على يمين الجدول" }
                ]
            }
        ]
    },

    // -------- thead --------
    {
        tag: "thead",
        description: "يجمع صفوف رأس الجدول في مجموعة واحدة، يحدد عناوين الأعمدة التي تظهر في أعلى الجدول",
        attributes: [
            {
                name: "align",
                description: "خاصية قديمة كانت تحدد محاذاة النص أفقياً داخل كل خلايا هذه المجموعة، استُبدلت بخاصية text-align في CSS",
                values: [
                    { value: "left", description: "محاذاة لليسار" },
                    { value: "center", description: "محاذاة للوسط" },
                    { value: "right", description: "محاذاة لليمين" }
                ]
            },
            {
                name: "valign",
                description: "خاصية قديمة كانت تحدد محاذاة المحتوى عمودياً داخل الخلايا، استُبدلت بخاصية vertical-align في CSS",
                values: [
                    { value: "top", description: "محاذاة لأعلى الخلية" },
                    { value: "middle", description: "محاذاة لمنتصف الخلية" },
                    { value: "bottom", description: "محاذاة لأسفل الخلية" }
                ]
            },
            {
                name: "bgcolor",
                description: "خاصية قديمة كانت تحدد لون خلفية جميع خلايا هذه المجموعة، استُبدلت بخاصية background-color في CSS",
                values: [
                    { value: "#eeeeee", description: "لون رمادي فاتح جداً" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- tbody --------
    {
        tag: "tbody",
        description: "يجمع صفوف البيانات الرئيسية للجدول، يحتوي على المحتوى الفعلي للبيانات المعروضة",
        attributes: [
            {
                name: "align",
                description: "خاصية قديمة كانت تحدد محاذاة النص أفقياً داخل كل خلايا هذه المجموعة، استُبدلت بخاصية text-align في CSS",
                values: [
                    { value: "left", description: "محاذاة لليسار" },
                    { value: "center", description: "محاذاة للوسط" },
                    { value: "right", description: "محاذاة لليمين" }
                ]
            },
            {
                name: "valign",
                description: "خاصية قديمة كانت تحدد محاذاة المحتوى عمودياً داخل الخلايا، استُبدلت بخاصية vertical-align في CSS",
                values: [
                    { value: "top", description: "محاذاة لأعلى الخلية" },
                    { value: "middle", description: "محاذاة لمنتصف الخلية" },
                    { value: "bottom", description: "محاذاة لأسفل الخلية" }
                ]
            },
            {
                name: "bgcolor",
                description: "خاصية قديمة كانت تحدد لون خلفية جميع خلايا هذه المجموعة، استُبدلت بخاصية background-color في CSS",
                values: [
                    { value: "#ffffff", description: "لون أبيض" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- tfoot --------
    {
        tag: "tfoot",
        description: "يجمع صفوف الملخص في نهاية الجدول، يعرض إجماليات أو نتائج حسابية للبيانات",
        attributes: [
            {
                name: "align",
                description: "خاصية قديمة كانت تحدد محاذاة النص أفقياً داخل كل خلايا هذه المجموعة، استُبدلت بخاصية text-align في CSS",
                values: [
                    { value: "left", description: "محاذاة لليسار" },
                    { value: "center", description: "محاذاة للوسط" },
                    { value: "right", description: "محاذاة لليمين" }
                ]
            },
            {
                name: "valign",
                description: "خاصية قديمة كانت تحدد محاذاة المحتوى عمودياً داخل الخلايا، استُبدلت بخاصية vertical-align في CSS",
                values: [
                    { value: "top", description: "محاذاة لأعلى الخلية" },
                    { value: "middle", description: "محاذاة لمنتصف الخلية" },
                    { value: "bottom", description: "محاذاة لأسفل الخلية" }
                ]
            },
            {
                name: "bgcolor",
                description: "خاصية قديمة كانت تحدد لون خلفية جميع خلايا هذه المجموعة، استُبدلت بخاصية background-color في CSS",
                values: [
                    { value: "#dddddd", description: "لون رمادي فاتح" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- tr --------
    {
        tag: "tr",
        description: "يمثل صفاً واحداً من الخلايا داخل الجدول، يحتوي على بيانات صف واحد من البيانات",
        attributes: [
            {
                name: "align",
                description: "خاصية قديمة كانت تحدد محاذاة النص أفقياً داخل خلايا هذا الصف، استُبدلت بخاصية text-align في CSS",
                values: [
                    { value: "left", description: "محاذاة لليسار" },
                    { value: "center", description: "محاذاة للوسط" },
                    { value: "right", description: "محاذاة لليمين" }
                ]
            },
            {
                name: "valign",
                description: "خاصية قديمة كانت تحدد محاذاة المحتوى عمودياً داخل خلايا هذا الصف، استُبدلت بخاصية vertical-align في CSS",
                values: [
                    { value: "top", description: "محاذاة لأعلى الخلية" },
                    { value: "middle", description: "محاذاة لمنتصف الخلية" },
                    { value: "bottom", description: "محاذاة لأسفل الخلية" }
                ]
            },
            {
                name: "bgcolor",
                description: "خاصية قديمة كانت تحدد لون خلفية هذا الصف بالكامل، استُبدلت بخاصية background-color في CSS",
                values: [
                    { value: "#f9f9f9", description: "لون رمادي فاتح جداً، يستخدم عادة لتلوين الصفوف الزوجية أو الفردية" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- th --------
    {
        tag: "th",
        description: "يمثل خلية عنوان لعمود أو صف في الجدول، يظهر بخط عريض ومتمركز لتمييزه عن بيانات الجدول",
        attributes: [
            {
                name: "scope",
                description: "يحدد نطاق خلية العنوان، يوضح ما إذا كانت عنواناً لعمود أو صف أو مجموعة، يساعد المكفوفين",
                values: [
                    { value: "col", description: "عنوان لعمود كامل" },
                    { value: "row", description: "عنوان لصف كامل" },
                    { value: "colgroup", description: "عنوان لمجموعة أعمدة" },
                    { value: "rowgroup", description: "عنوان لمجموعة صفوف" }
                ]
            },
            {
                name: "colspan",
                description: "يوسع الخلية لتغطي عدداً من الأعمدة، يدمج خلايا عدة أعمدة في خلية واحدة",
                values: [
                    { value: "2", description: "يمتد على عمودين" },
                    { value: "3", description: "يمتد على 3 أعمدة" }
                ],
                freeInput: true
            },
            {
                name: "rowspan",
                description: "يوسع الخلية لتغطي عدداً من الصفوف، يدمج خلايا عدة صفوف في خلية واحدة",
                values: [
                    { value: "2", description: "يمتد على صفين" },
                    { value: "3", description: "يمتد على 3 صفوف" }
                ],
                freeInput: true
            },
            {
                name: "abbr",
                description: "يضيف نسخة مختصرة من نص العنوان الطويل، تُستخدمها قارئات الشاشة بدل النص الكامل عند تكرار ذكر العنوان",
                values: [
                    { value: "الإيرادات", description: "نسخة مختصرة لعنوان طويل مثل 'إجمالي الإيرادات الشهرية بالدولار'" }
                ],
                freeInput: true
            },
            {
                name: "headers",
                description: "يربط خلية العنوان بعناوين أخرى تعلوها في الجداول المعقدة متعددة المستويات، يوضح التسلسل الهرمي للمكفوفين",
                values: [
                    { value: "id1 id2", description: "معرفات العناوين الأعلى في التسلسل" }
                ],
                freeInput: true
            },
            {
                name: "align",
                description: "خاصية قديمة كانت تحدد محاذاة النص أفقياً داخل الخلية، استُبدلت بخاصية text-align في CSS",
                values: [
                    { value: "left", description: "محاذاة لليسار" },
                    { value: "center", description: "محاذاة للوسط (الافتراضي لخلايا العنوان)" },
                    { value: "right", description: "محاذاة لليمين" }
                ]
            },
            {
                name: "valign",
                description: "خاصية قديمة كانت تحدد محاذاة المحتوى عمودياً داخل الخلية، استُبدلت بخاصية vertical-align في CSS",
                values: [
                    { value: "top", description: "محاذاة لأعلى الخلية" },
                    { value: "middle", description: "محاذاة لمنتصف الخلية" },
                    { value: "bottom", description: "محاذاة لأسفل الخلية" }
                ]
            },
            {
                name: "bgcolor",
                description: "خاصية قديمة كانت تحدد لون خلفية الخلية، استُبدلت بخاصية background-color في CSS",
                values: [
                    { value: "#cccccc", description: "لون رمادي" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "خاصية قديمة كانت تحدد عرض الخلية بالبكسل أو النسبة المئوية، استُبدلت بخاصية width في CSS",
                values: [
                    { value: "150", description: "عرض 150 بكسل" },
                    { value: "20%", description: "عرض 20% من الجدول" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "خاصية قديمة كانت تحدد ارتفاع الخلية بالبكسل، استُبدلت بخاصية height في CSS",
                values: [
                    { value: "50", description: "ارتفاع 50 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "nowrap",
                description: "خاصية قديمة كانت تمنع التفاف النص داخل الخلية على عدة أسطر، استُبدلت بخاصية white-space:nowrap في CSS",
                values: [
                    { value: "", description: "يمنع التفاف النص (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            }
        ]
    },

    // -------- td --------
    {
        tag: "td",
        description: "يمثل خلية بيانات واحدة داخل صف الجدول، يحمل القيمة الفعلية للبيانات المعروضة",
        attributes: [
            {
                name: "colspan",
                description: "يوسع الخلية لتغطي عدداً من الأعمدة، يدمج خلايا عدة أعمدة في خلية واحدة",
                values: [
                    { value: "2", description: "يمتد على عمودين" },
                    { value: "3", description: "يمتد على 3 أعمدة" }
                ],
                freeInput: true
            },
            {
                name: "rowspan",
                description: "يوسع الخلية لتغطي عدداً من الصفوف، يدمج خلايا عدة صفوف في خلية واحدة",
                values: [
                    { value: "2", description: "يمتد على صفين" },
                    { value: "3", description: "يمتد على 3 صفوف" }
                ],
                freeInput: true
            },
            {
                name: "headers",
                description: "يربط خلية البيانات برأس الجدول المناسب لها، يساعد المكفوفين في فهم العلاقة",
                values: [
                    { value: "id1 id2", description: "معرفات رؤوس الأعمدة" }
                ],
                freeInput: true
            },
            {
                name: "align",
                description: "خاصية قديمة كانت تحدد محاذاة النص أفقياً داخل الخلية، استُبدلت بخاصية text-align في CSS",
                values: [
                    { value: "left", description: "محاذاة لليسار (الافتراضي لخلايا البيانات)" },
                    { value: "center", description: "محاذاة للوسط" },
                    { value: "right", description: "محاذاة لليمين" }
                ]
            },
            {
                name: "valign",
                description: "خاصية قديمة كانت تحدد محاذاة المحتوى عمودياً داخل الخلية، استُبدلت بخاصية vertical-align في CSS",
                values: [
                    { value: "top", description: "محاذاة لأعلى الخلية" },
                    { value: "middle", description: "محاذاة لمنتصف الخلية" },
                    { value: "bottom", description: "محاذاة لأسفل الخلية" }
                ]
            },
            {
                name: "bgcolor",
                description: "خاصية قديمة كانت تحدد لون خلفية الخلية، استُبدلت بخاصية background-color في CSS",
                values: [
                    { value: "#ffff99", description: "لون أصفر فاتح، يستخدم غالباً لتمييز خلية معينة" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "خاصية قديمة كانت تحدد عرض الخلية بالبكسل أو النسبة المئوية، استُبدلت بخاصية width في CSS",
                values: [
                    { value: "150", description: "عرض 150 بكسل" },
                    { value: "20%", description: "عرض 20% من الجدول" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "خاصية قديمة كانت تحدد ارتفاع الخلية بالبكسل، استُبدلت بخاصية height في CSS",
                values: [
                    { value: "50", description: "ارتفاع 50 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "nowrap",
                description: "خاصية قديمة كانت تمنع التفاف النص داخل الخلية على عدة أسطر، استُبدلت بخاصية white-space:nowrap في CSS",
                values: [
                    { value: "", description: "يمنع التفاف النص (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            }
        ]
    },

    // -------- colgroup --------
    {
        tag: "colgroup",
        description: "يجمع مجموعة من الأعمدة لتطبيق تنسيق مشترك عليها، يحدد خصائص مجموعة أعمدة كاملة",
        attributes: [
            {
                name: "span",
                description: "يحدد عدد الأعمدة التي تشملها المجموعة، يطبق التنسيق على عدة أعمدة دفعة واحدة",
                values: [
                    { value: "2", description: "مجموعة من عمودين" },
                    { value: "3", description: "مجموعة من 3 أعمدة" }
                ],
                freeInput: true
            },
            {
                name: "align",
                description: "خاصية قديمة كانت تحدد محاذاة النص أفقياً في كل خلايا أعمدة هذه المجموعة، استُبدلت بخاصية text-align في CSS",
                values: [
                    { value: "left", description: "محاذاة لليسار" },
                    { value: "center", description: "محاذاة للوسط" },
                    { value: "right", description: "محاذاة لليمين" }
                ]
            },
            {
                name: "valign",
                description: "خاصية قديمة كانت تحدد محاذاة المحتوى عمودياً في كل خلايا أعمدة هذه المجموعة، استُبدلت بخاصية vertical-align في CSS",
                values: [
                    { value: "top", description: "محاذاة لأعلى الخلية" },
                    { value: "middle", description: "محاذاة لمنتصف الخلية" },
                    { value: "bottom", description: "محاذاة لأسفل الخلية" }
                ]
            },
            {
                name: "width",
                description: "خاصية قديمة كانت تحدد عرضاً موحداً لكل أعمدة هذه المجموعة، استُبدلت بتحديد width لكل عنصر col في CSS",
                values: [
                    { value: "100", description: "عرض 100 بكسل لكل عمود في المجموعة" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- col --------
    {
        tag: "col",
        description: "يحدد خصائص تنسيق لعمود واحد أو أكثر ضمن colgroup، يطبق أنماطاً على عمود محدد",
        attributes: [
            {
                name: "span",
                description: "يحدد عدد الأعمدة التي يشملها هذا العنصر، يطبق التنسيق على عدة أعمدة دفعة واحدة",
                values: [
                    { value: "2", description: "يشمل عمودين" },
                    { value: "3", description: "يشمل 3 أعمدة" }
                ],
                freeInput: true
            },
            {
                name: "align",
                description: "خاصية قديمة كانت تحدد محاذاة النص أفقياً في خلايا هذا العمود، استُبدلت بخاصية text-align في CSS",
                values: [
                    { value: "left", description: "محاذاة لليسار" },
                    { value: "center", description: "محاذاة للوسط" },
                    { value: "right", description: "محاذاة لليمين" }
                ]
            },
            {
                name: "valign",
                description: "خاصية قديمة كانت تحدد محاذاة المحتوى عمودياً في خلايا هذا العمود، استُبدلت بخاصية vertical-align في CSS",
                values: [
                    { value: "top", description: "محاذاة لأعلى الخلية" },
                    { value: "middle", description: "محاذاة لمنتصف الخلية" },
                    { value: "bottom", description: "محاذاة لأسفل الخلية" }
                ]
            },
            {
                name: "width",
                description: "خاصية قديمة كانت تحدد عرض هذا العمود بالبكسل أو النسبة المئوية، استُبدلت بخاصية width في CSS",
                values: [
                    { value: "120", description: "عرض 120 بكسل لهذا العمود" },
                    { value: "25%", description: "عرض 25% من الجدول لهذا العمود" }
                ],
                freeInput: true
            },
            {
                name: "bgcolor",
                description: "خاصية قديمة غير معيارية كانت تحدد لون خلفية هذا العمود، استُبدلت بخاصية background-color في CSS",
                values: [
                    { value: "#f5f5f5", description: "لون رمادي فاتح جداً" }
                ],
                freeInput: true
            }
        ]
    }
];

// تصدير البيانات
if (typeof window !== 'undefined') {
    window.tablesData = tablesData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = tablesData;
}