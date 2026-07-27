// ============================================================
// text-fonts.js
// خصائص النصوص والخطوط (Text & Fonts) في CSS
// تتحكم في شكل النصوص، نوع الخط، حجمه، لونه، محاذاته، وزخرفته
// ============================================================

const textFontsData = [
    {
        tag: "font",
        description: "يحدد خصائص الخط بشكل مختصر، يشمل الحجم، النمط، الوزن، العائلة",
        properties: [
            {
                name: "font-family",
                description: "يحدد نوع الخط المستخدم في النص، يمكن تحديد عدة خطوط احتياطية",
                values: [
                    { value: "Arial, sans-serif", description: "خط Arial أولاً، ثم أي خط sans-serif" },
                    { value: "'Times New Roman', serif", description: "خط Times New Roman أولاً، ثم أي خط serif" },
                    { value: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", description: "قائمة خطوط احتياطية متعددة" },
                    { value: "serif", description: "أي خط من عائلة serif (ذات زوائد)" },
                    { value: "sans-serif", description: "أي خط من عائلة sans-serif (بدون زوائد)" },
                    { value: "monospace", description: "أي خط من عائلة monospace (جميع الحروف بنفس العرض)" },
                    { value: "cursive", description: "أي خط من عائلة cursive (يشبه الكتابة اليدوية)" },
                    { value: "fantasy", description: "أي خط من عائلة fantasy (خطوط زخرفية)" }
                ],
                freeInput: true
            },
            {
                name: "font-size",
                description: "يحدد حجم الخط في النص",
                values: [
                    { value: "16px", description: "حجم 16 بكسل (الحجم الافتراضي في معظم المتصفحات)" },
                    { value: "1rem", description: "حجم يساوي حجم الخط الأساسي للصفحة (عادة 16px)" },
                    { value: "1.5em", description: "حجم أكبر بمقدار 1.5 مرة من حجم الخط الأب" },
                    { value: "80%", description: "80% من حجم الخط الأب" },
                    { value: "medium", description: "حجم متوسط (افتراضي)" },
                    { value: "small", description: "حجم صغير" },
                    { value: "large", description: "حجم كبير" },
                    { value: "x-small", description: "صغير جداً" },
                    { value: "xx-small", description: "صغير جداً جداً" },
                    { value: "x-large", description: "كبير جداً" },
                    { value: "xx-large", description: "كبير جداً جداً" },
                    { value: "larger", description: "أكبر من حجم الأب" },
                    { value: "smaller", description: "أصغر من حجم الأب" },
                    { value: "clamp(12px, 2vw, 24px)", description: "حجم بين 12 و24 بكسل، يتغير مع عرض الشاشة" }
                ],
                freeInput: true
            },
            {
                name: "font-weight",
                description: "يحدد سمك الخط (درجة الاسوداد) من رفيع إلى سميك جداً",
                values: [
                    { value: "normal", description: "وزن عادي (400)" },
                    { value: "bold", description: "وزن سميك (700)" },
                    { value: "lighter", description: "أخف من وزن الأب" },
                    { value: "bolder", description: "أثقل من وزن الأب" },
                    { value: "100", description: "رفيع جداً (Thin)" },
                    { value: "200", description: "رفيع (Extra Light)" },
                    { value: "300", description: "خفيف (Light)" },
                    { value: "400", description: "عادي (Normal)" },
                    { value: "500", description: "متوسط (Medium)" },
                    { value: "600", description: "شبه سميك (Semi Bold)" },
                    { value: "700", description: "سميك (Bold)" },
                    { value: "800", description: "سميك جداً (Extra Bold)" },
                    { value: "900", description: "أسود (Black)" }
                ]
            },
            {
                name: "font-style",
                description: "يحدد نمط الخط (مائل أو عادي)",
                values: [
                    { value: "normal", description: "خط عادي (غير مائل)" },
                    { value: "italic", description: "خط مائل (Italic)" },
                    { value: "oblique", description: "خط مائل بشكل مائل (Oblique) بزاوية أقل من italic" },
                    { value: "oblique 15deg", description: "خط مائل بزاوية 15 درجة" }
                ]
            },
            {
                name: "font-variant",
                description: "يتحكم في استخدام الأحرف الكبيرة الصغيرة (Small Caps) وغيرها من المتغيرات",
                values: [
                    { value: "normal", description: "طبيعي (افتراضي)" },
                    { value: "small-caps", description: "يحول النص إلى أحرف كبيرة صغيرة الحجم" },
                    { value: "all-small-caps", description: "جميع الأحرف كبيرة صغيرة الحجم" },
                    { value: "petite-caps", description: "أحرف كبيرة صغيرة جداً" },
                    { value: "unicase", description: "مزيج من الأحرف الكبيرة والصغيرة" },
                    { value: "titling-caps", description: "أحرف كبيرة مناسبة للعناوين" }
                ]
            },
            {
                name: "font-stretch",
                description: "يحدد مدى انبساط أو انضغاط الخط، يجعله أعرض أو أضيق",
                values: [
                    { value: "normal", description: "عرض طبيعي (افتراضي)" },
                    { value: "ultra-condensed", description: "مضغوط جداً" },
                    { value: "extra-condensed", description: "مضغوط إضافي" },
                    { value: "condensed", description: "مضغوط" },
                    { value: "semi-condensed", description: "مضغوط قليلاً" },
                    { value: "semi-expanded", description: "منبسط قليلاً" },
                    { value: "expanded", description: "منبسط" },
                    { value: "extra-expanded", description: "منبسط إضافي" },
                    { value: "ultra-expanded", description: "منبسط جداً" }
                ]
            },
            {
                name: "font-size-adjust",
                description: "يضبط حجم الخط بحيث تحافظ الأحرف الصغيرة على نفس الحجم النسبي عند تغيير الخطوط",
                values: [
                    { value: "none", description: "بدون ضبط (افتراضي)" },
                    { value: "0.5", description: "نسبة ضبط 0.5" },
                    { value: "0.58", description: "نسبة ضبط مثالية لخط Arial" },
                    { value: "0.48", description: "نسبة ضبط مثالية لخط Times New Roman" }
                ],
                freeInput: true
            },
            {
                name: "font-kerning",
                description: "يتحكم في تباعد الأحرف (Kerning) لتحسين قابلية القراءة",
                values: [
                    { value: "auto", description: "يترك المتصفح يقرر (افتراضي)" },
                    { value: "normal", description: "يفعل تباعد الأحرف" },
                    { value: "none", description: "يعطل تباعد الأحرف" }
                ]
            },
            {
                name: "font-synthesis",
                description: "يحدد ما إذا كان المتصفح يمكنه تركيب خطوط بديلة (مائل أو سميك) إذا لم تكن موجودة",
                values: [
                    { value: "none", description: "لا يركب خطوطاً بديلة" },
                    { value: "weight", description: "يسمح بتركيب وزن بديل" },
                    { value: "style", description: "يسمح بتركيب نمط بديل (مائل)" },
                    { value: "small-caps", description: "يسمح بتركيب أحرف كبيرة صغيرة" },
                    { value: "weight style", description: "يسمح بتركيب وزن ونمط معاً" }
                ]
            },
            {
                name: "font-variant-ligatures",
                description: "يتحكم في ربط الحروف في النصوص العربية والإنجليزية (Ligatures)",
                values: [
                    { value: "normal", description: "ربط عادي (افتراضي)" },
                    { value: "none", description: "لا يربط الحروف" },
                    { value: "common-ligatures", description: "يربط الحروف الشائعة" },
                    { value: "discretionary-ligatures", description: "يربط الحروف التجميلية" },
                    { value: "historical-ligatures", description: "يربط الحروف التاريخية" },
                    { value: "contextual", description: "يربط حسب السياق" }
                ]
            },
            {
                name: "font-variant-numeric",
                description: "يتحكم في شكل الأرقام (أرقام تقليدية أو ذات ارتفاع متساوٍ)",
                values: [
                    { value: "normal", description: "أرقام عادية" },
                    { value: "lining-nums", description: "أرقام ذات ارتفاع متساوٍ (كلها بنفس الارتفاع)" },
                    { value: "oldstyle-nums", description: "أرقام تقليدية (بعضها ينزل تحت السطر)" },
                    { value: "proportional-nums", description: "أرقام ذات عرض متناسب" },
                    { value: "tabular-nums", description: "أرقام ذات عرض ثابت (مناسبة للجداول)" },
                    { value: "diagonal-fractions", description: "كسور مائلة (½)" },
                    { value: "stacked-fractions", description: "كسور متراصة" }
                ]
            },
            {
                name: "font-variant-position",
                description: "يتحكم في موقع النص كمرتفع أو منخفض (Superscript/Subscript)",
                values: [
                    { value: "normal", description: "موقع طبيعي" },
                    { value: "super", description: "مرتفع (أعلى من السطر)" },
                    { value: "sub", description: "منخفض (أسفل السطر)" }
                ]
            },
            {
                name: "font-variant-alternates",
                description: "يسمح باستخدام أشكال بديلة من الحروف (مثل الحروف المزخرفة)",
                values: [
                    { value: "normal", description: "أشكال عادية" },
                    { value: "historical-forms", description: "أشكال تاريخية" },
                    { value: "stylistic(2)", description: "أسلوب معين رقم 2" }
                ],
                freeInput: true
            }
        ]
    },
    {
        tag: "text",
        description: "خصائص تنسيق النصوص (المحاذاة، التزيين، الظل، التباعد، إلخ)",
        properties: [
            {
                name: "color",
                description: "يحدد لون النص",
                values: [
                    { value: "black", description: "أسود (افتراضي)" },
                    { value: "white", description: "أبيض" },
                    { value: "#333333", description: "رمادي غامق" },
                    { value: "rgb(255, 0, 0)", description: "أحمر" },
                    { value: "hsl(0, 100%, 50%)", description: "أحمر" },
                    { value: "currentColor", description: "لون العنصر الأب" },
                    { value: "transparent", description: "شفاف" }
                ],
                freeInput: true
            },
            {
                name: "line-height",
                description: "يحدد المسافة العمودية بين سطور النص (ارتفاع السطر)",
                values: [
                    { value: "normal", description: "ارتفاع طبيعي (عادة 1.2)" },
                    { value: "1.5", description: "ارتفاع 1.5 مرة من حجم الخط" },
                    { value: "24px", description: "ارتفاع ثابت 24 بكسل" },
                    { value: "200%", description: "ارتفاع ضعف حجم الخط" }
                ],
                freeInput: true
            },
            {
                name: "letter-spacing",
                description: "يحدد المسافة بين الأحرف (تباعد الحروف)",
                values: [
                    { value: "normal", description: "تباعد طبيعي (افتراضي)" },
                    { value: "2px", description: "زيادة التباعد بمقدار 2 بكسل" },
                    { value: "-1px", description: "تقريب الحروف بمقدار 1 بكسل (قيمة سالبة)" },
                    { value: "0.1em", description: "زيادة التباعد بنسبة 10% من حجم الخط" }
                ],
                freeInput: true
            },
            {
                name: "word-spacing",
                description: "يحدد المسافة بين الكلمات في النص",
                values: [
                    { value: "normal", description: "تباعد طبيعي (افتراضي)" },
                    { value: "5px", description: "زيادة التباعد بين الكلمات بمقدار 5 بكسل" },
                    { value: "-2px", description: "تقريب الكلمات بمقدار 2 بكسل" },
                    { value: "0.2em", description: "زيادة التباعد بنسبة 20% من حجم الخط" }
                ],
                freeInput: true
            },
            {
                name: "text-align",
                description: "يحدد محاذاة النص داخل العنصر (يسار، يمين، وسط، أو ضبط)",
                values: [
                    { value: "left", description: "محاذاة إلى اليسار (افتراضي في اللغات الأفقية)" },
                    { value: "right", description: "محاذاة إلى اليمين" },
                    { value: "center", description: "محاذاة إلى المنتصف" },
                    { value: "justify", description: "ضبط النص بحيث يملأ العرض بالكامل" },
                    { value: "start", description: "محاذاة إلى بداية اتجاه النص (يسار في العربية)" },
                    { value: "end", description: "محاذاة إلى نهاية اتجاه النص (يمين في العربية)" },
                    { value: "justify-all", description: "ضبط النص بما في ذلك السطر الأخير" }
                ]
            },
            {
                name: "text-align-last",
                description: "يحدد محاذاة السطر الأخير في النص المضبوط (justify)",
                values: [
                    { value: "auto", description: "يتبع text-align (افتراضي)" },
                    { value: "left", description: "محاذاة إلى اليسار" },
                    { value: "right", description: "محاذاة إلى اليمين" },
                    { value: "center", description: "محاذاة إلى المنتصف" },
                    { value: "justify", description: "ضبط السطر الأخير أيضاً" },
                    { value: "start", description: "محاذاة إلى بداية الاتجاه" },
                    { value: "end", description: "محاذاة إلى نهاية الاتجاه" }
                ]
            },
            {
                name: "text-decoration",
                description: "يضيف زخرفة للنص مثل خط تحته أو فوقه أو خط وسطه (اختصار)",
                values: [
                    { value: "none", description: "بدون زخرفة (افتراضي)" },
                    { value: "underline", description: "خط تحت النص" },
                    { value: "overline", description: "خط فوق النص" },
                    { value: "line-through", description: "خط في وسط النص (يتوسطه)" },
                    { value: "underline overline", description: "خط تحت وفوق النص معاً" },
                    { value: "underline wavy red", description: "خط أحمر مموج تحت النص" },
                    { value: "underline dotted blue", description: "خط أزرق منقط تحت النص" }
                ],
                freeInput: true
            },
            {
                name: "text-decoration-line",
                description: "يحدد نوع خط الزخرفة (تحت، فوق، وسط، أو إلغاء)",
                values: [
                    { value: "none", description: "بدون خط" },
                    { value: "underline", description: "خط تحت النص" },
                    { value: "overline", description: "خط فوق النص" },
                    { value: "line-through", description: "خط في وسط النص" },
                    { value: "blink", description: "نص وامض (غير مستحسن)" }
                ]
            },
            {
                name: "text-decoration-style",
                description: "يحدد نمط خط الزخرفة (صلب، متقطع، منقط، مموج)",
                values: [
                    { value: "solid", description: "خط صلب (افتراضي)" },
                    { value: "double", description: "خط مزدوج" },
                    { value: "dotted", description: "خط منقط" },
                    { value: "dashed", description: "خط متقطع" },
                    { value: "wavy", description: "خط مموج" }
                ]
            },
            {
                name: "text-decoration-color",
                description: "يحدد لون خط الزخرفة",
                values: [
                    { value: "currentColor", description: "نفس لون النص (افتراضي)" },
                    { value: "red", description: "أحمر" }
                ],
                freeInput: true
            },
            {
                name: "text-decoration-thickness",
                description: "يحدد سمك خط الزخرفة",
                values: [
                    { value: "auto", description: "يحسب المتصفح السمك تلقائياً" },
                    { value: "2px", description: "سمك 2 بكسل" },
                    { value: "0.1em", description: "سمك 10% من حجم الخط" }
                ],
                freeInput: true
            },
            {
                name: "text-underline-offset",
                description: "يحدد المسافة بين الخط تحت النص والنص نفسه",
                values: [
                    { value: "auto", description: "يحسب المتصفح المسافة تلقائياً" },
                    { value: "3px", description: "مسافة 3 بكسل" },
                    { value: "0.2em", description: "مسافة 20% من حجم الخط" }
                ],
                freeInput: true
            },
            {
                name: "text-transform",
                description: "يحول النص إلى أحرف كبيرة أو صغيرة أو العكس",
                values: [
                    { value: "none", description: "يبقي النص كما هو (افتراضي)" },
                    { value: "uppercase", description: "يحول النص إلى أحرف كبيرة (ABC)" },
                    { value: "lowercase", description: "يحول النص إلى أحرف صغيرة (abc)" },
                    { value: "capitalize", description: "يكتب الحرف الأول من كل كلمة كبيراً" },
                    { value: "full-width", description: "يحول الأحرف إلى عرض كامل (للغة الصينية واليابانية)" },
                    { value: "full-size-kana", description: "يحول أحرف الكانا اليابانية إلى حجم كامل" }
                ]
            },
            {
                name: "text-indent",
                description: "يحدد مسافة بادئة للسطر الأول من النص (مثل بداية الفقرة)",
                values: [
                    { value: "0", description: "بدون بادئة (افتراضي)" },
                    { value: "20px", description: "إزاحة السطر الأول 20 بكسل إلى اليمين" },
                    { value: "-20px", description: "إزاحة السطر الأول إلى اليسار (قيمة سالبة)" },
                    { value: "2em", description: "إزاحة السطر الأول بمقدار حرفين" }
                ],
                freeInput: true
            },
            {
                name: "text-shadow",
                description: "يضيف ظلاً خلف النص لتحسين القراءة أو للتأثيرات البصرية",
                values: [
                    { value: "none", description: "بدون ظل (افتراضي)" },
                    { value: "2px 2px 4px rgba(0,0,0,0.5)", description: "ظل أسود شفاف بإزاحة 2 بكسل وضبابية 4 بكسل" },
                    { value: "0 0 10px red", description: "ظل أحمر متوهج" },
                    { value: "2px 2px 4px rgba(0,0,0,0.5), 4px 4px 8px rgba(0,0,0,0.3)", description: "ظلال متعددة" }
                ],
                freeInput: true
            },
            {
                name: "text-overflow",
                description: "يتحكم في كيفية عرض النص الزائد عن حدود العنصر (يجب استخدامه مع overflow: hidden)",
                values: [
                    { value: "clip", description: "يقص النص الزائد (افتراضي)" },
                    { value: "ellipsis", description: "يضيف علامة ... في نهاية النص المقطوع" },
                    { value: "fade", description: "يخفي النص بتأثير تلاشي عند الحافة" }
                ]
            },
            {
                name: "white-space",
                description: "يتحكم في كيفية تعامل المتصفح مع المسافات البيضاء والأسطر الجديدة في النص",
                values: [
                    { value: "normal", description: "يضم المسافات المتعددة في مسافة واحدة ويلتف النص (افتراضي)" },
                    { value: "nowrap", description: "يمنع التفاف النص ويبقيه في سطر واحد" },
                    { value: "pre", description: "يحافظ على المسافات والأسطر الجديدة كما هي (مثل <pre>)" },
                    { value: "pre-wrap", description: "يحافظ على المسافات والأسطر الجديدة مع السماح بالتفاف" },
                    { value: "pre-line", description: "يضم المسافات المتعددة لكن يحافظ على الأسطر الجديدة" },
                    { value: "break-spaces", description: "يحافظ على المسافات ويسمح بالتفاف في أي مكان" }
                ]
            },
            {
                name: "word-break",
                description: "يحدد كيف يتم كسر الكلمات الطويلة عند نهاية السطر",
                values: [
                    { value: "normal", description: "يكسر وفق قواعد اللغة (افتراضي)" },
                    { value: "break-all", description: "يكسر الكلمة في أي حرف عند الحاجة" },
                    { value: "keep-all", description: "لا يكسر الكلمات في اللغات الشرق آسيوية" },
                    { value: "break-word", description: "يكسر الكلمة فقط إذا تجاوزت الحد (قديم، استُبدل بـ overflow-wrap)" }
                ]
            },
            {
                name: "word-wrap",
                description: "يحدد ما إذا كان يمكن كسر الكلمات الطويلة عند نهاية السطر (مرادف لـ overflow-wrap)",
                values: [
                    { value: "normal", description: "يكسر فقط في المسافات (افتراضي)" },
                    { value: "break-word", description: "يكسر الكلمة إذا كانت طويلة جداً ولا توجد مسافة" }
                ]
            },
            {
                name: "overflow-wrap",
                description: "يحدد ما إذا كان يمكن كسر الكلمات الطويلة عند نهاية السطر (النسخة الحديثة)",
                values: [
                    { value: "normal", description: "يكسر فقط في المسافات (افتراضي)" },
                    { value: "break-word", description: "يكسر الكلمة إذا كانت طويلة جداً ولا توجد مسافة" },
                    { value: "anywhere", description: "يكسر الكلمة في أي مكان لتجنب تجاوز الحد" }
                ]
            },
            {
                name: "hyphens",
                description: "يتحكم في وصل الكلمات (شق الكلمات) عند نهاية السطر في النصوص العربية والإنجليزية",
                values: [
                    { value: "none", description: "لا يشق الكلمات (افتراضي)" },
                    { value: "manual", description: "يشق فقط عند وجود علامة واصل (­)" },
                    { value: "auto", description: "يشق الكلمات تلقائياً حسب قواعد اللغة" }
                ]
            },
            {
                name: "direction",
                description: "يحدد اتجاه النص (من اليسار إلى اليمين أو العكس)",
                values: [
                    { value: "ltr", description: "من اليسار إلى اليمين (افتراضي)" },
                    { value: "rtl", description: "من اليمين إلى اليسار (للغة العربية والعبرية)" }
                ]
            },
            {
                name: "unicode-bidi",
                description: "يتحكم في كيفية عرض النصوص ثنائية الاتجاه (مثل العربية والإنجليزية معاً)",
                values: [
                    { value: "normal", description: "عرض طبيعي (افتراضي)" },
                    { value: "embed", description: "يدمج النص في سياق اتجاه جديد" },
                    { value: "bidi-override", description: "يتجاوز الاتجاه الطبيعي" },
                    { value: "isolate", description: "يعزل النص عن النصوص المحيطة" },
                    { value: "isolate-override", description: "يعزل ويتجاوز الاتجاه معاً" },
                    { value: "plaintext", description: "يحدد الاتجاه من أول حرف ذو اتجاه قوي" }
                ]
            },
            {
                name: "writing-mode",
                description: "يحدد اتجاه الكتابة (أفقي من اليسار، أفقي من اليمين، أو عمودي)",
                values: [
                    { value: "horizontal-tb", description: "أفقي من الأعلى إلى الأسفل (افتراضي)" },
                    { value: "vertical-rl", description: "عمودي من اليمين إلى اليسار" },
                    { value: "vertical-lr", description: "عمودي من اليسار إلى اليمين" },
                    { value: "sideways-rl", description: "عمودي مع دوران النص 90 درجة" },
                    { value: "sideways-lr", description: "عمودي مع دوران النص 90 درجة بالاتجاه الآخر" }
                ]
            },
            {
                name: "text-orientation",
                description: "يتحكم في اتجاه الأحرف في النصوص العمودية (مستخدم مع writing-mode)",
                values: [
                    { value: "mixed", description: "أحرف أفقية وعمودية مختلطة (افتراضي)" },
                    { value: "upright", description: "جميع الأحرف عمودية" },
                    { value: "sideways", description: "جميع الأحرف مائلة 90 درجة" }
                ]
            },
            {
                name: "tab-size",
                description: "يحدد عرض حرف التبويب (Tab) بعدد من المسافات",
                values: [
                    { value: "8", description: "عرض 8 مسافات (افتراضي في معظم المتصفحات)" },
                    { value: "4", description: "عرض 4 مسافات" },
                    { value: "2", description: "عرض مسافتين" }
                ],
                freeInput: true
            },
            {
                name: "hanging-punctuation",
                description: "يسمح لعلامات الترقيم (مثل التنصيص) بالخروج خارج هامش النص لتحسين المظهر",
                values: [
                    { value: "none", description: "بدون تعليق (افتراضي)" },
                    { value: "first", description: "تعليق علامات الترقيم في أول السطر" },
                    { value: "last", description: "تعليق علامات الترقيم في آخر السطر" },
                    { value: "allow-end", description: "يسمح بتعليق علامات الترقيم في النهاية" },
                    { value: "force-end", description: "يجبر تعليق علامات الترقيم في النهاية" }
                ]
            },
            {
                name: "text-justify",
                description: "يحدد طريقة ضبط النص (justify) عند محاذاته، يتحكم في تباعد الكلمات والأحرف",
                values: [
                    { value: "auto", description: "يختار المتصفح الطريقة المناسبة (افتراضي)" },
                    { value: "none", description: "لا يضبط النص" },
                    { value: "inter-word", description: "يضبط بتباعد الكلمات" },
                    { value: "inter-character", description: "يضبط بتباعد الأحرف (مناسب للغات الشرق آسيوية)" },
                    { value: "distribute", description: "يوزع التباعد بين الأحرف" }
                ]
            },
            {
                name: "text-wrap",
                description: "يتحكم في كيفية التفاف النص عبر عدة أسطر، مع خيارات حديثة تحسّن التوازن البصري للعناوين",
                values: [
                    { value: "wrap", description: "التفاف عادي (افتراضي)" },
                    { value: "nowrap", description: "بدون التفاف، سطر واحد فقط" },
                    { value: "balance", description: "يوازن عدد الأحرف بين الأسطر لمظهر أجمل (مناسب للعناوين القصيرة)" },
                    { value: "pretty", description: "يتجنب ترك كلمة واحدة يتيمة في آخر سطر (مناسب للفقرات)" }
                ]
            },
            {
                name: "text-emphasis",
                description: "يضيف علامة تشديد فوق أو تحت النص (شائعة في الكتابة الآسيوية، تشبه التسطير لكن بعلامات مثل نقطة أو دائرة)",
                values: [
                    { value: "none", description: "بدون تشديد (افتراضي)" },
                    { value: "filled dot", description: "نقطة مملوءة فوق كل حرف" },
                    { value: "open circle red", description: "دائرة فارغة حمراء اللون" }
                ],
                freeInput: true
            },
            {
                name: "font-display",
                description: "يحدد كيف يتصرف المتصفح أثناء تحميل خط مخصص (@font-face) قبل اكتمال تنزيله، للتحكم في وميض النص",
                values: [
                    { value: "auto", description: "سلوك المتصفح الافتراضي" },
                    { value: "swap", description: "يعرض خطاً احتياطياً فوراً ثم يستبدله بالخط المخصص عند اكتمال تحميله (الأكثر شيوعاً)" },
                    { value: "block", description: "يخفي النص لفترة قصيرة بانتظار الخط قبل عرضه" },
                    { value: "fallback", description: "فترة انتظار قصيرة ثم يستخدم الخط الاحتياطي إذا تأخر التحميل" },
                    { value: "optional", description: "يستخدم الخط المخصص فقط إذا كان محملاً بسرعة، وإلا يبقى على الاحتياطي نهائياً" }
                ]
            },
            {
                name: "font-variation-settings",
                description: "يتحكم في محاور الخطوط المتغيرة (Variable Fonts) مثل الوزن أو العرض بدقة عالية بدل الاعتماد على أوزان ثابتة محدودة",
                values: [
                    { value: "normal", description: "الإعدادات الافتراضية للخط (افتراضي)" },
                    { value: "'wght' 550", description: "ضبط محور الوزن (Weight) إلى قيمة دقيقة 550" },
                    { value: "'wght' 700, 'wdth' 80", description: "ضبط الوزن والعرض معاً" }
                ],
                freeInput: true
            },
            {
                name: "line-break",
                description: "يحدد صرامة قواعد التفاف الأسطر، مهم خصوصاً للغات مثل الصينية واليابانية والعربية",
                values: [
                    { value: "auto", description: "القواعد الافتراضية (افتراضي)" },
                    { value: "loose", description: "قواعد أقل صرامة (سطور أقصر لكن أسهل قراءة)" },
                    { value: "strict", description: "قواعد أكثر صرامة" },
                    { value: "anywhere", description: "يسمح بالكسر في أي مكان عند الحاجة" }
                ]
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.textFontsData = textFontsData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = textFontsData;
}