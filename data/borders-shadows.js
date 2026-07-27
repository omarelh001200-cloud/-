// ============================================================
// borders-shadows.js
// خصائص الحدود والظلال (Borders & Shadows) في CSS
// تتحكم في حواف العناصر، وزواياها الدائرية، والظلال الداخلية والخارجية
// ============================================================

const bordersShadowsData = [
    {
        tag: "border",
        description: "يحدد خصائص الحواف (العرض، النمط، اللون) بشكل مختصر",
        properties: [
            {
                name: "border",
                description: "الخاصية المختصرة للحواف، تجمع العرض، النمط، واللون في سطر واحد",
                values: [
                    { value: "none", description: "بدون حافة (افتراضي)" },
                    { value: "1px solid black", description: "حافة سوداء صلبة سمك 1 بكسل" },
                    { value: "2px dashed red", description: "حافة حمراء متقطعة سمك 2 بكسل" },
                    { value: "3px dotted blue", description: "حافة زرقاء منقطة سمك 3 بكسل" },
                    { value: "4px double green", description: "حافة خضراء مزدوجة سمك 4 بكسل" },
                    { value: "5px groove gray", description: "حافة رمادية بظل تجويف سمك 5 بكسل" },
                    { value: "6px ridge gold", description: "حافة ذهبية بارزة سمك 6 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "border-top",
                description: "يحدد الحافة العلوية فقط (العرض، النمط، اللون)",
                values: [
                    { value: "1px solid red", description: "حافة علوية حمراء صلبة" },
                    { value: "2px dashed blue", description: "حافة علوية زرقاء متقطعة" }
                ],
                freeInput: true
            },
            {
                name: "border-right",
                description: "يحدد الحافة اليمنى فقط",
                values: [
                    { value: "1px solid red", description: "حافة يمنى حمراء صلبة" }
                ],
                freeInput: true
            },
            {
                name: "border-bottom",
                description: "يحدد الحافة السفلية فقط",
                values: [
                    { value: "1px solid red", description: "حافة سفلية حمراء صلبة" }
                ],
                freeInput: true
            },
            {
                name: "border-left",
                description: "يحدد الحافة اليسرى فقط",
                values: [
                    { value: "1px solid red", description: "حافة يسرى حمراء صلبة" }
                ],
                freeInput: true
            },
            {
                name: "border-width",
                description: "يحدد سمك الحافة من جميع الجهات أو لكل جهة على حدة",
                values: [
                    { value: "thin", description: "سمك رفيع (عادة 1 بكسل)" },
                    { value: "medium", description: "سمك متوسط (عادة 3 بكسل)" },
                    { value: "thick", description: "سمك سميك (عادة 5 بكسل)" },
                    { value: "2px", description: "سمك 2 بكسل لجميع الجهات" },
                    { value: "2px 4px", description: "علوي/سفلي = 2px، أيمن/أيسر = 4px" },
                    { value: "2px 4px 6px", description: "علوي=2px، أيمن/أيسر=4px، سفلي=6px" },
                    { value: "2px 4px 6px 8px", description: "كل جهة بقيمة مختلفة" }
                ],
                freeInput: true
            },
            {
                name: "border-style",
                description: "يحدد نمط الحافة من جميع الجهات",
                values: [
                    { value: "none", description: "بدون حافة" },
                    { value: "solid", description: "خط صلب" },
                    { value: "dashed", description: "خط متقطع بشرطات" },
                    { value: "dotted", description: "خط منقط بنقاط" },
                    { value: "double", description: "خط مزدوج" },
                    { value: "groove", description: "خط ذو تجويف ثلاثي الأبعاد" },
                    { value: "ridge", description: "خط بارز ثلاثي الأبعاد" },
                    { value: "inset", description: "خط غائر ثلاثي الأبعاد" },
                    { value: "outset", description: "خط بارز للخارج ثلاثي الأبعاد" },
                    { value: "hidden", description: "يخفي الحافة (خاص بالجداول)" }
                ]
            },
            {
                name: "border-color",
                description: "يحدد لون الحافة من جميع الجهات",
                values: [
                    { value: "transparent", description: "لون شفاف" },
                    { value: "black", description: "أسود" },
                    { value: "#ff0000", description: "أحمر (Hex)" },
                    { value: "rgb(255, 0, 0)", description: "أحمر (RGB)" },
                    { value: "hsl(0, 100%, 50%)", description: "أحمر (HSL)" }
                ],
                freeInput: true
            },
            {
                name: "border-radius",
                description: "يجعل زوايا الحافة مستديرة، يحدد نصف قطر الانحناء",
                values: [
                    { value: "0", description: "زوايا حادة (افتراضي)" },
                    { value: "10px", description: "انحناء 10 بكسل في جميع الزوايا" },
                    { value: "10px 20px", description: "قطر علوي أيسر=10px، علوي أيمن=20px، سفلي أيمن=10px، سفلي أيسر=20px" },
                    { value: "10px 20px 30px 40px", description: "قطر كل زاوية على حدة" },
                    { value: "50%", description: "يجعل العنصر دائرياً بالكامل (إذا كان مربعاً)" },
                    { value: "10px / 20px", description: "انحناء أفقي 10px وعمودي 20px (بيضاوي)" }
                ],
                freeInput: true
            },
            {
                name: "border-top-left-radius",
                description: "يحدد انحناء الزاوية العلوية اليسرى فقط",
                values: [
                    { value: "10px", description: "انحناء 10 بكسل" },
                    { value: "10px 20px", description: "أفقي 10px، عمودي 20px" }
                ],
                freeInput: true
            },
            {
                name: "border-top-right-radius",
                description: "يحدد انحناء الزاوية العلوية اليمنى فقط",
                values: [
                    { value: "10px", description: "انحناء 10 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "border-bottom-right-radius",
                description: "يحدد انحناء الزاوية السفلية اليمنى فقط",
                values: [
                    { value: "10px", description: "انحناء 10 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "border-bottom-left-radius",
                description: "يحدد انحناء الزاوية السفلية اليسرى فقط",
                values: [
                    { value: "10px", description: "انحناء 10 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "border-image",
                description: "يستخدم صورة كحافة للعنصر بدلاً من اللون الصلب",
                values: [
                    { value: "none", description: "بدون صورة حافة (افتراضي)" },
                    { value: "url('border.png') 30 repeat", description: "صورة متكررة كحافة" },
                    { value: "url('border.png') 30 stretch", description: "صورة متمددة كحافة" },
                    { value: "linear-gradient(red, blue) 30 stretch", description: "تدرج لوني كحافة" }
                ],
                freeInput: true
            },
            {
                name: "border-image-source",
                description: "يحدد مصدر الصورة المستخدمة كحافة (جزء من خاصية border-image المختصرة)",
                values: [
                    { value: "none", description: "بدون مصدر (افتراضي)" },
                    { value: "url('border.png')", description: "صورة من ملف" },
                    { value: "linear-gradient(red, blue)", description: "تدرج لوني كمصدر" }
                ],
                freeInput: true
            },
            {
                name: "border-image-slice",
                description: "يحدد كيفية تقسيم صورة border-image إلى 9 أجزاء (زوايا، حواف، مركز)",
                values: [
                    { value: "100%", description: "تقسيم الصورة بالكامل (افتراضي 100% لكل جهة)" },
                    { value: "30", description: "تقسيم بمقدار 30 بكسل من كل جهة" },
                    { value: "30 fill", description: "مع تعبئة الجزء المركزي أيضاً" }
                ],
                freeInput: true
            },
            {
                name: "border-image-width",
                description: "يحدد عرض صورة الحافة، قد يختلف عن border-width",
                values: [
                    { value: "1", description: "نفس عرض border-width (افتراضي)" },
                    { value: "20px", description: "عرض ثابت 20 بكسل" },
                    { value: "2", description: "ضعف قيمة border-width" }
                ],
                freeInput: true
            },
            {
                name: "border-image-repeat",
                description: "يحدد كيفية تكرار أجزاء صورة الحافة على طول الحافة",
                values: [
                    { value: "stretch", description: "تمديد الصورة لتناسب الطول (افتراضي)" },
                    { value: "repeat", description: "تكرار الصورة" },
                    { value: "round", description: "تكرار مع تعديل الحجم لتناسب بدون قطع" },
                    { value: "space", description: "تكرار مع مسافات متساوية بين النسخ" }
                ]
            },
            {
                name: "border-block",
                description: "خاصية منطقية (Logical Property) تحدد الحافة في اتجاه الكتلة (أعلى وأسفل في اللغات الأفقية) بدلاً من border-top/bottom",
                values: [
                    { value: "2px solid black", description: "حافة بداية ونهاية الكتلة معاً" }
                ],
                freeInput: true
            },
            {
                name: "border-inline",
                description: "خاصية منطقية تحدد الحافة في اتجاه الخط (يمين ويسار في اللغات الأفقية) بدلاً من border-left/right، مفيدة لدعم اللغات ذات الاتجاه من اليمين لليسار مثل العربية",
                values: [
                    { value: "2px solid black", description: "حافة بداية ونهاية السطر معاً" }
                ],
                freeInput: true
            },
            {
                name: "box-shadow",
                description: "يضيف ظلاً خارجياً أو داخلياً للعنصر، يمكن تخصيص لونه وإزاحته وضبابيته",
                values: [
                    { value: "none", description: "بدون ظل (افتراضي)" },
                    { value: "2px 2px 4px rgba(0,0,0,0.3)", description: "ظل خارجي بإزاحة 2 بكسل وضبابية 4 بكسل" },
                    { value: "0 0 20px red", description: "ظل أحمر متوهج" },
                    { value: "inset 2px 2px 4px rgba(0,0,0,0.5)", description: "ظل داخلي (غائر)" },
                    { value: "2px 2px 4px rgba(0,0,0,0.3), 4px 4px 8px rgba(0,0,0,0.2)", description: "ظلال متعددة" },
                    { value: "0 0 0 5px red", description: "ظل على شكل إطار أحمر (بدون ضبابية)" }
                ],
                freeInput: true
            },
            {
                name: "outline",
                description: "يحدد مخططاً خارجياً للعنصر (يظهر خارج الحافة ولا يأخذ مساحة)",
                values: [
                    { value: "none", description: "بدون مخطط (افتراضي)" },
                    { value: "2px solid red", description: "مخطط أحمر سمك 2 بكسل صلبة" },
                    { value: "3px dashed blue", description: "مخطط أزرق متقطع" }
                ],
                freeInput: true
            },
            {
                name: "outline-width",
                description: "يحدد سمك المخطط الخارجي",
                values: [
                    { value: "thin", description: "سمك رفيع" },
                    { value: "medium", description: "سمك متوسط" },
                    { value: "thick", description: "سمك سميك" },
                    { value: "3px", description: "سمك 3 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "outline-style",
                description: "يحدد نمط المخطط الخارجي",
                values: [
                    { value: "none", description: "بدون مخطط" },
                    { value: "solid", description: "خط صلب" },
                    { value: "dashed", description: "متقطع" },
                    { value: "dotted", description: "منقط" },
                    { value: "double", description: "مزدوج" },
                    { value: "groove", description: "تجويف" },
                    { value: "ridge", description: "بارز" },
                    { value: "inset", description: "غائر" },
                    { value: "outset", description: "بارز للخارج" }
                ]
            },
            {
                name: "outline-color",
                description: "يحدد لون المخطط الخارجي",
                values: [
                    { value: "invert", description: "لون معكوس من خلفية العنصر" },
                    { value: "red", description: "أحمر" }
                ],
                freeInput: true
            },
            {
                name: "outline-offset",
                description: "يحدد المسافة بين المخطط الخارجي وحافة العنصر",
                values: [
                    { value: "0", description: "بدون فجوة (افتراضي)" },
                    { value: "5px", description: "فجوة 5 بكسل" },
                    { value: "-2px", description: "يتداخل المخطط مع الحافة" }
                ],
                freeInput: true
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.bordersShadowsData = bordersShadowsData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = bordersShadowsData;
}