/* ==========================================================================
   Interactions — Case-Study Drawer, Copy Email, Mobile Nav, Form Validation
   ========================================================================== */

(function () {
  const CASE_STUDIES = {
    "ledger-ci": {
      image: "assets/project-ledger.svg",
      repoUrl: "https://github.com/melsalky-prog/ledger-ci-242008535",
      stack: ["Bash", "check_ledger.sh", "generate_ledger.sh", "GitHub Actions", "ci.yml"],
      en: {
        category: "Systems & CI",
        title: "Payment Ledger CI Pipeline",
        problem:
          "Manual verification of multi-batch payment ledgers is error-prone and allows debit/credit imbalances or malformed transaction rows to slip into main branches.",
        execution:
          "Built an automated CLI + CI validation pipeline that generates deterministic test batches and enforces strict reconciliation on every commit.",
        highlights: [
          "Implemented generate_ledger.sh to synthesize reproducible transaction batches for deterministic testing.",
          "Built check_ledger.sh to validate debit/credit parity, schema consistency, and zero-mismatch reconciliation.",
          "Configured GitHub Actions (ci.yml) to execute ledger checks automatically on every push and pull request."
        ],
        outcome:
          "Eliminated manual ledger verification steps and guaranteed repeatable, zero-mismatch validation across CI runs."
      },
      ar: {
        category: "النظم وCI",
        title: "خط تكامل مستمر لدفتر المدفوعات",
        problem:
          "المراجعة اليدوية لسجلات المدفوعات عرضة للأخطاء وقد تسمح بتمرير اختلالات بين الدائن والمدين أو صفوف غير مطابقة إلى الفرع الرئيسي.",
        execution:
          "بناء خط تحقق مؤتمت عبر سطر الأوامر وGitHub Actions لتوليد دفعات اختبار منضبطة وفرض المطابقة الصارمة عند كل تحديث.",
        highlights: [
          "تطوير generate_ledger.sh لتوليد دفعات معاملات قابلة لإعادة الإنتاج للاختبار المنضبط.",
          "بناء check_ledger.sh للتحقق من توازن الدائن والمدين وسلامة البنية دون أخطاء.",
          "إعداد GitHub Actions عبر ci.yml لتشغيل اختبارات المطابقة تلقائياً عند كل تحديث."
        ],
        outcome:
          "إلغاء المراجعة اليدوية وضمان تحقق موثوق ومتكرر دون أي فروقات في كل تشغيل لخط التكامل المستمر."
      }
    },
    "matrix-benchmark": {
      image: "assets/project-matrix.svg",
      stack: ["C", "POSIX Threads", "matrix_seq.c", "matrix_pthread.c", "1200x1200"],
      en: {
        category: "Systems & CI",
        title: "Multithreaded Matrix Multiplication Benchmark",
        problem:
          "Single-threaded dense matrix multiplication at 1200x1200 scale leaves multi-core CPU capacity idle and creates compute bottlenecks.",
        execution:
          "Benchmarked a sequential baseline against a POSIX-threaded row-partitioned implementation with deterministic output verification.",
        highlights: [
          "Implemented baseline sequential multiplication in matrix_seq.c with deterministic timing instrumentation.",
          "Parallelized row-block computation in matrix_pthread.c using POSIX threads (pthreads) to utilize multi-core CPUs.",
          "Verified numerical equivalence between sequential and parallel outputs across 1200x1200 runs."
        ],
        outcome:
          "Achieved substantial wall-clock speedup on multi-core hardware while maintaining exact numerical accuracy across 1200x1200 matrices."
      },
      ar: {
        category: "النظم وCI",
        title: "اختبار أداء ضرب المصفوفات متعدد المسارات",
        problem:
          "التنفيذ أحادي المسار لضرب المصفوفات الكثيفة بحجم 1200x1200 يترك أنوية المعالج غير مستغلة ويسبب بطئاً حسابياً.",
        execution:
          "مقارنة التنفيذ التسلسلي المرجعي مع تنفيذ متوازي عبر مسارات POSIX مع التحقق الدقيق من تطابق النتائج.",
        highlights: [
          "بناء التنفيذ التسلسلي المرجعي في matrix_seq.c مع قياس زمن التنفيذ بدقة.",
          "توزيع حسابات الصفوف في matrix_pthread.c باستخدام مسارات POSIX للاستفادة من تعدد الأنوية.",
          "التحقق من تطابق النتائج العددية بين النسختين التسلسلية والمتوازية."
        ],
        outcome:
          "تحقيق تسريع ملحوظ في زمن التنفيذ على المعالجات متعددة الأنوية مع الحفاظ على الدقة الحسابية الكاملة لمصفوفات 1200x1200."
      }
    },
    "discover-egypt": {
      image: "assets/project-egypt.svg",
      stack: ["Flutter", "Dart", "Search", "Filter & Sort", "Map Navigation"],
      en: {
        category: "Mobile Apps",
        title: "DISCOVER EGYPT Flutter App",
        problem:
          "Travelers exploring Egypt often face fragmented destination listings without unified search, filtering, sorting, and map navigation.",
        execution:
          "Engineered a cross-platform Flutter/Dart application organizing top Egyptian destinations with fast discovery and map routing.",
        highlights: [
          "Structured destination catalogs covering Cairo, Luxor, Aswan, and Red Sea attractions.",
          "Built real-time search, category filtering, and multi-criteria sorting for fast discovery.",
          "Integrated interactive map navigation flows to guide travelers between curated points of interest."
        ],
        outcome:
          "Delivered a responsive, user-friendly mobile experience unifying Cairo, Luxor, Aswan, and Red Sea destinations."
      },
      ar: {
        category: "تطبيقات الجوال",
        title: "تطبيق DISCOVER EGYPT بـ Flutter",
        problem:
          "يواجه المسافرون تشتتاً في قوائم الوجهات السياحية في مصر دون أدوات موحدة للبحث والتصفية والفرز والملاحة.",
        execution:
          "تطوير تطبيق Flutter/Dart متعدد المنصات ينظم أبرز الوجهات المصرية مع استكشاف سريع وملاحة تفاعلية.",
        highlights: [
          "تنظيم قوائم الوجهات السياحية في القاهرة والأقصر وأسوان والبحر الأحمر.",
          "تطوير البحث الفوري والتصفية والفرز لتسهيل الوصول إلى الأماكن المناسبة.",
          "دمج الملاحة عبر الخريطة لتوجيه المستخدمين بين المعالم المختارة."
        ],
        outcome:
          "تقديم تجربة استخدام سريعة وسلسة تجمع وجهات القاهرة والأقصر وأسوان والبحر الأحمر."
      }
    },
    "physio-dataset": {
      image: "assets/project-physio.svg",
      stack: ["Kaggle", "GitHub", "Start–Peak–Return", "Data Curation", "EDA"],
      en: {
        category: "Data & SQL",
        title: "Physiotherapy Rehabilitation Dataset & Guides",
        problem:
          "Open-source physiotherapy exercise resources often lack standardized progression phases and analysis-ready metadata for ML and clinical analytics.",
        execution:
          "Curated, cleaned, and documented a structured dataset for Kaggle and GitHub paired with progressive Start–Peak–Return guides.",
        highlights: [
          "Cleaned, standardized, and documented rehabilitation exercise records for analytical and ML readiness.",
          "Authored structured Start–Peak–Return progression guides defining baseline, load, and recovery stages.",
          "Packaged reproducible metadata and schema documentation for community reuse."
        ],
        outcome:
          "Delivered a clean, analysis-ready rehabilitation dataset and structured Start–Peak–Return guide set for Kaggle and GitHub users."
      },
      ar: {
        category: "البيانات وSQL",
        title: "مجموعة بيانات وأدلة العلاج الطبيعي",
        problem:
          "تفتقر مصادر تمارين العلاج الطبيعي مفتوحة المصدر غالباً إلى مراحل تدرج موحدة وبيانات وصفية جاهزة للتحليل وتعلم الآلة.",
        execution:
          "تنظيم وتنظيف وتوثيق مجموعة بيانات مهيكلة لـ Kaggle وGitHub مقترنة بأدلة تدرج وفق مراحل Start–Peak–Return.",
        highlights: [
          "تنظيف وتوحيد وتوثيق بيانات تمارين التأهيل لتكون جاهزة للتحليل وتعلم الآلة.",
          "إعداد أدلة التدرج وفق مراحل Start–Peak–Return لتوضيح البداية والذروة والعودة.",
          "توفير توصيف واضح للبنية والبيانات الوصفية لتسهيل إعادة الاستخدام."
        ],
        outcome:
          "توفير مصدر بيانات نظيف ومنظم وأدلة Start–Peak–Return جاهزة للاستخدام التحليلي على Kaggle وGitHub."
      }
    },
    "relational-sql": {
      image: "assets/project-sql.svg",
      stack: ["SQL", "RestaurantDB", "Hotel Management System", "Foreign Keys", "INNER JOIN"],
      en: {
        category: "Data & SQL",
        title: "Relational SQL Databases",
        problem:
          "Hospitality operations generate disconnected order, guest, and booking records that fail reporting accuracy without normalized relational constraints.",
        execution:
          "Designed normalized schemas for RestaurantDB and a Hotel Management System with strict foreign keys and multi-table INNER JOIN queries.",
        highlights: [
          "Modeled entities, primary keys, and foreign key relationships across customers, orders, menu items, rooms, and bookings.",
          "Enforced referential integrity constraints to prevent orphaned transactions and duplicate records.",
          "Wrote multi-table INNER JOIN queries to surface revenue, occupancy, and order fulfillment metrics."
        ],
        outcome:
          "Established clean, integrity-enforced SQL foundations ready to power BI dashboards and operational reporting."
      },
      ar: {
        category: "البيانات وSQL",
        title: "قواعد بيانات SQL العلائقية",
        problem:
          "تنتج عمليات المطاعم والفنادق سجلات متفرقة للطلبات والحجوزات تفتقر إلى دقة التقارير دون قيود علائقية منظمة.",
        execution:
          "تصميم مخططات معيارية لنظامي RestaurantDB وإدارة الفنادق بمفاتيح أجنبية صارمة واستعلامات INNER JOIN متعددة الجداول.",
        highlights: [
          "نمذجة الجداول والمفاتيح الأساسية والأجنبية للعملاء والطلبات والغرف والحجوزات.",
          "تطبيق قيود التكامل المرجعي لمنع السجلات اليتيمة وتضارب البيانات.",
          "كتابة استعلامات INNER JOIN متعددة الجداول لاستخراج مؤشرات الإيرادات والإشغال."
        ],
        outcome:
          "بناء أساس قواعد بيانات SQL منظم يضمن سلامة البيانات ويدعم لوحات ذكاء الأعمال."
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
    const drawerProblem = document.getElementById("drawer-problem");
    const drawerExecution = document.getElementById("drawer-execution");
    const drawerHighlights = document.getElementById("drawer-highlights");
    const drawerStack = document.getElementById("drawer-stack");
    const drawerOutcome = document.getElementById("drawer-outcome");
    const drawerActions = document.getElementById("drawer-actions");
    const drawerRepoLink = document.getElementById("drawer-repo-link");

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
      if (drawerProblem) drawerProblem.textContent = localized.problem;
      if (drawerExecution) drawerExecution.textContent = localized.execution;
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

      if (drawerActions && drawerRepoLink) {
        if (data.repoUrl) {
          drawerRepoLink.href = data.repoUrl;
          drawerActions.hidden = false;
        } else {
          drawerActions.hidden = true;
        }
      }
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
