// ============================================================
// interactive-data.js
// العناصر التفاعلية (طي المحتوى، نوافذ الحوار)
// شرح الوظيفة (ماذا يفعل) وليس المعنى
// ============================================================

const interactiveData = [
    // ============================================================
    // عناصر تفاعلية
    // ============================================================

    // -------- details --------
    {
        tag: "details",
        description: "ينشئ عنصراً تفاعلياً يمكن فتحه وإغلاقه، يخفي محتوى إضافياً حتى يضغط المستخدم لعرضه، مفيد للأسئلة الشائعة",
        attributes: [
            {
                name: "open",
                description: "يجعل محتوى details مفتوحاً وظاهراً عند تحميل الصفحة بدلاً من كونه مطوياً",
                values: [
                    { value: "", description: "يفتح المحتوى تلقائياً (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "name",
                description: "يحدد مجموعة من عناصر details، عند فتح واحد في المجموعة يغلق الآخر تلقائياً، ينظم المحتوى القابل للطي",
                values: [
                    { value: "group1", description: "اسم المجموعة" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- summary --------
    {
        tag: "summary",
        description: "يحدد العنوان الظاهر دائماً لعنصر details، عند النقر عليه يفتح أو يغلق المحتوى المخفي",
        attributes: []
    },

    // -------- dialog --------
    {
        tag: "dialog",
        description: "ينشئ نافذة حوار أو نافذة منبثقة للتفاعل مع المستخدم، تظهر فوق محتوى الصفحة لجذب الانتباه",
        attributes: [
            {
                name: "open",
                description: "يجعل نافذة الحوار مفتوحة وظاهرة عند تحميل الصفحة، تظهر فوراً للمستخدم",
                values: [
                    { value: "", description: "يفتح النافذة تلقائياً (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "closedby",
                description: "يحدد الطرق المسموحة لإغلاق نافذة الحوار من طرف المستخدم، مثل الضغط خارجها أو زر Escape",
                values: [
                    { value: "any", description: "يسمح بالإغلاق بالنقر خارج النافذة أو بزر Escape" },
                    { value: "closerequest", description: "يسمح بالإغلاق فقط بزر Escape أو طلب إغلاق صريح، وليس بالنقر خارجها" },
                    { value: "none", description: "لا يسمح بإغلاق النافذة إلا عبر كود JavaScript صريح" }
                ]
            }
        ]
    }
];

// تصدير البيانات
if (typeof window !== 'undefined') {
    window.interactiveData = interactiveData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = interactiveData;
}