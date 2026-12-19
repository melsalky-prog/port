/* ==========================================================================
   Interactions — Case-Study Drawer, Copy Email, Mobile Nav, Form Validation
   ========================================================================== */

(function () {
  const CASE_STUDIES = {
    "ledger-ci": {
      image: "assets/project-ledger.svg",
      stack: ["Bash", "check_ledger.sh", "generate_ledger.sh", "GitHub Actions", "ci.yml"],
      en: {
        category: "Systems & CI",
        title: "Payment Ledger CI Pipeline",
        overview:
          "An automated financial ledger generation and verification workflow built to catch balance mismatches and formatting regressions before code merges.",
        highlights: [
          "Implemented generate_ledger.sh to synthesize reproducible transaction batches for deterministic testing.",
          "Built check_ledger.sh to validate debit/credit parity, schema consistency, and zero-mismatch reconciliation.",
          "Configured GitHub Actions (ci.yml) to execute ledger checks automatically on every push and pull request."
        ],
        outcome:
          "Eliminated manual ledger verification steps and guaranteed repeatable validation across CI runs."
      },
      ar: {
        category: "النظم وCI",
        title: "خط تكامل مستمر لدفتر المدفوعات",
        overview:
          "سير عمل مؤتمت لتوليد ومراجعة سجلات المدفوعات لاكتشاف أخطاء التوازن والتنسيق قبل دمج التعديلات.",
        highlights: [
          "تطوير generate_ledger.sh لتوليد دفعات معاملات قابلة لإعادة الإنتاج للاختبار المنضبط.",
          "بناء check_ledger.sh للتحقق من توازن الدائن والمدين وسلامة البنية دون أخطاء.",
          "إعداد GitHub Actions عبر ci.yml لتشغيل اختبارات المطابقة تلقائياً عند كل تحديث."
        ],
        outcome:
          "إلغاء المراجعة اليدوية وضمان تحقق موثوق ومتكرر في كل تشغيل لخط التكامل المستمر."
      }
    },
    "matrix-benchmark": {
      image: "assets/project-matrix.svg",
      stack: ["C", "POSIX Threads", "matrix_seq.c", "matrix_pthread.c", "1200x1200"],
      en: {
        category: "Systems & CI",
        title: "Multithreaded Matrix Multiplication Benchmark",
        overview:
          "A systems performance study benchmarking single-threaded versus multithreaded dense matrix multiplication at 1200x1200 scale.",
        highlights: [
          "Implemented baseline sequential multiplication in matrix_seq.c with deterministic timing instrumentation.",
          "Parallelized row-block computation in matrix_pthread.c using POSIX threads (pthreads) to utilize multi-core CPUs.",
          "Verified numerical equivalence between sequential and parallel outputs across 1200x1200 runs."
        ],
        outcome:
          "Demonstrated substantial wall-clock speedup on multi-core hardware while maintaining exact numerical accuracy."
      },
      ar: {
        category: "النظم وCI",
        title: "اختبار أداء ضرب المصفوفات متعدد المسارات",
        overview:
          "دراسة أداء مقارنة بين التنفيذ أحادي المسار ومتعدد المسارات لضرب المصفوفات الكثيفة بحجم 1200x1200.",
        highlights: [
          "بناء التنفيذ التسلسلي المرجعي في matrix_seq.c مع قياس زمن التنفيذ بدقة.",
          "توزيع حسابات الصفوف في matrix_pthread.c باستخدام مسارات POSIX للاستفادة من تعدد الأنوية.",
          "التحقق من تطابق النتائج العددية بين النسختين التسلسلية والمتوازية."
        ],
        outcome:
          "تحقيق تسريع ملحوظ في زمن التنفيذ على المعالجات متعددة الأنوية مع الحفاظ على الدقة الحسابية."
      }
    },
    "discover-egypt": {
      image: "assets/project-egypt.svg",
      stack: ["Flutter", "Dart", "Search", "Filter & Sort", "Map Navigation"],
      en: {
        category: "Mobile Apps",
        title: "DISCOVER EGYPT Flutter App",
        overview:
          "A cross-platform Flutter travel companion highlighting landmarks and experiences across Cairo, Luxor, Aswan, and the Red Sea.",
        highlights: [
          "Structured destination catalogs covering Cairo, Luxor, Aswan, and Red Sea attractions.",
          "Built real-time search, category filtering, and multi-criteria sorting for fast discovery.",
          "Integrated interactive map navigation flows to guide travelers between curated points of interest."
        ],
        outcome:
          "Delivered a responsive, user-friendly mobile experience unifying Egyptian heritage and coastal destinations."
      },
      ar: {
        category: "تطبيقات الجوال",
        title: "تطبيق DISCOVER EGYPT بـ Flutter",
        overview:
          "تطبيق جوال متعدد المنصات بـ Flutter لاستكشاف المعالم السياحية في القاهرة والأقصر وأسوان والبحر الأحمر.",
        highlights: [
          "تنظيم قوائم الوجهات السياحية في القاهرة والأقصر وأسوان والبحر الأحمر.",
          "تطوير البحث الفوري والتصفية والفرز لتسهيل الوصول إلى الأماكن المناسبة.",
          "دمج الملاحة عبر الخريطة لتوجيه المستخدمين بين المعالم المختارة."
        ],
        outcome:
          "تقديم تجربة استخدام سريعة وسلسة تجمع أبرز الوجهات التاريخية والسياحية في مصر."
      }
    },
    "physio-dataset": {
      image: "assets/project-physio.svg",
      stack: ["Kaggle", "GitHub", "Start–Peak–Return", "Data Curation", "EDA"],
      en: {
        category: "Data & SQL",
        title: "Physiotherapy Rehabilitation Dataset & Guides",
        overview:
          "A curated open-source physiotherapy dataset and structured exercise guide framework published for Kaggle and GitHub communities.",
        highlights: [
          "Cleaned, standardized, and documented rehabilitation exercise records for analytical and ML readiness.",
          "Authored structured Start–Peak–Return progression guides defining baseline, load, and recovery stages.",
          "Packaged reproducible metadata and schema documentation for community reuse."
        ],
        outcome:
          "Provided a clean, analysis-ready health & rehabilitation resource bridging clinical structure and data science."
      },
      ar: {
        category: "البيانات وSQL",
        title: "مجموعة بيانات وأدلة العلاج الطبيعي",
        overview:
          "مجموعة بيانات منظمة ومفتوحة المصدر للعلاج الطبيعي مقترنة بأدلة تمارين مرحلية منشورة على Kaggle وGitHub.",
        highlights: [
          "تنظيف وتوحيد وتوثيق بيانات تمارين التأهيل لتكون جاهزة للتحليل وتعلم الآلة.",
          "إعداد أدلة التدرج وفق مراحل Start–Peak–Return لتوضيح البداية والذروة والعودة.",
          "توفير توصيف واضح للبنية والبيانات الوصفية لتسهيل إعادة الاستخدام."
        ],
        outcome:
          "توفير مصدر بيانات نظيف ومنظم يجمع بين التدرج العلاجي وجاهزية التحليل."
      }
    },
    "relational-sql": {
      image: "assets/project-sql.svg",
      stack: ["SQL", "RestaurantDB", "Hotel Management System", "Foreign Keys", "INNER JOIN"],
      en: {
        category: "Data & SQL",
        title: "Relational SQL Databases",
        overview:
          "Normalized relational database implementations for RestaurantDB and a Hotel Management System designed for integrity and analytical reporting.",
        highlights: [
          "Modeled entities, primary keys, and foreign key relationships across customers, orders, menu items, rooms, and bookings.",
          "Enforced referential integrity constraints to prevent orphaned transactions and duplicate records.",
          "Wrote multi-table INNER JOIN queries to surface revenue, occupancy, and order fulfillment metrics."
        ],
        outcome:
          "Established clean relational foundations capable of powering BI dashboards and operational reporting."
      },
      ar: {
        category: "البيانات وSQL",
        title: "قواعد بيانات SQL العلائقية",
        overview:
          "تصميم وتنفيذ قواعد بيانات علائقية لنظامي RestaurantDB وإدارة الفنادق لضمان سلامة البيانات ودعم التقارير التحليلية.",
        highlights: [
          "نمذجة الجداول والمفاتيح الأساسية والأجنبية للعملاء والطلبات والغرف والحجوزات.",
          "تطبيق قيود التكامل المرجعي لمنع السجلات اليتيمة وتضارب البيانات.",
          "كتابة استعلامات INNER JOIN متعددة الجداول لاستخراج مؤشرات الإيرادات والإشغال."
        ],
        outcome:
          "بناء أساس بيانات علائقي منظم يدعم تقارير ذكاء الأعمال والتحليل التشغيلي."
      }
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const i18n = window.PortfolioI18n;
    const toastEl = document.getElementById("toast");
    let toastTimer = null;

    function showToast(message) {
      if (!toastEl) return;
      toastEl.textContent = message;
      toastEl.classList.add("is-visible");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.classList.remove("is-visible");
      }, 3000);
    }

    /* Mobile Menu Toggle */
    const menuToggle = document.getElementById("menu-toggle");
    const primaryNav = document.getElementById("primary-nav");
    if (menuToggle && primaryNav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      primaryNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          primaryNav.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    /* Copy Email Action */
    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = copyBtn.dataset.email || "melsalky@gmail.com";
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
            showToast(i18n ? i18n.t("msg.copied") : `Copied: ${email}`);
          } else {
            showToast(i18n ? i18n.t("msg.copyFallback") : email);
          }
        } catch {
          showToast(i18n ? i18n.t("msg.copyFallback") : email);
        }
      });
    }

    /* Case Study Modal / Drawer */
    const modal = document.getElementById("case-study-modal");
    const drawerClose = document.getElementById("drawer-close");
    const drawerCategory = document.getElementById("drawer-category");
    const drawerTitle = document.getElementById("drawer-title");
    const drawerImage = document.getElementById("drawer-image");
    const drawerOverview = document.getElementById("drawer-overview");
    const drawerHighlights = document.getElementById("drawer-highlights");
    const drawerStack = document.getElementById("drawer-stack");
    const drawerOutcome = document.getElementById("drawer-outcome");

    let activeProjectId = null;
    let lastFocusedEl = null;

    function renderDrawer(projectId) {
      const data = CASE_STUDIES[projectId];
      if (!data) return;
      const lang = i18n ? i18n.getLang() : "en";
      const localized = data[lang] || data.en;

      drawerCategory.textContent = localized.category;
      drawerTitle.textContent = localized.title;
      drawerImage.src = data.image;
      drawerImage.alt = localized.title;
      drawerOverview.textContent = localized.overview;
      drawerOutcome.textContent = localized.outcome;

      drawerHighlights.innerHTML = "";
      localized.highlights.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        drawerHighlights.appendChild(li);
      });

      drawerStack.innerHTML = "";
      data.stack.forEach((tech) => {
        const span = document.createElement("span");
        span.className = "chip";
        span.textContent = tech;
        drawerStack.appendChild(span);
      });
    }

    function openDrawer(projectId, triggerEl) {
      if (!modal || !CASE_STUDIES[projectId]) return;
      activeProjectId = projectId;
      lastFocusedEl = triggerEl || document.activeElement;
      renderDrawer(projectId);
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (drawerClose) drawerClose.focus();
    }

    function closeDrawer() {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      activeProjectId = null;
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    document.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openDrawer(btn.dataset.projectId, btn);
      });
    });

    if (drawerClose) {
      drawerClose.addEventListener("click", closeDrawer);
    }

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          closeDrawer();
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
        closeDrawer();
      }
    });

    document.addEventListener("portfolio:langchange", () => {
      if (activeProjectId && modal && modal.classList.contains("is-open")) {
        renderDrawer(activeProjectId);
      }
    });

    /* Contact Form Validation */
    const form = document.getElementById("contact-form");
    if (form) {
      const nameInput = document.getElementById("contact-name");
      const emailInput = document.getElementById("contact-email");
      const scopeInput = document.getElementById("contact-scope");
      const messageInput = document.getElementById("contact-message");

      const errName = document.getElementById("error-name");
      const errEmail = document.getElementById("error-email");
      const errMessage = document.getElementById("error-message");
      const feedback = document.getElementById("form-feedback");

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      function setFieldError(input, errorEl, msg) {
        if (!input || !errorEl) return;
        input.setAttribute("aria-invalid", msg ? "true" : "false");
        errorEl.textContent = msg;
      }

      function validateForm() {
        let valid = true;
        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const msgVal = messageInput.value.trim();

        if (nameVal.length < 2) {
          setFieldError(nameInput, errName, i18n ? i18n.t("msg.errName") : "Invalid name");
          valid = false;
        } else {
          setFieldError(nameInput, errName, "");
        }

        if (!emailRegex.test(emailVal)) {
          setFieldError(emailInput, errEmail, i18n ? i18n.t("msg.errEmail") : "Invalid email");
          valid = false;
        } else {
          setFieldError(emailInput, errEmail, "");
        }

        if (msgVal.length < 10) {
          setFieldError(messageInput, errMessage, i18n ? i18n.t("msg.errMessage") : "Message too short");
          valid = false;
        } else {
          setFieldError(messageInput, errMessage, "");
        }

        return valid;
      }

      [nameInput, emailInput, messageInput].forEach((input) => {
        if (!input) return;
        input.addEventListener("input", () => {
          if (input.getAttribute("aria-invalid") === "true") {
            validateForm();
          }
        });
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!validateForm()) {
          feedback.textContent = i18n ? i18n.t("msg.formError") : "Please check your inputs.";
          feedback.className = "form-feedback form-feedback--error is-visible";
          return;
        }

        const subject = encodeURIComponent(
          `[Portfolio Inquiry] ${scopeInput ? scopeInput.value : "Analytics"} — ${nameInput.value.trim()}`
        );
        const body = encodeURIComponent(
          `Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\nScope: ${
            scopeInput ? scopeInput.value : ""
          }\n\n${messageInput.value.trim()}`
        );

        feedback.textContent = i18n ? i18n.t("msg.formSuccess") : "Inquiry validated.";
        feedback.className = "form-feedback form-feedback--success is-visible";
        window.location.href = `mailto:melsalky@gmail.com?subject=${subject}&body=${body}`;
        form.reset();
      });
    }
  });
})();
