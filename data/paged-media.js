// ============================================================
// paged-media.js
// خصائص الطباعة والصفحات المطبوعة (Print & Paged Media) في CSS
// تتحكم في كيفية ظهور الصفحة عند طباعتها أو في وسائط الصفحات المطبوعة
// ============================================================

const pagedMediaData = [
    {
        tag: "page-break",
        description: "خصائص التحكم في فواصل الصفحات عند الطباعة",
        properties: [
            {
                name: "page-break-before",
                description: "يحدد إدراج فاصل صفحة قبل العنصر عند الطباعة",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "always", description: "إدراج فاصل صفحة دائماً" },
                    { value: "avoid", description: "تجنب فاصل الصفحة إن أمكن" },
                    { value: "left", description: "إدراج فاصل صفحة ليصبح العنصر في صفحة يسرى" },
                    { value: "right", description: "إدراج فاصل صفحة ليصبح العنصر في صفحة يمنى" }
                ]
            },
            {
                name: "page-break-after",
                description: "يحدد إدراج فاصل صفحة بعد العنصر عند الطباعة",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "always", description: "إدراج فاصل صفحة دائماً" },
                    { value: "avoid", description: "تجنب فاصل الصفحة إن أمكن" },
                    { value: "left", description: "إدراج فاصل صفحة ليصبح العنصر في صفحة يسرى" },
                    { value: "right", description: "إدراج فاصل صفحة ليصبح العنصر في صفحة يمنى" }
                ]
            },
            {
                name: "page-break-inside",
                description: "يحدد منع كسر العنصر عبر صفحتين (منع الفاصل داخله)",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "avoid", description: "تجنب كسر العنصر عبر صفحتين" }
                ]
            },
            {
                name: "orphans",
                description: "يحدد الحد الأدنى لعدد الأسطر التي يجب أن تبقى في أسفل الصفحة عند كسر الفقرة",
                values: [
                    { value: "2", description: "سطران على الأقل (افتراضي)" },
                    { value: "3", description: "ثلاثة أسطر على الأقل" }
                ],
                freeInput: true
            },
            {
                name: "widows",
                description: "يحدد الحد الأدنى لعدد الأسطر التي يجب أن تبقى في أعلى الصفحة عند كسر الفقرة",
                values: [
                    { value: "2", description: "سطران على الأقل (افتراضي)" },
                    { value: "3", description: "ثلاثة أسطر على الأقل" }
                ],
                freeInput: true
            },
            {
                name: "page",
                description: "يحدد اسم الصفحة التي سيظهر فيها العنصر (مستخدم مع @page)",
                values: [
                    { value: "auto", description: "تلقائي (افتراضي)" },
                    { value: "chapter", description: "يظهر العنصر في صفحة باسم 'chapter'" }
                ],
                freeInput: true
            },
            {
                name: "break-before / break-after / break-inside",
                description: "النسخة الحديثة والموحدة من page-break-*، تعمل عبر الطباعة وأيضاً عبر الأعمدة المتعددة (multi-column) والشبكات المجزأة، ويُفضّل استخدامها بدلاً من page-break-* القديمة",
                values: [
                    { value: "break-before: page", description: "فاصل صفحة قبل العنصر" },
                    { value: "break-after: avoid", description: "تجنب الفاصل بعد العنصر" },
                    { value: "break-inside: avoid", description: "منع كسر العنصر نفسه عبر صفحة أو عمود" },
                    { value: "break-before: column", description: "فاصل عمود (في تخطيط متعدد الأعمدة) قبل العنصر" }
                ],
                freeInput: true
            },
            {
                name: "@page (ملاحظة)",
                description: "قاعدة @page تُستخدم لتخصيص أبعاد وهوامش الصفحة المطبوعة نفسها، وتقبل محددات مثل :first أو :left/:right لتخصيص صفحات معينة",
                values: [
                    { value: "@page { size: A4; margin: 2cm; }", description: "تحديد حجم الصفحة A4 وهامش 2 سم" },
                    { value: "@page :first { margin-top: 5cm; }", description: "هامش مختلف للصفحة الأولى فقط" }
                ],
                freeInput: true
            }
        ]
    }
];

if (typeof window !== 'undefined') {
    window.pagedMediaData = pagedMediaData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = pagedMediaData;
}