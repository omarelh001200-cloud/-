// ============================================================
// filters-effects.js
// خصائص المؤثرات البصرية (Filters & Effects) في CSS
// تتيح تطبيق تأثيرات بصرية على العناصر مثل التمويه، التدرج الرمادي، السطوع، التباين، والظلال
// ============================================================

const filtersEffectsData = [
    {
        tag: "filter",
        description: "يطبق تأثيرات بصرية على العنصر (صورة، نص، أو أي عنصر آخر)",
        properties: [
            {
                name: "filter",
                description: "الخاصية الرئيسية لتطبيق الفلاتر على العنصر",
                values: [
                    { value: "none", description: "بدون فلاتر (افتراضي)" },
                    { value: "blur(5px)", description: "تمويه بمقدار 5 بكسل" },
                    { value: "brightness(1.5)", description: "زيادة السطوع بمقدار 1.5 مرة" },
                    { value: "contrast(200%)", description: "زيادة التباين إلى 200%" },
                    { value: "grayscale(100%)", description: "تحويل إلى تدرج رمادي بالكامل" },
                    { value: "hue-rotate(90deg)", description: "تدوير درجة اللون 90 درجة" },
                    { value: "invert(100%)", description: "عكس الألوان بالكامل" },
                    { value: "opacity(0.5)", description: "شفافية 50%" },
                    { value: "saturate(300%)", description: "زيادة التشبع إلى 300%" },
                    { value: "sepia(100%)", description: "تحويل إلى تأثير الصور القديمة (سيبيا)" },
                    { value: "drop-shadow(5px 5px 5px rgba(0,0,0,0.5))", description: "ظل مسقط يشبه ظل الصور" },
                    { value: "url('filter.svg#blur')", description: "فلتر مخصص من ملف SVG" },
                    { value: "brightness(1.2) contrast(150%) blur(2px)", description: "فلاتر متعددة تُطبق بالترتيب" }
                ],
                freeInput: true
            },
            {
                name: "backdrop-filter",
                description: "يطبق فلاتر على الخلفية خلف العنصر (تأثير الزجاج المصنفر الشهير)",
                values: [
                    { value: "none", description: "بدون فلاتر (افتراضي)" },
                    { value: "blur(10px)", description: "تمويه الخلفية خلف العنصر بمقدار 10 بكسل" },
                    { value: "brightness(0.8)", description: "تعتيم الخلفية خلف العنصر" },
                    { value: "contrast(120%)", description: "زيادة تباين الخلفية" },
                    { value: "grayscale(50%)", description: "تدرج رمادي بنسبة 50%" },
                    { value: "hue-rotate(45deg)", description: "تدوير لون الخلفية" },
                    { value: "invert(30%)", description: "عكس ألوان الخلفية" },
                    { value: "saturate(200%)", description: "زيادة تشبع الخلفية" },
                    { value: "sepia(50%)", description: "تأثير سيبيا على الخلفية" },
                    { value: "blur(10px) brightness(0.8)", description: "فلاتر متعددة على الخلفية" }
                ],
                freeInput: true
            },
            {
                name: "-webkit-backdrop-filter (ملاحظة)",
                description: "متصفح Safari يتطلب البادئة -webkit- إلى جانب الخاصية القياسية backdrop-filter لضمان التوافق، ويجب أن يكون للعنصر خلفية شبه شفافة ليظهر التأثير بوضوح",
                values: [
                    { value: "-webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);", description: "كتابة الخاصيتين معاً لدعم أوسع" }
                ],
                freeInput: true
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.filtersEffectsData = filtersEffectsData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = filtersEffectsData;
}