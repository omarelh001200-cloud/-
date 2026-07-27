// ============================================================
// media-data.js
// عناصر الوسائط المتعددة (الصور، الفيديو، الصوت، الخرائط)
// شرح الوظيفة (ماذا يفعل) وليس المعنى
// ============================================================

const mediaData = [
    // ============================================================
    // عناصر الوسائط المتعددة الأساسية
    // ============================================================

    // -------- img --------
    {
        tag: "img",
        description: "يضيف صورة إلى الصفحة، يعرض محتوى بصرياً مثل الصور الفوتوغرافية، الرسومات، أو الأيقونات",
        attributes: [
            {
                name: "src",
                description: "يحدد مسار ملف الصورة، يخبر المتصفح أين يجد الصورة لعرضها في الصفحة",
                values: [
                    { value: "image.jpg", description: "صورة في نفس مجلد الصفحة" },
                    { value: "/images/photo.png", description: "صورة في مجلد images" },
                    { value: "https://example.com/pic.webp", description: "صورة من موقع آخر" }
                ],
                freeInput: true
            },
            {
                name: "alt",
                description: "يضيف نصاً بديلاً للصورة يظهر عندما لا تستطيع التحميل، يساعد المكفوفين ومحركات البحث في فهم محتوى الصورة",
                values: [
                    { value: "وصف الصورة", description: "نص يصف محتوى الصورة" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "يحدد عرض الصورة بالبكسل، يمنع الصورة من التسبب في تغيير حجم الصفحة أثناء التحميل",
                values: [
                    { value: "100", description: "عرض 100 بكسل" },
                    { value: "300", description: "عرض 300 بكسل" },
                    { value: "800", description: "عرض 800 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع الصورة بالبكسل، يحافظ على تناسق تخطيط الصفحة أثناء تحميل الصور",
                values: [
                    { value: "100", description: "ارتفاع 100 بكسل" },
                    { value: "300", description: "ارتفاع 300 بكسل" },
                    { value: "800", description: "ارتفاع 800 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "loading",
                description: "يحدد متى يتم تحميل الصورة، يؤخر تحميل الصور غير الظاهرة لتسريع ظهور الصفحة",
                values: [
                    { value: "lazy", description: "يؤخر تحميل الصورة حتى يقترب المستخدم من مكانها، يسرع تحميل الصفحة" },
                    { value: "eager", description: "يحمل الصورة فوراً بغض النظر عن مكانها (الافتراضي)" }
                ]
            },
            {
                name: "srcset",
                description: "يوفر عدة أحجام من الصورة، يسمح للمتصفح باختيار الحجم المناسب حسب شاشة المستخدم، يوفر البيانات",
                values: [
                    { value: "image- small.jpg 480w, image-medium.jpg 768w, image-large.jpg 1200w", description: "أحجام مختلفة للصورة" }
                ],
                freeInput: true
            },
            {
                name: "sizes",
                description: "يحدد حجم عرض الصورة حسب حجم الشاشة، يعمل مع srcset لاختيار الصورة المناسبة",
                values: [
                    { value: "(max-width: 600px) 480px, 800px", description: "حجم الصورة حسب عرض الشاشة" }
                ],
                freeInput: true
            },
            {
                name: "usemap",
                description: "يربط الصورة بخريطة تفاعلية معرّفة بعنصر map، يفعّل المناطق القابلة للنقر على الصورة",
                values: [
                    { value: "#map1", description: "يربط الصورة بالخريطة ذات الاسم map1" }
                ],
                freeInput: true
            },
            {
                name: "ismap",
                description: "يجعل الصورة كاملة قابلة للنقر كخريطة من جانب الخادم، يرسل إحداثيات النقرة للخادم (نادر الاستخدام حالياً)",
                values: [
                    { value: "", description: "يفعّل خاصية خريطة الخادم (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "crossorigin",
                description: "عند تحميل صورة من موقع آخر، يحدد كم من المعلومات يسمح للموقع الآخر برؤيتها",
                values: [
                    { value: "anonymous", description: "لا يرسل أي معلومات (كوكيز، هوية) للموقع الآخر" },
                    { value: "use-credentials", description: "يرسل معلومات المستخدم للموقع الآخر إذا كان يثق به" }
                ]
            },
            {
                name: "decoding",
                description: "يحدد كيف يفك المتصفح تشفير الصورة، يتحكم في توقيت ظهورها بالنسبة لباقي محتوى الصفحة",
                values: [
                    { value: "sync", description: "يفك تشفير الصورة فوراً، قد يؤخر ظهور بقية المحتوى" },
                    { value: "async", description: "يفك تشفير الصورة في الخلفية دون تأخير عرض بقية الصفحة" },
                    { value: "auto", description: "يترك المتصفح يقرر الطريقة الأنسب (افتراضي)" }
                ]
            }
        ]
    },

    // -------- video --------
    {
        tag: "video",
        description: "يضيف فيديو إلى الصفحة مع عناصر تحكم للتشغيل والإيقاف وضبط الصوت، يعرض محتوى مرئي متحرك",
        attributes: [
            {
                name: "src",
                description: "يحدد مسار ملف الفيديو، يخبر المتصفح أين يجد الفيديو لتشغيله",
                values: [
                    { value: "video.mp4", description: "فيديو في نفس مجلد الصفحة" },
                    { value: "/videos/clip.webm", description: "فيديو في مجلد videos" }
                ],
                freeInput: true
            },
            {
                name: "controls",
                description: "يعرض أزرار التحكم في الفيديو (تشغيل، إيقاف، صوت، تكبير)، يسمح للمستخدم بالتحكم في التشغيل",
                values: [
                    { value: "", description: "يعرض أزرار التحكم (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "autoplay",
                description: "يشغل الفيديو تلقائياً عند تحميل الصفحة، يجذب انتباه المستخدم فوراً (قد لا يعمل في بعض المتصفحات)",
                values: [
                    { value: "", description: "يشغل تلقائياً (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "loop",
                description: "يعيد تشغيل الفيديو تلقائياً عند انتهائه، يكرر المحتوى باستمرار مثل الفيديوهات القصيرة",
                values: [
                    { value: "", description: "يعيد التشغيل تلقائياً (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "muted",
                description: "يكتم صوت الفيديو عند التشغيل، مفيد للفيديوهات التي تشغل تلقائياً لتجنب إزعاج المستخدم",
                values: [
                    { value: "", description: "يكتم الصوت (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "poster",
                description: "يعرض صورة ثابتة قبل تشغيل الفيديو، توحي بمحتوى الفيديو وتجذب المستخدم للضغط للتشغيل",
                values: [
                    { value: "poster.jpg", description: "صورة غلاف الفيديو" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "يحدد عرض الفيديو بالبكسل، يتحكم في حجم الفيديو المعروض في الصفحة",
                values: [
                    { value: "640", description: "عرض 640 بكسل" },
                    { value: "854", description: "عرض 854 بكسل" },
                    { value: "1280", description: "عرض 1280 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع الفيديو بالبكسل، يحافظ على نسب العرض إلى الارتفاع",
                values: [
                    { value: "360", description: "ارتفاع 360 بكسل" },
                    { value: "480", description: "ارتفاع 480 بكسل" },
                    { value: "720", description: "ارتفاع 720 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "playsinline",
                description: "يمنع الفيديو من الدخول في وضع ملء الشاشة على الجوال، يجعله يعمل داخل الصفحة مباشرة",
                values: [
                    { value: "", description: "يمنع ملء الشاشة (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "preload",
                description: "يخبر المتصفح كم من الفيديو يحمّل مسبقاً قبل أن يضغط المستخدم للتشغيل",
                values: [
                    { value: "auto", description: "يحمّل الفيديو كاملاً مسبقاً إذا كان جهاز المستخدم يسمح بذلك" },
                    { value: "metadata", description: "يحمّل فقط معلومات الفيديو (المدة، الأبعاد) دون محتواه" },
                    { value: "none", description: "لا يحمّل شيئاً حتى يضغط المستخدم للتشغيل، يوفر البيانات" }
                ]
            },
            {
                name: "crossorigin",
                description: "عند تحميل فيديو من موقع آخر، يحدد كم من المعلومات يسمح للموقع الآخر برؤيتها",
                values: [
                    { value: "anonymous", description: "لا يرسل أي معلومات (كوكيز، هوية) للموقع الآخر" },
                    { value: "use-credentials", description: "يرسل معلومات المستخدم للموقع الآخر إذا كان يثق به" }
                ]
            }
        ]
    },

    // -------- audio --------
    {
        tag: "audio",
        description: "يضيف ملفاً صوتياً إلى الصفحة مع عناصر تحكم للتشغيل والإيقاف وضبط مستوى الصوت",
        attributes: [
            {
                name: "src",
                description: "يحدد مسار ملف الصوت، يخبر المتصفح أين يجد الملف الصوتي لتشغيله",
                values: [
                    { value: "audio.mp3", description: "ملف صوتي في نفس مجلد الصفحة" },
                    { value: "/sounds/song.wav", description: "ملف صوتي في مجلد sounds" }
                ],
                freeInput: true
            },
            {
                name: "controls",
                description: "يعرض أزرار التحكم في الصوت (تشغيل، إيقاف، صوت)، يسمح للمستخدم بالتحكم في التشغيل",
                values: [
                    { value: "", description: "يعرض أزرار التحكم (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "autoplay",
                description: "يشغل الصوت تلقائياً عند تحميل الصفحة (قد لا يعمل في بعض المتصفحات لحماية المستخدم)",
                values: [
                    { value: "", description: "يشغل تلقائياً (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "loop",
                description: "يعيد تشغيل الصوت تلقائياً عند انتهائه، يكرر المقطع الصوتي باستمرار",
                values: [
                    { value: "", description: "يعيد التشغيل تلقائياً (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "muted",
                description: "يكتم الصوت عند التشغيل، مفيد للصوتيات التي تشغل تلقائياً لتجنب إزعاج المستخدم",
                values: [
                    { value: "", description: "يكتم الصوت (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "preload",
                description: "يخبر المتصفح كم من الملف الصوتي يحمّل مسبقاً قبل أن يضغط المستخدم للتشغيل",
                values: [
                    { value: "auto", description: "يحمّل الملف كاملاً مسبقاً إذا كان جهاز المستخدم يسمح بذلك" },
                    { value: "metadata", description: "يحمّل فقط معلومات الملف (المدة) دون محتواه" },
                    { value: "none", description: "لا يحمّل شيئاً حتى يضغط المستخدم للتشغيل، يوفر البيانات" }
                ]
            }
        ]
    },

    // -------- source --------
    {
        tag: "source",
        description: "يحدد مصدراً بديلاً للوسائط (صوت أو فيديو) بصيغ مختلفة، يسمح للمتصفح باختيار الصيغة المناسبة له",
        attributes: [
            {
                name: "src",
                description: "يحدد مسار ملف الوسائط البديل، يقدم خياراً آخر إذا لم يدعم المتصفح الصيغة الأولى",
                values: [
                    { value: "video.webm", description: "ملف فيديو بصيغة WebM" },
                    { value: "audio.ogg", description: "ملف صوتي بصيغة OGG" }
                ],
                freeInput: true
            },
            {
                name: "type",
                description: "يحدد نوع الصيغة (MIME Type)، يساعد المتصفح في تحديد إذا كان يدعم هذا الملف قبل تحميله",
                values: [
                    { value: "video/mp4", description: "فيديو بصيغة MP4" },
                    { value: "video/webm", description: "فيديو بصيغة WebM" },
                    { value: "video/ogg", description: "فيديو بصيغة OGG" },
                    { value: "audio/mpeg", description: "صوت بصيغة MP3" },
                    { value: "audio/ogg", description: "صوت بصيغة OGG" },
                    { value: "audio/wav", description: "صوت بصيغة WAV" }
                ]
            },
            {
                name: "srcset",
                description: "يوفر عدة أحجام من الصورة لـ picture، يسمح باختيار الحجم المناسب حسب الشاشة",
                values: [
                    { value: "image-small.jpg 480w, image-large.jpg 1200w", description: "أحجام مختلفة للصورة" }
                ],
                freeInput: true
            },
            {
                name: "media",
                description: "يحدد متى يتم استخدام هذا المصدر حسب حجم الشاشة، يعمل مع picture لاختيار الصورة المناسبة",
                values: [
                    { value: "(max-width: 600px)", description: "يستخدم للشاشات الصغيرة" },
                    { value: "(min-width: 601px)", description: "يستخدم للشاشات الكبيرة" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- track --------
    {
        tag: "track",
        description: "يضيف ترجمة أو تعليقات نصية إلى فيديو أو صوت، يساعد في فهم المحتوى للمستخدمين الصم أو متعددي اللغات",
        attributes: [
            {
                name: "src",
                description: "يحدد مسار ملف الترجمة (بصيغة VTT)، يحتوي على النصوص المترجمة مع توقيتاتها",
                values: [
                    { value: "subtitles.vtt", description: "ملف ترجمة بصيغة VTT" }
                ],
                freeInput: true
            },
            {
                name: "kind",
                description: "يحدد نوع الترجمة أو التعليق، يخبر المتصفح كيف يعرض هذا الملف (ترجمة، وصف، فصول)",
                values: [
                    { value: "subtitles", description: "ترجمة نصية للحوار، تظهر في أسفل الفيديو" },
                    { value: "captions", description: "تعليقات توضيحية تشمل المؤثرات الصوتية، للمستخدمين الصم" },
                    { value: "descriptions", description: "وصف للمشاهد للمكفوفين، يقرأ بواسطة قارئ النص" },
                    { value: "chapters", description: "فصول للتنقل داخل الفيديو، يسمح بالانتقال لأجزاء محددة" },
                    { value: "metadata", description: "بيانات وصفية عن الفيديو، لا تظهر للمستخدم" }
                ]
            },
            {
                name: "srclang",
                description: "يحدد لغة الترجمة، يساعد المتصفح في اختيار الترجمة المناسبة حسب لغة المستخدم",
                values: [
                    { value: "ar", description: "لغة عربية" },
                    { value: "en", description: "لغة إنجليزية" },
                    { value: "fr", description: "لغة فرنسية" }
                ]
            },
            {
                name: "label",
                description: "يضيف اسماً للترجمة يظهر في قائمة الترجمات، يساعد المستخدم في اختيار الترجمة المناسبة",
                values: [
                    { value: "عربي", description: "اسم الترجمة العربية" },
                    { value: "English", description: "اسم الترجمة الإنجليزية" }
                ],
                freeInput: true
            },
            {
                name: "default",
                description: "يجعل هذه الترجمة هي الترجمة الافتراضية التي تظهر تلقائياً عند تشغيل الفيديو",
                values: [
                    { value: "", description: "يجعلها افتراضية (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            }
        ]
    },

    // -------- picture --------
    {
        tag: "picture",
        description: "يحتوي على عدة مصادر لصورة واحدة، يسمح للمتصفح باختيار الصورة المناسبة حسب حجم الشاشة أو نوع الجهاز",
        attributes: []
    },

    // -------- figure --------
    {
        tag: "figure",
        description: "يحتوي على محتوى مستقل مثل صورة أو رسم مع تعليق توضيحي، يربط المحتوى بالتعليق الخاص به",
        attributes: []
    },

    // -------- figcaption --------
    {
        tag: "figcaption",
        description: "يضيف تعليقاً أو وصفاً للصورة أو المحتوى داخل figure، يشرح محتوى الصورة أو مصدرها",
        attributes: []
    },

    // -------- map --------
    {
        tag: "map",
        description: "يعرّف خريطة تفاعلية على الصورة، يحدد مناطق قابلة للنقر تؤدي إلى روابط مختلفة حسب مكان النقر",
        attributes: [
            {
                name: "name",
                description: "يحدد اسم الخريطة، يربطها بالصورة عبر خاصية usemap لتفعيل المناطق التفاعلية",
                values: [
                    { value: "map1", description: "اسم الخريطة" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- area --------
    {
        tag: "area",
        description: "يحدد منطقة قابلة للنقر داخل خريطة الصورة، عند النقر على هذه المنطقة ينتقل المستخدم إلى رابط محدد",
        attributes: [
            {
                name: "shape",
                description: "يحدد شكل المنطقة التفاعلية على الصورة، يحدد مكان النقر الفعال",
                values: [
                    { value: "rect", description: "منطقة مستطيلة، تحدد بإحداثيات x1,y1,x2,y2" },
                    { value: "circle", description: "منطقة دائرية، تحدد بمركز ونصف قطر" },
                    { value: "poly", description: "منطقة مضلعة، تحدد بعدة نقاط" },
                    { value: "default", description: "المنطقة الافتراضية، تغطي كل الصورة" }
                ]
            },
            {
                name: "coords",
                description: "يحدد إحداثيات المنطقة التفاعلية، يحدد مكان النقر الفعال على الصورة",
                values: [
                    { value: "0,0,50,50", description: "إحداثيات مستطيل (x1,y1,x2,y2)" },
                    { value: "50,50,20", description: "إحداثيات دائرة (مركزx, مركزy, نصف القطر)" },
                    { value: "0,0,50,0,50,50,0,50", description: "إحداثيات مضلع (نقاط متعددة)" }
                ],
                freeInput: true
            },
            {
                name: "href",
                description: "يحدد رابط الوجهة عند النقر على المنطقة، ينتقل المستخدم إلى هذه الصفحة أو الموقع",
                values: [
                    { value: "https://example.com", description: "رابط خارجي" },
                    { value: "/page", description: "صفحة داخل الموقع" }
                ],
                freeInput: true
            },
            {
                name: "alt",
                description: "يضيف نصاً وصفياً للمنطقة يظهر عند تمرير الماوس، يساعد في فهم وظيفة المنطقة",
                values: [
                    { value: "وصف المنطقة", description: "نص يصف المنطقة التفاعلية" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- iframe --------
    {
        tag: "iframe",
        description: "يضمن صفحة HTML أخرى داخل الصفحة الحالية، يعرض محتوى من موقع آخر أو فيديو من يوتيوب",
        attributes: [
            {
                name: "src",
                description: "يحدد رابط الصفحة التي ستظهر داخل الإطار، يحدد المحتوى المضمن",
                values: [
                    { value: "https://www.youtube.com/embed/VIDEO_ID", description: "فيديو يوتيوب مضمن" },
                    { value: "https://example.com", description: "صفحة موقع آخر" },
                    { value: "page.html", description: "صفحة من نفس الموقع" }
                ],
                freeInput: true
            },
            {
                name: "width",
                description: "يحدد عرض الإطار بالبكسل، يتحكم في حجم المحتوى المضمن المعروض",
                values: [
                    { value: "640", description: "عرض 640 بكسل" },
                    { value: "854", description: "عرض 854 بكسل" },
                    { value: "100%", description: "عرض كامل (نسبة مئوية)" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع الإطار بالبكسل، يتحكم في حجم المحتوى المضمن المعروض",
                values: [
                    { value: "360", description: "ارتفاع 360 بكسل" },
                    { value: "480", description: "ارتفاع 480 بكسل" },
                    { value: "100%", description: "ارتفاع كامل (نسبة مئوية)" }
                ],
                freeInput: true
            },
            {
                name: "allowfullscreen",
                description: "يسمح للمحتوى المضمن بالدخول في وضع ملء الشاشة، مفيد للفيديوهات والمشغلات",
                values: [
                    { value: "", description: "يسمح بملء الشاشة (يكتب بدون قيمة)" }
                ],
                isBoolean: true
            },
            {
                name: "sandbox",
                description: "يفرض قيوداً أمنية على المحتوى المضمن، يمنع تنفيذ سكريبتات أو نماذج أو روابط ضارة",
                values: [
                    { value: "allow-scripts", description: "يسمح بتنفيذ السكريبتات" },
                    { value: "allow-forms", description: "يسمح بإرسال النماذج" },
                    { value: "allow-same-origin", description: "يسمح بمشاركة المصدر" },
                    { value: "allow-popups", description: "يسمح بفتح نوافذ منبثقة" }
                ],
                freeInput: true
            },
            {
                name: "loading",
                description: "يحدد متى يتم تحميل الإطار، يؤخر تحميل الإطارات غير الظاهرة لتسريع الصفحة",
                values: [
                    { value: "lazy", description: "يؤخر تحميل الإطار حتى يقترب المستخدم منه" },
                    { value: "eager", description: "يحمل الإطار فوراً (الافتراضي)" }
                ]
            },
            {
                name: "referrerpolicy",
                description: "يحدد هل يرسل المتصفح عنوان الصفحة الحالية للموقع المضمّن، يحمي الخصوصية",
                values: [
                    { value: "no-referrer", description: "لا يرسل أي معلومات عن الصفحة الحالية" },
                    { value: "origin", description: "يرسل اسم الموقع فقط دون الرابط الكامل" },
                    { value: "strict-origin-when-cross-origin", description: "يرسل اسم الموقع للمواقع الأخرى، والرابط كاملاً لنفس الموقع (افتراضي)" }
                ]
            },
            {
                name: "allow",
                description: "يمنح المحتوى المضمّن صلاحية استخدام ميزات معينة من المتصفح مثل الكاميرا أو الموقع الجغرافي",
                values: [
                    { value: "fullscreen", description: "يسمح بملء الشاشة" },
                    { value: "camera", description: "يسمح باستخدام الكاميرا" },
                    { value: "microphone", description: "يسمح باستخدام الميكروفون" },
                    { value: "geolocation", description: "يسمح بالوصول للموقع الجغرافي" },
                    { value: "autoplay", description: "يسمح بالتشغيل التلقائي للفيديو أو الصوت" }
                ],
                freeInput: true
            },
            {
                name: "name",
                description: "يحدد اسماً للإطار، يمكن استهدافه من رابط بخاصية target أو من كود JavaScript",
                values: [
                    { value: "myFrame", description: "اسم الإطار" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- embed --------
    {
        tag: "embed",
        description: "يضمن محتوى خارجياً مثل ملف PDF أو فيديو فلاش أو تطبيق، يعرض محتوى تفاعلي من مصادر خارجية",
        attributes: [
            {
                name: "src",
                description: "يحدد مسار الملف الخارجي الذي سيتم تضمينه، يحدد المحتوى المعروض",
                values: [
                    { value: "file.pdf", description: "ملف PDF" },
                    { value: "game.swf", description: "تطبيق فلاش" },
                    { value: "video.mp4", description: "فيديو" }
                ],
                freeInput: true
            },
            {
                name: "type",
                description: "يحدد نوع الملف المضمن (MIME Type)، يساعد المتصفح في اختيار المشغل المناسب",
                values: [
                    { value: "application/pdf", description: "ملف PDF" },
                    { value: "application/x-shockwave-flash", description: "تطبيق فلاش" },
                    { value: "video/mp4", description: "فيديو MP4" }
                ]
            },
            {
                name: "width",
                description: "يحدد عرض المحتوى المضمن بالبكسل أو النسبة المئوية، يتحكم في حجم العرض",
                values: [
                    { value: "640", description: "عرض 640 بكسل" },
                    { value: "100%", description: "عرض كامل" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع المحتوى المضمن بالبكسل أو النسبة المئوية، يتحكم في حجم الارتفاع",
                values: [
                    { value: "360", description: "ارتفاع 360 بكسل" },
                    { value: "100%", description: "ارتفاع كامل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- object --------
    {
        tag: "object",
        description: "يضمن مورداً خارجياً مثل PDF، فيديو، أو تطبيق، يمكن معالجته بواسطة إضافات المتصفح",
        attributes: [
            {
                name: "data",
                description: "يحدد مسار الملف الخارجي الذي سيتم تضمينه، يحدد المحتوى المعروض",
                values: [
                    { value: "file.pdf", description: "ملف PDF" },
                    { value: "video.mp4", description: "فيديو" },
                    { value: "image.svg", description: "صورة SVG" }
                ],
                freeInput: true
            },
            {
                name: "type",
                description: "يحدد نوع الملف المضمن (MIME Type)، يساعد المتصفح في اختيار المشغل المناسب",
                values: [
                    { value: "application/pdf", description: "ملف PDF" },
                    { value: "video/mp4", description: "فيديو MP4" },
                    { value: "image/svg+xml", description: "صورة SVG" }
                ]
            },
            {
                name: "width",
                description: "يحدد عرض المحتوى المضمن بالبكسل، يتحكم في حجم العرض",
                values: [
                    { value: "640", description: "عرض 640 بكسل" },
                    { value: "800", description: "عرض 800 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع المحتوى المضمن بالبكسل، يتحكم في حجم الارتفاع",
                values: [
                    { value: "360", description: "ارتفاع 360 بكسل" },
                    { value: "480", description: "ارتفاع 480 بكسل" }
                ],
                freeInput: true
            }
        ]
    },

    // -------- canvas --------
    {
        tag: "canvas",
        description: "يوفر مساحة فارغة يمكن الرسم عليها بواسطة JavaScript، يستخدم للرسوم المتحركة، الألعاب، والرسوم البيانية",
        attributes: [
            {
                name: "width",
                description: "يحدد عرض مساحة الرسم بالبكسل، يحدد دقة الرسم وليس فقط حجم العرض على الصفحة",
                values: [
                    { value: "300", description: "عرض 300 بكسل (الافتراضي)" },
                    { value: "800", description: "عرض 800 بكسل" }
                ],
                freeInput: true
            },
            {
                name: "height",
                description: "يحدد ارتفاع مساحة الرسم بالبكسل، يحدد دقة الرسم وليس فقط حجم العرض على الصفحة",
                values: [
                    { value: "150", description: "ارتفاع 150 بكسل (الافتراضي)" },
                    { value: "600", description: "ارتفاع 600 بكسل" }
                ],
                freeInput: true
            }
        ]
    }
];

// تصدير البيانات
if (typeof window !== 'undefined') {
    window.mediaData = mediaData;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = mediaData;
}