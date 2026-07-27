// ============================================================
// layout.js
// خصائص التخطيط (Layout) في CSS
// تتحكم في كيفية ترتيب العناصر وتحديد مواقعها على الصفحة
// ============================================================

const layoutData = [
    {
        tag: "display",
        description: "يحدد نوع صندوق العنصر وكيفية ظهوره في التدفق الأساسي للصفحة، يغير سلوك العنصر بالكامل",
        properties: [
            {
                name: "display",
                description: "الخاصية الرئيسية التي تحدد نوع عرض العنصر",
                values: [
                    { value: "block", description: "يحتل العنصر العرض الكامل ويبدأ في سطر جديد، مثله مثل <div> و <p>" },
                    { value: "inline", description: "يأخذ حجم محتواه فقط ولا يبدأ سطراً جديداً، مثله مثل <span> و <a>" },
                    { value: "inline-block", description: "مزيج بين inline و block، يأخذ حجم المحتوى لكن يمكن تعديل عرضه وارتفاعه" },
                    { value: "flex", description: "يحول العنصر إلى حاوية مرنة (Flexbox)، تتيح ترتيب العناصر داخلها بمرونة عالية" },
                    { value: "inline-flex", description: "حاوية مرنة ولكن تتصرف كعنصر inline، لا تبدأ سطراً جديداً" },
                    { value: "grid", description: "يحول العنصر إلى شبكة (Grid)، تتيح ترتيب العناصر في صفوف وأعمدة بدقة" },
                    { value: "inline-grid", description: "شبكة ولكن تتصرف كعنصر inline، لا تبدأ سطراً جديداً" },
                    { value: "table", description: "يجعل العنصر يتصرف كجدول <table>" },
                    { value: "inline-table", description: "يتصرف كجدول ولكن كعنصر inline" },
                    { value: "table-row", description: "يتصرف كصف في الجدول <tr>" },
                    { value: "table-cell", description: "يتصرف كخلية في الجدول <td>" },
                    { value: "table-caption", description: "يتصرف كعنوان الجدول <caption>" },
                    { value: "list-item", description: "يجعل العنصر يتصرف كعنصر قائمة <li> مع ظهور علامة تعداد" },
                    { value: "none", description: "يخفي العنصر تماماً ولا يشغل أي مساحة في الصفحة، كأنه غير موجود" },
                    { value: "contents", description: "يجعل العنصر نفسه يختفي ولكن محتوياته الداخلية تظهر كأبناء للعنصر الأب مباشرة" },
                    { value: "flow-root", description: "يخلق سياقاً جديداً لتنسيق التدفق، يحوي العناصر العائمة داخله ويمنع خروجها" },
                    { value: "subgrid", description: "يسمح للعنصر بميراث شبكة العنصر الأب واستخدامها، مفيد في الشبكات المعقدة" },
                    { value: "ruby", description: "يحدد عنصراً للنصوص الحروفية (Ruby annotations) المستخدمة في اللغات الشرق آسيوية" },
                    { value: "ruby-base", description: "يحدد النص الأساسي في تعليقات Ruby" },
                    { value: "ruby-text", description: "يحدد النص التوضيحي في تعليقات Ruby" },
                    { value: "ruby-base-container", description: "حاوية للنصوص الأساسية في Ruby" },
                    { value: "ruby-text-container", description: "حاوية للنصوص التوضيحية في Ruby" }
                ]
            }
        ]
    },
    {
        tag: "position",
        description: "يحدد طريقة تحديد موقع العنصر في الصفحة، وكيفية تفاعله مع العناصر الأخرى",
        properties: [
            {
                name: "position",
                description: "الخاصية الرئيسية لتحديد طريقة التموضع",
                values: [
                    { value: "static", description: "الوضع الافتراضي، العنصر يتبع تدفق الصفحة الطبيعي ولا يتأثر بـ top/left/right/bottom" },
                    { value: "relative", description: "يحدد موقع العنصر نسبةً إلى موقعه الأصلي في التدفق، يمكن تحريكه باستخدام top/left" },
                    { value: "absolute", description: "يزيل العنصر من التدفق ويحدد موقعه نسبةً إلى أقرب عنصر أب له position غير static" },
                    { value: "fixed", description: "يثبت العنصر في مكانه نسبةً إلى نافذة المتصفح، لا يتحرك مع التمرير" },
                    { value: "sticky", description: "مزيج بين relative و fixed، يلتصق العنصر عند تمرير الصفحة إلى موضع معين" }
                ]
            },
            {
                name: "top",
                description: "يحدد المسافة بين الحافة العلوية للعنصر والحافة العلوية للعنصر الأب أو النافذة (حسب position)",
                values: [
                    { value: "0", description: "يلصق العنصر بالحافة العلوية" },
                    { value: "10px", description: "يترك مسافة 10 بكسل من الأعلى" },
                    { value: "50%", description: "يحدد موقع العنصر بنسبة 50% من ارتفاع العنصر الأب" },
                    { value: "auto", description: "يترك المتصفح يحسب الموضع تلقائياً (افتراضي)" }
                ],
                freeInput: true
            },
            {
                name: "right",
                description: "يحدد المسافة بين الحافة اليمنى للعنصر والحافة اليمنى للعنصر الأب أو النافذة (حسب position)",
                values: [
                    { value: "0", description: "يلصق العنصر بالحافة اليمنى" },
                    { value: "10px", description: "يترك مسافة 10 بكسل من اليمين" },
                    { value: "50%", description: "يحدد موقع العنصر بنسبة 50% من عرض العنصر الأب" },
                    { value: "auto", description: "يترك المتصفح يحسب الموضع تلقائياً (افتراضي)" }
                ],
                freeInput: true
            },
            {
                name: "bottom",
                description: "يحدد المسافة بين الحافة السفلية للعنصر والحافة السفلية للعنصر الأب أو النافذة (حسب position)",
                values: [
                    { value: "0", description: "يلصق العنصر بالحافة السفلية" },
                    { value: "10px", description: "يترك مسافة 10 بكسل من الأسفل" },
                    { value: "50%", description: "يحدد موقع العنصر بنسبة 50% من ارتفاع العنصر الأب" },
                    { value: "auto", description: "يترك المتصفح يحسب الموضع تلقائياً (افتراضي)" }
                ],
                freeInput: true
            },
            {
                name: "left",
                description: "يحدد المسافة بين الحافة اليسرى للعنصر والحافة اليسرى للعنصر الأب أو النافذة (حسب position)",
                values: [
                    { value: "0", description: "يلصق العنصر بالحافة اليسرى" },
                    { value: "10px", description: "يترك مسافة 10 بكسل من اليسار" },
                    { value: "50%", description: "يحدد موقع العنصر بنسبة 50% من عرض العنصر الأب" },
                    { value: "auto", description: "يترك المتصفح يحسب الموضع تلقائياً (افتراضي)" }
                ],
                freeInput: true
            },
            {
                name: "z-index",
                description: "يحدد ترتيب العنصر في المحور العمودي (الأمامي والخلفي)، القيمة الأعلى تظهر في المقدمة",
                values: [
                    { value: "0", description: "المستوى الافتراضي" },
                    { value: "1", description: "يظهر فوق العناصر ذات المستوى 0" },
                    { value: "9999", description: "يظهر في المقدمة جداً" },
                    { value: "-1", description: "يظهر خلف العناصر الأخرى" }
                ],
                freeInput: true
            },
            {
                name: "float",
                description: "يجعل العنصر يطفو إلى اليسار أو اليمين، وتلتف النصوص حوله (مستخدم في التصميمات القديمة)",
                values: [
                    { value: "none", description: "لا يطفو (افتراضي)" },
                    { value: "left", description: "يطفو العنصر إلى اليسار وتلتف النصوص حوله من اليمين" },
                    { value: "right", description: "يطفو العنصر إلى اليمين وتلتف النصوص حوله من اليسار" },
                    { value: "inline-start", description: "يطفو في بداية الاتجاه الكتابي (يسار في العربية)" },
                    { value: "inline-end", description: "يطفو في نهاية الاتجاه الكتابي (يمين في العربية)" }
                ]
            },
            {
                name: "clear",
                description: "يمنع العناصر من الالتفاف حول العناصر العائمة، يجبر العنصر على النزول تحتهم",
                values: [
                    { value: "none", description: "لا يمنع الالتفاف (افتراضي)" },
                    { value: "left", description: "يمنع الالتفاف حول العناصر العائمة إلى اليسار" },
                    { value: "right", description: "يمنع الالتفاف حول العناصر العائمة إلى اليمين" },
                    { value: "both", description: "يمنع الالتفاف حول العناصر العائمة في كلا الاتجاهين" },
                    { value: "inline-start", description: "يمنع الالتفاف حول العناصر العائمة في بداية الاتجاه" },
                    { value: "inline-end", description: "يمنع الالتفاف حول العناصر العائمة في نهاية الاتجاه" }
                ]
            },
            {
                name: "overflow",
                description: "يتحكم في كيفية عرض المحتوى الذي يتجاوز حدود العنصر (زائد عن حجمه)",
                values: [
                    { value: "visible", description: "يظهر المحتوى الزائد خارج حدود العنصر (افتراضي)" },
                    { value: "hidden", description: "يخفي المحتوى الزائد ولا يظهر" },
                    { value: "scroll", description: "يضيف أشرطة تمرير دائمة للسماح برؤية المحتوى الزائد" },
                    { value: "auto", description: "يضيف أشرطة تمرير فقط عند الحاجة إليها" },
                    { value: "clip", description: "يخفي المحتوى الزائد تماماً ولا يسمح بأي تمرير، مشابه لـ hidden لكن يمنع التمرير البرمجي" }
                ]
            },
            {
                name: "overflow-x",
                description: "يتحكم في عرض المحتوى الزائد في الاتجاه الأفقي فقط",
                values: [
                    { value: "visible", description: "يظهر المحتوى الزائد أفقياً خارج الحدود" },
                    { value: "hidden", description: "يخفي المحتوى الزائد أفقياً" },
                    { value: "scroll", description: "يضيف شريط تمرير أفقي" },
                    { value: "auto", description: "يضيف شريط تمرير أفقي عند الحاجة" },
                    { value: "clip", description: "يقص المحتوى الزائد ولا يسمح بالتمرير" }
                ]
            },
            {
                name: "overflow-y",
                description: "يتحكم في عرض المحتوى الزائد في الاتجاه الرأسي فقط",
                values: [
                    { value: "visible", description: "يظهر المحتوى الزائد عمودياً خارج الحدود" },
                    { value: "hidden", description: "يخفي المحتوى الزائد عمودياً" },
                    { value: "scroll", description: "يضيف شريط تمرير عمودي" },
                    { value: "auto", description: "يضيف شريط تمرير عمودي عند الحاجة" },
                    { value: "clip", description: "يقص المحتوى الزائد ولا يسمح بالتمرير" }
                ]
            },
            {
                name: "clip",
                description: "يقطع جزءاً من العنصر بحيث يظهر فقط منطقة مستطيلة محددة (خاصية قديمة استُبدلت بـ clip-path)",
                values: [
                    { value: "rect(0px, 100px, 100px, 0px)", description: "يحدد مستطيلاً للقطع، يظهر فقط المنطقة داخله" },
                    { value: "auto", description: "لا يقطع (افتراضي)" }
                ],
                freeInput: true
            },
            {
                name: "clip-path",
                description: "يقطع العنصر بشكل معين (دائرة، بيضاوي، مضلع) ويخفي الأجزاء خارج هذا الشكل",
                values: [
                    { value: "none", description: "لا يقطع (افتراضي)" },
                    { value: "circle(50%)", description: "يقطع العنصر على شكل دائرة نصف قطرها 50% من حجم العنصر" },
                    { value: "ellipse(50% 50%)", description: "يقطع العنصر على شكل بيضاوي" },
                    { value: "polygon(0% 0%, 100% 0%, 50% 100%)", description: "يقطع العنصر على شكل مثلث" },
                    { value: "inset(10px)", description: "يقطع العنصر من الداخل بمسافة 10 بكسل من كل حافة" },
                    { value: "url(#clipPathId)", description: "يستخدم شكل قطع محدد في SVG" }
                ],
                freeInput: true
            },
            {
                name: "visibility",
                description: "يتحكم في رؤية العنصر، يختلف عن display:none بأنه يبقي مساحة العنصر محجوزة",
                values: [
                    { value: "visible", description: "العنصر مرئي (افتراضي)" },
                    { value: "hidden", description: "يخفي العنصر لكن يحتفظ بمساحته في الصفحة" },
                    { value: "collapse", description: "خاص بالجداول، يخفي صف أو عمود ويقلص مساحته" }
                ]
            },
            {
                name: "box-sizing",
                description: "يحدد كيفية حساب عرض وارتفاع العنصر، هل يشمل الحواف والهوامش الداخلية أم لا",
                values: [
                    { value: "content-box", description: "العرض والارتفاع يشملان المحتوى فقط، الحواف والهوامش الداخلية تضاف إليهما (افتراضي)" },
                    { value: "border-box", description: "العرض والارتفاع يشملان المحتوى والحواف والهوامش الداخلية معاً، يسهل التحكم بالأبعاد" }
                ]
            },
            {
                name: "resize",
                description: "يسمح للمستخدم بتغيير حجم العنصر بسحب حافته بالماوس (يعمل مع overflow غير visible)",
                values: [
                    { value: "none", description: "لا يسمح بتغيير الحجم (افتراضي)" },
                    { value: "both", description: "يسمح بتغيير الحجم في كلا الاتجاهين" },
                    { value: "horizontal", description: "يسمح بتغيير العرض فقط" },
                    { value: "vertical", description: "يسمح بتغيير الارتفاع فقط" },
                    { value: "block", description: "يسمح بتغيير الحجم في اتجاه الكتلة (عمودي في اللغات الأفقية)" },
                    { value: "inline", description: "يسمح بتغيير الحجم في اتجاه الخط (أفقي في اللغات الأفقية)" }
                ]
            },
            {
                name: "object-fit",
                description: "يحدد كيف تتناسب الصور أو الفيديوهات داخل عنصرها مع الحفاظ على نسبة الأبعاد",
                values: [
                    { value: "fill", description: "تملأ الصورة العنصر بالكامل وقد تتشوه إذا اختلفت النسب" },
                    { value: "contain", description: "تكبر الصورة لتلائم العنصر مع الحفاظ على نسبها، قد تظهر فراغات" },
                    { value: "cover", description: "تكبر الصورة لتغطي العنصر بالكامل مع الحفاظ على نسبها، قد يُقص جزء منها" },
                    { value: "none", description: "تبقى الصورة بحجمها الأصلي دون تكبير أو تصغير" },
                    { value: "scale-down", description: "تأخذ الحجم الأصغر بين none و contain" }
                ]
            },
            {
                name: "object-position",
                description: "يحدد موقع الصورة أو الفيديو داخل العنصر عند استخدام object-fit (مثل تحريك الصورة لأعلى أو لأسفل)",
                values: [
                    { value: "50% 50%", description: "تتمركز الصورة في المنتصف (افتراضي)" },
                    { value: "0% 0%", description: "الصورة في أعلى اليسار" },
                    { value: "100% 100%", description: "الصورة في أسفل اليمين" },
                    { value: "center top", description: "الصورة في أعلى المنتصف" },
                    { value: "10px 20px", description: "الصورة على بعد 10 بكسل من اليسار و20 بكسل من الأعلى" }
                ],
                freeInput: true
            },
            {
                name: "inset",
                description: "اختصار لتحديد top، right، bottom، left دفعة واحدة (مفيد مع position)",
                values: [
                    { value: "0", description: "تمدد العنصر من جميع الجهات (top=0, right=0, bottom=0, left=0)" },
                    { value: "10px", description: "جميع الجهات بمسافة 10 بكسل" },
                    { value: "10px 20px", description: "top و bottom = 10px، right و left = 20px" },
                    { value: "10px 20px 30px", description: "top=10px, right=20px, bottom=30px, left=20px" },
                    { value: "10px 20px 30px 40px", description: "top=10px, right=20px, bottom=30px, left=40px" }
                ],
                freeInput: true
            },
            {
                name: "contain",
                description: "يحدد سلوك العنصر في احتواء محتواه، يحسن الأداء بتقليل إعادة التخطيط",
                values: [
                    { value: "none", description: "لا يوجد احتواء خاص (افتراضي)" },
                    { value: "layout", description: "يعزل تخطيط العنصر عن باقي الصفحة، يمنع تأثيره على غيره" },
                    { value: "paint", description: "يمنع رسم محتوى العنصر خارج حدوده، يحسن الأداء" },
                    { value: "size", description: "يحدد أن حجم العنصر لا يعتمد على محتواه، يحسن الأداء في التخطيط" },
                    { value: "style", description: "يعزل تأثيرات الأنماط مثل العدادات والقوائم داخل العنصر" },
                    { value: "strict", description: "يطبق جميع أنواع الاحتواء (layout, paint, size, style)" },
                    { value: "content", description: "يطبق layout و paint و style" }
                ]
            },
            {
                name: "content-visibility",
                description: "يؤخر تحميل وعرض المحتوى خارج نطاق الرؤية، يحسن أداء الصفحات الطويلة جداً",
                values: [
                    { value: "visible", description: "يعرض المحتوى دائماً (افتراضي)" },
                    { value: "auto", description: "يؤخر عرض المحتوى حتى يصبح قريباً من نافذة المتصفح" },
                    { value: "hidden", description: "يخفي المحتوى ولا يعرضه أبداً، لكن يحتفظ بمساحته" }
                ]
            },
            {
                name: "order",
                description: "يحدد ترتيب العنصر داخل الحاوية المرنة (Flexbox) أو الشبكية (Grid)، العناصر ذات الرقم الأصغر تظهر أولاً",
                values: [
                    { value: "0", description: "الترتيب الافتراضي" },
                    { value: "1", description: "يظهر متأخراً عن العناصر ذات الترتيب 0" },
                    { value: "-1", description: "يظهر قبل العناصر ذات الترتيب 0" }
                ],
                freeInput: true
            },
            {
                name: "shape-outside",
                description: "يحدد شكلاً هندسياً (مثل دائرة) تلتف حوله العناصر المجاورة لعنصر عائم (float)، مفيد لتخطيطات النصوص الملتفة حول الصور بشكل غير مستطيل",
                values: [
                    { value: "none", description: "الشكل المستطيل الافتراضي (افتراضي)" },
                    { value: "circle(50%)", description: "التفاف النص حول دائرة" },
                    { value: "url('shape.png')", description: "التفاف حسب شفافية صورة PNG" },
                    { value: "polygon(0 0, 100% 0, 50% 100%)", description: "التفاف حول شكل مضلع مخصص" }
                ],
                freeInput: true
            }
        ]
    },
    {
        tag: "multi-column",
        description: "خصائص التخطيط متعدد الأعمدة (Multi-column Layout)، تقسم المحتوى النصي إلى أعمدة تلقائياً كالصحف",
        properties: [
            {
                name: "columns",
                description: "اختصار لـ column-width و column-count معاً",
                values: [
                    { value: "auto", description: "عمود واحد (افتراضي)" },
                    { value: "3", description: "3 أعمدة" },
                    { value: "200px 3", description: "عرض عمود 200px بحد أقصى 3 أعمدة" }
                ],
                freeInput: true
            },
            {
                name: "column-count",
                description: "يحدد عدد الأعمدة التي يُقسّم إليها المحتوى",
                values: [
                    { value: "auto", description: "عدد تلقائي حسب column-width (افتراضي)" },
                    { value: "3", description: "تقسيم المحتوى إلى 3 أعمدة" }
                ],
                freeInput: true
            },
            {
                name: "column-width",
                description: "يحدد العرض المثالي لكل عمود، يحسب المتصفح العدد المناسب تلقائياً",
                values: [
                    { value: "auto", description: "عرض تلقائي (افتراضي)" },
                    { value: "200px", description: "كل عمود بعرض 200 بكسل تقريباً" }
                ],
                freeInput: true
            },
            {
                name: "column-gap",
                description: "يحدد المسافة بين الأعمدة",
                values: [
                    { value: "normal", description: "مسافة افتراضية (عادة 1em)" },
                    { value: "20px", description: "مسافة 20 بكسل بين الأعمدة" }
                ],
                freeInput: true
            },
            {
                name: "column-rule",
                description: "اختصار لرسم خط فاصل بين الأعمدة (عرض، نمط، لون) شبيه بخاصية border",
                values: [
                    { value: "none", description: "بدون خط فاصل (افتراضي)" },
                    { value: "1px solid gray", description: "خط رمادي رفيع صلب بين الأعمدة" },
                    { value: "2px dashed red", description: "خط أحمر متقطع" }
                ],
                freeInput: true
            },
            {
                name: "column-span",
                description: "يسمح لعنصر بالامتداد عبر جميع الأعمدة بدلاً من البقاء داخل عمود واحد",
                values: [
                    { value: "none", description: "يبقى ضمن عمود واحد (افتراضي)" },
                    { value: "all", description: "يمتد عبر كل الأعمدة (مفيد للعناوين)" }
                ]
            },
            {
                name: "column-fill",
                description: "يحدد كيفية توزيع المحتوى على الأعمدة (متوازن أم يملأ الأعمدة بالترتيب)",
                values: [
                    { value: "balance", description: "يوزع المحتوى بالتساوي بين الأعمدة (افتراضي)" },
                    { value: "auto", description: "يملأ الأعمدة بالترتيب حتى تمتلئ" }
                ]
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.layoutData = layoutData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = layoutData;
}