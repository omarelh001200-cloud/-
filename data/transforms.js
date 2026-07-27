// ============================================================
// transforms.js
// خصائص التحويلات (Transforms) في CSS
// تتيح تغيير شكل العنصر عن طريق التدوير، التكبير، التصغير، الإمالة، أو النقل
// ============================================================

const transformsData = [
    {
        tag: "transform",
        description: "يحدد تحويلاً واحداً أو أكثر يُطبق على العنصر (تدوير، تكبير، إمالة، نقل، إلخ)",
        properties: [
            {
                name: "transform",
                description: "الخاصية الرئيسية لتطبيق التحويلات على العنصر",
                values: [
                    { value: "none", description: "بدون تحويل (افتراضي)" },
                    { value: "rotate(45deg)", description: "يدور العنصر 45 درجة" },
                    { value: "scale(1.5)", description: "يكبر العنصر بمقدار 1.5 مرة" },
                    { value: "scaleX(2)", description: "يكبر العنصر أفقياً (عرض) بمقدار الضعف" },
                    { value: "scaleY(0.5)", description: "يصغر العنصر عمودياً (ارتفاع) إلى النصف" },
                    { value: "translate(50px, 100px)", description: "ينقل العنصر 50 بكسل يميناً و100 بكسل أسفل" },
                    { value: "translateX(100px)", description: "ينقل العنصر 100 بكسل يميناً" },
                    { value: "translateY(50px)", description: "ينقل العنصر 50 بكسل أسفل" },
                    { value: "skew(10deg, 20deg)", description: "يميل العنصر 10 درجات أفقياً و20 درجة عمودياً" },
                    { value: "skewX(15deg)", description: "يميل العنصر أفقياً 15 درجة" },
                    { value: "skewY(15deg)", description: "يميل العنصر عمودياً 15 درجة" },
                    { value: "matrix(1, 0, 0, 1, 50, 50)", description: "تحويل شامل باستخدام مصفوفة 6 قيم" },
                    { value: "rotate(45deg) scale(1.5) translate(20px)", description: "تحويلات متعددة تُطبق بالترتيب" },
                    { value: "rotateX(45deg)", description: "يدور العنصر حول المحور X (ثلاثي الأبعاد)" },
                    { value: "rotateY(45deg)", description: "يدور العنصر حول المحور Y (ثلاثي الأبعاد)" },
                    { value: "rotateZ(45deg)", description: "يدور العنصر حول المحور Z (ثلاثي الأبعاد)" },
                    { value: "translate3d(10px, 20px, 30px)", description: "ينقل العنصر في الأبعاد الثلاثة" },
                    { value: "scale3d(1, 1.5, 2)", description: "يكبر العنصر في الأبعاد الثلاثة" },
                    { value: "rotate3d(1, 0, 0, 45deg)", description: "يدور العنصر حول محور مخصص (ثلاثي الأبعاد)" },
                    { value: "perspective(500px)", description: "يضيف منظوراً ثلاثي الأبعاد للعنصر" }
                ],
                freeInput: true
            },
            {
                name: "transform-origin",
                description: "يحدد نقطة المركز التي يدور أو يتكسر أو يتحرك حولها العنصر أثناء التحويل",
                values: [
                    { value: "center", description: "مركز العنصر (افتراضي)" },
                    { value: "top left", description: "أعلى الزاوية اليسرى" },
                    { value: "bottom right", description: "أسفل الزاوية اليمنى" },
                    { value: "50% 50%", description: "المركز" },
                    { value: "0% 0%", description: "أعلى اليسار" },
                    { value: "100% 100%", description: "أسفل اليمين" },
                    { value: "10px 20px", description: "10 بكسل من اليسار، 20 بكسل من الأعلى" }
                ],
                freeInput: true
            },
            {
                name: "transform-style",
                description: "يحدد كيف تتعامل العناصر الفرعية مع التحويلات ثلاثية الأبعاد (هل تحتفظ بموقعها ثلاثي الأبعاد أم تسطح)",
                values: [
                    { value: "flat", description: "تسطيح العناصر الفرعية في مستوى ثنائي الأبعاد (افتراضي)" },
                    { value: "preserve-3d", description: "تحتفظ العناصر الفرعية بموقعها ثلاثي الأبعاد" }
                ]
            },
            {
                name: "perspective",
                description: "يضيف منظوراً ثلاثي الأبعاد للعنصر، يجعل الأجزاء البعيدة تبدو أصغر",
                values: [
                    { value: "none", description: "بدون منظور (افتراضي)" },
                    { value: "500px", description: "منظور 500 بكسل (قيمة صغيرة تعطي تأثيراً قوياً)" },
                    { value: "1000px", description: "منظور 1000 بكسل (تأثير معتدل)" }
                ],
                freeInput: true
            },
            {
                name: "perspective-origin",
                description: "يحدد نقطة النظر (مكان العين) التي يُرى منها العنصر ثلاثي الأبعاد",
                values: [
                    { value: "center", description: "المركز (افتراضي)" },
                    { value: "left top", description: "أعلى اليسار" },
                    { value: "50% 50%", description: "المركز" },
                    { value: "10px 20px", description: "10 بكسل من اليسار، 20 بكسل من الأعلى" }
                ],
                freeInput: true
            },
            {
                name: "backface-visibility",
                description: "يحدد هل يظهر الوجه الخلفي للعنصر عند تدويره 180 درجة (مثل قلب بطاقة)",
                values: [
                    { value: "visible", description: "يظهر الوجه الخلفي (افتراضي)" },
                    { value: "hidden", description: "يخفي الوجه الخلفي (يبدو كأن العنصر اختفى عند الدوران)" }
                ]
            },
            {
                name: "translate",
                description: "خاصية منفصلة ومختصرة للنقل (بديل حديث يجعل translate مستقلة عن transform، فيسهل الجمع بينها وبين حركات أخرى بدون الكتابة داخل transform كاملة)",
                values: [
                    { value: "none", description: "بدون نقل (افتراضي)" },
                    { value: "50px", description: "نقل 50 بكسل أفقياً فقط" },
                    { value: "50px 100px", description: "نقل أفقي 50 بكسل، عمودي 100 بكسل" },
                    { value: "10px 20px 30px", description: "نقل ثلاثي الأبعاد (x, y, z)" }
                ],
                freeInput: true
            },
            {
                name: "rotate",
                description: "خاصية منفصلة للتدوير، مستقلة عن transform مما يسهّل الجمع بين تدوير وحركات أخرى معاً في CSS Animations",
                values: [
                    { value: "none", description: "بدون تدوير (افتراضي)" },
                    { value: "45deg", description: "تدوير 45 درجة حول المحور Z" },
                    { value: "x 45deg", description: "تدوير حول المحور X" },
                    { value: "1 1 0 45deg", description: "تدوير حول محور مخصص ثلاثي الأبعاد" }
                ],
                freeInput: true
            },
            {
                name: "scale",
                description: "خاصية منفصلة للتكبير/التصغير، مستقلة عن transform",
                values: [
                    { value: "none", description: "بدون تغيير حجم (افتراضي)" },
                    { value: "1.5", description: "تكبير بمقدار 1.5 مرة في الاتجاهين" },
                    { value: "2 0.5", description: "تكبير أفقي مضاعف، وتصغير عمودي للنصف" },
                    { value: "1 1 2", description: "تغيير حجم ثلاثي الأبعاد" }
                ],
                freeInput: true
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.transformsData = transformsData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = transformsData;
}