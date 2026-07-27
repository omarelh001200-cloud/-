// ============================================================
// animations.js
// خصائص الرسوم المتحركة (Animations) في CSS
// تتيح إنشاء حركات معقدة ومستمرة باستخدام @keyframes
// ============================================================

const animationsData = [
    {
        tag: "animation",
        description: "اختصار لتحديد جميع خصائص الرسوم المتحركة في سطر واحد",
        properties: [
            {
                name: "animation",
                description: "الخاصية المختصرة للرسوم المتحركة",
                values: [
                    { value: "none", description: "بدون رسوم متحركة (افتراضي)" },
                    { value: "slide 2s ease-in-out infinite", description: "حركة 'slide' لمدة 2 ثانية بسلاسة وبشكل لا نهائي" },
                    { value: "fade 1s forwards", description: "حركة 'fade' لمدة ثانية وتتوقف عند الحالة النهائية" },
                    { value: "spin 3s linear 0.5s 5", description: "حركة 'spin' لمدة 3 ثانية بسرعة ثابتة، تأخير 0.5 ثانية، تتكرر 5 مرات" },
                    { value: "bounce 0.8s ease-in-out infinite alternate", description: "حركة 'bounce' ذهاباً وإياباً بشكل لا نهائي" }
                ],
                freeInput: true
            },
            {
                name: "animation-name",
                description: "يحدد اسم الحركة التي تم تعريفها باستخدام @keyframes",
                values: [
                    { value: "none", description: "بدون حركة (افتراضي)" },
                    { value: "slideIn", description: "اسم الحركة المحددة في @keyframes" },
                    { value: "fadeOut", description: "اسم حركة آخر" }
                ],
                freeInput: true
            },
            {
                name: "animation-duration",
                description: "يحدد المدة الزمنية التي تستغرقها دورة واحدة من الحركة",
                values: [
                    { value: "0s", description: "فوري بدون حركة (افتراضي)" },
                    { value: "0.5s", description: "نصف ثانية" },
                    { value: "2s", description: "ثانيتان" },
                    { value: "300ms", description: "300 مللي ثانية" }
                ],
                freeInput: true
            },
            {
                name: "animation-timing-function",
                description: "يحدد منحنى سرعة الحركة (كيف تتغير السرعة خلال مدة الحركة)",
                values: [
                    { value: "ease", description: "يبدأ ببطء، يتسارع، ثم يتباطأ (افتراضي)" },
                    { value: "ease-in", description: "يبدأ ببطء ثم يتسارع" },
                    { value: "ease-out", description: "يبدأ سريعاً ثم يتباطأ" },
                    { value: "ease-in-out", description: "يبدأ ببطء، يتسارع، ثم يتباطأ" },
                    { value: "linear", description: "سرعة ثابتة" },
                    { value: "step-start", description: "يتغير فوراً في البداية" },
                    { value: "step-end", description: "يتغير فوراً في النهاية" },
                    { value: "steps(4)", description: "يتغير على 4 خطوات" },
                    { value: "cubic-bezier(0.25, 0.1, 0.25, 1)", description: "منحنى بيزييه مخصص" }
                ]
            },
            {
                name: "animation-delay",
                description: "يحدد وقت التأخير قبل بدء الحركة",
                values: [
                    { value: "0s", description: "بدون تأخير (افتراضي)" },
                    { value: "0.5s", description: "تأخير نصف ثانية" },
                    { value: "1s", description: "تأخير ثانية" }
                ],
                freeInput: true
            },
            {
                name: "animation-iteration-count",
                description: "يحدد عدد مرات تكرار الحركة",
                values: [
                    { value: "1", description: "مرة واحدة (افتراضي)" },
                    { value: "3", description: "ثلاث مرات" },
                    { value: "infinite", description: "لا نهائي (يتكرر إلى الأبد)" }
                ],
                freeInput: true
            },
            {
                name: "animation-direction",
                description: "يحدد اتجاه الحركة (طبيعي، معكوس، ذهاباً وإياباً)",
                values: [
                    { value: "normal", description: "اتجاه طبيعي من البداية إلى النهاية (افتراضي)" },
                    { value: "reverse", description: "اتجاه معكوس من النهاية إلى البداية" },
                    { value: "alternate", description: "ذهاباً (طبيعي) ثم إياباً (معكوس) بالتناوب" },
                    { value: "alternate-reverse", description: "معكوس ثم طبيعي بالتناوب" }
                ]
            },
            {
                name: "animation-fill-mode",
                description: "يحدد كيفية تطبيق أنماط الحركة قبل بدئها وبعد انتهائها",
                values: [
                    { value: "none", description: "لا تطبق الأنماط قبل أو بعد الحركة (افتراضي)" },
                    { value: "forwards", description: "يبقى العنصر على الحالة النهائية للحركة بعد انتهائها" },
                    { value: "backwards", description: "يطبق الحالة الأولية للحركة قبل بدئها (أثناء التأخير)" },
                    { value: "both", description: "يطبق both forwards و backwards معاً" }
                ]
            },
            {
                name: "animation-play-state",
                description: "يسمح بإيقاف الحركة مؤقتاً أو تشغيلها (يمكن التحكم بها بواسطة JavaScript)",
                values: [
                    { value: "running", description: "الحركة قيد التشغيل (افتراضي)" },
                    { value: "paused", description: "إيقاف الحركة مؤقتاً" }
                ]
            },
            {
                name: "animation-timeline",
                description: "يربط الحركة بجدول زمني خارجي (مثل تمرير الصفحة أو حركة الماوس) بدلاً من الوقت الثابت",
                values: [
                    { value: "auto", description: "جدول زمني تلقائي (افتراضي)" },
                    { value: "scroll()", description: "يربط الحركة بتمرير الصفحة" },
                    { value: "view()", description: "يربط الحركة بظهور العنصر في نطاق الرؤية" }
                ]
            },
            {
                name: "animation-range",
                description: "يحدد نطاق البداية والنهاية للحركة عندما تكون مرتبطة بـ animation-timeline (scroll/view)",
                values: [
                    { value: "normal", description: "النطاق الكامل الافتراضي" },
                    { value: "entry 0% cover 100%", description: "تبدأ الحركة عند دخول العنصر وتنتهي عند تغطيته الكاملة" },
                    { value: "0% 100%", description: "نطاق مخصص بالنسب المئوية" }
                ],
                freeInput: true
            },
            {
                name: "animation-composition",
                description: "يحدد كيفية دمج قيم عدة حركات تؤثر على نفس الخاصية في آن واحد",
                values: [
                    { value: "replace", description: "تستبدل القيمة السابقة (افتراضي)" },
                    { value: "add", description: "تُضاف القيمة إلى القيم الأخرى" },
                    { value: "accumulate", description: "تتراكم القيم مع بعضها" }
                ]
            },
            {
                name: "@keyframes (ملاحظة)",
                description: "قاعدة @keyframes هي التي تُعرّف مراحل الحركة نفسها (from/to أو نسب مئوية) قبل استدعائها بواسطة animation-name، مثال: @keyframes slide { from { left: 0; } to { left: 100px; } }",
                values: [
                    { value: "0% / from", description: "نقطة البداية للحركة" },
                    { value: "50%", description: "نقطة منتصف الحركة" },
                    { value: "100% / to", description: "نقطة النهاية للحركة" }
                ]
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.animationsData = animationsData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = animationsData;
}