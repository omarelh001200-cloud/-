// ============================================================
// custom-properties.js
// المتغيرات المخصصة (Custom Properties) في CSS
// تتيح تعريف قيم قابلة لإعادة الاستخدام وتحديثها بسهولة، مع دعم الميراث والتجاوز
// ============================================================

const customPropertiesData = [
    {
        tag: "custom-properties",
        description: "المتغيرات المخصصة (المعروفة أيضاً بـ CSS Variables) تبدأ بـ -- وتستخدم مع var()",
        properties: [
            {
                name: "--*",
                description: "أي اسم متغير مخصص يبدأ بشرطتين (--)، يمكن تخزين أي قيمة CSS فيه",
                values: [
                    { value: "--primary-color: #007bff", description: "متغير لون أساسي" },
                    { value: "--font-size-base: 16px", description: "متغير حجم خط أساسي" },
                    { value: "--spacing-unit: 8px", description: "متغير وحدة مسافات" },
                    { value: "--border-radius: 4px", description: "متغير نصف قطر الانحناء" },
                    { value: "--shadow: 0 2px 4px rgba(0,0,0,0.1)", description: "متغير ظل" },
                    { value: "--breakpoint-md: 768px", description: "متغير نقطة توقف للشاشات المتوسطة" },
                    { value: "--font-family-sans: 'Segoe UI', sans-serif", description: "متغير نوع خط" },
                    { value: "--transition-speed: 0.3s", description: "متغير سرعة الانتقال" },
                    { value: "--z-index-dropdown: 1000", description: "متغير ترتيب طبقات القوائم المنسدلة" },
                    { value: "--header-height: 60px", description: "متغير ارتفاع الرأس" }
                ],
                freeInput: true,
                isCustomProperty: true
            },
            {
                name: "var()",
                description: "دالة تستدعي قيمة متغير مخصص، يمكن استخدامها في أي خاصية CSS",
                values: [
                    { value: "var(--primary-color)", description: "يستخدم قيمة المتغير --primary-color" },
                    { value: "var(--font-size-base, 16px)", description: "يستخدم قيمة المتغير، مع قيمة احتياطية 16px إذا لم يُعرف" },
                    { value: "var(--spacing-unit, 8px)", description: "يستخدم قيمة المتغير مع قيمة احتياطية" },
                    { value: "var(--shadow, none)", description: "يستخدم قيمة المتغير أو none كاحتياطي" },
                    { value: "var(--z-index-dropdown, 100)", description: "يستخدم قيمة المتغير مع احتياطي" }
                ],
                freeInput: true
            },
            {
                name: "@property (ملاحظة)",
                description: "قاعدة @property تسمح بتعريف متغير مخصص بنوع بيانات محدد (مثل رقم أو لون) وقيمة أولية، وتحديد هل يرث القيمة من الأب أم لا، مما يتيح دمجه بسلاسة مع الحركات والانتقالات",
                values: [
                    { value: "syntax: '<color>'", description: "تحديد أن المتغير من نوع لون" },
                    { value: "inherits: false", description: "منع وراثة القيمة للعناصر الفرعية" },
                    { value: "initial-value: #000000", description: "القيمة الابتدائية إذا لم تُحدد" }
                ],
                freeInput: true
            },
            {
                name: "الوراثة والنطاق (ملاحظة)",
                description: "المتغيرات المخصصة تُعرَّف عادة على :root لتكون متاحة عالمياً في كل الصفحة، لكن يمكن إعادة تعريفها داخل أي محدد (selector) لتغيير قيمتها في نطاق ذلك العنصر وأبنائه فقط (تشبه الوراثة العادية في CSS)",
                values: [
                    { value: ":root { --primary-color: blue; }", description: "تعريف عام على مستوى الصفحة" },
                    { value: ".dark-theme { --primary-color: white; }", description: "إعادة تعريف داخل نطاق محدد" }
                ],
                freeInput: true
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.customPropertiesData = customPropertiesData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = customPropertiesData;
}