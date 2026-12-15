(function (global) {
  "use strict";

  var FindIt = global.FindIt = global.FindIt || {};
  var featureObserver = null;
  var marketActiveTimer = null;

  function textPack(lang) {
    var data = {
      uz: {
        navCourses: "Kurslar", navMentors: "Mentorlar", navPrices: "Narxlar", navFaq: "Savol-javob",
        slideEyebrow: "FindIT tavsiyasi", slide1: "Bilimingizni keyingi bosqichga olib chiqing", slide1Sub: "Natijasi tasdiqlangan mentorlar bilan IELTS va chet tillarini o'rganing.", slide1Tag: "IELTS · TILLAR", slide2: "Imtihonlarga ishonch bilan tayyorlaning", slide2Sub: "SAT va Milliy Sertifikat uchun aniq reja, amaliyot va natija.", slide2Tag: "SAT · MILLIY SERTIFIKAT", slide3: "Kelajak kasblariga bugundan tayyorlaning", slide3Sub: "Texnologiya, data va sun'iy intellekt bo'yicha amaliy kurslar.", slide3Tag: "IT · DATA · AI", slideButton: "Kurslarni ko'rish", featured: "Siz uchun tanlangan kurslar", mentors: "Tajribali mentorlar bilan tanishing", mentorsSub: "Yo'nalish bo'yicha o'z natijasini ko'rsatgan ustozlar.", comparison: "Kurslarni solishtiring", faq: "Ko'p so'raladigan savollar", footer: "Bilimga yo'l FindIT bilan boshlanadi.", online: "Onlayn ta'lim — O'zbekiston bo'ylab", support: "Yordam markazi · Dushanba–Yakshanba", enroll: "Kursga yozilish", enrollSub: "Yo'nalishni tanlang, keyin xavfsiz checkout bosqichiga o'ting.", name: "Ism", phone: "Telefon raqami", choose: "Kursni tanlang", terms: "Foydalanish shartlariga roziman", continue: "Davom etish", invalidName: "Ismingizni kiriting.", invalidPhone: "Telefon raqamingizni to'g'ri kiriting.", invalidCourse: "Kursni tanlang.", invalidTerms: "Davom etish uchun rozilik bering.", course: "Kurs", mentor: "Mentor", duration: "Davomiyligi", rating: "Reyting", price: "Narx", all: "Barcha kurslar", q1: "Kursni qanday tanlayman?", a1: "Yo'nalish, reyting, narx va bitiruvchilar natijalarini solishtiring. Kurs kartasida mentor va dastur haqida batafsil ma'lumot bor.", q2: "Kurs uchun to'lov qanday amalga oshiriladi?", a2: "Kursni tanlab yozilish tugmasini bosing. Keyingi oynada Payme yoki Click demo checkout usulidan foydalaning.", q3: "Kursga yozilgandan keyin darslarni qayerdan topaman?", a3: "Yozilgan kurs chap menyudagi Kurslar bo'limiga qo'shiladi. U yerdan modullar va darslarni davom ettirasiz.", q4: "Men ham o'qituvchi sifatida kurs joylay olamanmi?", a4: "Ha. Profilingizdagi rolni o'qituvchiga o'zgartiring va Studio bo'limida kurs ma'lumotlarini kiriting.", thanks: "Rahmat! Keyingi bosqichda kurs checkout oynasi ochiladi.", noCourse: "Kurslar hozircha mavjud emas."
      },
      ru: {
        navCourses: "Курсы", navMentors: "Наставники", navPrices: "Цены", navFaq: "Вопросы",
        slideEyebrow: "Выбор FindIT", slide1: "Поднимите свои знания на новый уровень", slide1Sub: "Изучайте IELTS и языки с наставниками, подтверждающими результаты учеников.", slide1Tag: "IELTS · ЯЗЫКИ", slide2: "Готовьтесь к экзаменам уверенно", slide2Sub: "Понятный план, практика и результат для SAT и национального сертификата.", slide2Tag: "SAT · СЕРТИФИКАТ", slide3: "Готовьтесь к профессиям будущего уже сегодня", slide3Sub: "Практические курсы по технологиям, данным и искусственному интеллекту.", slide3Tag: "IT · DATA · AI", slideButton: "Смотреть курсы", featured: "Подборка курсов для вас", mentors: "Познакомьтесь с наставниками", mentorsSub: "Преподаватели с подтверждёнными результатами в своих направлениях.", comparison: "Сравните курсы", faq: "Частые вопросы", footer: "Путь к знаниям начинается с FindIT.", online: "Онлайн-обучение по всему Узбекистану", support: "Центр помощи · Ежедневно", enroll: "Записаться на курс", enrollSub: "Выберите направление и перейдите к безопасному оформлению.", name: "Имя", phone: "Телефон", choose: "Выберите курс", terms: "Я согласен с условиями использования", continue: "Продолжить", invalidName: "Введите имя.", invalidPhone: "Введите корректный номер телефона.", invalidCourse: "Выберите курс.", invalidTerms: "Для продолжения необходимо согласие.", course: "Курс", mentor: "Наставник", duration: "Длительность", rating: "Рейтинг", price: "Цена", all: "Все курсы", q1: "Как выбрать курс?", a1: "Сравните направление, рейтинг, цену и результаты выпускников. В карточке курса есть информация о преподавателе и программе.", q2: "Как оплатить курс?", a2: "Выберите курс и нажмите кнопку записи. В следующем окне доступна демо-оплата через Payme или Click.", q3: "Где найти уроки после записи?", a3: "Записанный курс появится в разделе «Курсы» в боковом меню. Там можно продолжать модули и уроки.", q4: "Могу ли я разместить курс как преподаватель?", a4: "Да. Измените роль в профиле на преподавателя и добавьте сведения о курсе в разделе Studio.", thanks: "Спасибо! Сейчас откроется окно оформления курса.", noCourse: "Курсы пока недоступны."
      },
      en: {
        navCourses: "Courses", navMentors: "Mentors", navPrices: "Compare", navFaq: "FAQ",
        slideEyebrow: "FindIT picks", slide1: "Take your skills to the next level", slide1Sub: "Learn IELTS and languages with mentors whose student outcomes are proven.", slide1Tag: "IELTS · LANGUAGES", slide2: "Prepare for exams with confidence", slide2Sub: "A clear plan, practice, and measurable progress for SAT and national exams.", slide2Tag: "SAT · CERTIFICATES", slide3: "Build tomorrow's career, starting today", slide3Sub: "Practical courses in technology, data, and artificial intelligence.", slide3Tag: "IT · DATA · AI", slideButton: "Explore courses", featured: "Courses picked for you", mentors: "Meet experienced mentors", mentorsSub: "Instructors with demonstrated outcomes in their fields.", comparison: "Compare courses", faq: "Frequently asked questions", footer: "Your learning journey starts with FindIT.", online: "Online learning across Uzbekistan", support: "Help center · Open daily", enroll: "Enroll in a course", enrollSub: "Choose a course and continue to the secure checkout step.", name: "Name", phone: "Phone number", choose: "Choose a course", terms: "I agree to the terms of use", continue: "Continue", invalidName: "Enter your name.", invalidPhone: "Enter a valid phone number.", invalidCourse: "Choose a course.", invalidTerms: "Please agree before continuing.", course: "Course", mentor: "Mentor", duration: "Duration", rating: "Rating", price: "Price", all: "All courses", q1: "How do I choose a course?", a1: "Compare subjects, ratings, prices, and learner outcomes. Each course card includes details about its mentor and curriculum.", q2: "How do I pay for a course?", a2: "Choose a course and click Enroll. The next step offers a demo checkout with Payme or Click.", q3: "Where do I find lessons after enrolling?", a3: "Your enrolled course appears under Courses in the sidebar, where you can continue through its modules and lessons.", q4: "Can I publish a course as an instructor?", a4: "Yes. Switch your role to Teacher in your profile and add course details in the Studio section.", thanks: "Thanks! The course checkout will open next.", noCourse: "No courses are available right now."
      }
    };
    return data[lang] || data.uz;
  }

  function escape(value) {
    return FindIt.store && FindIt.store.escapeHtml ? FindIt.store.escapeHtml(value == null ? "" : String(value)) : String(value || "").replace(/[&<>\"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]; });
  }

  function initials(name) {
    return String(name || "F").split(/[\s,]+/).filter(Boolean).slice(0, 2).map(function (part) { return part.charAt(0).toUpperCase(); }).join("");
  }

  function courseList() {
    return FindIt.store && FindIt.store.getCourses ? FindIt.store.getCourses() : [];
  }

  function makeSlides(t) {
    var slides = [
      [t.slide1Tag, t.slide1, t.slide1Sub, "IELTS", "bi-chat-square-text"],
      [t.slide2Tag, t.slide2, t.slide2Sub, "SAT", "bi-mortarboard"],
      [t.slide3Tag, t.slide3, t.slide3Sub, "Tech skills", "bi-code-slash"]
    ];
    return '<div id="finditCourseCarousel" class="carousel slide findit-course-carousel" data-bs-ride="carousel" data-bs-interval="6200"><div class="carousel-indicators">' + slides.map(function (_, i) { return '<button type="button" data-bs-target="#finditCourseCarousel" data-bs-slide-to="' + i + '" ' + (i === 0 ? 'class="active" aria-current="true"' : '') + ' aria-label="Slide ' + (i + 1) + '"></button>'; }).join("") + '</div><div class="carousel-inner">' + slides.map(function (slide, i) { return '<div class="carousel-item ' + (i === 0 ? "active" : "") + '"><div class="findit-slide findit-slide--' + (i + 1) + '"><div class="findit-slide__decor"><i class="bi ' + slide[4] + '"></i><span>' + escape(slide[0]) + '</span><b>' + (i === 0 ? '7.5+' : i === 1 ? '1500+' : 'A+') + '</b></div><div class="findit-slide__copy"><span class="findit-slide__eyebrow"><i class="bi bi-stars"></i> ' + escape(t.slideEyebrow) + '</span><span class="findit-slide__tag">' + escape(slide[0]) + '</span><h2>' + escape(slide[1]) + '</h2><p>' + escape(slide[2]) + '</p><button type="button" class="btn findit-slide__button js-feature-category" data-category="' + escape(slide[3]) + '">' + escape(t.slideButton) + ' <i class="bi bi-arrow-right"></i></button></div></div></div>'; }).join("") + '</div><button class="carousel-control-prev" type="button" data-bs-target="#finditCourseCarousel" data-bs-slide="prev" aria-label="Previous"><span class="carousel-control-prev-icon"></span></button><button class="carousel-control-next" type="button" data-bs-target="#finditCourseCarousel" data-bs-slide="next" aria-label="Next"><span class="carousel-control-next-icon"></span></button></div>';
  }

  function makeMentors(courses, t) {
    var seen = {};
    var mentors = [];
    courses.forEach(function (course) {
      var id = course.creatorId || course.creatorName;
      if (!id || seen[id]) return;
      seen[id] = true;
      mentors.push(course);
    });
    mentors = mentors.slice(0, 4);
    return '<section class="findit-feature-section" id="market-mentors"><div class="findit-section-heading"><div><span class="findit-kicker"><i class="bi bi-patch-check-fill"></i> FindIT VERIFIED</span><h2>' + escape(t.mentors) + '</h2><p>' + escape(t.mentorsSub) + '</p></div><a href="#/" class="findit-text-link js-feature-all">' + escape(t.all) + ' <i class="bi bi-arrow-right"></i></a></div><div class="findit-mentor-grid">' + mentors.map(function (course, i) { return '<article class="findit-mentor-card"><div class="findit-mentor-avatar findit-mentor-avatar--' + (i + 1) + '" aria-hidden="true">' + escape(initials(course.creatorName)) + '</div><div class="findit-mentor-copy"><h3>' + escape(course.creatorName) + '</h3><span class="findit-mentor-subject">' + escape(course.category || "Mentor") + '</span><p>' + escape(FindIt.i18n.tr(course.teacherHonors || course.shortDesc || "Tajribali mentor")) + '</p></div><span class="findit-mentor-check"><i class="bi bi-patch-check-fill"></i></span></article>'; }).join("") + '</div></section>';
  }

  function makeComparison(courses, t) {
    var selected = courses.slice().sort(function (a, b) { return Number(b.rating || 0) - Number(a.rating || 0); }).slice(0, 6);
    return '<section class="findit-feature-section" id="market-prices"><div class="findit-section-heading"><div><span class="findit-kicker"><i class="bi bi-bar-chart-line"></i> OCHIQ NARXLAR</span><h2>' + escape(t.comparison) + '</h2><p>' + escape(t.featured) + '</p></div></div><div class="table-responsive findit-compare-wrap"><table class="table align-middle findit-compare-table mb-0"><thead><tr><th>' + escape(t.course) + '</th><th>' + escape(t.mentor) + '</th><th>' + escape(t.duration) + '</th><th>' + escape(t.rating) + '</th><th class="text-end">' + escape(t.price) + '</th></tr></thead><tbody>' + selected.map(function (course) { return '<tr><td><a class="findit-table-course" href="#/course/' + escape(course.slug) + '">' + escape(FindIt.i18n.tr(course.title)) + '</a><span class="findit-table-category">' + escape(FindIt.i18n.tr(course.category)) + '</span></td><td>' + escape(course.creatorName) + '</td><td>' + escape(course.durationHours || 0) + ' soat</td><td><span class="findit-rating-pill"><i class="bi bi-star-fill"></i> ' + Number(course.rating || 0).toFixed(1) + '</span></td><td class="text-end"><strong>' + escape(FindIt.i18n.formatUzs(course.price)) + '</strong></td></tr>'; }).join("") + '</tbody></table></div></section>';
  }

  function makeFaq(t) {
    var items = [[t.q1, t.a1], [t.q2, t.a2], [t.q3, t.a3], [t.q4, t.a4]];
    return '<section class="findit-feature-section" id="market-faq"><div class="findit-section-heading"><div><span class="findit-kicker"><i class="bi bi-chat-square-dots"></i> YORDAM MARKAZI</span><h2>' + escape(t.faq) + '</h2></div></div><div class="accordion findit-faq" id="finditFaqAccordion">' + items.map(function (item, i) { return '<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button ' + (i ? "collapsed" : "") + '" type="button" data-bs-toggle="collapse" data-bs-target="#finditFaq' + i + '" aria-expanded="' + (!i) + '" aria-controls="finditFaq' + i + '"><span class="findit-faq-index">0' + (i + 1) + '</span>' + escape(item[0]) + '</button></h3><div id="finditFaq' + i + '" class="accordion-collapse collapse ' + (!i ? "show" : "") + '" data-bs-parent="#finditFaqAccordion"><div class="accordion-body">' + escape(item[1]) + '</div></div></div>'; }).join("") + '</div></section>';
  }

  function makeModal(courses, t) {
    var options = courses.map(function (course) { return '<option value="' + escape(course.id) + '">' + escape(FindIt.i18n.tr(course.title)) + ' · ' + escape(FindIt.i18n.formatUzs(course.price)) + '</option>'; }).join("");
    return '<div class="modal fade" id="finditEnrollModal" tabindex="-1" aria-labelledby="finditEnrollTitle" aria-hidden="true"><div class="modal-dialog modal-dialog-centered"><div class="modal-content findit-enroll-modal"><div class="modal-header border-0 pb-0"><div><span class="findit-kicker"><i class="bi bi-lightning-charge-fill"></i> FINDIT</span><h2 class="modal-title h4 fw-bold mt-2" id="finditEnrollTitle">' + escape(t.enroll) + '</h2><p class="text-muted small mb-0">' + escape(t.enrollSub) + '</p></div><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body pt-4"><form id="finditEnrollForm" class="needs-validation" novalidate><div class="mb-3"><label class="form-label fw-semibold" for="finditEnrollName">' + escape(t.name) + '</label><input class="form-control" id="finditEnrollName" name="name" autocomplete="name" required minlength="2"><div class="invalid-feedback">' + escape(t.invalidName) + '</div></div><div class="mb-3"><label class="form-label fw-semibold" for="finditEnrollPhone">' + escape(t.phone) + '</label><input class="form-control" id="finditEnrollPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+998901234567" pattern="\\+?[0-9]{9,15}" required><div class="invalid-feedback">' + escape(t.invalidPhone) + '</div></div><div class="mb-3"><label class="form-label fw-semibold" for="finditEnrollCourse">' + escape(t.choose) + '</label><select class="form-select" id="finditEnrollCourse" name="course" required><option value="">—</option>' + options + '</select><div class="invalid-feedback">' + escape(t.invalidCourse) + '</div></div><div class="form-check mb-4"><input class="form-check-input" type="checkbox" id="finditEnrollTerms" required><label class="form-check-label small" for="finditEnrollTerms">' + escape(t.terms) + '</label><div class="invalid-feedback">' + escape(t.invalidTerms) + '</div></div><button type="submit" class="btn btn-primary w-100 rounded-pill py-2 fw-bold">' + escape(t.continue) + ' <i class="bi bi-arrow-right ms-1"></i></button></form></div></div></div></div>';
  }

  function makeFooter(t) {
    return '<footer class="findit-market-footer"><div class="findit-footer-brand"><span class="findit-footer-mark">F</span><div><strong>FindIT</strong><span>' + escape(t.footer) + '</span></div></div><div class="findit-footer-info"><span><i class="bi bi-globe2"></i> ' + escape(t.online) + '</span><span><i class="bi bi-headset"></i> ' + escape(t.support) + '</span></div><div class="findit-footer-social" aria-label="Social links"><a href="https://t.me" aria-label="Telegram"><i class="bi bi-telegram"></i></a><a href="https://instagram.com" aria-label="Instagram"><i class="bi bi-instagram"></i></a><a href="mailto:support@findit.uz" aria-label="Email"><i class="bi bi-envelope"></i></a></div><button type="button" class="findit-footer-top js-findit-top" aria-label="Yuqoriga"><i class="bi bi-arrow-up"></i></button></footer>';
  }

  function syncMarketActive() {
    var nav = document.getElementById("market-section-nav");
    if (!nav) return;
    var ids = ["market-courses", "market-mentors", "market-prices", "market-faq"];
    var active = ids[0];
    ids.forEach(function (id) {
      var section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= 170) active = id;
    });
    if (global.innerHeight + global.scrollY >= document.documentElement.scrollHeight - 4) active = "market-faq";
    nav.querySelectorAll("a.nav-link").forEach(function (link) { link.classList.toggle("active", link.getAttribute("href") === "#" + active); });
  }

  function scheduleMarketActive() {
    if (marketActiveTimer) global.clearTimeout(marketActiveTimer);
    marketActiveTimer = global.setTimeout(syncMarketActive, 75);
  }

  function mountFeatures() {
    var main = document.getElementById("dashboard-top");
    if (!main || !FindIt.store || !FindIt.i18n) return;
    var hero = main.querySelector(".findit-hero");
    if (!hero) {
      if (document.body.hasAttribute("data-bs-spy")) {
        var oldSpy = bootstrap.ScrollSpy.getInstance(document.body);
        if (oldSpy) oldSpy.dispose();
        document.body.removeAttribute("data-bs-spy");
        document.body.removeAttribute("data-bs-target");
        document.body.removeAttribute("data-bs-offset");
      }
      return;
    }
    if (main.querySelector("[data-findit-feature-root]")) return;
    var t = textPack(FindIt.i18n.getLang ? FindIt.i18n.getLang() : "uz");
    var courses = courseList();
    var carousel = document.createElement("div");
    carousel.innerHTML = makeSlides(t);
    hero.insertAdjacentElement("afterend", carousel.firstElementChild);
    var nav = document.createElement("nav");
    nav.id = "market-section-nav";
    nav.className = "findit-section-nav";
    nav.setAttribute("aria-label", "Marketplace sections");
    nav.innerHTML = '<a class="nav-link" href="#market-courses">' + escape(t.navCourses) + '</a><a class="nav-link" href="#market-mentors">' + escape(t.navMentors) + '</a><a class="nav-link" href="#market-prices">' + escape(t.navPrices) + '</a><a class="nav-link" href="#market-faq">' + escape(t.navFaq) + '</a><button type="button" class="btn btn-sm btn-primary rounded-pill px-3 js-open-enroll-modal"><i class="bi bi-plus-circle me-1"></i>' + escape(t.enroll) + '</button>';
    main.querySelector(".findit-course-carousel").insertAdjacentElement("afterend", nav);
    var searchBar = main.querySelector(".search-bar-wrap");
    if (searchBar) searchBar.id = "market-courses";
    var existingCards = main.querySelectorAll(".course-item-col");
    existingCards.forEach(function (col) {
      col.classList.add("col-lg-6");
      var card = col.querySelector(".stepik-course-card");
      if (card) card.classList.add("findit-course-card-equal");
      var apply = col.querySelector(".js-open-checkout");
      if (apply) apply.classList.replace("js-open-checkout", "js-open-enroll-modal");
    });
    var additional = document.createElement("div");
    additional.setAttribute("data-findit-feature-root", "true");
    additional.className = "findit-extra-sections";
    additional.innerHTML = makeMentors(courses, t) + makeComparison(courses, t) + makeFaq(t) + '<section class="findit-cta-band"><div><span class="findit-kicker"><i class="bi bi-sparkle"></i> FIND IT · MASTER IT · TEACH IT</span><h2>' + escape(t.slide1) + '</h2><p>' + escape(t.slide1Sub) + '</p></div><button type="button" class="btn findit-cta-button js-open-enroll-modal">' + escape(t.enroll) + ' <i class="bi bi-arrow-up-right"></i></button></section>' + makeFooter(t) + makeModal(courses, t);
    main.appendChild(additional);
    var spy = bootstrap.ScrollSpy.getInstance(document.body);
    if (spy) spy.dispose();
    document.body.setAttribute("data-bs-spy", "scroll");
    document.body.setAttribute("data-bs-target", "#market-section-nav");
    document.body.setAttribute("data-bs-offset", "70");
    bootstrap.ScrollSpy.getOrCreateInstance(document.body, { target: "#market-section-nav", offset: 70, rootMargin: "70px 0px -60%" }).refresh();
    syncMarketActive();
    if (featureObserver) featureObserver.disconnect();
    if ("IntersectionObserver" in global) {
      featureObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("findit-feature-visible");
          featureObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12 });
      additional.querySelectorAll(".findit-feature-section, .findit-mentor-card, .findit-cta-band").forEach(function (el, i) {
        el.classList.add("findit-feature-reveal");
        el.style.transitionDelay = (i % 4) * 70 + "ms";
        featureObserver.observe(el);
      });
    }
  }

  function bindFeatureEvents() {
    document.addEventListener("click", function (event) {
      var profileToggle = event.target.closest(".js-profile-menu-toggle");
      if (profileToggle) {
        var dd = document.getElementById("findit-profile-dropdown");
        if (dd) {
          var isOpen = dd.classList.toggle("is-open");
          profileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        }
        return;
      }
      var openDropdown = document.querySelector(".findit-profile-dropdown.is-open");
      if (openDropdown) {
        if (event.target.closest(".findit-profile-dropdown__item")) {
          openDropdown.classList.remove("is-open");
        } else if (!event.target.closest(".findit-profile-menu")) {
          openDropdown.classList.remove("is-open");
        }
      }
      var enroll = event.target.closest(".js-open-enroll-modal");
      if (enroll) {
        var select = document.getElementById("finditEnrollCourse");
        var courseButton = event.target.closest("[data-course-id]");
        if (select && courseButton) select.value = courseButton.getAttribute("data-course-id");
        var modalEl = document.getElementById("finditEnrollModal");
        if (modalEl) bootstrap.Modal.getOrCreateInstance(modalEl).show();
        return;
      }
      var categoryButton = event.target.closest(".js-feature-category");
      if (categoryButton) {
        FindIt.store.saveFilters({ category: categoryButton.getAttribute("data-category"), query: "" });
        if (FindIt.router) FindIt.router.renderRouteWithTransition(true);
        requestAnimationFrame(function () { var target = document.getElementById("market-courses"); if (target) target.scrollIntoView({ behavior: "smooth", block: "start" }); });
        return;
      }
      if (event.target.closest(".js-feature-all")) {
        FindIt.store.saveFilters({ category: "all", query: "" });
        if (FindIt.router) FindIt.router.renderRouteWithTransition(true);
        return;
      }
      if (event.target.closest(".js-findit-top") || event.target.closest("#findit-back-to-top")) global.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.addEventListener("submit", function (event) {
      var form = event.target;
      if (!form || form.id !== "finditEnrollForm") return;
      event.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) return;
      var courseId = document.getElementById("finditEnrollCourse").value;
      var course = FindIt.store.getCourseBySlugOrId(courseId);
      var contactName = document.getElementById("finditEnrollName").value.trim();
      var contactPhone = document.getElementById("finditEnrollPhone").value.trim();
      FindIt.store.updateUser({ name: contactName, phone: contactPhone });
      var modalEl = document.getElementById("finditEnrollModal");
      var instance = bootstrap.Modal.getInstance(modalEl);
      if (instance) instance.hide();
      FindIt.ui.showToast(textPack(FindIt.i18n.getLang()).thanks);
      global.setTimeout(function () {
        if (course && !FindIt.store.getEnrollmentForCourse(course.id)) FindIt.ui.openCheckoutDrawer(course.id);
        else if (course) FindIt.router.navigateTo("#/courses/" + course.slug, false);
      }, 260);
    });
    document.addEventListener("hidden.bs.modal", function (event) {
      if (event.target.id === "finditEnrollModal") {
        var form = document.getElementById("finditEnrollForm");
        if (form) form.classList.remove("was-validated");
      }
    });
  }

  function syncScrollChrome() {
    var progress = document.getElementById("findit-scroll-progress");
    var top = document.getElementById("findit-back-to-top");
    var mobileTopbar = document.querySelector(".mobile-topbar");
    var y = global.scrollY || global.pageYOffset || 0;
    var max = document.documentElement.scrollHeight - global.innerHeight;
    if (progress) progress.style.width = (max > 0 ? Math.min(100, y / max * 100) : 0) + "%";
    if (top) top.classList.toggle("is-visible", y > 420);
    if (mobileTopbar) mobileTopbar.classList.toggle("is-scrolled", y > 8);
    syncMarketActive();
  }

  function init() {
    bindFeatureEvents();
    mountFeatures();
    var root = document.getElementById("dashboard-top");
    if (root && "MutationObserver" in global) new MutationObserver(function () { mountFeatures(); }).observe(root, { childList: true, subtree: true });
    global.addEventListener("scroll", syncScrollChrome, { passive: true });
    global.addEventListener("scroll", scheduleMarketActive, { passive: true });
    global.addEventListener("resize", syncScrollChrome, { passive: true });
    syncScrollChrome();
    var topButton = document.getElementById("findit-back-to-top");
    if (topButton) topButton.addEventListener("click", function () { global.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(window);
