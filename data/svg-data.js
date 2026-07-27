// ============================================================
// svg-data.js
// عناصر الرسوم المتجهية (SVG) - الأشكال والمسارات والتحريك
// شرح الوظيفة (ماذا يفعل) وليس المعنى
// ============================================================

const svgData = [
    // ============================================================
    // عناصر SVG الأساسية
    // ============================================================

    // -------- svg --------
    {
        tag: "svg",
        description: "يحدد مساحة للرسم المتجهي، يمكن رسم أشكال ونصوص ورسومات تتكيف مع أي حجم بدون تشويه",
        attributes: [
            {
                name: "viewBox",
                description: "يحدد إحداثيات الرسم وقياساته، يسمح بتكبير وتصغير الرسم دون فقدان الجودة",
                values: [
                    { value: "0 0 100 100", description: "منطقة رسم 100×100 بكسل" },
                    { value: "0 0 200 200", description: "منطقة رسم 200×200 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "يحدد عرض مساحة الرسم بالبكسل، يتحكم في حجم الرسم المعروض",
                values: [
                    { value: "100", description: "عرض 100 بكسل" },
                    { value: "200", description: "عرض 200 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع مساحة الرسم بالبكسل، يتحكم في حجم الرسم المعروض",
                values: [
                    { value: "100", description: "ارتفاع 100 بكسل" },
                    { value: "200", description: "ارتفاع 200 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "xmlns",
                description: "يحدد مساحة الأسماء للرسم، يخبر المتصفح بأن هذا SVG ليتعامل معه بشكل صحيح",
                values: [
                    { value: "http://www.w3.org/2000/svg", description: "مساحة أسماء SVG" }
                ]
            }
        ]
    },

    // -------- circle --------
    {
        tag: "circle",
        description: "يرسم دائرة، تحدد بمركزها ونصف قطرها، تستخدم للرسوم الدائرية والنقاط",
        attributes: [
            {
                name: "cx",
                description: "يحدد موقع مركز الدائرة على المحور الأفقي (X)، يتحكم في مكان الدائرة",
                values: [
                    { value: "50", description: "مركز الدائرة عند 50" }
                ],
                freeInput: true
            },
            {
                name: "cy",
                description: "يحدد موقع مركز الدائرة على المحور الرأسي (Y)، يتحكم في مكان الدائرة",
                values: [
                    { value: "50", description: "مركز الدائرة عند 50" }
                ],
                freeInput: true
            },
            {
                name: "r",
                description: "يحدد نصف قطر الدائرة، يتحكم في حجم الدائرة",
                values: [
                    { value: "20", description: "نصف قطر 20" },
                    { value: "40", description: "نصف قطر 40" }
                ],
                freeInput: true
            },
            {
                name: "fill",
                description: "يحدد لون تعبئة الدائرة، يلون داخل الدائرة بلون معين",
                values: [
                    { value: "red", description: "تعبئة باللون الأحمر" },
                    { value: "#3498db", description: "تعبئة بلون أزرق" }
                ],
                freeInput: true
            },
            {
                name: "stroke",
                description: "يحدد لون حدود الدائرة، يلون محيط الدائرة بلون معين",
                values: [
                    { value: "black", description: "حدود باللون الأسود" },
                    { value: "#e74c3c", description: "حدود باللون الأحمر" }
                ],
                freeInput: true
            },
            {
                name: "stroke-width",
                description: "يحدد سمك حدود الدائرة، يتحكم في سمك الخط المحيط",
                values: [
                    { value: "2", description: "سمك 2 بكسل" },
                    { value: "5", description: "سمك 5 بكسل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- rect --------
    {
        tag: "rect",
        description: "يرسم مستطيلاً، تحدد بموقعه وعرضه وارتفاعه، تستخدم للإطارات والمربعات",
        attributes: [
            {
                name: "x",
                description: "يحدد موقع المستطيل على المحور الأفقي (X)، يتحكم في مكان المستطيل",
                values: [
                    { value: "10", description: "الموضع الأفقي 10" }
                ],
                freeInput: true
            },
            {
                name: "y",
                description: "يحدد موقع المستطيل على المحور الرأسي (Y)، يتحكم في مكان المستطيل",
                values: [
                    { value: "10", description: "الموضع الرأسي 10" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "يحدد عرض المستطيل، يتحكم في عرض الشكل",
                values: [
                    { value: "80", description: "عرض 80" },
                    { value: "150", description: "عرض 150" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع المستطيل، يتحكم في ارتفاع الشكل",
                values: [
                    { value: "60", description: "ارتفاع 60" },
                    { value: "100", description: "ارتفاع 100" }
                ],
                freeInput: true
            },
            {
                name: "rx",
                description: "يحدد استدارة زوايا المستطيل أفقياً، يجعل الزوايا دائرية",
                values: [
                    { value: "10", description: "استدارة 10 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "ry",
                description: "يحدد استدارة زوايا المستطيل رأسياً، يجعل الزوايا دائرية",
                values: [
                    { value: "10", description: "استدارة 10 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "fill",
                description: "يحدد لون تعبئة المستطيل، يلون داخل المستطيل بلون معين",
                values: [
                    { value: "blue", description: "تعبئة باللون الأزرق" },
                    { value: "#2ecc71", description: "تعبئة باللون الأخضر" }
                ],
                freeInput: true
            },
            {
                name: "stroke",
                description: "يحدد لون حدود المستطيل، يلون محيط المستطيل بلون معين",
                values: [
                    { value: "black", description: "حدود باللون الأسود" }
                ],
                freeInput: true
            },
            {
                name: "stroke-width",
                description: "يحدد سمك حدود المستطيل، يتحكم في سمك الخط المحيط",
                values: [
                    { value: "2", description: "سمك 2 بكسل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- line --------
    {
        tag: "line",
        description: "يرسم خطاً مستقيماً بين نقطتين، يستخدم للرسومات الهندسية والخطوط",
        attributes: [
            {
                name: "x1",
                description: "يحدد النقطة الأولى على المحور الأفقي (X) لبداية الخط",
                values: [
                    { value: "10", description: "بداية الخط عند 10" }
                ],
                freeInput: true
            },
            {
                name: "y1",
                description: "يحدد النقطة الأولى على المحور الرأسي (Y) لبداية الخط",
                values: [
                    { value: "10", description: "بداية الخط عند 10" }
                ],
                freeInput: true
            },
            {
                name: "x2",
                description: "يحدد النقطة الثانية على المحور الأفقي (X) لنهاية الخط",
                values: [
                    { value: "90", description: "نهاية الخط عند 90" }
                ],
                freeInput: true
            },
            {
                name: "y2",
                description: "يحدد النقطة الثانية على المحور الرأسي (Y) لنهاية الخط",
                values: [
                    { value: "90", description: "نهاية الخط عند 90" }
                ],
                freeInput: true
            },
            {
                name: "stroke",
                description: "يحدد لون الخط، يلون الخط بلون معين",
                values: [
                    { value: "black", description: "خط أسود" },
                    { value: "#e74c3c", description: "خط أحمر" }
                ],
                freeInput: true
            },
            {
                name: "stroke-width",
                description: "يحدد سمك الخط، يتحكم في سمك الخط المرسوم",
                values: [
                    { value: "2", description: "سمك 2 بكسل" },
                    { value: "5", description: "سمك 5 بكسل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- path --------
    {
        tag: "path",
        description: "يرسم مساراً معقداً يتكون من خطوط ومنحنيات، يستخدم لإنشاء أشكال مخصصة ومعقدة",
        attributes: [
            {
                name: "d",
                description: "يحدد سلسلة من الأوامر لرسم المسار، يتحكم في شكل المسار بالكامل",
                values: [
                    { value: "M 10 10 L 90 90", description: "خط مستقيم من نقطة لنقطة" },
                    { value: "M 50 10 A 40 40 0 1 1 50 90", description: "قوس دائري" },
                    { value: "M 10 50 Q 50 10 90 50", description: "منحنى تربيعي" },
                    { value: "M 10 50 C 30 10 70 10 90 50", description: "منحنى مكعب" }
                ],
                freeInput: true
            },
            {
                name: "fill",
                description: "يحدد لون تعبئة المسار، يلون داخل المسار بلون معين",
                values: [
                    { value: "none", description: "بدون تعبئة" },
                    { value: "#f39c12", description: "تعبئة باللون البرتقالي" }
                ],
                freeInput: true
            },
            {
                name: "stroke",
                description: "يحدد لون حدود المسار، يلون محيط المسار بلون معين",
                values: [
                    { value: "black", description: "حدود سوداء" }
                ],
                freeInput: true
            },
            {
                name: "stroke-width",
                description: "يحدد سمك حدود المسار، يتحكم في سمك الخط المحيط",
                values: [
                    { value: "2", description: "سمك 2 بكسل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- text --------
    {
        tag: "text",
        description: "يضيف نصاً داخل الرسم SVG، يمكن تنسيقه وتحديد مكانه ولونه وحجمه",
        attributes: [
            {
                name: "x",
                description: "يحدد موقع النص على المحور الأفقي (X)، يتحكم في مكان النص",
                values: [
                    { value: "50", description: "الموضع الأفقي 50" }
                ],
                freeInput: true
            },
            {
                name: "y",
                description: "يحدد موقع النص على المحور الرأسي (Y)، يتحكم في مكان النص",
                values: [
                    { value: "50", description: "الموضع الرأسي 50" }
                ],
                freeInput: true
            },
            {
                name: "fill",
                description: "يحدد لون النص، يلون النص بلون معين",
                values: [
                    { value: "black", description: "نص أسود" },
                    { value: "#3498db", description: "نص أزرق" }
                ],
                freeInput: true
            },
            {
                name: "font-size",
                description: "يحدد حجم النص، يتحكم في حجم الخط المعروض",
                values: [
                    { value: "16", description: "حجم 16 بكسل" },
                    { value: "24", description: "حجم 24 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "font-family",
                description: "يحدد نوع الخط المستخدم، يغير شكل النص",
                values: [
                    { value: "Arial", description: "خط Arial" },
                    { value: "Times New Roman", description: "خط Times New Roman" }
                ],
                freeInput: true
            },
            {
                name: "text-anchor",
                description: "يحدد محاذاة النص بالنسبة للنقطة المحددة، يتحكم في مكان ظهور النص",
                values: [
                    { value: "start", description: "محاذاة لليسار (النقطة بداية النص)" },
                    { value: "middle", description: "محاذاة للوسط (النقطة وسط النص)" },
                    { value: "end", description: "محاذاة لليمين (النقطة نهاية النص)" }
                ]
            }
        ]
    },

    // -------- g --------
    {
        tag: "g",
        description: "يجمع مجموعة من عناصر SVG لتطبيق تحويلات أو تنسيقات مشتركة عليها دفعة واحدة",
        attributes: [
            {
                name: "transform",
                description: "يطبق تحويلاً على جميع العناصر داخل المجموعة، مثل تدوير أو تكبير أو نقل",
                values: [
                    { value: "translate(50,50)", description: "ينقل المجموعة 50 بكسل في كل اتجاه" },
                    { value: "rotate(45)", description: "يدور المجموعة 45 درجة" },
                    { value: "scale(1.5)", description: "يكبر المجموعة بنسبة 150%" }
                ],
                freeInput: true
            },
            {
                name: "fill",
                description: "يحدد لون التعبئة لكل العناصر داخل المجموعة، يلونها بلون واحد",
                values: [
                    { value: "#3498db", description: "تعبئة باللون الأزرق" }
                ],
                freeInput: true
            },
            {
                name: "stroke",
                description: "يحدد لون الحدود لكل العناصر داخل المجموعة، يلون حدودها بلون واحد",
                values: [
                    { value: "black", description: "حدود سوداء" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- defs --------
    {
        tag: "defs",
        description: "يخزن تعريفات لعناصر SVG قابلة لإعادة الاستخدام، يمكن استدعاؤها عدة مرات دون تكرار الكود",
        attributes: []
    },

    // -------- use --------
    {
        tag: "use",
        description: "يعيد استخدام عنصر SVG معرف مسبقاً في defs، يوفر الوقت ويقلل حجم الكود",
        attributes: [
            {
                name: "href",
                description: "يحدد العنصر الذي سيتم إعادة استخدامه، ينسخ العنصر في مكانه",
                values: [
                    { value: "#icon", description: "يعيد استخدام العنصر ذو المعرف icon" }
                ],
                freeInput: true
            },
            {
                name: "x",
                description: "يحدد موقع العنصر المستخدم على المحور الأفقي (X)",
                values: [
                    { value: "50", description: "الموضع الأفقي 50" }
                ],
                freeInput: true
            },
            {
                name: "y",
                description: "يحدد موقع العنصر المستخدم على المحور الرأسي (Y)",
                values: [
                    { value: "50", description: "الموضع الرأسي 50" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "يحدد عرض العنصر المستخدم، يتحكم في حجمه",
                values: [
                    { value: "50", description: "عرض 50" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع العنصر المستخدم، يتحكم في حجمه",
                values: [
                    { value: "50", description: "ارتفاع 50" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- image --------
    {
        tag: "image",
        description: "يضمّن صورة داخل رسم SVG، يمكن وضع صور داخل الرسوم المتجهية",
        attributes: [
            {
                name: "href",
                description: "يحدد مسار الصورة المضمنة، يحدد الصورة المعروضة",
                values: [
                    { value: "photo.jpg", description: "صورة في نفس المجلد" }
                ],
                freeInput: true
            },
            {
                name: "x",
                description: "يحدد موقع الصورة على المحور الأفقي (X)",
                values: [
                    { value: "10", description: "الموضع الأفقي 10" }
                ],
                freeInput: true
            },
            {
                name: "y",
                description: "يحدد موقع الصورة على المحور الرأسي (Y)",
                values: [
                    { value: "10", description: "الموضع الرأسي 10" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "يحدد عرض الصورة، يتحكم في حجم الصورة",
                values: [
                    { value: "80", description: "عرض 80 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع الصورة، يتحكم في حجم الصورة",
                values: [
                    { value: "60", description: "ارتفاع 60 بكسل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- polygon --------
    {
        tag: "polygon",
        description: "يرسم مضلعاً مغلقاً بعدة نقاط، يستخدم لإنشاء أشكال متعددة الأضلاع",
        attributes: [
            {
                name: "points",
                description: "يحدد نقاط المضلع، تحدد رؤوس الشكل وتربط لتشكل مضلعاً",
                values: [
                    { value: "50,10 90,90 10,90", description: "مثلث بنقاط محددة" },
                    { value: "50,10 90,40 70,90 30,90 10,40", description: "خماسي" }
                ],
                freeInput: true
            },
            {
                name: "fill",
                description: "يحدد لون تعبئة المضلع، يلون داخل الشكل بلون معين",
                values: [
                    { value: "#e74c3c", description: "تعبئة باللون الأحمر" }
                ],
                freeInput: true
            },
            {
                name: "stroke",
                description: "يحدد لون حدود المضلع، يلون محيط الشكل بلون معين",
                values: [
                    { value: "black", description: "حدود سوداء" }
                ],
                freeInput: true
            },
            {
                name: "stroke-width",
                description: "يحدد سمك حدود المضلع، يتحكم في سمك الخط المحيط",
                values: [
                    { value: "2", description: "سمك 2 بكسل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- polyline --------
    {
        tag: "polyline",
        description: "يرسم خطاً متعدد النقاط مفتوحاً، يصل بين نقاط متتالية بخطوط مستقيمة",
        attributes: [
            {
                name: "points",
                description: "يحدد نقاط الخط المتعدد، يصل بينها بخطوط مستقيمة",
                values: [
                    { value: "10,10 50,50 90,10", description: "خط بنقاط محددة" }
                ],
                freeInput: true
            },
            {
                name: "fill",
                description: "يحدد لون تعبئة الخط المتعدد، يلون المساحة داخل الخط",
                values: [
                    { value: "none", description: "بدون تعبئة" }
                ],
                freeInput: true
            },
            {
                name: "stroke",
                description: "يحدد لون الخط، يلون الخط بلون معين",
                values: [
                    { value: "blue", description: "خط أزرق" }
                ],
                freeInput: true
            },
            {
                name: "stroke-width",
                description: "يحدد سمك الخط، يتحكم في سمك الخط المرسوم",
                values: [
                    { value: "3", description: "سمك 3 بكسل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- ellipse --------
    {
        tag: "ellipse",
        description: "يرسم قطعاً ناقصاً (بيضاوياً)، يشبه الدائرة ولكن بأقطار مختلفة",
        attributes: [
            {
                name: "cx",
                description: "يحدد مركز القطع الناقص على المحور الأفقي (X)",
                values: [
                    { value: "50", description: "المركز عند 50" }
                ],
                freeInput: true
            },
            {
                name: "cy",
                description: "يحدد مركز القطع الناقص على المحور الرأسي (Y)",
                values: [
                    { value: "50", description: "المركز عند 50" }
                ],
                freeInput: true
            },
            {
                name: "rx",
                description: "يحدد نصف القطر الأفقي للقطع الناقص، يتحكم في عرض الشكل",
                values: [
                    { value: "40", description: "نصف قطر أفقي 40" }
                ],
                freeInput: true
            },
            {
                name: "ry",
                description: "يحدد نصف القطر الرأسي للقطع الناقص، يتحكم في ارتفاع الشكل",
                values: [
                    { value: "25", description: "نصف قطر رأسي 25" }
                ],
                freeInput: true
            },
            {
                name: "fill",
                description: "يحدد لون تعبئة القطع الناقص، يلون داخله بلون معين",
                values: [
                    { value: "#9b59b6", description: "تعبئة باللون البنفسجي" }
                ],
                freeInput: true
            },
            {
                name: "stroke",
                description: "يحدد لون حدود القطع الناقص، يلون محيطه بلون معين",
                values: [
                    { value: "black", description: "حدود سوداء" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- clipPath --------
    {
        tag: "clipPath",
        description: "يحدد منطقة قص لعناصر SVG، يخفي الأجزاء خارج هذه المنطقة",
        attributes: [
            {
                name: "clipPathUnits",
                description: "يحدد نظام الإحداثيات المستخدم لتعريف منطقة القص",
                values: [
                    { value: "userSpaceOnUse", description: "إحداثيات مطلقة مثل باقي عناصر SVG (الافتراضي)" },
                    { value: "objectBoundingBox", description: "إحداثيات نسبية لصندوق العنصر المُطبَّق عليه القص (من 0 إلى 1)" }
                ]
            }
        ]
    },

    // -------- linearGradient --------
    {
        tag: "linearGradient",
        description: "يحدد تدرجاً لونياً خطياً بين لونين أو أكثر، يملأ الأشكال بألوان متدرجة",
        attributes: [
            {
                name: "id",
                description: "يحدد معرفاً فريداً للتدرج، يمكن استخدامه لتعبئة الأشكال",
                values: [
                    { value: "grad1", description: "معرف التدرج" }
                ],
                freeInput: true
            },
            {
                name: "x1",
                description: "يحدد نقطة بداية التدرج على المحور الأفقي",
                values: [
                    { value: "0%", description: "بداية من اليسار" },
                    { value: "100%", description: "بداية من اليمين" }
                ],
                freeInput: true
            },
            {
                name: "y1",
                description: "يحدد نقطة بداية التدرج على المحور الرأسي",
                values: [
                    { value: "0%", description: "بداية من الأعلى" }
                ],
                freeInput: true
            },
            {
                name: "x2",
                description: "يحدد نقطة نهاية التدرج على المحور الأفقي",
                values: [
                    { value: "100%", description: "نهاية لليمين" }
                ],
                freeInput: true
            },
            {
                name: "y2",
                description: "يحدد نقطة نهاية التدرج على المحور الرأسي",
                values: [
                    { value: "100%", description: "نهاية للأسفل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- radialGradient --------
    {
        tag: "radialGradient",
        description: "يحدد تدرجاً لونياً شعاعياً من مركز إلى الخارج، يملأ الأشكال بألوان متدرجة من المركز",
        attributes: [
            {
                name: "id",
                description: "يحدد معرفاً فريداً للتدرج الشعاعي، يمكن استخدامه لتعبئة الأشكال",
                values: [
                    { value: "grad2", description: "معرف التدرج" }
                ],
                freeInput: true
            },
            {
                name: "cx",
                description: "يحدد مركز التدرج الشعاعي على المحور الأفقي",
                values: [
                    { value: "50%", description: "المركز في المنتصف" }
                ],
                freeInput: true
            },
            {
                name: "cy",
                description: "يحدد مركز التدرج الشعاعي على المحور الرأسي",
                values: [
                    { value: "50%", description: "المركز في المنتصف" }
                ],
                freeInput: true
            },
            {
                name: "r",
                description: "يحدد نصف قطر التدرج الشعاعي، يتحكم في انتشار الألوان",
                values: [
                    { value: "50%", description: "نصف قطر 50%" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- stop --------
    {
        tag: "stop",
        description: "يحدد نقطة لون داخل التدرج (خطي أو شعاعي)، يتحكم في الألوان في نقاط معينة",
        attributes: [
            {
                name: "offset",
                description: "يحدد موقع النقطة في التدرج (0% إلى 100%)، يتحكم في مكان اللون",
                values: [
                    { value: "0%", description: "بداية التدرج" },
                    { value: "50%", description: "منتصف التدرج" },
                    { value: "100%", description: "نهاية التدرج" }
                ],
                freeInput: true
            },
            {
                name: "stop-color",
                description: "يحدد اللون عند هذه النقطة في التدرج، يحدد لون التدرج",
                values: [
                    { value: "#3498db", description: "لون أزرق" },
                    { value: "#e74c3c", description: "لون أحمر" }
                ],
                freeInput: true
            },
            {
                name: "stop-opacity",
                description: "يحدد شفافية اللون عند هذه النقطة (0 إلى 1)، يتحكم في شفافية التدرج",
                values: [
                    { value: "1", description: "معتم بالكامل" },
                    { value: "0.5", description: "نصف شفاف" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- symbol --------
    {
        tag: "symbol",
        description: "يحدد رمزاً قابلاً لإعادة الاستخدام، مشابه لـ defs لكن يمكن استخدامه مع viewBox خاص به",
        attributes: [
            {
                name: "id",
                description: "يحدد معرفاً فريداً للرمز، يمكن استدعاؤه بواسطة use",
                values: [
                    { value: "icon", description: "معرف الرمز" }
                ],
                freeInput: true
            },
            {
                name: "viewBox",
                description: "يحدد إحداثيات الرمز وقياساته، يسمح بتكبير وتصغير الرمز",
                values: [
                    { value: "0 0 24 24", description: "رم بحجم 24×24" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- foreignObject --------
    {
        tag: "foreignObject",
        description: "يضمّن محتوى HTML أو XML داخل SVG، يسمح بإضافة عناصر HTML داخل الرسم",
        attributes: [
            {
                name: "x",
                description: "يحدد موقع المحتوى المضمن على المحور الأفقي (X)",
                values: [
                    { value: "10", description: "الموضع الأفقي 10" }
                ],
                freeInput: true
            },
            {
                name: "y",
                description: "يحدد موقع المحتوى المضمن على المحور الرأسي (Y)",
                values: [
                    { value: "10", description: "الموضع الرأسي 10" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "يحدد عرض المحتوى المضمن، يتحكم في حجم المحتوى",
                values: [
                    { value: "200", description: "عرض 200" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع المحتوى المضمن، يتحكم في حجم المحتوى",
                values: [
                    { value: "100", description: "ارتفاع 100" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- mask --------
    {
        tag: "mask",
        description: "يحدد قناعاً لإخفاء أو إظهار أجزاء من العناصر، يتحكم في شفافية الأجزاء",
        attributes: [
            {
                name: "id",
                description: "يحدد معرفاً فريداً للقناع، يمكن تطبيقه على عناصر أخرى",
                values: [
                    { value: "mask1", description: "معرف القناع" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- pattern --------
    {
        tag: "pattern",
        description: "يحدد نمطاً متكرراً (مربعات، خطوط) لتعبئة الأشكال، يملأ العناصر بنمط مكرر",
        attributes: [
            {
                name: "id",
                description: "يحدد معرفاً فريداً للنمط، يمكن استخدامه لتعبئة الأشكال",
                values: [
                    { value: "pattern1", description: "معرف النمط" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "يحدد عرض النمط المتكرر، يتحكم في حجم وحدة النمط",
                values: [
                    { value: "20", description: "عرض الوحدة 20" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع النمط المتكرر، يتحكم في حجم وحدة النمط",
                values: [
                    { value: "20", description: "ارتفاع الوحدة 20" }
                ],
                freeInput: true
            },
            {
                name: "patternUnits",
                description: "يحدد وحدات قياس النمط، يتحكم في كيفية تطبيق النمط",
                values: [
                    { value: "userSpaceOnUse", description: "يقاس بالبكسل" },
                    { value: "objectBoundingBox", description: "يقاس بنسبة حجم العنصر" }
                ]
            }
        ]
    },

    // -------- animate --------
    {
        tag: "animate",
        description: "يضيف حركة متحركة لعنصر SVG، يغير خصائص العنصر تدريجياً مع مرور الوقت",
        attributes: [
            {
                name: "attributeName",
                description: "يحدد الخاصية التي ستتحرك (مثل fill أو opacity أو transform)، يحدد ما سيتغير",
                values: [
                    { value: "fill", description: "يتغير لون التعبئة" },
                    { value: "opacity", description: "تتغير الشفافية" },
                    { value: "r", description: "يتغير نصف القطر" }
                ],
                freeInput: true
            },
            {
                name: "from",
                description: "يحدد القيمة الابتدائية للخاصية، قيمة البداية للحركة",
                values: [
                    { value: "red", description: "يبدأ من اللون الأحمر" },
                    { value: "0", description: "يبدأ من 0" }
                ],
                freeInput: true
            },
            {
                name: "to",
                description: "يحدد القيمة النهائية للخاصية، قيمة النهاية للحركة",
                values: [
                    { value: "blue", description: "ينتهي باللون الأزرق" },
                    { value: "100", description: "ينتهي عند 100" }
                ],
                freeInput: true
            },
            {
                name: "dur",
                description: "يحدد مدة الحركة بالثواني، يتحكم في سرعة الحركة",
                values: [
                    { value: "2s", description: "مدة الحركة ثانيتين" },
                    { value: "0.5s", description: "مدة الحركة نصف ثانية" }
                ],
                freeInput: true
            },
            {
                name: "repeatCount",
                description: "يحدد عدد مرات تكرار الحركة، يتحكم في تكرار الرسوم المتحركة",
                values: [
                    { value: "indefinite", description: "تكرر إلى ما لا نهاية" },
                    { value: "3", description: "تكرر 3 مرات" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- animateTransform --------
    {
        tag: "animateTransform",
        description: "يضيف حركة تحويل لعنصر SVG (تدوير، تكبير، نقل)، يحرك العنصر أو يدوره أو يكبره",
        attributes: [
            {
                name: "attributeName",
                description: "يحدد أن التحويل هو الذي سيتحرك، يشير إلى خاصية transform",
                values: [
                    { value: "transform", description: "تحريك خاصية التحويل" }
                ]
            },
            {
                name: "type",
                description: "يحدد نوع التحويل (تدوير، تكبير، نقل)، يحدد نوع الحركة",
                values: [
                    { value: "rotate", description: "تدوير العنصر" },
                    { value: "scale", description: "تكبير أو تصغير العنصر" },
                    { value: "translate", description: "نقل العنصر" }
                ]
            },
            {
                name: "from",
                description: "يحدد قيمة البداية للتحويل، بداية الحركة",
                values: [
                    { value: "0", description: "بداية التدوير من 0" },
                    { value: "1", description: "بداية التكبير من 1" }
                ],
                freeInput: true
            },
            {
                name: "to",
                description: "يحدد قيمة النهاية للتحويل، نهاية الحركة",
                values: [
                    { value: "360", description: "نهاية التدوير عند 360" },
                    { value: "1.5", description: "نهاية التكبير عند 1.5" }
                ],
                freeInput: true
            },
            {
                name: "dur",
                description: "يحدد مدة الحركة بالثواني، يتحكم في سرعة الحركة",
                values: [
                    { value: "3s", description: "مدة الحركة 3 ثواني" }
                ],
                freeInput: true
            },
            {
                name: "repeatCount",
                description: "يحدد عدد مرات تكرار الحركة، يتحكم في تكرار الرسوم المتحركة",
                values: [
                    { value: "indefinite", description: "تكرر إلى ما لا نهاية" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- animateMotion --------
    {
        tag: "animateMotion",
        description: "يحريك عنصر SVG على طول مسار محدد، يحرك العنصر على شكل مسار",
        attributes: [
            {
                name: "path",
                description: "يحدد المسار الذي سيتحرك عليه العنصر، يحدد طريق الحركة",
                values: [
                    { value: "M 10 10 L 90 90", description: "مسار خط مستقيم" },
                    { value: "M 10 50 C 30 10 70 10 90 50", description: "مسار منحني" }
                ],
                freeInput: true
            },
            {
                name: "dur",
                description: "يحدد مدة الحركة بالثواني، يتحكم في سرعة الحركة على المسار",
                values: [
                    { value: "4s", description: "مدة الحركة 4 ثواني" }
                ],
                freeInput: true
            },
            {
                name: "repeatCount",
                description: "يحدد عدد مرات تكرار الحركة على المسار، يتحكم في تكرار الحركة",
                values: [
                    { value: "indefinite", description: "تكرر إلى ما لا نهاية" }
                ],
                freeInput: true
            },
            {
                name: "rotate",
                description: "يحدد اتجاه العنصر أثناء الحركة، يدير العنصر باتجاه المسار",
                values: [
                    { value: "auto", description: "يدير العنصر تلقائياً باتجاه المسار" },
                    { value: "auto-reverse", description: "يدير العنصر عكس اتجاه المسار" }
                ]
            }
        ]
    },

    // ============================================================
    // عناصر النصوص المتقدمة، الوصف، والتأثيرات
    // ============================================================

    // -------- title --------
    {
        tag: "title",
        description: "يضيف عنواناً نصياً للرسم أو لعنصر داخله، تستخدمه قارئات الشاشة ويظهر كتلميح عند تمرير الماوس فوق العنصر",
        attributes: []
    },

    // -------- desc --------
    {
        tag: "desc",
        description: "يضيف وصفاً نصياً تفصيلياً للرسم أو لعنصر داخله، يساعد قارئات الشاشة على شرح محتوى الرسم للمكفوفين",
        attributes: []
    },

    // -------- tspan --------
    {
        tag: "tspan",
        description: "يقسّم نص عنصر text إلى أجزاء صغيرة، يسمح بتنسيق كل جزء بشكل مستقل أو وضعه في موضع مختلف ضمن نفس السطر",
        attributes: [
            {
                name: "x",
                description: "يحدد موقع هذا الجزء من النص على المحور الأفقي (X)، يبدأ سطراً جديداً من هذا الموضع",
                values: [
                    { value: "10", description: "الموضع الأفقي 10" }
                ],
                freeInput: true
            },
            {
                name: "dy",
                description: "يحدد إزاحة رأسية عن السطر السابق، يستخدم للانتقال لسطر جديد داخل نفس عنصر text",
                values: [
                    { value: "20", description: "ينزل سطراً بمقدار 20 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "fill",
                description: "يحدد لون هذا الجزء من النص فقط، يخالف لون بقية النص",
                values: [
                    { value: "red", description: "يلون هذا الجزء بالأحمر" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- textPath --------
    {
        tag: "textPath",
        description: "يجعل النص يتبع شكل مسار مرسوم مسبقاً بدلاً من الظهور على خط مستقيم، يستخدم للنصوص الدائرية أو المنحنية",
        attributes: [
            {
                name: "href",
                description: "يحدد معرف المسار الذي سيتبعه النص",
                values: [
                    { value: "#curve1", description: "يتبع النص المسار ذو المعرف curve1" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- marker --------
    {
        tag: "marker",
        description: "يحدد شكلاً صغيراً (كسهم أو دائرة) يوضع تلقائياً عند بداية أو نهاية أو زوايا الخطوط والمسارات",
        attributes: [
            {
                name: "id",
                description: "يحدد معرفاً فريداً للعلامة، يُستدعى من خاصية marker-end أو marker-start في خط أو مسار",
                values: [
                    { value: "arrow", description: "معرف علامة السهم" }
                ],
                freeInput: true
            },
            {
                name: "markerWidth",
                description: "يحدد عرض مساحة رسم العلامة",
                values: [
                    { value: "10", description: "عرض 10" }
                ],
                freeInput: true
            },
            {
                name: "markerHeight",
                description: "يحدد ارتفاع مساحة رسم العلامة",
                values: [
                    { value: "10", description: "ارتفاع 10" }
                ],
                freeInput: true
            },
            {
                name: "orient",
                description: "يحدد اتجاه دوران العلامة، يجعلها تتبع اتجاه الخط تلقائياً",
                values: [
                    { value: "auto", description: "تدور العلامة تلقائياً حسب اتجاه الخط" },
                    { value: "0", description: "بدون دوران، تبقى بنفس الاتجاه دائماً" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- filter --------
    {
        tag: "filter",
        description: "يحدد مجموعة من التأثيرات البصرية (ضبابية، ظل، ألوان) يمكن تطبيقها على أي عنصر SVG عبر خاصية filter",
        attributes: [
            {
                name: "id",
                description: "يحدد معرفاً فريداً للتأثير، يُستدعى من خاصية filter في العنصر المراد تأثيره",
                values: [
                    { value: "blur1", description: "معرف تأثير الضبابية" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- feGaussianBlur --------
    {
        tag: "feGaussianBlur",
        description: "يضيف تأثير ضبابية (تمويه) داخل عنصر filter، يستخدم للظلال الناعمة وتأثيرات التركيز",
        attributes: [
            {
                name: "stdDeviation",
                description: "يحدد قوة الضبابية، كلما زاد الرقم زادت درجة التمويه",
                values: [
                    { value: "3", description: "ضبابية خفيفة" },
                    { value: "8", description: "ضبابية قوية" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- feOffset --------
    {
        tag: "feOffset",
        description: "ينقل نسخة من العنصر مسافة معينة داخل filter، يستخدم غالباً مع feGaussianBlur لصنع تأثير الظل المسقط",
        attributes: [
            {
                name: "dx",
                description: "يحدد مقدار الإزاحة الأفقية للنسخة المنقولة",
                values: [
                    { value: "5", description: "إزاحة 5 بكسل لليمين" }
                ],
                freeInput: true
            },
            {
                name: "dy",
                description: "يحدد مقدار الإزاحة الرأسية للنسخة المنقولة",
                values: [
                    { value: "5", description: "إزاحة 5 بكسل للأسفل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- set --------
    {
        tag: "set",
        description: "يغير قيمة خاصية معينة فجأة دون تدرج بعد وقت محدد، بديل بسيط عن animate عندما لا تحتاج لحركة تدريجية",
        attributes: [
            {
                name: "attributeName",
                description: "يحدد الخاصية التي ستتغير قيمتها فجأة",
                values: [
                    { value: "fill", description: "يغير لون التعبئة" },
                    { value: "visibility", description: "يغير الظهور والاختفاء" }
                ],
                freeInput: true
            },
            {
                name: "to",
                description: "يحدد القيمة الجديدة التي ستُطبق فجأة",
                values: [
                    { value: "red", description: "يتغير إلى اللون الأحمر" },
                    { value: "hidden", description: "يختفي العنصر" }
                ],
                freeInput: true
            },
            {
                name: "begin",
                description: "يحدد متى يبدأ هذا التغيير، مثل وقت محدد أو عند حدث معين",
                values: [
                    { value: "2s", description: "يبدأ التغيير بعد ثانيتين" },
                    { value: "click", description: "يبدأ التغيير عند النقر على العنصر" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- a (SVG) --------
    {
        tag: "a",
        description: "ينشئ رابطاً تشعبياً حول عنصر أو مجموعة عناصر SVG، عند النقر عليه ينتقل المستخدم إلى وجهة الرابط",
        attributes: [
            {
                name: "href",
                description: "يحدد وجهة الرابط التي ينتقل إليها المستخدم عند النقر على عنصر SVG",
                values: [
                    { value: "https://example.com", description: "ينتقل إلى موقع خارجي" },
                    { value: "#section", description: "ينتقل إلى جزء في نفس الصفحة" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- style (SVG) --------
    {
        tag: "style",
        description: "يسمح بكتابة أكواد CSS مباشرة داخل SVG، يتيح تنسيق عدة عناصر بواسطة class دون تكرار الخصائص على كل عنصر",
        attributes: [
            {
                name: "type",
                description: "يحدد نوع لغة التنسيق المستخدمة داخل العنصر",
                values: [
                    { value: "text/css", description: "لغة CSS القياسية (الافتراضية)" }
                ]
            }
        ]
    }
];

// تصدير البيانات
if (typeof window !== 'undefined') {
    window.svgData = svgData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = svgData;
}