// ============================================================
// generated-content.js
// خصائص المحتوى المُنشأ (Generated Content) في CSS
// تتيح إضافة محتوى نصي أو صوري قبل أو بعد العناصر باستخدام ::before و ::after
// ============================================================

const generatedContentData = [
    {
        tag: "content",
        description: "يحدد المحتوى الذي سيظهر في العناصر المُنشأة (::before و ::after)",
        properties: [
            {
                name: "content",
                description: "الخاصية الرئيسية لإضافة محتوى مُنشأ",
                values: [
                    { value: "none", description: "بدون محتوى (افتراضي)" },
                    { value: "normal", description: "محتوى طبيعي (افتراضي)" },
                    { value: "\"نص\"", description: "نص ثابت يظهر قبل أو بعد العنصر" },
                    { value: "\"? \"", description: "رمز أو حرف خاص" },
                    { value: "url('image.png')", description: "صورة تظهر كمحتوى" },
                    { value: "attr(href)", description: "يأخذ قيمة سمة href من العنصر الأصلي" },
                    { value: "counter(page)", description: "يعرض قيمة عداد (مثل أرقام الصفحات)" },
                    { value: "open-quote", description: "علامة تنصيص افتتاحية (حسب اللغة)" },
                    { value: "close-quote", description: "علامة تنصيص اختتامية (حسب اللغة)" },
                    { value: "no-open-quote", description: "يزيل علامة التنصيص الافتتاحية" },
                    { value: "no-close-quote", description: "يزيل علامة التنصيص الاختتامية" },
                    { value: "\"قبل: \" attr(data-tooltip)", description: "نص مع قيمة سمة" },
                    { value: "url('icon.svg') \" نص\"", description: "صورة ونص معاً" }
                ],
                freeInput: true
            },
            {
                name: "quotes",
                description: "يحدد علامات التنصيص المستخدمة مع open-quote و close-quote",
                values: [
                    { value: "auto", description: "علامات تنصيص تلقائية حسب اللغة (افتراضي)" },
                    { value: "\" \" \" \"", description: "علامات تنصيص مخصصة (زوجين للتداخل)" },
                    { value: "\"«\" \"»\" \"‹\" \"›\"", description: "علامات تنصيص فرنسية" },
                    { value: "\"“\" \"”\" \"‘\" \"’\"", description: "علامات تنصيص إنجليزية" }
                ],
                freeInput: true
            },
            {
                name: "counter-reset",
                description: "يُنشئ عداداً جديداً أو يُعيد تعيين قيمته إلى قيمة محددة",
                values: [
                    { value: "none", description: "بدون إعادة تعيين (افتراضي)" },
                    { value: "section", description: "يُنشئ عداداً باسم 'section' بقيمة 0" },
                    { value: "section 1", description: "يُنشئ عداداً بقيمة ابتدائية 1" },
                    { value: "section 1 subsection 0", description: "يُنشئ عدادين: section=1, subsection=0" }
                ],
                freeInput: true
            },
            {
                name: "counter-increment",
                description: "يزيد قيمة العداد بمقدار معين (عادة 1) في كل مرة يُستخدم",
                values: [
                    { value: "none", description: "بدون زيادة (افتراضي)" },
                    { value: "section", description: "يزيد عداد 'section' بمقدار 1" },
                    { value: "section 2", description: "يزيد عداد 'section' بمقدار 2" },
                    { value: "section 1 subsection 1", description: "يزيد عدادين" }
                ],
                freeInput: true
            },
            {
                name: "counter-set",
                description: "يُحدد قيمة العداد دون تغييرها (بدلاً من الزيادة أو إعادة التعيين)",
                values: [
                    { value: "none", description: "بدون تعيين (افتراضي)" },
                    { value: "section 5", description: "يُعيّن عداد 'section' إلى 5" }
                ],
                freeInput: true
            },
            {
                name: "counter() / counters()",
                description: "دالتان تُستخدمان داخل content لعرض قيمة العداد؛ counter() لعداد واحد بمستوى واحد، وcounters() لعرض تسلسل هرمي (مثل 1.2.3) مع فاصل مخصص",
                values: [
                    { value: "counter(section)", description: "يعرض قيمة العداد فقط" },
                    { value: "counter(section, upper-roman)", description: "يعرض القيمة بأرقام رومانية كبيرة" },
                    { value: "counters(section, '.')", description: "يعرض تسلسل العدادات المتداخلة مفصولة بنقطة، مثل 1.2.3" }
                ],
                freeInput: true
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.generatedContentData = generatedContentData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = generatedContentData;
}