/* ==========================================================================
   Internationalization (EN / AR) & RTL Switcher
   ========================================================================== */

(function () {
  const TRANSLATIONS = {
    en: {
      "a11y.skip": "Skip to main content",
      "brand.shortName": "Mahmoud Mamdouh",
      "nav.about": "About",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.certifications": "Certifications",
      "nav.contact": "Contact",
      "nav.langText": "العربية",

      "hero.status": "Open to Work & Freelance · Giza, Egypt",
      "hero.name": "Mahmoud Mamdouh Hassan",
      "hero.headline": "Data Analyst | Software Engineering Student (AASTMT)",
      "hero.summary":
        "Turning raw operational datasets into decision-ready KPIs, interactive BI dashboards, and reliable software & ML-assisted workflows.",
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaContact": "Contact for Analytics",
      "hero.ctaCv": "Download CV (PDF)",
      "hero.panelTitle": "BI & Engineering Snapshot",
      "hero.metricMl": "ODC Machine Learning",
      "hero.metricGenAi": "ODC Gen AI Course",
      "hero.kpiMl": "ML Grade · Orange Digital Center",
      "hero.kpiGenAi": "Gen AI Grade · Orange Digital Center",
      "hero.kpiMatrix": "pthreads Matrix Benchmark",
      "hero.kpiNti": "Applied Technical Training",

      "about.eyebrow": "About & Services",
      "about.title": "From Raw Data to Measurable Business Decisions",
      "about.subtitle":
        "Software Engineering student at the Arab Academy for Science, Technology & Maritime Transport (AASTMT) combining analytical rigor with systems engineering.",
      "about.profileTitle": "Analytical Engineering Approach",
      "about.profileBody1":
        "I bridge data analysis and software engineering—cleaning messy datasets, modeling relational schemas, and building automated pipelines that turn operational numbers into clear KPIs and interactive dashboards.",
      "about.profileBody2":
        "Alongside BI reporting, I build reproducible CLI validation pipelines, high-performance C systems benchmarks, cross-platform Flutter apps, and ML-assisted workflows using regression, classification, clustering, and RAG.",

      "services.title": "Freelance & Consulting Services",
      "services.subtitle":
        "Available for full-time opportunities, internships, and scoped freelance engagements.",
      "services.s1Title": "Data Analysis",
      "services.s1Desc":
        "Exploratory data analysis (EDA), SQL querying, Excel modeling, and KPI definition.",
      "services.s2Title": "Business Intelligence",
      "services.s2Desc":
        "Interactive Power BI dashboards, star-schema data models, and executive reporting.",
      "services.s3Title": "Data Visualization",
      "services.s3Desc":
        "Clear visual storytelling, cohort & trend charts, and stakeholder-ready views.",
      "services.pricing": "Open to Work & Freelance — Contact for pricing",
      "services.cta": "Request Quote",

      "skills.eyebrow": "Skills Matrix",
      "skills.title": "Technical Stack Across Data, Systems & AI",
      "skills.subtitle":
        "Structured capabilities spanning analytics, low-level systems development, and applied machine learning.",
      "skills.analyticsTitle": "Data Analytics",
      "skills.systemsTitle": "Systems & Dev",
      "skills.aiTitle": "AI & Machine Learning",

      "projects.eyebrow": "Selected Work",
      "projects.title": "Projects & Case Studies",
      "projects.subtitle":
        "Filter by discipline and open any project for architecture details, implementation notes, and outcomes.",
      "projects.filterAll": "All",
      "projects.filterData": "Data & SQL",
      "projects.filterSystems": "Systems & CI",
      "projects.filterMobile": "Mobile Apps",
      "projects.catSystems": "Systems & CI",
      "projects.catMobile": "Mobile Apps",
      "projects.catData": "Data & SQL",
      "projects.viewCaseStudy": "View Case Study",
      "projects.viewRepo": "GitHub Repo",

      "projects.p1Title": "Payment Ledger CI Pipeline",
      "projects.p1Desc":
        "Automated ledger generation and reconciliation pipeline powered by Bash scripts and GitHub Actions continuous integration.",
      "projects.p2Title": "Multithreaded Matrix Multiplication Benchmark",
      "projects.p2Desc":
        "Performance comparison between sequential C execution and POSIX threads across 1200x1200 dense matrices.",
      "projects.p3Title": "DISCOVER EGYPT Flutter App",
      "projects.p3Desc":
        "Cross-platform tourism guide covering Cairo, Luxor, Aswan, and the Red Sea with search, filtering, sorting, and map navigation.",
      "projects.p4Title": "Physiotherapy Rehabilitation Dataset & Guides",
      "projects.p4Desc":
        "Structured Kaggle & GitHub dataset curation paired with progressive Start–Peak–Return rehabilitation guides.",
      "projects.p5Title": "Relational SQL Databases",
      "projects.p5Desc":
        "Normalized RestaurantDB and Hotel Management System schemas enforcing foreign key constraints and multi-table INNER JOIN reporting.",

      "certs.eyebrow": "Credentials",
      "certs.title": "Training & Certifications",
      "certs.subtitle":
        "Verified technical programs in machine learning, generative AI, and applied software engineering.",
      "certs.c1Title": "NTI / ITIDA Training",
      "certs.c1Desc":
        "Intensive industry-aligned training program supported by the National Telecommunication Institute and ITIDA.",
      "certs.c1Meta": "Applied Technical Track",
      "certs.c2Title": "Introduction to Machine Learning",
      "certs.c2Desc":
        "Supervised and unsupervised learning fundamentals covering regression, classification, clustering, and evaluation metrics.",
      "certs.c2Meta": "35 hours · Oct 2026",
      "certs.c3Title": "Gen AI Course",
      "certs.c3Desc":
        "Practical generative AI workflows covering Large Language Models, Retrieval-Augmented Generation (RAG), and prompt engineering.",
      "certs.c3Meta": "25 hours · Sep–Oct 2026",

      "contact.eyebrow": "Get In Touch",
      "contact.title": "Let’s Work Together",
      "contact.subtitle":
        "Reach out directly for Data Analysis, Business Intelligence, or Software Engineering opportunities.",
      "contact.directTitle": "Direct Channels",
      "contact.directDesc":
        "Based in Giza, Egypt (AASTMT). Available for remote and on-site collaboration.",
      "contact.phoneLabel": "Phone",
      "contact.callBtn": "Call Now",
      "contact.emailLabel": "Email",
      "contact.copyEmailBtn": "Copy Email",
      "contact.linkedinBtn": "Open Profile",
      "contact.formTitle": "Send a Message",
      "contact.formDesc":
        "Fill out the form below to compose an inquiry with instant validation.",
      "contact.nameLabel": "Full Name",
      "contact.namePlaceholder": "Youssef Ahmed",
      "contact.emailInputLabel": "Email Address",
      "contact.emailPlaceholder": "name@company.com",
      "contact.scopeLabel": "Project / Inquiry Type",
      "contact.scopeData": "Data Analysis",
      "contact.scopeBi": "Business Intelligence / Power BI",
      "contact.scopeViz": "Data Visualization",
      "contact.scopeDev": "Software Engineering / ML",
      "contact.messageLabel": "Message",
      "contact.messagePlaceholder":
        "Tell me about your dataset, dashboard goals, or timeline...",
      "contact.submitBtn": "Send Inquiry",

      "drawer.overview": "Overview",
      "drawer.problem": "Problem",
      "drawer.execution": "Technical Execution",
      "drawer.highlights": "Key Implementation Details",
      "drawer.stack": "Technologies & Artifacts",
      "drawer.outcome": "Verified Outcome",

      "footer.copy":
        "© 2026 Mahmoud Mamdouh Hassan · Data Analyst & Software Engineering Student (AASTMT)",

      "msg.copied": "Email copied to clipboard: melsalky@gmail.com",
      "msg.copyFallback": "Email: melsalky@gmail.com",
      "msg.errName": "Please enter your name (at least 2 characters).",
      "msg.errEmail": "Please enter a valid email address.",
      "msg.errMessage": "Please enter a message (at least 10 characters).",
      "msg.formSuccess":
        "Inquiry validated and ready. Your email client will open, or contact melsalky@gmail.com directly.",
      "msg.formError": "Please fix the highlighted fields before submitting."
    },
    ar: {
      "a11y.skip": "تخطى إلى المحتوى الرئيسي",
      "brand.shortName": "محمود ممدوح",
      "nav.about": "نبذة عني",
      "nav.skills": "المهارات",
      "nav.projects": "المشاريع",
      "nav.certifications": "الشهادات",
      "nav.contact": "تواصل معي",
      "nav.langText": "English",

      "hero.status": "متاح للعمل الحر والوظائف · الجيزة، مصر",
      "hero.name": "محمود ممدوح حسن",
      "hero.headline": "محلل بيانات | طالب هندسة برمجيات (AASTMT)",
      "hero.summary":
        "تحويل البيانات التشغيلية الخام إلى مؤشرات أداء دقيقة، ولوحات تحكم تفاعلية، وتدفقات عمل برمجية مدعومة بتعلم الآلة.",
      "hero.ctaProjects": "استعرض المشاريع",
      "hero.ctaContact": "تواصل لمشاريع التحليل",
      "hero.ctaCv": "تحميل السيرة الذاتية (PDF)",
      "hero.panelTitle": "ملخص ذكاء الأعمال والهندسة",
      "hero.metricMl": "تعلّم الآلة — ODC",
      "hero.metricGenAi": "الذكاء الاصطناعي التوليدي — ODC",
      "hero.kpiMl": "تقدير تعلم الآلة · Orange Digital Center",
      "hero.kpiGenAi": "تقدير الذكاء الاصطناعي التوليدي · ODC",
      "hero.kpiMatrix": "اختبار ضرب المصفوفات بـ pthreads",
      "hero.kpiNti": "تدريب تقني تطبيقي",

      "about.eyebrow": "نبذة والخدمات",
      "about.title": "من البيانات الخام إلى قرارات أعمال قابلة للقياس",
      "about.subtitle":
        "طالب هندسة برمجيات بالأكاديمية العربية للعلوم والتكنولوجيا والنقل البحري (AASTMT) أجمع بين الدقة التحليلية وهندسة النظم.",
      "about.profileTitle": "منهجية الهندسة التحليلية",
      "about.profileBody1":
        "أربط بين تحليل البيانات وهندسة البرمجيات عبر تنظيف البيانات، وتصميم قواعد البيانات العلائقية، وبناء مسارات مؤتمتة تحول الأرقام التشغيلية إلى مؤشرات أداء واضحة ولوحات تحكم تفاعلية.",
      "about.profileBody2":
        "إلى جانب تقارير ذكاء الأعمال، أبني خطوط تحقق CI/CD عبر سطر الأوامر، واختبارات أداء بلغة C متعددة المسارات، وتطبيقات Flutter، وحلول تعلم الآلة وRAG.",

      "services.title": "خدمات العمل الحر والاستشارات",
      "services.subtitle":
        "متاح لفرص العمل بدوام كامل والتدريب والمشاريع المستقلة.",
      "services.s1Title": "تحليل البيانات",
      "services.s1Desc":
        "التحليل الاستكشافي للبيانات (EDA)، واستعلامات SQL، والنمذجة في Excel، وتحديد مؤشرات الأداء.",
      "services.s2Title": "ذكاء الأعمال (BI)",
      "services.s2Desc":
        "لوحات تحكم Power BI تفاعلية، ونماذج بيانات مترابطة، وتقارير تنفيذية.",
      "services.s3Title": "تصور البيانات",
      "services.s3Desc":
        "عرض مرئي واضح للاتجاهات والمجموعات يسهل اتخاذ القرار لأصحاب المصلحة.",
      "services.pricing": "متاح للعمل الحر والتوظيف — تواصل لمعرفة التسعير",
      "services.cta": "اطلب عرض سعر",

      "skills.eyebrow": "مصفوفة المهارات",
      "skills.title": "المهارات التقنية في البيانات والنظم والذكاء الاصطناعي",
      "skills.subtitle":
        "قدرات متكاملة تشمل تحليل البيانات، وتطوير النظم، وتطبيقات تعلم الآلة.",
      "skills.analyticsTitle": "تحليل البيانات",
      "skills.systemsTitle": "النظم والتطوير",
      "skills.aiTitle": "الذكاء الاصطناعي وتعلم الآلة",

      "projects.eyebrow": "أعمال مختارة",
      "projects.title": "المشاريع ودراسات الحالة",
      "projects.subtitle":
        "تصفية حسب التخصص وفتح أي مشروع لاستعراض البنية والتفاصيل التقنية والنتائج.",
      "projects.filterAll": "الكل",
      "projects.filterData": "البيانات وSQL",
      "projects.filterSystems": "النظم وCI",
      "projects.filterMobile": "تطبيقات الجوال",
      "projects.catSystems": "النظم وCI",
      "projects.catMobile": "تطبيقات الجوال",
      "projects.catData": "البيانات وSQL",
      "projects.viewCaseStudy": "عرض دراسة الحالة",
      "projects.viewRepo": "مستودع GitHub",

      "projects.p1Title": "خط تكامل مستمر لدفتر المدفوعات",
      "projects.p1Desc":
        "نظام مؤتمت لتوليد ومطابقة سجلات المدفوعات باستخدام نصوص Bash وGitHub Actions للتكامل المستمر.",
      "projects.p2Title": "اختبار أداء ضرب المصفوفات متعدد المسارات",
      "projects.p2Desc":
        "مقارنة الأداء بين التنفيذ التسلسلي في لغة C ومسارات POSIX لمصفوفات كثيفة بحجم 1200x1200.",
      "projects.p3Title": "تطبيق DISCOVER EGYPT بـ Flutter",
      "projects.p3Desc":
        "دليل سياحي يغطي القاهرة والأقصر وأسوان والبحر الأحمر مع البحث والتصفية والفرز والملاحة على الخريطة.",
      "projects.p4Title": "مجموعة بيانات وأدلة العلاج الطبيعي",
      "projects.p4Desc":
        "إعداد وتنظيم بيانات على Kaggle وGitHub مع أدلة تأهيل تدريجية وفق مراحل Start–Peak–Return.",
      "projects.p5Title": "قواعد بيانات SQL العلائقية",
      "projects.p5Desc":
        "تصميم قواعد بيانات RestaurantDB ونظام إدارة الفنادق بمفاتيح أجنبية واستعلامات INNER JOIN.",

      "certs.eyebrow": "الاعتمادات",
      "certs.title": "التدريب والشهادات",
      "certs.subtitle":
        "برامج تدريبية معتمدة في تعلم الآلة والذكاء الاصطناعي التوليدي وهندسة البرمجيات.",
      "certs.c1Title": "تدريب NTI / ITIDA",
      "certs.c1Desc":
        "برنامج تدريبي مكثف ومتوافق مع متطلبات الصناعة بدعم من المعهد القومي للاتصالات وITIDA.",
      "certs.c1Meta": "مسار تقني تطبيقي",
      "certs.c2Title": "مقدمة في تعلم الآلة",
      "certs.c2Desc":
        "أساسيات التعلم الموجه وغير الموجه بما يشمل الانحدار والتصنيف والتجميع ومقاييس التقييم.",
      "certs.c2Meta": "35 ساعة · أكتوبر 2026",
      "certs.c3Title": "دورة الذكاء الاصطناعي التوليدي",
      "certs.c3Desc":
        "تطبيقات عملية للنماذج اللغوية الكبيرة (LLMs) والتوليد المعزز بالاسترجاع (RAG) وهندسة الأوامر.",
      "certs.c3Meta": "25 ساعة · سبتمبر–أكتوبر 2026",

      "contact.eyebrow": "تواصل معي",
      "contact.title": "لنعمل معاً",
      "contact.subtitle":
        "تواصل مباشرة لفرص تحليل البيانات أو ذكاء الأعمال أو هندسة البرمجيات.",
      "contact.directTitle": "قنوات التواصل المباشر",
      "contact.directDesc":
        "مقيم في الجيزة، مصر (AASTMT). متاح للتعاون عن بُعد وفي مقر العمل.",
      "contact.phoneLabel": "الهاتف",
      "contact.callBtn": "اتصل الآن",
      "contact.emailLabel": "البريد الإلكتروني",
      "contact.copyEmailBtn": "نسخ البريد",
      "contact.linkedinBtn": "فتح الحساب",
      "contact.formTitle": "أرسل رسالة",
      "contact.formDesc":
        "املأ النموذج أدناه لإعداد استفسارك مع تحقق فوري من صحة البيانات.",
      "contact.nameLabel": "الاسم الكامل",
      "contact.namePlaceholder": "يوسف أحمد",
      "contact.emailInputLabel": "البريد الإلكتروني",
      "contact.emailPlaceholder": "name@company.com",
      "contact.scopeLabel": "نوع المشروع / الاستفسار",
      "contact.scopeData": "تحليل البيانات",
      "contact.scopeBi": "ذكاء الأعمال / Power BI",
      "contact.scopeViz": "تصور البيانات",
      "contact.scopeDev": "هندسة البرمجيات / تعلم الآلة",
      "contact.messageLabel": "الرسالة",
      "contact.messagePlaceholder":
        "اكتب تفاصيل البيانات أو أهداف لوحة التحكم أو الجدول الزمني...",
      "contact.submitBtn": "إرسال الاستفسار",

      "drawer.overview": "نظرة عامة",
      "drawer.problem": "المشكلة",
      "drawer.execution": "التنفيذ التقني",
      "drawer.highlights": "تفاصيل التنفيذ الرئيسية",
      "drawer.stack": "التقنيات والملفات",
      "drawer.outcome": "النتيجة الموثقة",

      "footer.copy":
        "© 2026 محمود ممدوح حسن · محلل بيانات وطالب هندسة برمجيات (AASTMT)",

      "msg.copied": "تم نسخ البريد الإلكتروني: melsalky@gmail.com",
      "msg.copyFallback": "البريد الإلكتروني: melsalky@gmail.com",
      "msg.errName": "يرجى إدخال الاسم (حرفان على الأقل).",
      "msg.errEmail": "يرجى إدخال بريد إلكتروني صحيح.",
      "msg.errMessage": "يرجى إدخال رسالة لا تقل عن 10 أحرف.",
      "msg.formSuccess":
        "تم التحقق من الاستفسار بنجاح. سيتم فتح تطبيق البريد، أو يمكنك مراسلة melsalky@gmail.com مباشرة.",
      "msg.formError": "يرجى تصحيح الحقول المحددة قبل الإرسال."
    }
  };

  let currentLang = localStorage.getItem("portfolio_lang") || "en";
  if (currentLang !== "en" && currentLang !== "ar") {
    currentLang = "en";
  }

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
  }

  function applyLanguage(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    localStorage.setItem("portfolio_lang", currentLang);

    const html = document.documentElement;
    html.lang = currentLang;
    html.dir = currentLang === "ar" ? "rtl" : "ltr";

    const langLabel = document.getElementById("lang-label");
    const langToggle = document.getElementById("lang-toggle");
    if (langLabel) {
      langLabel.textContent = currentLang === "ar" ? "EN" : "AR";
    }
    if (langToggle) {
      langToggle.setAttribute(
        "aria-label",
        currentLang === "ar" ? "Switch language to English" : "التبديل إلى اللغة العربية"
      );
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) {
        el.textContent = t(key);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) {
        el.setAttribute("placeholder", t(key));
      }
    });

    document.dispatchEvent(new CustomEvent("portfolio:langchange", { detail: { lang: currentLang } }));
  }

  window.PortfolioI18n = {
    t,
    getLang: () => currentLang,
    applyLanguage
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLang);
    const toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "en" ? "ar" : "en");
      });
    }
  });
})();
