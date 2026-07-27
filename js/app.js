(function () {
  "use strict";

  var DATA = {
    html: htmlDictionary,
    css: cssDictionary,
    js: jsDictionary
  };

  var ACCENT = { html: "#e2793d", css: "#4f8ff0", js: "#f0c419" };
  var ACCENT_SOFT = {
    html: "rgba(226, 121, 61, 0.14)",
    css: "rgba(79, 143, 240, 0.14)",
    js: "rgba(240, 196, 25, 0.14)"
  };
  var LANG_LABEL = { html: "HTML", css: "CSS", js: "JavaScript" };

  var DICT_LANGS = ["html", "css", "js"];
  var ALL_CAT = "__ALL__"; // قيمة خاصة تمثل زر "الكل" في قائمة التصنيفات

  var STORAGE_KEY = "arDictAppState_v1";

  // ===== قواعد "المكان الصحيح" لعناصر HTML =====
  // كل وسم HTML له مكان طبيعي في شجرة المستند. هذا الجدول يعرف
  // أين يوضع كل وسم تلقائياً عند إضافته من لوحة التفاصيل.

  var HTML_HEAD_CATEGORY = "بيانات وصفية"; // base, link, meta, style, title => داخل <head>
  var HTML_ROOT_TERMS = { html: true, head: true, body: true }; // عناصر بنيوية جذرية

  // term => سلسلة الآباء المطلوبة، من الأقرب إلى الأبعد.
  // مثال: td يحتاج أولاً tr ثم table. إن لم يوجد tr يُنشأ، وإن لم توجد table تُنشأ أيضاً.
  var HTML_NEST_CHAIN = {
    td: ["tr", "table"],
    th: ["tr", "table"],
    tr: ["table"],
    thead: ["table"],
    tbody: ["table"],
    tfoot: ["table"],
    caption: ["table"],
    colgroup: ["table"],
    col: ["colgroup", "table"],
    li: ["ul"],
    dt: ["dl"],
    dd: ["dl"],
    option: ["select"],
    optgroup: ["select"],
    legend: ["fieldset"],
    track: ["video"],
    area: ["map"],
    source: ["picture"],
    summary: ["details"],
    rp: ["ruby"],
    rt: ["ruby"],
    figcaption: ["figure"]
  };

  // ===== نموذج البيانات: صفحات متعددة لكل لغة =====
  // كل لغة (html/css/js) يمكن أن تحتوي عدة "صفحات" مستقلة، لكل صفحة
  // معرّف واسم ومحتوى. المستخدم يحرر صفحة واحدة في كل مرة (activePageId).
  // زر "فتح المعاينة" يفتح نافذة/تبويب منفصلاً بالمتصفح يجمع الصفحة النشطة
  // الحالية من كل لغة (HTML/CSS/JS).

  function uid() {
    return "p_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function makePage(name, content) {
    return { id: uid(), name: name, content: content || "" };
  }

  function defaultPages() {
    return {
      html: [makePage("صفحة 1", "")],
      css: [makePage("صفحة 1", "")],
      js: [makePage("صفحة 1", "")]
    };
  }

  var state = {
    lang: "html",
    category: { html: null, css: null, js: null },
    query: { html: "", css: "", js: "" },
    pages: defaultPages(),
    activePageId: { html: null, css: null, js: null }
  };
  // تهيئة أولية للصفحة النشطة لكل لغة على أول صفحة موجودة
  DICT_LANGS.forEach(function (lang) {
    state.activePageId[lang] = state.pages[lang][0].id;
  });

  var els = {
    tabs: document.querySelectorAll(".tab"),
    workspace: document.getElementById("workspace"),
    dictView: document.getElementById("dictView"),
    menuBtn: document.getElementById("menuBtn"),
    drawerOverlay: document.getElementById("drawerOverlay"),
    sideDrawer: document.getElementById("sideDrawer"),
    drawerBackBtn: document.getElementById("drawerBackBtn"),
    drawerTitle: document.getElementById("drawerTitle"),
    drawerCloseBtn: document.getElementById("drawerCloseBtn"),
    drawerBody: document.querySelector(".drawer-body"),
    categoriesList: document.getElementById("categoriesList"),
    subcatList: document.getElementById("subcatList"),
    drawerEmpty: document.getElementById("drawerEmpty"),
    searchWrap: document.querySelector(".search-wrap"),
    searchInput: document.getElementById("searchInput"),
    searchCount: document.getElementById("searchCount"),
    filterElementsBtn: document.getElementById("filterElementsBtn"),
    overlay: document.getElementById("overlay"),
    detailPanel: document.getElementById("detailPanel"),
    closeBtn: document.getElementById("closeBtn"),
    detailStatus: document.getElementById("detailStatus"),
    detailTerm: document.getElementById("detailTerm"),
    detailArabic: document.getElementById("detailArabic"),
    detailExplanation: document.getElementById("detailExplanation"),
    detailExample: document.getElementById("detailExample"),
    liveTemplate: document.getElementById("liveTemplate"),
    varFields: document.getElementById("varFields"),
    okBtn: document.getElementById("okBtn"),
    detailsMiniBtn: document.getElementById("detailsMiniBtn"),
    okFeedback: document.getElementById("okFeedback"),
    cmdDock: document.getElementById("cmdDock"),
    cmdDockLabel: document.getElementById("cmdDockLabel"),
    cmdTextarea: document.getElementById("cmdTextarea"),
    pageTabsList: document.getElementById("pageTabsList"),
    addPageBtn: document.getElementById("addPageBtn"),
    pasteCmdBtn: document.getElementById("pasteCmdBtn"),
    copyCmdBtn: document.getElementById("copyCmdBtn"),
    saveStateBtn: document.getElementById("saveStateBtn"),
    clearCmdBtn: document.getElementById("clearCmdBtn"),
    expandCmdBtn: document.getElementById("expandCmdBtn"),
    openPreviewBtn: document.getElementById("openPreviewBtn"),
    fullscreenExitBtn: document.getElementById("fullscreenExitBtn"),
    miniOverlay: document.getElementById("miniOverlay"),
    miniModal: document.getElementById("miniModal"),
    miniModalTerm: document.getElementById("miniModalTerm"),
    miniModalCloseBtn: document.getElementById("miniModalCloseBtn"),
    miniTryBtn: document.getElementById("miniTryBtn"),
    selectorPickerOverlay: document.getElementById("selectorPickerOverlay"),
    selectorPickerModal: document.getElementById("selectorPickerModal"),
    selectorPickerCloseBtn: document.getElementById("selectorPickerCloseBtn"),
    selectorPickerList: document.getElementById("selectorPickerList"),
    selectorPickerInput: document.getElementById("selectorPickerInput"),
    selectorPickerConfirmBtn: document.getElementById("selectorPickerConfirmBtn"),
    previewOverlay: document.getElementById("previewOverlay"),
    previewModal: document.getElementById("previewModal"),
    previewFrame: document.getElementById("previewFrame"),
    previewRefreshBtn: document.getElementById("previewRefreshBtn"),
    previewMoveModeBtn: document.getElementById("previewMoveModeBtn"),
    previewMoveModeLabel: document.getElementById("previewMoveModeLabel"),
    previewResizeModeBtn: document.getElementById("previewResizeModeBtn"),
    previewResizeModeLabel: document.getElementById("previewResizeModeLabel"),
    moveModeHint: document.getElementById("moveModeHint"),
    previewMaximizeBtn: document.getElementById("previewMaximizeBtn"),
    previewMaximizeIcon: document.getElementById("previewMaximizeIcon"),
    previewMaximizeLabel: document.getElementById("previewMaximizeLabel"),
    previewCloseBtn: document.getElementById("previewCloseBtn")
  };

  // لغة القاموس المعروضة حالياً داخل القائمة الجانبية (تبقى مطابقة لآخر
  // تبويب HTML/CSS/JS تم اختياره)
  var dictLang = "html";

  // تفعيل/إلغاء تصفية "عناصر الكود فقط" لكل من CSS وJS بشكل مستقل (تبويب
  // HTML غير معني بهذي التصفية لأن عناصره هي نفسها الوسوم).
  var elementsFilterActive = { css: false, js: false };

  function detectedTagsInHtml() {
    var tags = {};
    listElementsInHtml().forEach(function (info) { tags[info.tag] = true; });
    return tags;
  }

  // القائمة الأساسية للغة مُعطاة، بعد تطبيق تصفية "عناصر الكود فقط" إن كانت
  // مفعّلة لتلك اللغة (لا تُطبَّق على html أصلاً).
  function baseList(lang) {
    var list = DATA[lang];
    if ((lang === "css" || lang === "js") && elementsFilterActive[lang]) {
      var tags = detectedTagsInHtml();
      list = list.filter(function (item) {
        return (item.elements || []).some(function (tag) { return tags[tag]; });
      });
    }
    return list;
  }

  function currentList() {
    return baseList(dictLang);
  }

  function applyAccent() {
    var lang = state.lang;
    document.documentElement.style.setProperty("--accent", ACCENT[lang]);
    document.documentElement.style.setProperty("--accent-soft", ACCENT_SOFT[lang]);
  }

  // ===== أدوات الصفحات (لكل لغة عدة صفحات) =====

  function getPage(lang, id) {
    var list = state.pages[lang];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function activePage(lang) {
    return getPage(lang, state.activePageId[lang]) || state.pages[lang][0];
  }

  function renderPageTabs(lang) {
    var list = state.pages[lang];
    var activeId = state.activePageId[lang];

    els.pageTabsList.innerHTML = list.map(function (p) {
      var isActive = p.id === activeId;
      return (
        '<span class="page-tab' + (isActive ? " active" : "") + '" data-id="' + escapeAttr(p.id) + '">' +
        '<span class="page-tab-name" data-role="select" data-id="' + escapeAttr(p.id) + '" title="' + escapeAttr(p.name) + ' — انقر مرتين لإعادة التسمية">' + escapeHtml(p.name) + "</span>" +
        (list.length > 1 ? '<span class="page-tab-del" data-role="delete" data-id="' + escapeAttr(p.id) + '" title="حذف الصفحة">×</span>' : "") +
        "</span>"
      );
    }).join("");

    Array.prototype.forEach.call(els.pageTabsList.querySelectorAll('[data-role="select"]'), function (el) {
      el.addEventListener("click", function () {
        switchActivePage(lang, el.dataset.id);
      });
      el.addEventListener("dblclick", function () {
        renamePage(lang, el.dataset.id);
      });
    });
    Array.prototype.forEach.call(els.pageTabsList.querySelectorAll('[data-role="delete"]'), function (el) {
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        deletePage(lang, el.dataset.id);
      });
    });
  }

  function switchActivePage(lang, id) {
    if (state.activePageId[lang] === id) return;
    state.activePageId[lang] = id;
    if (state.lang === lang) {
      els.cmdTextarea.value = activePage(lang).content;
    }
    renderPageTabs(lang);
    scheduleAutosave();
  }

  function renamePage(lang, id) {
    var page = getPage(lang, id);
    if (!page) return;
    var next = window.prompt("اسم الصفحة:", page.name);
    if (next === null) return;
    next = next.trim();
    if (next) page.name = next;
    renderPageTabs(lang);
    scheduleAutosave();
  }

  function addNewPage(lang) {
    var count = state.pages[lang].length + 1;
    var name = window.prompt("اسم الصفحة الجديدة:", "صفحة " + count);
    if (name === null) return;
    name = name.trim() || ("صفحة " + count);
    var page = makePage(name, "");
    state.pages[lang].push(page);
    state.activePageId[lang] = page.id;
    if (state.lang === lang) {
      els.cmdTextarea.value = "";
      els.cmdTextarea.focus();
    }
    renderPageTabs(lang);
    scheduleAutosave();
  }

  function deletePage(lang, id) {
    var list = state.pages[lang];
    if (list.length <= 1) return; // يجب أن تبقى صفحة واحدة على الأقل
    var idx = list.findIndex(function (p) { return p.id === id; });
    if (idx === -1) return;
    var wasActive = state.activePageId[lang] === id;
    list.splice(idx, 1);

    if (wasActive) {
      var newActive = list[Math.max(0, idx - 1)];
      state.activePageId[lang] = newActive.id;
      if (state.lang === lang) els.cmdTextarea.value = newActive.content;
    }

    renderPageTabs(lang);
    scheduleAutosave();
  }

  // ===== القائمة الجانبية المنزلقة (Drawer): التصنيفات ثم مصطلحات التصنيف =====

  function openDrawer() {
    renderDrawer();
    els.sideDrawer.classList.add("open");
    els.drawerOverlay.classList.add("show");
    els.menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    els.sideDrawer.classList.remove("open");
    els.drawerOverlay.classList.remove("show");
    els.menuBtn.setAttribute("aria-expanded", "false");
  }

  function toggleDrawer() {
    if (els.sideDrawer.classList.contains("open")) {
      closeDrawer();
    } else {
      openDrawer();
    }
  }

  function renderDrawer() {
    var query = state.query[dictLang].trim();
    var cat = state.category[dictLang];

    if (query) {
      renderDrawerResults("نتائج البحث", filteredItems(dictLang));
    } else if (cat === ALL_CAT) {
      renderDrawerResults("الكل", currentList());
    } else if (cat) {
      renderDrawerResults(cat, currentList().filter(function (item) { return item.category === cat; }));
    } else {
      renderDrawerCategories();
    }
  }

  function renderDrawerCategories() {
    var list = currentList();
    var counts = {};
    list.forEach(function (item) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    var categories = Object.keys(counts);

    els.drawerTitle.textContent = "التصنيفات";
    els.drawerBackBtn.hidden = true;
    els.drawerEmpty.hidden = true;
    els.subcatList.hidden = true;
    els.categoriesList.hidden = false;
    els.drawerBody.scrollTop = 0;

    var html = '<button class="cat-btn cat-btn-all" data-cat="' + ALL_CAT + '">الكل' +
      '<span class="cat-count">' + list.length + "</span></button>";

    html += categories.map(function (cat) {
      return (
        '<button class="cat-btn" data-cat="' + escapeAttr(cat) + '">' + escapeHtml(cat) +
        '<span class="cat-count">' + counts[cat] + "</span></button>"
      );
    }).join("");

    els.categoriesList.innerHTML = html;

    Array.prototype.forEach.call(els.categoriesList.querySelectorAll(".cat-btn"), function (btn) {
      btn.addEventListener("click", function () {
        state.category[dictLang] = btn.dataset.cat;
        renderDrawer();
      });
    });
  }

  function renderDrawerResults(title, list) {
    els.drawerTitle.textContent = title;
    els.drawerBackBtn.hidden = false;
    els.categoriesList.hidden = true;
    els.subcatList.hidden = false;
    els.drawerBody.scrollTop = 0;

    if (list.length === 0) {
      els.subcatList.innerHTML = "";
      els.drawerEmpty.hidden = false;
      return;
    }
    els.drawerEmpty.hidden = true;

    els.subcatList.innerHTML = list.map(function (item, idx) {
      return (
        '<button class="subcat-item" data-idx="' + idx + '">' +
        '<span class="subcat-item-term">' + escapeHtml(item.term) + "</span>" +
        '<span class="subcat-item-ar">' + escapeHtml(item.arabic || "") + "</span>" +
        "</button>"
      );
    }).join("");

    Array.prototype.forEach.call(els.subcatList.querySelectorAll(".subcat-item"), function (btn, i) {
      btn.addEventListener("click", function () {
        openDetail(list[i]);
        closeDrawer();
      });
    });
  }

  els.menuBtn.addEventListener("click", toggleDrawer);
  els.drawerOverlay.addEventListener("click", closeDrawer);
  els.drawerCloseBtn.addEventListener("click", closeDrawer);

  els.drawerBackBtn.addEventListener("click", function () {
    if (state.query[dictLang].trim()) {
      state.query[dictLang] = "";
      els.searchInput.value = "";
      updateSearchCount();
    } else {
      state.category[dictLang] = null;
    }
    renderDrawer();
  });

  function filteredItems(lang) {
    lang = lang || dictLang;
    var list = baseList(lang);
    var q = state.query[lang].trim().toLowerCase();
    var cat = state.category[lang];
    if (cat === ALL_CAT) cat = null;

    return list.filter(function (item) {
      if (cat !== null && item.category !== cat) return false;
      if (!q) return true;
      if (item.term.toLowerCase().indexOf(q) !== -1) return true;
      if ((item.arabic || "").toLowerCase().indexOf(q) !== -1) return true;
      // مرادفات إضافية (عربي/إنجليزي/فرنسي) من data/search-dictionary.js —
      // تسمح مثلاً بإيجاد div عبر "حاوية"، أو background-color عبر "لون الخلفية"
      if (window.SearchDictionary && window.SearchDictionary.queryMatchesTerm(item.term, q)) return true;
      return false;
    });
  }

  function updateSearchCount() {
    var q = state.query[dictLang].trim();
    els.searchCount.textContent = q ? filteredItems(dictLang).length + " نتيجة" : "";
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function escapeAttr(str) { return escapeHtml(str); }

  // ===== لوحة التفاصيل =====

  var activeItem = null;
  var activeItemLang = "html";
  var varValues = {};

  function openDetail(item) {
    activeItem = item;
    activeItemLang = dictLang;
    varValues = {};
    (item.variables || []).forEach(function (v) {
      varValues[v.key] = v.default != null ? v.default : "";
    });

    els.detailStatus.textContent = item.status === "deprecated" ? "قديم / متروك" : "مستخدم حالياً";
    els.detailStatus.className = "detail-status " + (item.status === "deprecated" ? "deprecated" : "current");
    els.detailTerm.textContent = item.term;
    els.detailArabic.textContent = item.arabic || "";
    els.detailExplanation.textContent = item.explanation || "";
    els.detailExample.textContent = item.example || "";

    renderVarFields(item);
    renderLiveTemplate(item);

    els.detailPanel.classList.add("open");
    els.overlay.classList.add("show");
    els.detailBody = els.detailPanel.querySelector(".detail-body");
    if (els.detailBody) els.detailBody.scrollTop = 0;
  }

  function closeDetail() {
    els.detailPanel.classList.remove("open");
    els.overlay.classList.remove("show");
  }

  // ===== مكتبة "قيم جاهزة" (data/*-variables-library.js) =====
  // كل لغة لها مكتبة قيم جاهزة منفصلة عن قاموس المصطلحات. القائمة المنسدلة
  // "قيم جاهزة" لا تظهر إلا للحقول التي تستحقها فعلاً: مصطلح CSS مرتبط
  // بمجموعة قيم مطابقة (كـ color -> الألوان، font-size -> أحجام الخط)،
  // أو سمة HTML/JS معروفة القيم (كـ input.type -> أنواع الإدخال).
  // أي حقل لا يوجد له تطابق (نص حر، أرقام، أسماء متغيرات...) لا يحصل على الزر إطلاقاً.

  var VALUE_LIBRARIES = {
    html: (typeof HTMLVariables !== "undefined") ? HTMLVariables : null,
    css: (typeof CSSVariables !== "undefined") ? CSSVariables : null,
    js: (typeof JavaScriptVariables !== "undefined") ? JavaScriptVariables : null
  };

  var valueLibraryCache = {};

  // يحوّل الكائن المتشعب لمكتبة القيم إلى مصفوفة تصنيفات مسطّحة:
  // [{ group: "colors", items: [{ path: "popular.crimson", value: "#DC143C" }, ...] }, ...]
  function flattenValueLibrary(lib) {
    if (!lib) return [];
    var groups = [];
    Object.keys(lib).forEach(function (groupKey) {
      if (groupKey === "quick") return; // اختصارات مكررة من نفس القيم، نتجاهلها لمنع التكرار
      var root = lib[groupKey];
      if (root === null || typeof root !== "object") return;
      var items = [];
      (function walk(node, prefix) {
        Object.keys(node).forEach(function (key) {
          var val = node[key];
          var path = prefix ? prefix + "." + key : key;
          if (typeof val === "string" || typeof val === "number") {
            items.push({ path: path, value: String(val) });
          } else if (val && typeof val === "object" && !Array.isArray(val)) {
            walk(val, path);
          }
        });
      })(root, "");
      if (items.length) groups.push({ group: groupKey, items: items });
    });
    return groups;
  }

  function getValueGroups(lang) {
    if (!valueLibraryCache[lang]) {
      valueLibraryCache[lang] = flattenValueLibrary(VALUE_LIBRARIES[lang]);
    }
    return valueLibraryCache[lang];
  }

  // ===== جداول مطابقة "أي حقل يستحق أي قيم" =====
  // CSS: كل عناصر قاموس CSS متغيّرها مفتاحه دائماً "value"، لذا المطابقة تتم
  // عبر term (اسم الخاصية). كل مدخلة: { g: اسم المجموعة الرئيسية, p: مسار فرعي اختياري }
  var CSS_TERM_MAP = {
    // نموذج الصندوق
    "width": [{ g: "sizes", p: "spacing" }, { g: "sizes", p: "common" }],
    "height": [{ g: "sizes", p: "spacing" }, { g: "sizes", p: "common" }],
    "min-width": [{ g: "sizes", p: "spacing" }, { g: "sizes", p: "common" }],
    "max-width": [{ g: "sizes", p: "spacing" }, { g: "sizes", p: "common" }],
    "min-height": [{ g: "sizes", p: "spacing" }, { g: "sizes", p: "common" }],
    "max-height": [{ g: "sizes", p: "spacing" }, { g: "sizes", p: "common" }],
    "margin": [{ g: "sizes", p: "spacing" }],
    "margin-top": [{ g: "sizes", p: "spacing" }],
    "margin-right": [{ g: "sizes", p: "spacing" }],
    "margin-bottom": [{ g: "sizes", p: "spacing" }],
    "margin-left": [{ g: "sizes", p: "spacing" }],
    "padding": [{ g: "sizes", p: "spacing" }],
    "padding-top": [{ g: "sizes", p: "spacing" }],
    "padding-right": [{ g: "sizes", p: "spacing" }],
    "padding-bottom": [{ g: "sizes", p: "spacing" }],
    "padding-left": [{ g: "sizes", p: "spacing" }],
    "border": [{ g: "borders", p: "widths" }],
    "border-width": [{ g: "borders", p: "widths" }],
    "border-style": [{ g: "borders", p: "styles" }],
    "border-color": [{ g: "colors" }],
    "border-radius": [{ g: "borders", p: "radius" }],
    "box-sizing": [{ g: "layout", p: "boxSizing" }],
    "outline": [{ g: "borders", p: "outline" }],
    "outline-offset": [{ g: "sizes", p: "spacing" }],

    // الطباعة والنصوص
    "font-size": [{ g: "fontSizes", p: "absolute" }, { g: "fontSizes", p: "relative" }],
    "font-weight": [{ g: "fontSizes", p: "weights" }],
    "font-style": [{ g: "fontSizes", p: "styles" }],
    "line-height": [{ g: "fontSizes", p: "lineHeight" }],
    "letter-spacing": [{ g: "fontSizes", p: "letterSpacing" }],
    "word-spacing": [{ g: "fontSizes", p: "wordSpacing" }],
    "text-align": [{ g: "fontSizes", p: "align" }],
    "text-decoration": [{ g: "fontSizes", p: "decorations" }],
    "text-transform": [{ g: "fontSizes", p: "transforms" }],
    "text-indent": [{ g: "sizes", p: "spacing" }],
    "text-shadow": [{ g: "effects", p: "textShadows" }],
    "vertical-align": [{ g: "tables", p: "verticalAlign" }],
    "direction": [{ g: "fontSizes", p: "direction" }],

    // الألوان والخلفيات
    "color": [{ g: "colors" }],
    "background": [{ g: "colors" }],
    "background-color": [{ g: "colors" }],
    "background-position": [{ g: "layout", p: "objectPosition" }],
    "opacity": [{ g: "effects", p: "opacity" }],
    "caret-color": [{ g: "colors" }],

    // التموضع والتخطيط
    "display": [{ g: "layout", p: "display" }],
    "position": [{ g: "layout", p: "position" }],
    "top": [{ g: "sizes", p: "spacing" }],
    "right": [{ g: "sizes", p: "spacing" }],
    "bottom": [{ g: "sizes", p: "spacing" }],
    "left": [{ g: "sizes", p: "spacing" }],
    "float": [{ g: "layout", p: "float" }],
    "clear": [{ g: "layout", p: "clear" }],
    "z-index": [{ g: "sizes", p: "zIndex" }],
    "overflow": [{ g: "layout", p: "overflow" }],
    "overflow-x": [{ g: "layout", p: "overflow" }],
    "overflow-y": [{ g: "layout", p: "overflow" }],
    "visibility": [{ g: "misc", p: "visibility" }],
    "object-fit": [{ g: "layout", p: "objectFit" }],
    "object-position": [{ g: "layout", p: "objectPosition" }],

    // Flexbox
    "flex-direction": [{ g: "layout", p: "flex.direction" }],
    "flex-wrap": [{ g: "layout", p: "flex.wrap" }],
    "justify-content": [{ g: "layout", p: "flex.justify" }],
    "align-items": [{ g: "layout", p: "flex.align" }],
    "align-content": [{ g: "layout", p: "flex.alignContent" }],
    "align-self": [{ g: "layout", p: "flex.align" }],
    "flex-basis": [{ g: "sizes", p: "spacing" }],
    "gap": [{ g: "sizes", p: "spacing" }],
    "row-gap": [{ g: "sizes", p: "spacing" }],
    "column-gap": [{ g: "sizes", p: "spacing" }],

    // Grid
    "grid-auto-flow": [{ g: "layout", p: "grid.autoFlow" }],
    "grid-auto-columns": [{ g: "layout", p: "grid.autoColumns" }],
    "grid-auto-rows": [{ g: "layout", p: "grid.autoRows" }],
    "justify-items": [{ g: "layout", p: "grid.justify" }],
    "justify-self": [{ g: "layout", p: "grid.justify" }],

    // الانتقالات والحركة
    "transition-property": [{ g: "effects", p: "transitions.property" }],
    "transition-duration": [{ g: "effects", p: "transitions.duration" }],
    "transition-timing-function": [{ g: "effects", p: "transitions.timing" }],
    "transition-delay": [{ g: "effects", p: "transitions.duration" }],
    "animation-name": [{ g: "effects", p: "animations.names" }],
    "animation-duration": [{ g: "effects", p: "animations.duration" }],
    "animation-timing-function": [{ g: "effects", p: "transitions.timing" }],
    "animation-delay": [{ g: "effects", p: "animations.duration" }],
    "animation-iteration-count": [{ g: "effects", p: "animations.iteration" }],
    "animation-direction": [{ g: "effects", p: "animations.direction" }],
    "animation-fill-mode": [{ g: "effects", p: "animations.fillMode" }],

    // القوائم والجداول
    "list-style-type": [{ g: "lists", p: "types" }],
    "list-style-position": [{ g: "lists", p: "positions" }],
    "border-collapse": [{ g: "tables", p: "borderCollapse" }],
    "border-spacing": [{ g: "sizes", p: "spacing" }],
    "table-layout": [{ g: "tables", p: "layout" }],
    "empty-cells": [{ g: "tables", p: "emptyCells" }],

    // محتوى مولّد وواجهة مستخدم
    "content": [{ g: "misc", p: "content" }],
    "cursor": [{ g: "interaction", p: "cursor" }],
    "pointer-events": [{ g: "interaction", p: "pointerEvents" }],
    "user-select": [{ g: "interaction", p: "userSelect" }],
    "scroll-behavior": [{ g: "misc", p: "scroll.behavior" }],

    // فلاتر وتأثيرات بصرية
    "box-shadow": [{ g: "effects", p: "shadows" }],
    "filter": [{ g: "effects", p: "filters" }],
    "backdrop-filter": [{ g: "effects", p: "filters" }],

    // SVG
    "fill": [{ g: "colors" }],
    "fill-opacity": [{ g: "effects", p: "opacity" }],
    "stroke": [{ g: "colors" }],
    "stroke-width": [{ g: "borders", p: "widths" }],
    "stroke-opacity": [{ g: "effects", p: "opacity" }],

    // التمرير الحديث
    "scroll-snap-type": [{ g: "misc", p: "scroll.snapType" }],
    "scroll-snap-align": [{ g: "misc", p: "scroll.snapAlign" }],
    "scroll-margin": [{ g: "sizes", p: "spacing" }],
    "scroll-padding": [{ g: "sizes", p: "spacing" }],

    // استعلامات الحاوية
    "container-type": [{ g: "misc", p: "container.type" }],

    // خصائص حديثة أخرى
    "accent-color": [{ g: "colors" }],
    "color-scheme": [{ g: "media", p: "colorScheme" }],
    "inset": [{ g: "sizes", p: "spacing" }],

    // قواعد شرطية
    "@media": [{ g: "media" }]
  };

  // HTML وJS: المفتاح "term.varKey" لأن نفس المفتاح (value/type...) يعني أشياء
  // مختلفة حسب المصطلح (input.type يختلف عن source.type مثلاً)
  var HTML_FIELD_MAP = {
    "link.rel": [{ g: "attributeValues", p: "rel" }],
    "form.method": [{ g: "attributeValues", p: "method" }],
    "input.type": [{ g: "attributeValues", p: "inputTypes" }],
    "track.kind": [{ g: "attributeValues", p: "kind" }],
    "source.type": [{ g: "mimeTypes" }],
    "bdo.dir": [{ g: "attributeValues", p: "dir" }],
    "area.shape": [{ g: "attributeValues", p: "shape" }],
    "meta.name": [{ g: "metaTags" }]
  };

  var JS_FIELD_MAP = {
    "addEventListener.event": [{ g: "events", p: "types" }],
    "removeEventListener.event": [{ g: "events", p: "types" }]
  };

  // يبني قائمة تصنيفات مسطّحة (لعرضها في القائمة المنسدلة) مطابقة فقط
  // لحقل معيّن، بالاعتماد على جداول المطابقة أعلاه. يُعيد [] إن لم يوجد تطابق.
  function getMatchedGroupsForField(lang, item, varKey) {
    var rules;
    if (lang === "css") {
      rules = CSS_TERM_MAP[item.term];
    } else if (lang === "html") {
      rules = HTML_FIELD_MAP[item.term + "." + varKey];
    } else if (lang === "js") {
      rules = JS_FIELD_MAP[item.term + "." + varKey];
    }
    if (!rules || !rules.length) return [];

    var allGroups = getValueGroups(lang);
    var result = [];
    rules.forEach(function (rule) {
      var groupData = allGroups.filter(function (g) { return g.group === rule.g; })[0];
      if (!groupData) return;
      var items = !rule.p
        ? groupData.items
        : groupData.items.filter(function (it) {
            return it.path === rule.p || it.path.indexOf(rule.p + ".") === 0;
          });
      if (!items.length) return;
      var label = rule.p ? rule.g + " · " + rule.p.split(".").join(" · ") : rule.g;
      result.push({ group: label, items: items });
    });
    return result;
  }

  var openValuePanelKey = null; // مفتاح المتغير الذي قائمته المنسدلة مفتوحة حالياً

  function closeValuePanel() {
    openValuePanelKey = null;
    var panel = els.varFields.querySelector(".var-value-panel.open");
    if (panel) panel.classList.remove("open");
    var btn = els.varFields.querySelector(".var-value-btn.active");
    if (btn) btn.classList.remove("active");
  }

  function renderValuePanelList(panel, groups, filterText) {
    var q = (filterText || "").trim().toLowerCase();
    var html = "";
    groups.forEach(function (g) {
      var matched = g.items.filter(function (it) {
        if (!q) return true;
        return it.path.toLowerCase().indexOf(q) !== -1 || it.value.toLowerCase().indexOf(q) !== -1;
      });
      if (!matched.length) return;
      html += '<div class="var-value-group-title">' + escapeHtml(g.group) + "</div>";
      matched.slice(0, 200).forEach(function (it) {
        var swatch = /^#[0-9a-fA-F]{3,8}$/.test(it.value)
          ? '<span class="var-value-swatch" style="background:' + escapeAttr(it.value) + '"></span>'
          : "";
        html +=
          '<button type="button" class="var-value-item" data-value="' + escapeAttr(it.value) + '">' +
          swatch +
          '<span class="var-value-path">' + escapeHtml(it.path) + "</span>" +
          '<span class="var-value-val">' + escapeHtml(it.value) + "</span>" +
          "</button>";
      });
    });
    panel.querySelector(".var-value-list").innerHTML =
      html || '<div class="var-value-empty">لا نتائج مطابقة</div>';
  }

  function renderVarFields(item) {
    var vars = item.variables || [];
    if (vars.length === 0) {
      els.varFields.innerHTML = "";
      return;
    }

    // نحسب مطابقة "قيم جاهزة" لكل حقل على حدة، لا لكل العنصر دفعة واحدة
    var fieldGroupsMap = {};
    vars.forEach(function (v) {
      fieldGroupsMap[v.key] = getMatchedGroupsForField(activeItemLang, item, v.key);
    });

    els.varFields.innerHTML = vars.map(function (v) {
      var hasMatch = fieldGroupsMap[v.key].length > 0;
      var isSelectorField = v.key === "selector";
      return (
        '<div class="var-field">' +
        '<label for="var-' + escapeAttr(v.key) + '">' + escapeHtml(v.label || (v.en + " = " + v.ar)) + "</label>" +
        '<div class="var-field-row">' +
        '<input type="text" id="var-' + escapeAttr(v.key) + '" data-key="' + escapeAttr(v.key) +
        '" value="' + escapeAttr(varValues[v.key]) + '">' +
        (isSelectorField
          ? '<button type="button" class="var-picker-btn" data-key="' + escapeAttr(v.key) +
            '" title="اختيار عنصر من كود HTML الحالي">من الكود<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 2.5H8.5L5.2 6.1V9L3.8 8.2V6.1L1.5 2.5Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg></button>'
          : "") +
        (hasMatch
          ? '<button type="button" class="var-value-btn" data-key="' + escapeAttr(v.key) +
            '" title="اختيار من قيم جاهزة">قيم جاهزة<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
          : "") +
        "</div>" +
        (hasMatch
          ? '<div class="var-value-panel" data-key="' + escapeAttr(v.key) + '">' +
            '<input type="text" class="var-value-search" placeholder="فلترة القيم…" autocomplete="off">' +
            '<div class="var-value-list"></div>' +
            "</div>"
          : "") +
        "</div>"
      );
    }).join("");

    Array.prototype.forEach.call(els.varFields.querySelectorAll("input[data-key]"), function (input) {
      input.addEventListener("input", function () {
        varValues[input.dataset.key] = input.value;
        renderLiveTemplate(item);
      });
    });

    Array.prototype.forEach.call(els.varFields.querySelectorAll(".var-value-btn"), function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var key = btn.dataset.key;
        var panel = els.varFields.querySelector('.var-value-panel[data-key="' + key + '"]');
        var alreadyOpen = openValuePanelKey === key;
        closeValuePanel();
        if (alreadyOpen) return;
        openValuePanelKey = key;
        btn.classList.add("active");
        panel.classList.add("open");
        var searchInput = panel.querySelector(".var-value-search");
        renderValuePanelList(panel, fieldGroupsMap[key], "");
        searchInput.value = "";
        searchInput.focus();
      });
    });

    // زر "من الكود" لحقل selector: يفتح نافذة اختيار العنصر نفسها المستخدمة
    // عند الضغط على "أوكي"، لكن هنا يكتفي بملء الحقل وتحديث المعاينة الحية
    // دون إضافة أي شيء إلى cmd — الإضافة الفعلية تبقى حصراً عبر زر "أوكي".
    // النافذة تُغلَق تلقائياً بمجرد اختيار عنصر أو تأكيد محدِّد يدوي.
    Array.prototype.forEach.call(els.varFields.querySelectorAll(".var-picker-btn"), function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var key = btn.dataset.key;
        openSelectorPicker(function (chosenSelector) {
          varValues[key] = chosenSelector;
          var input = els.varFields.querySelector('input[data-key="' + key + '"]');
          if (input) input.value = chosenSelector;
          renderLiveTemplate(item);
        });
      });
    });

    Array.prototype.forEach.call(els.varFields.querySelectorAll(".var-value-panel"), function (panel) {
      panel.addEventListener("click", function (e) { e.stopPropagation(); });
      var key = panel.dataset.key;
      var searchInput = panel.querySelector(".var-value-search");
      searchInput.addEventListener("input", function () {
        renderValuePanelList(panel, fieldGroupsMap[key], searchInput.value);
      });
      panel.querySelector(".var-value-list").addEventListener("click", function (e) {
        var itemBtn = e.target.closest(".var-value-item");
        if (!itemBtn) return;
        var input = els.varFields.querySelector('input[data-key="' + key + '"]');
        input.value = itemBtn.dataset.value;
        varValues[key] = itemBtn.dataset.value;
        renderLiveTemplate(item);
        closeValuePanel();
      });
    });
  }

  document.addEventListener("click", closeValuePanel);

  function renderLiveTemplate(item) {
    var tpl = item.template || "";
    var vars = item.variables || [];
    var keys = vars.map(function (v) { return v.key; });

    var pattern = /\{\{(\w+)\}\}/g;
    var out = "";
    var lastIndex = 0;
    var match;
    while ((match = pattern.exec(tpl)) !== null) {
      out += escapeHtml(tpl.slice(lastIndex, match.index));
      var key = match[1];
      var val = keys.indexOf(key) !== -1 ? varValues[key] : match[0];
      out += '<span class="var-highlight">' + escapeHtml(val === "" ? " " : val) + "</span>";
      lastIndex = pattern.lastIndex;
    }
    out += escapeHtml(tpl.slice(lastIndex));

    els.liveTemplate.innerHTML = out;
  }

  function filledTemplateText(item) {
    var tpl = item.template || "";
    return tpl.replace(/\{\{(\w+)\}\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(varValues, key) ? varValues[key] : match;
    });
  }

  // ===== محرك "الإدراج في المكان الصحيح" لـ HTML =====

  function ensureHtmlScaffold(doc) {
    doc = (doc || "").trim();
    if (!doc) {
      return "<!DOCTYPE html>\n<html lang=\"ar\">\n<head>\n\n</head>\n<body>\n\n</body>\n</html>";
    }

    var hasHead = /<head[\s>]/i.test(doc) && /<\/head>/i.test(doc);
    var hasBody = /<body[\s>]/i.test(doc) && /<\/body>/i.test(doc);

    if (hasHead && hasBody) return doc;

    if (!hasHead && !hasBody) {
      // لا يوجد أي هيكل بعد: نلفّ المحتوى الحالي داخل هيكل كامل جديد
      return "<!DOCTYPE html>\n<html lang=\"ar\">\n<head>\n\n</head>\n<body>\n" + doc + "\n</body>\n</html>";
    }

    if (hasHead && !hasBody) {
      // يوجد head لكن بلا body (مثلاً بعد تعديل يدوي): نضيف body فارغاً فقط، بدون تكرار head
      if (/<\/html>/i.test(doc)) return doc.replace(/<\/html>/i, "<body>\n\n</body>\n</html>");
      return doc + "\n<body>\n\n</body>\n</html>";
    }

    // hasBody && !hasHead: يوجد body لكن بلا head: نضيف head فارغاً قبل وسم body مباشرة، بدون تكرار body
    var bodyMatch = doc.match(/<body[\s>]/i);
    var idx = doc.indexOf(bodyMatch[0]);
    return doc.slice(0, idx) + "<head>\n\n</head>\n" + doc.slice(idx);
  }

  function indentBlock(text, spaces) {
    var pad = new Array(spaces + 1).join(" ");
    return text.split("\n").map(function (line) { return line ? pad + line : line; }).join("\n");
  }

  // يحاول إدراج snippet داخل آخر عنصر <tag>...</tag> موجود في doc. يرجع null إن لم يوجد.
  function tryInsertIntoTag(doc, tag, snippet) {
    var re = new RegExp("<" + tag + "(\\s[^>]*)?>([\\s\\S]*?)<\\/" + tag + ">", "gi");
    var lastMatch = null;
    var match;
    while ((match = re.exec(doc)) !== null) { lastMatch = match; }
    if (!lastMatch) return null;

    var closeIndex = lastMatch.index + lastMatch[0].length - ("</" + tag + ">").length;
    var insertion = "\n" + indentBlock(snippet, 2) + "\n";
    return doc.slice(0, closeIndex) + insertion + doc.slice(closeIndex);
  }

  function insertIntoHead(doc, snippet) {
    var result = tryInsertIntoTag(doc, "head", snippet);
    return result != null ? result : doc;
  }

  function insertIntoBody(doc, snippet) {
    var result = tryInsertIntoTag(doc, "body", snippet);
    return result != null ? result : doc;
  }

  // يدرج snippet مع احترام سلسلة الآباء المطلوبة (مثال: td يحتاج tr ثم table)
  function insertWithChain(doc, chain, snippet) {
    for (var i = 0; i < chain.length; i++) {
      var tag = chain[i];
      var result = tryInsertIntoTag(doc, tag, snippet);
      if (result != null) return result;
      // لا يوجد أب من هذا النوع بعد؛ نغلّف العنصر بأب جديد ونحاول إدراج هذا الأب في المستوى الأعلى
      snippet = "<" + tag + ">\n" + indentBlock(snippet, 2) + "\n</" + tag + ">";
    }
    // لم نجد أي أب في السلسلة كاملةً: نُدرج العنصر (بعد تغليفه بكل السلسلة) مباشرة داخل body
    return insertIntoBody(doc, snippet);
  }

  function placeHtmlSnippet(doc, item, snippet) {
    doc = ensureHtmlScaffold(doc);

    if (HTML_ROOT_TERMS[item.term]) {
      // html / head / body عناصر بنيوية جذرية، الهيكل موجود مسبقاً بفضل ensureHtmlScaffold
      return doc;
    }
    if (item.category === HTML_HEAD_CATEGORY) {
      return insertIntoHead(doc, snippet);
    }
    var chain = HTML_NEST_CHAIN[item.term];
    if (chain) {
      return insertWithChain(doc, chain, snippet);
    }
    return insertIntoBody(doc, snippet);
  }

  function showOkFeedback() {
    els.okFeedback.hidden = false;
    window.clearTimeout(showOkFeedback._t);
    showOkFeedback._t = window.setTimeout(function () {
      els.okFeedback.hidden = true;
    }, 1600);
  }

  // يكتب النتيجة النهائية فعلياً في صفحة اللغة المناسبة، بعد تحديد أي محدِّد
  // (selector) مطلوب. لعناصر CSS ذات القالب البسيط (خاصية واحدة) تُدمَج
  // القيمة داخل قاعدة CSS الموجودة لنفس المحدِّد بدل إضافة قاعدة منفصلة جديدة
  // (فيمنع هذا تكرار نفس المحدِّد بعدة قواعد متتالية). غير ذلك (HTML، JS، أو
  // قواعد @ في CSS) يُضاف كما كان: قالب مكتفٍ بذاته في مكانه الصحيح.
  function commitActiveItem(item, lang) {
    var page = activePage(lang);

    if (lang === "html") {
      var text = filledTemplateText(item);
      page.content = placeHtmlSnippet(page.content, item, text);
    } else if (lang === "css" && cssSimplePropertyMatch(item)) {
      var prop = cssSimplePropertyMatch(item);
      var selector = (varValues.selector || "").trim() || ".my-element";
      var value = varValues.value != null ? varValues.value : "";
      var declMap = {};
      declMap[prop] = value;
      page.content = upsertCssDeclarations(page.content, selector, declMap);
    } else {
      var text2 = filledTemplateText(item);
      page.content = page.content ? page.content + "\n\n" + text2 : text2;
    }

    if (state.lang === lang) {
      els.cmdTextarea.value = page.content;
    }

    showOkFeedback();
    scheduleAutosave();
  }

  function addActiveItemToCmd() {
    if (!activeItem) return;
    var item = activeItem;
    var lang = activeItemLang;

    var hasSelectorVar = (item.variables || []).some(function (v) { return v.key === "selector"; });
    if ((lang === "css" || lang === "js") && hasSelectorVar) {
      openSelectorPicker(function (chosenSelector) {
        varValues.selector = chosenSelector;
        var selInput = els.varFields.querySelector('[data-key="selector"]');
        if (selInput) selInput.value = chosenSelector;
        renderLiveTemplate(item);
        commitActiveItem(item, lang);
      });
      return;
    }

    commitActiveItem(item, lang);
  }

  // ===== نافذة اختيار العنصر المقصود (المحدِّد) قبل الإضافة إلى cmd =====

  var pendingSelectorCallback = null;

  function openSelectorPicker(onChoose) {
    pendingSelectorCallback = onChoose;
    renderSelectorPickerList(listElementsInHtml());
    els.selectorPickerInput.value = "";
    els.selectorPickerOverlay.classList.add("show");
    els.selectorPickerModal.classList.add("show");
  }

  function closeSelectorPicker() {
    els.selectorPickerOverlay.classList.remove("show");
    els.selectorPickerModal.classList.remove("show");
    pendingSelectorCallback = null;
  }

  function finishSelectorPick(selector) {
    var cb = pendingSelectorCallback;
    closeSelectorPicker();
    if (cb) cb(selector);
  }

  function renderSelectorPickerList(elements) {
    if (elements.length === 0) {
      els.selectorPickerList.innerHTML =
        '<p class="mini-modal-placeholder">لا توجد عناصر في كود HTML بعد — استخدم الحقل أدناه لكتابة محدد يدوياً</p>';
      return;
    }

    els.selectorPickerList.innerHTML = elements.map(function (info, idx) {
      return (
        '<button type="button" class="selector-pick-btn" data-idx="' + idx + '">' +
        '<span class="selector-pick-tag">' + escapeHtml(info.tag) + "</span>" +
        '<span class="selector-pick-label">' + escapeHtml(info.label) + "</span>" +
        "</button>"
      );
    }).join("");

    Array.prototype.forEach.call(els.selectorPickerList.querySelectorAll(".selector-pick-btn"), function (btn) {
      btn.addEventListener("click", function () {
        var info = elements[Number(btn.dataset.idx)];
        var selector;
        if (info.id) {
          selector = "#" + info.id;
        } else if (info.classes.length) {
          selector = "." + info.classes[0];
        } else {
          var newId = assignIdToElementIndex(info.index);
          selector = newId ? "#" + newId : info.tag;
        }
        finishSelectorPick(selector);
      });
    });
  }

  els.selectorPickerCloseBtn.addEventListener("click", closeSelectorPicker);
  els.selectorPickerOverlay.addEventListener("click", closeSelectorPicker);
  els.selectorPickerConfirmBtn.addEventListener("click", function () {
    var val = els.selectorPickerInput.value.trim();
    if (!val) return;
    finishSelectorPick(val);
  });
  els.selectorPickerInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") els.selectorPickerConfirmBtn.click();
  });

  // ===== تصفية "عناصر الكود فقط" (CSS/JS) =====

  function updateFilterElementsBtn() {
    var applicable = dictLang === "css" || dictLang === "js";
    els.filterElementsBtn.hidden = !applicable;
    if (applicable) {
      els.filterElementsBtn.classList.toggle("active", elementsFilterActive[dictLang]);
    }
  }

  els.filterElementsBtn.addEventListener("click", function () {
    if (dictLang !== "css" && dictLang !== "js") return;
    elementsFilterActive[dictLang] = !elementsFilterActive[dictLang];
    updateFilterElementsBtn();
    updateSearchCount();
    renderDrawer();
  });

  // ===== فتح المعاينة في نافذة/تبويب منفصل بالمتصفح =====
  // يجمع الصفحة النشطة الحالية من كل لغة (HTML/CSS/JS) في مستند واحد،
  // ويفتحه في نافذة متصفح جديدة تماماً (وليس إطاراً داخلياً iframe)، لتفادي
  // أي قيود متعلقة بالمعاينة المضمّنة داخل الصفحة نفسها.

  function buildFullDocument() {
    var htmlCode = ensureHtmlScaffold(activePage("html").content);
    var cssCode = activePage("css").content.trim();
    var jsCode = activePage("js").content.trim();

    if (cssCode) {
      htmlCode = insertIntoHead(htmlCode, "<style>\n" + indentBlock(cssCode, 2) + "\n</style>");
    }
    if (jsCode) {
      htmlCode = insertIntoBody(htmlCode, "<script>\n" + indentBlock(jsCode, 2) + "\n</script>");
    }
    return htmlCode;
  }

  // ===== وضع التحريك (سحب عناصر body مباشرة داخل المعاينة) =====
  // محرك DOM حقيقي (DOMParser) منفصل تماماً عن محرك الإدراج النصي (regex)
  // أعلاه. يُستخدم فقط لهذه الميزة: تحديد موضع عنصر داخل شجرة body وكتابته
  // كـ style="position:absolute; top:...px; left:...px;" في كود HTML الأصلي.
  // محرك regex القديم يبقى شغّالاً كما هو لباقي الميزات (زر "أوكي").

  // move / resize وضعا سحب متبادلا الاستبعاد ("الوضع النشط") — واحد بس ممكن
  // يكون نشط بأي لحظة. تفعيل أي وحد منهما يعطّل اللي كان نشطاً.
  var activeMode = null; // null | "move" | "resize"

  var MODE_HINTS = {
    move: "امسك مقبض ✥ واسحب العنصر — يبقى داخل حاويته وتتكيّف الحاوية تلقائياً",
    resize: "اسحب المقبض من الزاوية السفلى اليمنى لتغيير الحجم"
  };
  var modeHintShown = { move: false, resize: false };

  function anyPreviewToolActive() {
    return activeMode !== null;
  }

  // وضع التحريك: العنصر يبقى دائماً داخل نفس حاويته الأصلية (بدون أي تأبين أو
  // نقل بين الحاويات)، فقط تتغيّر إحداثياته داخلها. الحاوية نفسها تكبر أو
  // تتقلص تلقائياً أثناء السحب لتستوعب مكان العنصر الجديد دوماً.
  var MOVE_MODE_STYLE = [
    "[data-ew-handle]{position:fixed;z-index:2147483000;width:20px;height:20px;",
    "border-radius:5px;background:#e2793d;color:#fff;display:flex;align-items:center;",
    "justify-content:center;font-size:12px;line-height:1;cursor:grab;",
    "box-shadow:0 1px 4px rgba(0,0,0,.35);user-select:none;font-family:sans-serif;}",
    "[data-ew-handle].ew-dragging{cursor:grabbing;}",
    "[data-ew-outline]{position:fixed;z-index:2147482999;pointer-events:none;",
    "border:1.5px dashed #e2793d;border-radius:3px;background:rgba(226,121,61,.08);}",
    "[data-ewid].ew-dragging-el{opacity:.85;outline:1.5px solid #e2793d;}"
  ].join("");

  // نص خام لسكربت يُحقن داخل مستند المعاينة (iframe) عند تفعيل وضع التحريك.
  // يعمل داخل الـ iframe فقط، ويتواصل مع نافذة الأب حصراً عبر postMessage.
  var MOVE_MODE_SCRIPT = [
    "(function(){",
    "  var handle = document.createElement('div');",
    "  handle.setAttribute('data-ew-handle','1');",
    "  handle.textContent = '\\u2725';",
    "  handle.hidden = true;",
    "  var outline = document.createElement('div');",
    "  outline.setAttribute('data-ew-outline','1');",
    "  outline.hidden = true;",
    "  document.body.appendChild(outline);",
    "  document.body.appendChild(handle);",
    "  var hovered = null, dragging = null, parentEl = null, offX = 0, offY = 0;",
    "  var floorW = 0, floorH = 0;",
    "  function placeOverlay(el){",
    "    var r = el.getBoundingClientRect();",
    "    outline.style.left = r.left + 'px';",
    "    outline.style.top = r.top + 'px';",
    "    outline.style.width = r.width + 'px';",
    "    outline.style.height = r.height + 'px';",
    "    outline.hidden = false;",
    "    handle.style.left = Math.max(0, r.left + r.width - 22) + 'px';",
    "    handle.style.top = Math.max(0, r.top + 2) + 'px';",
    "    handle.hidden = false;",
    "  }",
    "  function clearOverlay(){ outline.hidden = true; handle.hidden = true; hovered = null; }",
    "  document.addEventListener('mousemove', function(e){",
    "    if (dragging) return;",
    "    var t = e.target;",
    "    if (t === handle || t === outline) return;",
    "    var el = t.closest ? t.closest('[data-ewid]') : null;",
    "    if (!el){ clearOverlay(); return; }",
    "    hovered = el;",
    "    placeOverlay(el);",
    "  }, true);",
    "  document.addEventListener('mouseleave', function(){ if (!dragging) clearOverlay(); });",
    // يبدأ السحب: العنصر يتحوّل لـ position:absolute داخل أبيه الحالي نفسه
    // (بدون أي تغيير في الأب مطلقاً)، ونحفظ أبعاد الأب اللحظية كـ"أرضية"
    // دنيا لا يصغر عنها أثناء السحب (عشان باقي محتوى الحاوية ما ينكسر).
    "  handle.addEventListener('mousedown', function(e){",
    "    if (!hovered) return;",
    "    e.preventDefault();",
    "    dragging = hovered;",
    "    parentEl = dragging.parentElement || document.body;",
    "    handle.classList.add('ew-dragging');",
    "    dragging.classList.add('ew-dragging-el');",
    "    handle.hidden = true;",
    "    outline.hidden = true;",
    "    var pr = parentEl.getBoundingClientRect();",
    "    floorW = pr.width;",
    "    floorH = pr.height;",
    "    if (getComputedStyle(parentEl).position === 'static') parentEl.style.position = 'relative';",
    "    var r = dragging.getBoundingClientRect();",
    "    dragging.style.width = r.width + 'px';",
    "    dragging.style.height = r.height + 'px';",
    "    dragging.style.position = 'absolute';",
    "    dragging.style.left = (r.left - pr.left) + 'px';",
    "    dragging.style.top = (r.top - pr.top) + 'px';",
    "    dragging.style.margin = '0';",
    "    dragging.style.pointerEvents = 'none';",
    "    offX = e.clientX - r.left;",
    "    offY = e.clientY - r.top;",
    "  });",
    // أثناء السحب: نحدّث موضع العنصر داخل نفس أبيه فقط، ثم نضبط أبعاد الأب
    // (width/height) لتكبر أو تتقلص تلقائياً حسب المساحة التي يحتاجها العنصر
    // في مكانه الجديد، بحد أدنى يساوي أبعاده الأصلية قبل بدء السحب.
    "  document.addEventListener('mousemove', function(e){",
    "    if (!dragging) return;",
    "    var pr = parentEl.getBoundingClientRect();",
    "    var left = Math.max(0, e.clientX - offX - pr.left);",
    "    var top = Math.max(0, e.clientY - offY - pr.top);",
    "    dragging.style.left = left + 'px';",
    "    dragging.style.top = top + 'px';",
    "    var neededW = Math.max(floorW, left + dragging.offsetWidth);",
    "    var neededH = Math.max(floorH, top + dragging.offsetHeight);",
    "    if (parentEl === document.body){",
    "      parentEl.style.minHeight = neededH + 'px';",
    "    } else {",
    "      parentEl.style.width = neededW + 'px';",
    "      parentEl.style.height = neededH + 'px';",
    "    }",
    "  });",
    "  document.addEventListener('mouseup', function(e){",
    "    if (!dragging) return;",
    "    var r = dragging.getBoundingClientRect();",
    "    var pr = parentEl.getBoundingClientRect();",
    "    var payload = {",
    "      type: 'ewMove',",
    "      ewid: parseInt(dragging.getAttribute('data-ewid'), 10),",
    "      top: r.top - pr.top,",
    "      left: r.left - pr.left,",
    "      width: r.width,",
    "      height: r.height,",
    "      containerEwid: (parentEl === document.body) ? null : parseInt(parentEl.getAttribute('data-ewid'), 10),",
    "      containerWidth: pr.width,",
    "      containerHeight: pr.height",
    "    };",
    "    dragging.classList.remove('ew-dragging-el');",
    "    dragging.style.pointerEvents = '';",
    "    handle.classList.remove('ew-dragging');",
    "    dragging = null;",
    "    parentEl = null;",
    "    try { window.parent.postMessage(payload, '*'); } catch (err) {}",
    "  });",
    "})();"
  ].join("\n");

  // ===== وضع تغيير الحجم (Resize): مقبض بالزاوية السفلى اليمنى =====

  var RESIZE_MODE_STYLE = [
    "[data-ew-resize-outline]{position:fixed;z-index:2147482999;pointer-events:none;",
    "border:1.5px dashed #2fa84f;border-radius:3px;background:rgba(47,168,79,.08);}",
    "[data-ew-resize-handle]{position:fixed;z-index:2147483000;width:14px;height:14px;",
    "border-radius:3px;background:#2fa84f;cursor:nwse-resize;",
    "box-shadow:0 1px 4px rgba(0,0,0,.35);}",
    "[data-ewid].ew-resizing-el{outline:1.5px solid #2fa84f;}"
  ].join("");

  // نص خام لسكربت تغيير الحجم. المقبض يُثبَّت بصرياً فوق الزاوية السفلى
  // اليمنى للعنصر المُحوَّم فوقه بالضبط (r.left + r.width, r.top + r.height)،
  // وسحبه يغيّر width/height فقط بحد أدنى (20×20px) دون أي لمس لموضع العنصر
  // (لا position ولا top/left)، فيبقى العنصر في تدفّق الصفحة الطبيعي.
  var RESIZE_MODE_SCRIPT = [
    "(function(){",
    "  var MIN_W = 20, MIN_H = 20;",
    "  var outline = document.createElement('div');",
    "  outline.setAttribute('data-ew-resize-outline','1');",
    "  outline.hidden = true;",
    "  var handle = document.createElement('div');",
    "  handle.setAttribute('data-ew-resize-handle','1');",
    "  handle.hidden = true;",
    "  document.body.appendChild(outline);",
    "  document.body.appendChild(handle);",
    "  var hovered = null, resizing = null, startW = 0, startH = 0, startX = 0, startY = 0;",
    "  function placeHandleAt(r){",
    "    handle.style.left = (r.left + r.width - 9) + 'px';",
    "    handle.style.top = (r.top + r.height - 9) + 'px';",
    "    handle.hidden = false;",
    "  }",
    "  function placeOverlay(el){",
    "    var r = el.getBoundingClientRect();",
    "    outline.style.left = r.left + 'px';",
    "    outline.style.top = r.top + 'px';",
    "    outline.style.width = r.width + 'px';",
    "    outline.style.height = r.height + 'px';",
    "    outline.hidden = false;",
    "    placeHandleAt(r);",
    "  }",
    "  function clearOverlay(){ outline.hidden = true; handle.hidden = true; hovered = null; }",
    "  document.addEventListener('mousemove', function(e){",
    "    if (resizing) return;",
    "    var t = e.target;",
    "    if (t === handle || t === outline) return;",
    "    var el = t.closest ? t.closest('[data-ewid]') : null;",
    "    if (!el){ clearOverlay(); return; }",
    "    hovered = el;",
    "    placeOverlay(el);",
    "  }, true);",
    "  document.addEventListener('mouseleave', function(){ if (!resizing) clearOverlay(); });",
    "  handle.addEventListener('mousedown', function(e){",
    "    if (!hovered) return;",
    "    e.preventDefault();",
    "    resizing = hovered;",
    "    var r = resizing.getBoundingClientRect();",
    "    startW = r.width; startH = r.height;",
    "    startX = e.clientX; startY = e.clientY;",
    "    resizing.style.width = startW + 'px';",
    "    resizing.style.height = startH + 'px';",
    "    resizing.classList.add('ew-resizing-el');",
    "    outline.hidden = true;",
    "  });",
    "  document.addEventListener('mousemove', function(e){",
    "    if (!resizing) return;",
    "    var w = Math.max(MIN_W, startW + (e.clientX - startX));",
    "    var h = Math.max(MIN_H, startH + (e.clientY - startY));",
    "    resizing.style.width = w + 'px';",
    "    resizing.style.height = h + 'px';",
    "    placeHandleAt(resizing.getBoundingClientRect());",
    "  });",
    "  document.addEventListener('mouseup', function(e){",
    "    if (!resizing) return;",
    "    var payload = {",
    "      type: 'ewResize',",
    "      ewid: parseInt(resizing.getAttribute('data-ewid'), 10),",
    "      width: parseFloat(resizing.style.width) || 0,",
    "      height: parseFloat(resizing.style.height) || 0",
    "    };",
    "    resizing.classList.remove('ew-resizing-el');",
    "    resizing = null;",
    "    try { window.parent.postMessage(payload, '*'); } catch (err) {}",
    "  });",
    "})();"
  ].join("\n");

  // يمشي على شجرة العناصر كاملةً بترتيب ثابت (DFS، من الأب للابن ثم للحفيد)،
  // ويستثني <script> و<style> من العدّ (ما لها وجود بصري). يُستخدم هذا الترتيب
  // نفسه في مكانين منفصلين: مرة لوسم العناصر بمعرّفات مؤقتة قبل إرسالها
  // للمعاينة، ومرة أخرى لاحقاً لإيجاد نفس العنصر داخل نسخة "نظيفة" من الكود
  // الأصلي عند الحفظ — لازم الترتيب يطابق تماماً بين الاثنين.
  function walkTaggable(root, cb) {
    var i = 0;
    function visit(el) {
      var children = el.children;
      for (var k = 0; k < children.length; k++) {
        var child = children[k];
        var tag = child.tagName.toLowerCase();
        if (tag === "script" || tag === "style") continue;
        cb(child, i);
        i++;
        visit(child);
      }
    }
    visit(root);
  }


  // يبني نسخة المعاينة "المُجهَّزة بالأدوات": يوسم كل عنصر داخل body (بما فيها
  // العناصر المتداخلة، مثل زر داخل div) بمعرّف data-ewid فريد حسب ترتيب
  // walkTaggable، يدمج CSS/JS الحاليين كما في المعاينة العادية، ثم يضيف أدوات
  // وضع السحب النشط الوحيد (تحريك/تغيير حجم) حسب activeMode.
  // تُستدعى هذي الدالة كلما كان anyPreviewToolActive() صحيحاً، وإلا تُستخدم
  // buildFullDocument العادية بدون أي وسم أو حقن.
  function buildToolsDocument() {
    var htmlDoc = ensureHtmlScaffold(activePage("html").content);
    var cssCode = activePage("css").content.trim();
    var jsCode = activePage("js").content.trim();

    var dom = new DOMParser().parseFromString(htmlDoc, "text/html");
    if (!dom.body || !dom.head) return buildFullDocument(); // احتياط لمستند غير متوقع

    walkTaggable(dom.body, function (el, i) {
      el.setAttribute("data-ewid", String(i));
    });

    if (cssCode) {
      var styleEl = dom.createElement("style");
      styleEl.textContent = cssCode;
      dom.head.appendChild(styleEl);
    }

    var modeStyle = activeMode === "move" ? MOVE_MODE_STYLE
      : activeMode === "resize" ? RESIZE_MODE_STYLE
      : null;
    if (modeStyle) {
      var toolStyle = dom.createElement("style");
      toolStyle.textContent = modeStyle;
      dom.head.appendChild(toolStyle);
    }

    if (jsCode) {
      var jsEl = dom.createElement("script");
      jsEl.textContent = jsCode;
      dom.body.appendChild(jsEl);
    }

    var modeScript = activeMode === "move" ? MOVE_MODE_SCRIPT
      : activeMode === "resize" ? RESIZE_MODE_SCRIPT
      : null;
    if (modeScript) {
      var toolScript = dom.createElement("script");
      toolScript.textContent = modeScript;
      dom.body.appendChild(toolScript);
    }

    return "<!DOCTYPE html>\n" + dom.documentElement.outerHTML;
  }


  // ===== دمج إعلانات CSS داخل قاعدة موجودة بنفس المحدِّد (بدون استبدال كامل) =====
  // بدل الكتابة فوق القاعدة كلها، نقرأ إعلاناتها الحالية ونحدّث/نضيف فيها
  // فقط المفاتيح الممرَّرة، فتبقى بقية الإعلانات الأخرى في نفس القاعدة كما
  // هي — هذا يمنع تكرار نفس المحدِّد بقاعدتين منفصلتين (مثال:
  // video { box-shadow: ...; } ثم video { flex-basis: ...; } بشكل منفصل)
  // ويدمجهما في قاعدة video واحدة بدلاً من ذلك.
  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function parseCssDeclarations(body) {
    var map = {}, order = [];
    (body || "").split(";").forEach(function (part) {
      var trimmed = part.trim();
      var idx = trimmed.indexOf(":");
      if (idx === -1) return;
      var key = trimmed.slice(0, idx).trim();
      var val = trimmed.slice(idx + 1).trim();
      if (!key) return;
      if (!Object.prototype.hasOwnProperty.call(map, key)) order.push(key);
      map[key] = val;
    });
    return { map: map, order: order };
  }

  function stringifyCssDeclarations(parsed) {
    return parsed.order.map(function (key) {
      return "  " + key + ": " + parsed.map[key] + ";";
    }).join("\n");
  }

  function upsertCssDeclarations(cssText, selector, declMap) {
    var text = cssText || "";
    var pattern = new RegExp("(^|\\n)([ \\t]*)" + escapeRegExp(selector) + "([ \\t]*\\{)([^{}]*)(\\})", "");
    var match = pattern.exec(text);

    var parsed = match ? parseCssDeclarations(match[4]) : { map: {}, order: [] };
    Object.keys(declMap).forEach(function (key) {
      if (!Object.prototype.hasOwnProperty.call(parsed.map, key)) parsed.order.push(key);
      parsed.map[key] = declMap[key];
    });

    var ruleText = selector + " {\n" + stringifyCssDeclarations(parsed) + "\n}";
    if (match) {
      return text.slice(0, match.index) + match[1] + ruleText + text.slice(match.index + match[0].length);
    }
    return text ? text.replace(/\s*$/, "") + "\n\n" + ruleText + "\n" : ruleText + "\n";
  }

  // تجمع كل قيم id الموجودة فعلياً في المستند (لتفادي أي تصادم عند توليد
  // معرّف جديد تلقائياً).
  function collectExistingIds(dom) {
    var ids = {};
    var all = dom.querySelectorAll("[id]");
    Array.prototype.forEach.call(all, function (el) { ids[el.id] = true; });
    return ids;
  }

  // تضمن أن للعنصر id فريداً يمكن مخاطبته به من CSS: إن كان له id مسبقاً
  // تُستخدم كما هي، وإلا يُولَّد id جديد فريد ويُكتب على العنصر (هذا هو
  // التعديل الوحيد المسموح به في كود HTML أثناء التحريك — إضافة معرّف، بدون
  // أي قيم موضع أو حجم).
  function ensureElementId(el, dom) {
    var existing = el.getAttribute("id");
    if (existing) return existing;
    var ids = collectExistingIds(dom);
    var tag = el.tagName.toLowerCase();
    var n = 1, candidate;
    do {
      candidate = "ew-" + tag + "-" + n;
      n++;
    } while (ids[candidate]);
    el.setAttribute("id", candidate);
    return candidate;
  }

  // تسرد كل عناصر HTML الحالية بترتيب walkTaggable نفسه (index) مع وسمها
  // ومحدِّدها المقترح (id إن وُجد، وإلا أول class، وإلا الوسم وحده). تُستخدم
  // في نافذة اختيار العنصر المقصود وفي كشف الوسوم الموجودة فعلاً لتصفية
  // "عناصر الكود فقط".
  function listElementsInHtml() {
    var raw = ensureHtmlScaffold(activePage("html").content);
    var dom = new DOMParser().parseFromString(raw, "text/html");
    if (!dom.body) return [];

    var out = [];
    walkTaggable(dom.body, function (el, i) {
      var tag = el.tagName.toLowerCase();
      var id = el.getAttribute("id") || "";
      var classes = (el.getAttribute("class") || "").trim().split(/\s+/).filter(Boolean);
      var selector = id ? "#" + id : (classes.length ? "." + classes[0] : tag);
      var label = tag + (id ? "#" + id : "") + (classes.length ? "." + classes.join(".") : "");
      out.push({ index: i, tag: tag, id: id, classes: classes, selector: selector, label: label });
    });
    return out;
  }

  // تضمن معرّف id فريد للعنصر بترتيب index المعطى (نفس ترتيب walkTaggable)،
  // وتكتبه على كود HTML المخزَّن فعلياً (وعلى مربع cmd إن كان ظاهراً حالياً).
  // تُرجع المعرّف الجديد/الموجود، أو null إن لم يوجد عنصر بهذا الترتيب.
  function assignIdToElementIndex(index) {
    var raw = ensureHtmlScaffold(activePage("html").content);
    var dom = new DOMParser().parseFromString(raw, "text/html");
    if (!dom.body) return null;

    var target = null;
    walkTaggable(dom.body, function (el, i) { if (i === index) target = el; });
    if (!target) return null;

    var id = ensureElementId(target, dom);
    var newHtml = "<!DOCTYPE html>\n" + dom.documentElement.outerHTML;
    activePage("html").content = newHtml;
    if (state.lang === "html") els.cmdTextarea.value = newHtml;
    scheduleAutosave();
    return id;
  }

  // بعض قوالب CSS في القاموس بسيطة بنمط "{{selector}} { خاصية: {{value}}; }"
  // فقط — نتعرّف عليها لاستخراج اسم الخاصية الحرفي، لكي نقدر ندمج القيمة في
  // قاعدة CSS موجودة بدل إضافة قاعدة/قالب كامل جديد كل مرة (وهذا ما يمنع
  // تكرار نفس المحدِّد بعدة قواعد منفصلة).
  function cssSimplePropertyMatch(item) {
    var tpl = (item.template || "").trim();
    var m = /^\{\{selector\}\}\s*\{\s*\n\s*([a-zA-Z-]+)\s*:\s*\{\{value\}\};\s*\n\}$/.exec(tpl);
    return m ? m[1] : null;
  }


  // العنصر يبقى داخل أبيه الأصلي (لا تأبين ولا إنشاء حاويات جديدة) — فقط:
  //  1) يُضمَن للعنصر معرّف id (يُكتب على HTML فقط إن لم يكن له id أصلاً،
  //     بدون أي قيم موضع/حجم).
  //  2) موضع العنصر الجديد (position/top/left/width/height) يُكتب كقاعدة
  //     CSS باسم ذاك المعرّف — في كود CSS، وليس كـ style على HTML.
  //  3) الحاوية (الأب المباشر) تتكيّف تلقائياً دوماً — الحاوية هي نفسها
  //     أبداً لا تتحرك، فقط تكبر/تتقلص لتستوعب مكان العنصر الجديد:
  //     - إن كانت عنصراً حقيقياً (لا body): تُضمَن لها id، وتُكتب لها قاعدة
  //       CSS بـ position:relative + width/height الجديدين بالكامل.
  //     - إن كانت body نفسها (لا id لها ولا داعٍ لتثبيت عرضها): تُكتب لها
  //       قاعدة position:relative + min-height فقط، فتبقى بعرضها الطبيعي.
  function applyMove(payload) {
    var raw = ensureHtmlScaffold(activePage("html").content);
    var dom = new DOMParser().parseFromString(raw, "text/html");
    if (!dom.body) return;

    var target = null;
    var containerEl = null;
    walkTaggable(dom.body, function (el, i) {
      if (i === payload.ewid) target = el;
      if (payload.containerEwid !== null && i === payload.containerEwid) containerEl = el;
    });
    if (!target) return;

    var cssText = activePage("css").content;

    var targetId = ensureElementId(target, dom);
    cssText = upsertCssDeclarations(cssText, "#" + targetId, {
      position: "absolute",
      top: Math.round(payload.top) + "px",
      left: Math.round(payload.left) + "px",
      width: Math.round(payload.width) + "px",
      height: Math.round(payload.height) + "px"
    });

    var container = payload.containerEwid !== null ? containerEl : null;
    if (container) {
      var containerId = ensureElementId(container, dom);
      cssText = upsertCssDeclarations(cssText, "#" + containerId, {
        position: "relative",
        width: Math.round(payload.containerWidth) + "px",
        height: Math.round(payload.containerHeight) + "px"
      });
    } else {
      // الأب المباشر هو body نفسها: لا id لها ولا داعٍ لتثبيت عرضها (تبقى
      // بعرضها الطبيعي 100%)، لكن ترتفع تلقائياً (min-height) لتستوعب
      // العنصر المسحوب دون أن تُقصّ محتوياتها.
      cssText = upsertCssDeclarations(cssText, "body", {
        position: "relative",
        "min-height": Math.round(payload.containerHeight) + "px"
      });
    }

    activePage("css").content = cssText;
    if (state.lang === "css") {
      els.cmdTextarea.value = cssText;
    }

    // إضافة الـ id (إن لزم) هي التعديل الوحيد على HTML، فنحفظه أيضاً.
    var newHtml = "<!DOCTYPE html>\n" + dom.documentElement.outerHTML;
    activePage("html").content = newHtml;
    if (state.lang === "html") {
      els.cmdTextarea.value = newHtml;
    }
    scheduleAutosave();

    if (activeMode === "move") refreshPreview();
  }

  // يطبّق نتيجة عملية تغيير حجم واحدة: يضبط width/height فقط (بدون أي لمس
  // لـ position أو top/left)، لكن بنفس أسلوب التحريك تماماً — يُكتبان كقاعدة
  // CSS باسم معرّف العنصر (في كود CSS، وليس كـ style مضمّن على HTML)، فتبقى
  // كل قواعد ذلك العنصر (سواء أتت من التحريك أو غيره) مجموعة في مكان واحد
  // بدل تفرقها بين HTML وCSS.
  function applyResize(payload) {
    var raw = ensureHtmlScaffold(activePage("html").content);
    var dom = new DOMParser().parseFromString(raw, "text/html");
    if (!dom.body) return;

    var target = null;
    walkTaggable(dom.body, function (el, i) {
      if (i === payload.ewid) target = el;
    });
    if (!target) return;

    var cssText = activePage("css").content;
    var targetId = ensureElementId(target, dom);
    cssText = upsertCssDeclarations(cssText, "#" + targetId, {
      width: Math.round(payload.width) + "px",
      height: Math.round(payload.height) + "px"
    });
    activePage("css").content = cssText;
    if (state.lang === "css") {
      els.cmdTextarea.value = cssText;
    }

    // إضافة الـ id (إن لزم) هي التعديل الوحيد على HTML، فنحفظه أيضاً.
    var newHtml = "<!DOCTYPE html>\n" + dom.documentElement.outerHTML;
    activePage("html").content = newHtml;
    if (state.lang === "html") {
      els.cmdTextarea.value = newHtml;
    }
    scheduleAutosave();

    if (activeMode === "resize") refreshPreview();
  }

  window.addEventListener("message", function (e) {
    var data = e.data;
    if (!data || typeof data.ewid !== "number" || isNaN(data.ewid)) return;
    if (data.type === "ewMove") applyMove(data);
    else if (data.type === "ewResize") applyResize(data);
  });

  function showModeHint(mode) {
    if (modeHintShown[mode]) return;
    modeHintShown[mode] = true;
    els.moveModeHint.textContent = MODE_HINTS[mode];
    els.moveModeHint.hidden = false;
    window.setTimeout(function () { els.moveModeHint.hidden = true; }, 3600);
  }

  // يضبط الوضع النشط الوحيد (move/resize/null) ويحدّث حالة الزرّين معاً —
  // تفعيل أي وحد منهما يعطّل تلقائياً الآخر إن كان نشطاً.
  function setActiveModeUI(mode) {
    activeMode = mode;

    els.previewMoveModeBtn.classList.toggle("active", mode === "move");
    els.previewMoveModeLabel.textContent = mode === "move" ? "إنهاء التحريك" : "وضع التحريك";
    els.previewMoveModeBtn.title = mode === "move" ? "الخروج من وضع التحريك" : "تفعيل وضع التحريك بالسحب";

    els.previewResizeModeBtn.classList.toggle("active", mode === "resize");
    els.previewResizeModeLabel.textContent = mode === "resize" ? "إنهاء تغيير الحجم" : "تغيير الحجم";
    els.previewResizeModeBtn.title = mode === "resize" ? "الخروج من وضع تغيير الحجم" : "تفعيل وضع تغيير الحجم";
  }

  function toggleMode(mode) {
    var next = activeMode === mode ? null : mode;
    setActiveModeUI(next);
    if (next) showModeHint(next);
    refreshPreview();
  }

  // ===== نافذة المعاينة الحية المنبثقة (داخل الصفحة نفسها) =====
  // تعرض المستند المُجمّع (buildFullDocument أو buildToolsDocument) داخل
  // iframe ضمن نافذة منبثقة قابلة للتكبير/التصغير، مع زر تحديث لإعادة بناء
  // المعاينة من الكود الحالي.

  function refreshPreview() {
    els.previewFrame.srcdoc = anyPreviewToolActive() ? buildToolsDocument() : buildFullDocument();
    showButtonFeedback(els.previewRefreshBtn, "تحديث ✓", 900);
  }

  function openPreviewModal() {
    setActiveModeUI(null);
    refreshPreview();
    els.previewOverlay.classList.add("show");
    els.previewModal.classList.add("show");
  }

  function closePreviewModal() {
    els.previewOverlay.classList.remove("show");
    els.previewModal.classList.remove("show");
    setActiveModeUI(null);
    els.moveModeHint.hidden = true;
  }

  function togglePreviewMaximize() {
    var isMax = els.previewModal.classList.toggle("maximized");
    els.previewMaximizeLabel.textContent = isMax ? "تصغير" : "تكبير";
    els.previewMaximizeBtn.title = isMax ? "تصغير" : "تكبير";
    els.previewMaximizeIcon.innerHTML = isMax
      ? '<path d="M5.5 1.5H1.5V5.5M8.5 12.5H12.5V8.5M12.5 5.5V1.5H8.5M1.5 8.5V12.5H5.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<path d="M1.5 5.5V1.5H5.5M8.5 1.5H12.5V5.5M12.5 8.5V12.5H8.5M5.5 12.5H1.5V8.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  els.openPreviewBtn.addEventListener("click", openPreviewModal);
  els.previewCloseBtn.addEventListener("click", closePreviewModal);
  els.previewOverlay.addEventListener("click", closePreviewModal);
  els.previewRefreshBtn.addEventListener("click", refreshPreview);
  els.previewMoveModeBtn.addEventListener("click", function () { toggleMode("move"); });
  els.previewResizeModeBtn.addEventListener("click", function () { toggleMode("resize"); });
  els.previewMaximizeBtn.addEventListener("click", togglePreviewMaximize);

  function showWorkspace(lang) {
    els.cmdDockLabel.textContent = "cmd — " + LANG_LABEL[lang];
    els.cmdTextarea.value = activePage(lang).content;
    renderPageTabs(lang);
    updateSearchCount();
    if (els.sideDrawer.classList.contains("open")) {
      renderDrawer();
    }
  }

  // ===== النافذة المنبثقة الصغيرة (تفاصيل) =====

  function openMiniModal(item) {
    els.miniModalTerm.textContent = item.term;
    els.miniOverlay.classList.add("show");
    els.miniModal.classList.add("show");
  }

  function closeMiniModal() {
    els.miniOverlay.classList.remove("show");
    els.miniModal.classList.remove("show");
  }

  els.miniModalCloseBtn.addEventListener("click", closeMiniModal);
  els.miniOverlay.addEventListener("click", closeMiniModal);
  els.miniTryBtn.addEventListener("click", function () {
    // سيتم إضافة وظيفة "جرّب الآن" لاحقاً
  });

  // ===== الحفظ والتحميل من تخزين المتصفح (localStorage) =====

  function serializeState() {
    return {
      version: 1,
      pages: state.pages,
      activePageId: state.activePageId,
      lang: state.lang
    };
  }

  function persistState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serializeState()));
      return true;
    } catch (e) {
      return false;
    }
  }

  var autosaveTimer = null;
  function scheduleAutosave() {
    window.clearTimeout(autosaveTimer);
    autosaveTimer = window.setTimeout(persistState, 600);
  }

  function loadPersistedState() {
    var raw;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return false;
    }
    if (!raw) return false;
    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      return false;
    }
    if (!parsed || !parsed.pages) return false;

    var ok = true;
    DICT_LANGS.forEach(function (lang) {
      if (!Array.isArray(parsed.pages[lang]) || parsed.pages[lang].length === 0) ok = false;
    });
    if (!ok) return false;

    state.pages = parsed.pages;
    state.activePageId = parsed.activePageId || state.activePageId;

    DICT_LANGS.forEach(function (lang) {
      if (!getPage(lang, state.activePageId[lang])) state.activePageId[lang] = state.pages[lang][0].id;
    });

    if (parsed.lang && DICT_LANGS.indexOf(parsed.lang) !== -1) {
      state.lang = parsed.lang;
    }
    return true;
  }

  function showButtonFeedback(btn, text, duration) {
    var original = btn.textContent;
    btn.textContent = text;
    window.setTimeout(function () { btn.textContent = original; }, duration || 1400);
  }

  // ===== وضع التكبير (إخفاء الشريط العلوي لتوسيع منطقة الكود) =====

  // يقيس الارتفاع الفعلي للشريط العلوي (يختلف على الجوال حيث يلتف لأكثر من سطر)
  // ويخزّنه في متغيّر CSS تعتمد عليه القائمة الجانبية لتفادي التداخل مع الشريط العلوي.
  function updateTopbarHeightVar() {
    if (document.body.classList.contains("fullscreen-mode")) return; // الشريط مخفي حالياً، لا داعي للقياس
    var topbarEl = document.querySelector(".topbar");
    if (!topbarEl) return;
    var h = topbarEl.offsetHeight;
    if (h > 0) {
      document.documentElement.style.setProperty("--topbar-h", h + "px");
    }
  }

  function enterFullscreen() {
    document.body.classList.add("fullscreen-mode");
    els.fullscreenExitBtn.hidden = false;
  }

  function exitFullscreen() {
    document.body.classList.remove("fullscreen-mode");
    els.fullscreenExitBtn.hidden = true;
    updateTopbarHeightVar();
  }

  window.addEventListener("resize", updateTopbarHeightVar);

  els.expandCmdBtn.addEventListener("click", enterFullscreen);
  els.fullscreenExitBtn.addEventListener("click", exitFullscreen);

  // ===== أحداث =====

  function closeAllOverlays() {
    closeDrawer();
    closeDetail();
    closeMiniModal();
    closeSelectorPicker();
    closePreviewModal();
  }

  Array.prototype.forEach.call(els.tabs, function (tab) {
    tab.addEventListener("click", function () {
      closeAllOverlays(); // إغلاق أي لوحة/قائمة مفتوحة حتى لا تمنع التبديل بين التبويبات
      Array.prototype.forEach.call(els.tabs, function (t) { t.classList.remove("active"); });
      tab.classList.add("active");
      state.lang = tab.dataset.lang;
      dictLang = state.lang;
      applyAccent();
      els.searchInput.value = state.query[state.lang];
      updateFilterElementsBtn();
      showWorkspace(state.lang);
      scheduleAutosave();
    });
  });

  els.searchInput.addEventListener("input", function () {
    state.query[dictLang] = els.searchInput.value;
    updateSearchCount();
    if (els.searchInput.value.trim() && !els.sideDrawer.classList.contains("open")) {
      openDrawer();
    } else {
      renderDrawer();
    }
  });

  els.closeBtn.addEventListener("click", closeDetail);
  els.overlay.addEventListener("click", closeDetail);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeDetail();
      closeMiniModal();
      closeSelectorPicker();
      closeDrawer();
      closePreviewModal();
      if (document.body.classList.contains("fullscreen-mode")) exitFullscreen();
    }
  });

  els.okBtn.addEventListener("click", addActiveItemToCmd);

  els.detailsMiniBtn.addEventListener("click", function () {
    if (activeItem) openMiniModal(activeItem);
  });

  els.cmdTextarea.addEventListener("input", function () {
    activePage(state.lang).content = els.cmdTextarea.value;
    scheduleAutosave();
  });

  els.clearCmdBtn.addEventListener("click", function () {
    activePage(state.lang).content = "";
    els.cmdTextarea.value = "";
    els.cmdTextarea.focus();
    scheduleAutosave();
  });

  els.copyCmdBtn.addEventListener("click", function () {
    var text = els.cmdTextarea.value;
    if (!text) return;
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      showButtonFeedback(els.copyCmdBtn, "غير مدعوم");
      return;
    }
    navigator.clipboard.writeText(text).then(function () {
      showButtonFeedback(els.copyCmdBtn, "تم النسخ ✓");
    }).catch(function () {
      showButtonFeedback(els.copyCmdBtn, "تعذّر النسخ");
    });
  });

  els.pasteCmdBtn.addEventListener("click", function () {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      showButtonFeedback(els.pasteCmdBtn, "غير مدعوم");
      return;
    }
    navigator.clipboard.readText().then(function (text) {
      if (!text) return;
      var ta = els.cmdTextarea;
      var start = ta.selectionStart != null ? ta.selectionStart : ta.value.length;
      var end = ta.selectionEnd != null ? ta.selectionEnd : ta.value.length;
      var newVal = ta.value.slice(0, start) + text + ta.value.slice(end);
      ta.value = newVal;
      activePage(state.lang).content = newVal;
      var caret = start + text.length;
      ta.focus();
      ta.setSelectionRange(caret, caret);
      scheduleAutosave();
      showButtonFeedback(els.pasteCmdBtn, "تم اللصق ✓");
    }).catch(function () {
      showButtonFeedback(els.pasteCmdBtn, "تعذّر اللصق");
    });
  });

  els.saveStateBtn.addEventListener("click", function () {
    var ok = persistState();
    showButtonFeedback(els.saveStateBtn, ok ? "تم الحفظ ✓" : "فشل الحفظ");
  });

  els.addPageBtn.addEventListener("click", function () {
    addNewPage(state.lang);
  });

  // ===== البدء =====

  loadPersistedState();
  updateTopbarHeightVar();
  Array.prototype.forEach.call(els.tabs, function (t) {
    t.classList.toggle("active", t.dataset.lang === state.lang);
  });
  dictLang = state.lang;
  applyAccent();
  updateFilterElementsBtn();
  showWorkspace(state.lang);
})();
