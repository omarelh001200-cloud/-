// ============================================================
// transitions.js
// خصائص الانتقالات (Transitions) في CSS
// تتيح تغيير خصائص العنصر بشكل تدريجي وسلس عند حدوث تغيير (مثل تمرير الماوس)
// ============================================================

const transitionsData = [
    {
        tag: "transition",
        description: "اختصار لتحديد خصائص الانتقال (الخاصية، المدة، دالة التوقيت، التأخير) في سطر واحد",
        properties: [
            {
                name: "transition",
                description: "الخاصية المختصرة للانتقالات، تجمع كل الخصائص الفرعية",
                values: [
                    { value: "none", description: "بدون انتقال (افتراضي)" },
                    { value: "all 0.3s ease", description: "كل الخصائص تتغير خلال 0.3 ثانية بسلاسة" },
                    { value: "background-color 0.5s ease-in-out", description: "لون الخلفية فقط يتغير خلال 0.5 ثانية" },
                    { value: "opacity 0.4s ease-in 0.2s", description: "الشفافية تتغير خلال 0.4 ثانية مع تأخير 0.2 ثانية" },
                    { value: "transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)", description: "تحويلات باستخدام منحنى بيزييه مخصص" },
                    { value: "width 0.3s, height 0.3s, background-color 0.5s", description: "انتقالات متعددة لخصائص مختلفة" }
                ],
                freeInput: true
            },
            {
                name: "transition-property",
                description: "يحدد أي الخصائص ستتغير بتأثير الانتقال (يمكن تحديد خاصية واحدة أو عدة خصائص)",
                values: [
                    { value: "all", description: "جميع الخصائص القابلة للانتقال (افتراضي)" },
                    { value: "none", description: "لا شيء" },
                    { value: "width", description: "العرض فقط" },
                    { value: "opacity, transform", description: "الشفافية والتحويلات" },
                    { value: "background-color, color, border-color", description: "خصائص الألوان" }
                ],
                freeInput: true
            },
            {
                name: "transition-duration",
                description: "يحدد المدة الزمنية التي يستغرقها الانتقال من البداية إلى النهاية",
                values: [
                    { value: "0s", description: "فوري بدون انتقال (افتراضي)" },
                    { value: "0.3s", description: "0.3 ثانية" },
                    { value: "500ms", description: "500 مللي ثانية (نصف ثانية)" },
                    { value: "1s", description: "ثانية واحدة" },
                    { value: "2s", description: "ثانيتان" }
                ],
                freeInput: true
            },
            {
                name: "transition-timing-function",
                description: "يحدد منحنى سرعة الانتقال (كيف تتغير السرعة خلال المدة: ثابت، متسارع، متباطئ، إلخ)",
                values: [
                    { value: "ease", description: "يبدأ ببطء، يتسارع، ثم يتباطأ (افتراضي)" },
                    { value: "ease-in", description: "يبدأ ببطء ثم يتسارع" },
                    { value: "ease-out", description: "يبدأ سريعاً ثم يتباطأ" },
                    { value: "ease-in-out", description: "يبدأ ببطء، يتسارع، ثم يتباطأ (أكثر سلاسة من ease)" },
                    { value: "linear", description: "سرعة ثابتة من البداية إلى النهاية" },
                    { value: "step-start", description: "يتغير فوراً في البداية بدون انتقال" },
                    { value: "step-end", description: "يتغير فوراً في النهاية" },
                    { value: "steps(4, end)", description: "يتغير على 4 خطوات منفصلة" },
                    { value: "cubic-bezier(0.25, 0.1, 0.25, 1)", description: "منحنى بيزييه مخصص" }
                ]
            },
            {
                name: "transition-delay",
                description: "يحدد وقت التأخير قبل بدء الانتقال (مدة الانتظار قبل التغيير)",
                values: [
                    { value: "0s", description: "بدون تأخير (افتراضي)" },
                    { value: "0.2s", description: "تأخير 0.2 ثانية" },
                    { value: "500ms", description: "تأخير نصف ثانية" },
                    { value: "1s", description: "تأخير ثانية" }
                ],
                freeInput: true
            },
            {
                name: "transition-behavior",
                description: "يحدد هل يشمل الانتقال الخصائص المنفصلة (Discrete) مثل display أو visibility التي تتغير دفعة واحدة عادة بدلاً من تدريجياً، مفيد لعمل انتقال خروج سلس قبل display:none",
                values: [
                    { value: "normal", description: "لا انتقال للخصائص المنفصلة (افتراضي)" },
                    { value: "allow-discrete", description: "يسمح بتطبيق انتقال حتى على خصائص منفصلة مثل display" }
                ]
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.transitionsData = transitionsData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = transitionsData;
}