/* ============================================================
   SUN ENERGY — script.js
   Features: i18n (uz/ru/en), theme toggle, animations,
             navbar scroll, hamburger, counter, calculator, form
   ============================================================ */

// ── TRANSLATIONS ─────────────────────────────────────────────
const i18n = {
    uz: {
      nav_about:    "Biz haqimizda",
      nav_services: "Xizmatlar",
      nav_how:      "Qanday ishlaydi",
      nav_projects: "Loyihalar",
      nav_contact:  "Bog'lanish",
  
      hero_badge:   "🌿 Barqaror kelajak uchun",
      hero_title1:  "Quyosh kuchini",
      hero_title2:  "uyingizga olib keling",
      hero_desc:    "Zamonaviy quyosh panellari — energiya mustaqilligi, past xarajat va toza atrof-muhit. Biz siz uchun loyihalash va o'rnatishni to'liq amalga oshiramiz.",
      hero_cta1:    "Bepul konsultatsiya",
      hero_cta2:    "Qanday ishlaydi →",
      stat1:        "O'rnatilgan tizim",
      stat2:        "Yil tajriba",
      stat3:        "Mijoz mamnuniyati",
  
      about_eyebrow: "Biz kimiz",
      about_title:   "O'zbekistondagi eng ishonchli quyosh energiyasi kompaniyasi",
      about_body1:   "Sun Energy 2012 yildan beri O'zbekiston bo'ylab uylar, biznes va sanoat korxonalari uchun quyosh energiyasi tizimlarini o'rnatib kelmoqda. Bizning mutaxassislar jamoasi har bir loyihaga individual yondashuv bilan qaraydi.",
      about_body2:   "Biz faqat sertifikatlangan, yuqori sifatli uskunalardan foydalanamiz va har bir o'rnatishga 25 yillik ishlab chiqaruvchi kafolati hamda 5 yillik texnik xizmat kafolatini beramiz.",
      about_float:   "Elektr hisobi",
      feat1:         "Bepul tekshiruv va hisob-kitob",
      feat2:         "Barcha ruxsatnomalar biz zimmasida",
      feat3:         "Kredit va to'lov imkoniyatlari",
      feat4:         "24/7 monitoring va qo'llab-quvvatlash",
  
      serv_eyebrow:  "Xizmatlarimiz",
      serv_title:    "Quyosh energiyasining to'liq yechimi",
      serv_subtitle: "Kichik uydan tortib katta sanoat korxonasigacha",
      s1_title: "Uy tizimlari",     s1_desc: "Oilaviy uylar uchun 3–15 kW quvvatli tizimlar. Elektr hisobingizni 60–80% ga kamaytiring.",
      s2_title: "Biznes tizimlari", s2_desc: "Ofis, savdo markazi va korxonalar uchun 15–100 kW tizimlar. Yuqori ROI va tez o'zini qoplash.",
      s3_title: "Sanoat tizimlari", s3_desc: "Zavodlar va yirik korxonalar uchun 100 kW dan yuqori quvvatli individual tizimlar.",
      s4_title: "Batareya tizimlari",s4_desc: "Kechasi ham energiyadan foydalaning. Elektr uzilganda ham uyingiz ishlaydi.",
      s5_title: "Monitoring",       s5_desc: "Real vaqt rejimida tizim holatini kuzating. Mobil ilova orqali har doim nazorat.",
      s6_title: "Texnik xizmat",    s6_desc: "Kafolatli texnik xizmat, tozalash va tizim optimallashtirish. Muammosiz uzoq umr.",
      popular:  "Ko'p tanlanadi",
  
      how_eyebrow:  "Jarayon",
      how_title:    "Quyosh paneli o'rnatish jarayoni",
      step1_title:  "Murojaat va konsultatsiya", step1_desc: "Bepul qo'ng'iroq yoki onlayn ariza. Mutaxassisimiz ehtiyojlaringizni tushunadi.",
      step2_title:  "Ob'ektni tekshirish",       step2_desc: "Mutaxassisimiz uyingizga kelib, tom va elektr tizimini bepul tekshiradi.",
      step3_title:  "Loyihalash",                step3_desc: "Individual loyiha tayyorlanadi: qancha panel, qaysi joyga, necha kW quvvat.",
      step4_title:  "O'rnatish",                 step4_desc: "Professional jamoa 1–3 kun ichida o'rnatishni tugatadi. Biz tartibni saqlaylik.",
      step5_title:  "Ishga tushirish",           step5_desc: "Tizim sinov o'tkaziladi, monitoring ulangan. Siz energiyadan foyda ko'raysiz.",
  
      proj_eyebrow: "Loyihalar",
      proj_title:   "Bizning ishlarimiz",
      p1_title: "Turar-joy uyi — Toshkent",         p1_desc: "21 ta panel, batareya tizimi bilan. Oylik tejash: 380,000 so'm",
      p2_title: "Savdo markazi — Samarqand",        p2_desc: "130 ta panel, grid-tie tizim. Yillik tejash: 45 mln so'm",
      p3_title: "Fermer xo'jaligi — Farg'ona",      p3_desc: "15 ta panel, nasos va sug'orishga. Yillik tejash: 12 mln so'm",
      p4_title: "Ishlab chiqarish zavodi — Navoiy", p4_desc: "300 ta panel, industrial tizim. Yillik tejash: 110 mln so'm",
  
      calc_eyebrow: "Hisoblash",
      calc_title:   "Qancha tejaysiz?",
      calc_body:    "Oylik elektr hisobingizni kiriting va taxminiy tejash miqdorini ko'ring.",
      calc_label:   "Oylik elektr hisobi (so'm)",
      calc_monthly: "Oylik tejash:",
      calc_yearly:  "Yillik tejash:",
      calc_payback: "O'zini qoplash muddati:",
      calc_btn:     "Hisoblash",
  
      test_eyebrow: "Fikrlar",
      test_title:   "Mijozlarimiz nima deydi?",
      t1_text: '"O\'rnatishdan beri 8 oy o\'tdi. Elektr hisobim 75% ga kamaydi. Professional jamoa, tez ishladilar."',
      t1_city: "Toshkent, Mirzo Ulug'bek tumani",
      t2_text: '"Biznes uchun katta investitsiya edi, lekin 3 yildan keyin to\'liq o\'zini qopladi. Endi foyda ko\'rmoqdamiz."',
      t2_city: "Samarqand, savdo markazi egasi",
      t3_text: '"Qishloqda elektr muammosi ko\'p edi. Endi hatto uzilganda ham uyimiz ishlaydi. Juda mamnunman!"',
      t3_city: "Farg'ona viloyati",
  
      cont_eyebrow: "Aloqa",
      cont_title:   "Bepul konsultatsiya oling",
      cont_body:    "Mutaxassisimiz siz bilan bog'lanib, barcha savollaringizga javob beradi va bepul texnik baholash o'tkazadi.",
      ci_phone:     "Telefon",
      ci_email:     "Email",
      ci_addr:      "Manzil",
      ci_addr_val:  "Samarqand viloyati, Paxtachi tumani, Ziadin",
      f_name:       "Ismingiz",
      f_phone:      "Telefon",
      f_type:       "Tizim turi",
      f_type_opt0:  "— Tanlang —",
      f_type_opt1:  "Uy tizimi (3–15 kW)",
      f_type_opt2:  "Biznes tizimi (15–100 kW)",
      f_type_opt3:  "Sanoat tizimi (100+ kW)",
      f_type_opt4:  "Boshqa",
      f_msg:        "Xabar",
      f_submit:     "Ariza yuborish",
      f_success:    "✅ Arizangiz qabul qilindi! Tez orada bog'lanamiz.",
  
      footer_slogan:  "O'zbekistonda quyosh energiyasi bo'yicha ishonchli hamkoringiz.",
      footer_nav:     "Navigatsiya",
      footer_serv:    "Xizmatlar",
      footer_contact: "Aloqa",
      footer_copy:    "© 2024 Sun Energy. Barcha huquqlar himoyalangan.",
  
      calc_years_suffix: "yil",
    },
  
    // ── RUSSIAN ────────────────────────────────────────────────
    ru: {
      nav_about:    "О нас",
      nav_services: "Услуги",
      nav_how:      "Как работает",
      nav_projects: "Проекты",
      nav_contact:  "Контакты",
  
      hero_badge:   "🌿 Ради устойчивого будущего",
      hero_title1:  "Энергию солнца —",
      hero_title2:  "в ваш дом",
      hero_desc:    "Современные солнечные панели — энергонезависимость, низкие расходы и чистая среда. Мы берём на себя проектирование и установку «под ключ».",
      hero_cta1:    "Бесплатная консультация",
      hero_cta2:    "Как это работает →",
      stat1:        "Установленных систем",
      stat2:        "Лет опыта",
      stat3:        "Довольных клиентов",
  
      about_eyebrow: "Кто мы",
      about_title:   "Самая надёжная компания по солнечной энергии в Узбекистане",
      about_body1:   "С 2012 года Sun Energy устанавливает системы солнечной энергии для домов, предприятий и промышленных объектов по всему Узбекистану. Наша команда экспертов подходит к каждому проекту индивидуально.",
      about_body2:   "Мы используем только сертифицированное высококачественное оборудование и предоставляем 25-летнюю гарантию производителя и 5-летнюю гарантию технического обслуживания.",
      about_float:   "Счёт за электричество",
      feat1:         "Бесплатная проверка и расчёт",
      feat2:         "Все разрешения — наша забота",
      feat3:         "Рассрочка и кредит",
      feat4:         "Мониторинг и поддержка 24/7",
  
      serv_eyebrow:  "Наши услуги",
      serv_title:    "Полное решение солнечной энергии",
      serv_subtitle: "От небольшого дома до крупного промышленного предприятия",
      s1_title: "Домашние системы",      s1_desc: "Системы мощностью 3–15 кВт для жилых домов. Снизьте счёт за электричество на 60–80%.",
      s2_title: "Бизнес-системы",        s2_desc: "Системы 15–100 кВт для офисов, торговых центров и предприятий. Высокий ROI и быстрая окупаемость.",
      s3_title: "Промышленные системы",  s3_desc: "Индивидуальные системы мощностью от 100 кВт для заводов и крупных предприятий.",
      s4_title: "Системы накопления",    s4_desc: "Пользуйтесь энергией даже ночью. Дом работает даже при отключении электричества.",
      s5_title: "Мониторинг",           s5_desc: "Отслеживайте состояние системы в реальном времени. Контроль через мобильное приложение.",
      s6_title: "Техническое обслуживание", s6_desc: "Гарантийное обслуживание, чистка и оптимизация системы. Долгий срок службы без проблем.",
      popular:  "Популярный выбор",
  
      how_eyebrow:  "Процесс",
      how_title:    "Этапы установки солнечных панелей",
      step1_title:  "Заявка и консультация",  step1_desc: "Бесплатный звонок или онлайн-заявка. Специалист выяснит ваши потребности.",
      step2_title:  "Осмотр объекта",         step2_desc: "Специалист приедет к вам, бесплатно осмотрит крышу и электросеть.",
      step3_title:  "Проектирование",         step3_desc: "Разрабатывается индивидуальный проект: сколько панелей, где и какой мощности.",
      step4_title:  "Установка",              step4_desc: "Профессиональная бригада завершит монтаж за 1–3 дня. Порядок сохраняем.",
      step5_title:  "Запуск",                 step5_desc: "Тестирование системы, подключение мониторинга. Вы начинаете экономить.",
  
      proj_eyebrow: "Проекты",
      proj_title:   "Наши работы",
      p1_title: "Жилой дом — Ташкент",              p1_desc: "21 панель, с системой накопления. Ежемесячная экономия: 380 000 сум",
      p2_title: "Торговый центр — Самарканд",       p2_desc: "130 панелей, grid-tie система. Годовая экономия: 45 млн сум",
      p3_title: "Фермерское хозяйство — Фергана",   p3_desc: "15 панелей, насос и ирригация. Годовая экономия: 12 млн сум",
      p4_title: "Производственный завод — Навои",   p4_desc: "300 панелей, промышленная система. Годовая экономия: 110 млн сум",
  
      calc_eyebrow: "Калькулятор",
      calc_title:   "Сколько вы сэкономите?",
      calc_body:    "Введите ваш ежемесячный счёт за электричество и посмотрите примерную экономию.",
      calc_label:   "Ежемесячный счёт за электричество (сум)",
      calc_monthly: "Ежемесячная экономия:",
      calc_yearly:  "Годовая экономия:",
      calc_payback: "Срок окупаемости:",
      calc_btn:     "Рассчитать",
  
      test_eyebrow: "Отзывы",
      test_title:   "Что говорят наши клиенты?",
      t1_text: '"Прошло 8 месяцев с момента установки. Счёт за электричество снизился на 75%. Профессиональная команда, работали быстро."',
      t1_city: "Ташкент, Мирзо-Улугбекский район",
      t2_text: '"Это были большие инвестиции для бизнеса, но через 3 года они полностью окупились. Теперь мы получаем прибыль."',
      t2_city: "Самарканд, владелец торгового центра",
      t3_text: '"В деревне было много проблем с электричеством. Теперь дом работает даже при отключениях. Очень доволен!"',
      t3_city: "Ферганская область",
  
      cont_eyebrow: "Связь",
      cont_title:   "Получите бесплатную консультацию",
      cont_body:    "Наш специалист свяжется с вами, ответит на все вопросы и проведёт бесплатную техническую оценку.",
      ci_phone:     "Телефон",
      ci_email:     "Электронная почта",
      ci_addr:      "Адрес",
      ci_addr_val:  "Самаркандская область, Пахтачийский район, Зиадин",
      f_name:       "Ваше имя",
      f_phone:      "Телефон",
      f_type:       "Тип системы",
      f_type_opt0:  "— Выберите —",
      f_type_opt1:  "Домашняя система (3–15 кВт)",
      f_type_opt2:  "Бизнес-система (15–100 кВт)",
      f_type_opt3:  "Промышленная система (100+ кВт)",
      f_type_opt4:  "Другое",
      f_msg:        "Сообщение",
      f_submit:     "Отправить заявку",
      f_success:    "✅ Ваша заявка принята! Скоро свяжемся с вами.",
  
      footer_slogan:  "Надёжный партнёр по солнечной энергии в Узбекистане.",
      footer_nav:     "Навигация",
      footer_serv:    "Услуги",
      footer_contact: "Контакты",
      footer_copy:    "© 2024 Sun Energy. Все права защищены.",
  
      calc_years_suffix: "лет",
    },
  
    // ── ENGLISH ────────────────────────────────────────────────
    en: {
      nav_about:    "About Us",
      nav_services: "Services",
      nav_how:      "How It Works",
      nav_projects: "Projects",
      nav_contact:  "Contact",
  
      hero_badge:   "🌿 For a sustainable future",
      hero_title1:  "Harness the power",
      hero_title2:  "of the sun",
      hero_desc:    "Modern solar panels mean energy independence, lower bills, and a cleaner environment. We handle design and installation from start to finish.",
      hero_cta1:    "Free Consultation",
      hero_cta2:    "How It Works →",
      stat1:        "Systems installed",
      stat2:        "Years of experience",
      stat3:        "Customer satisfaction",
  
      about_eyebrow: "Who We Are",
      about_title:   "Uzbekistan's most trusted solar energy company",
      about_body1:   "Since 2012, Sun Energy has been installing solar energy systems for homes, businesses, and industrial facilities across Uzbekistan. Our team of experts approaches every project with an individual solution.",
      about_body2:   "We use only certified, high-quality equipment and back every installation with a 25-year manufacturer warranty plus a 5-year service warranty.",
      about_float:   "Electricity bill",
      feat1:         "Free inspection and calculation",
      feat2:         "All permits handled by us",
      feat3:         "Instalment and credit options",
      feat4:         "24/7 monitoring and support",
  
      serv_eyebrow:  "Our Services",
      serv_title:    "Complete solar energy solutions",
      serv_subtitle: "From a small home to a large industrial facility",
      s1_title: "Home Systems",       s1_desc: "3–15 kW systems for residential homes. Cut your electricity bill by 60–80%.",
      s2_title: "Business Systems",   s2_desc: "15–100 kW systems for offices, shopping centres and enterprises. High ROI, fast payback.",
      s3_title: "Industrial Systems", s3_desc: "Custom systems above 100 kW for factories and large enterprises.",
      s4_title: "Battery Storage",    s4_desc: "Use energy at night. Your home keeps running even during power outages.",
      s5_title: "Monitoring",         s5_desc: "Track your system in real time. Full control via mobile app at any time.",
      s6_title: "Maintenance",        s6_desc: "Guaranteed servicing, cleaning, and system optimisation. Long, trouble-free lifespan.",
      popular:  "Most popular",
  
      how_eyebrow:  "Process",
      how_title:    "How solar panel installation works",
      step1_title:  "Enquiry & Consultation", step1_desc: "A free call or online form. Our specialist will understand your needs.",
      step2_title:  "Site Survey",            step2_desc: "Our specialist visits your home, inspects the roof and electrical system — free of charge.",
      step3_title:  "Design",                 step3_desc: "An individual project is prepared: how many panels, where, and what capacity.",
      step4_title:  "Installation",           step4_desc: "Our professional crew completes the job in 1–3 days, leaving everything tidy.",
      step5_title:  "Commission",             step5_desc: "The system is tested, monitoring connected. You start saving immediately.",
  
      proj_eyebrow: "Projects",
      proj_title:   "Our work",
      p1_title: "Residential house — Tashkent",   p1_desc: "21 panels with battery storage. Monthly savings: 380,000 UZS",
      p2_title: "Shopping centre — Samarkand",    p2_desc: "130 panels, grid-tie system. Annual savings: 45 million UZS",
      p3_title: "Farm — Fergana",                 p3_desc: "15 panels for pump and irrigation. Annual savings: 12 million UZS",
      p4_title: "Manufacturing plant — Navoi",    p4_desc: "300 panels, industrial system. Annual savings: 110 million UZS",
  
      calc_eyebrow: "Calculator",
      calc_title:   "How much will you save?",
      calc_body:    "Enter your monthly electricity bill and see your estimated savings.",
      calc_label:   "Monthly electricity bill (UZS)",
      calc_monthly: "Monthly savings:",
      calc_yearly:  "Annual savings:",
      calc_payback: "Payback period:",
      calc_btn:     "Calculate",
  
      test_eyebrow: "Reviews",
      test_title:   "What do our clients say?",
      t1_text: '"8 months since installation. My electricity bill dropped by 75%. A professional team that worked quickly."',
      t1_city: "Tashkent, Mirzo-Ulugbek district",
      t2_text: '"It was a big investment for the business, but it paid itself off completely within 3 years. Now we\'re in profit."',
      t2_city: "Samarkand, shopping centre owner",
      t3_text: '"Power cuts were frequent in the village. Now the house runs even during outages. Extremely happy!"',
      t3_city: "Fergana region",
  
      cont_eyebrow: "Contact",
      cont_title:   "Get your free consultation",
      cont_body:    "Our specialist will get in touch, answer all your questions, and carry out a free technical assessment.",
      ci_phone:     "Phone",
      ci_email:     "Email",
      ci_addr:      "Address",
      ci_addr_val:  "Samarkand region, Pakhtachi district, Ziadin",
      f_name:       "Your name",
      f_phone:      "Phone",
      f_type:       "System type",
      f_type_opt0:  "— Select —",
      f_type_opt1:  "Home system (3–15 kW)",
      f_type_opt2:  "Business system (15–100 kW)",
      f_type_opt3:  "Industrial system (100+ kW)",
      f_type_opt4:  "Other",
      f_msg:        "Message",
      f_submit:     "Submit enquiry",
      f_success:    "✅ Your enquiry has been received! We'll be in touch shortly.",
  
      footer_slogan:  "Your trusted solar energy partner in Uzbekistan.",
      footer_nav:     "Navigation",
      footer_serv:    "Services",
      footer_contact: "Contact",
      footer_copy:    "© 2024 Sun Energy. All rights reserved.",
  
      calc_years_suffix: "years",
    }
  };
  
  // ── STATE ─────────────────────────────────────────────────────
  let currentLang  = localStorage.getItem('lang')  || 'uz';
  let currentTheme = localStorage.getItem('theme') || 'dark';
  let countersStarted = false;
  
  // ── INIT ──────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(currentTheme);
    applyLang(currentLang);
    buildRays();
    setupNavbar();
    setupThemeToggle();
    setupLangSwitcher();
    setupHamburger();
    setupCalculator();
    setupForm();
    setupScrollAnimations();
    setupCounterObserver();
  });
  
  // ── RAYS ──────────────────────────────────────────────────────
  function buildRays() {
    const container = document.getElementById('rayContainer');
    if (!container) return;
    const count = 14;
    for (let i = 0; i < count; i++) {
      const ray = document.createElement('div');
      ray.className = 'ray';
      const angle = (360 / count) * i;
      ray.style.cssText = `
        transform: rotate(${angle}deg);
        opacity: ${0.15 + Math.random() * 0.2};
        animation: ray-pulse ${3 + Math.random() * 3}s ease-in-out ${Math.random() * 2}s infinite alternate;
        width: ${200 + Math.random() * 250}px;
      `;
      container.appendChild(ray);
    }
    // inject keyframes once
    if (!document.getElementById('ray-style')) {
      const s = document.createElement('style');
      s.id = 'ray-style';
      s.textContent = `
        @keyframes ray-pulse {
          from { opacity: 0.05; }
          to   { opacity: 0.35; }
        }
      `;
      document.head.appendChild(s);
    }
  }
  
  // ── NAVBAR ────────────────────────────────────────────────────
  function setupNavbar() {
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  
    // Close mobile menu when clicking a nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('open');
        document.getElementById('hamburger').classList.remove('open');
      });
    });
  }
  
  // ── HAMBURGER ─────────────────────────────────────────────────
  function setupHamburger() {
    const btn   = document.getElementById('hamburger');
    const links = document.getElementById('navLinks');
    btn.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      btn.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
    });
  }
  
  // ── THEME ─────────────────────────────────────────────────────
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    currentTheme = theme;
    localStorage.setItem('theme', theme);
  }
  function setupThemeToggle() {
    const btn = document.getElementById('themeToggle');
    btn.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }
  
  // ── LANGUAGE ──────────────────────────────────────────────────
  function applyLang(lang) {
    if (!i18n[lang]) return;
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    document.title = lang === 'ru' ? 'Sun Energy — Солнечные Панели'
                   : lang === 'en' ? 'Sun Energy — Solar Panels'
                   : 'Sun Energy — Quyosh Panellari';
  
    const t = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });
  
    // Update placeholder text
    const fMsg = document.getElementById('fMsg');
    if (fMsg) fMsg.placeholder = lang === 'ru' ? 'Ваш вопрос или пожелание...'
                                : lang === 'en' ? 'Your question or message...'
                                : 'Savol yoki izoh...';
    const fName = document.getElementById('fName');
    if (fName) fName.placeholder = lang === 'ru' ? 'Ваше имя'
                                  : lang === 'en' ? 'Your name'
                                  : 'Ismingiz';
  
    // Active lang button
    document.querySelectorAll('.lang-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
  }
  
  function setupLangSwitcher() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
    });
  }
  
  // ── COUNTER ANIMATION ─────────────────────────────────────────
  function animateCounter(el, target) {
    let start = 0;
    const duration = 1800;
    const step = (timestamp) => {
      if (!step.startTime) step.startTime = timestamp;
      const progress = Math.min((timestamp - step.startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  
  function setupCounterObserver() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !countersStarted) {
        countersStarted = true;
        document.querySelectorAll('[data-count]').forEach(el => {
          animateCounter(el, parseInt(el.getAttribute('data-count'), 10));
        });
      }
    }, { threshold: 0.3 });
    obs.observe(heroSection);
  }
  
  // ── SCROLL ANIMATIONS ─────────────────────────────────────────
  function setupScrollAnimations() {
    const targets = document.querySelectorAll(
      '.service-card, .step-item, .project-card, .testi-card, .about-grid, .calc-wrapper, .contact-grid'
    );
    targets.forEach((el, i) => {
      el.classList.add('fade-up');
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
    });
  
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  
    targets.forEach(el => obs.observe(el));
  }
  
  // ── CALCULATOR ────────────────────────────────────────────────
  function setupCalculator() {
    const btn = document.getElementById('calcBtn');
    const inp = document.getElementById('calcInput');
    if (!btn || !inp) return;
    btn.addEventListener('click', runCalc);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') runCalc(); });
  }
  
  function runCalc() {
    const inp   = document.getElementById('calcInput');
    const val   = parseFloat(inp.value.replace(/\s/g,''));
    if (!val || val <= 0) { inp.focus(); return; }
  
    const savingRate = 0.70; // 70% average saving
    const monthlySave = Math.round(val * savingRate);
    const yearlySave  = monthlySave * 12;
  
    // System cost estimate: ~1,800,000 UZS per kW, avg home 8 kW
    const avgKw       = Math.max(3, Math.min(15, val / 60000));
    const systemCost  = avgKw * 1_800_000;
    const paybackYrs  = (systemCost / yearlySave).toFixed(1);
  
    const t = i18n[currentLang];
    const fmt = n => n.toLocaleString('uz-UZ');
  
    const currency = currentLang === 'en' ? 'UZS' : "so'm";
    document.getElementById('resMontly').textContent = `${fmt(monthlySave)} ${currency}`;
    document.getElementById('resYearly').textContent = `${fmt(yearlySave)} ${currency}`;
    document.getElementById('resPayback').textContent = `${paybackYrs} ${t.calc_years_suffix || 'yil'}`;
  }
  
  // ── FORM ──────────────────────────────────────────────────────
  function setupForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name  = document.getElementById('fName').value.trim();
      const phone = document.getElementById('fPhone').value.trim();
      if (!name || !phone) {
        [document.getElementById('fName'), document.getElementById('fPhone')].forEach(el => {
          if (!el.value.trim()) el.style.borderColor = '#ef4444';
        });
        return;
      }
      // Simulate submit
      const btn     = form.querySelector('[type="submit"]');
      const success = document.getElementById('formSuccess');
      btn.disabled  = true;
      btn.textContent = '...';
      setTimeout(() => {
        form.reset();
        btn.disabled    = false;
        const t         = i18n[currentLang];
        btn.textContent = t.f_submit || 'Ariza yuborish';
        success.classList.add('show');
        success.textContent = t.f_success || '✅ Ariza qabul qilindi!';
        setTimeout(() => success.classList.remove('show'), 5000);
      }, 1200);
    });
  
    // Remove error highlight on input
    form.querySelectorAll('input').forEach(inp => {
      inp.addEventListener('input', () => { inp.style.borderColor = ''; });
    });
  }