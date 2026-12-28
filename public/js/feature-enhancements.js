(function (global) {
  "use strict";

  var FindIt = global.FindIt = global.FindIt || {};

  function textPack(lang) {
    var data = {
      uz: {
        eyebrow: "FindIT tavsiyasi",
        slides: [
          ["IELTS · TILLAR", "Bilimingizni keyingi bosqichga olib chiqing", "Natijasi tasdiqlangan mentorlar bilan IELTS va chet tillarini o'rganing.", "IELTS", "bi-chat-square-text"],
          ["SAT · MILLIY SERTIFIKAT", "Imtihonlarga ishonch bilan tayyorlaning", "SAT va Milliy Sertifikat uchun aniq reja, amaliyot va natija.", "SAT", "bi-mortarboard"],
          ["IT · DATA · AI", "Kelajak kasblariga bugundan tayyorlaning", "Texnologiya, data va sun'iy intellekt bo'yicha amaliy kurslar.", "Tech skills", "bi-code-slash"]
        ],
        explore: "Kurslarni ko'rish",
        footer: "Bilimga yo'l FindIT bilan boshlanadi.",
        online: "Onlayn ta'lim — O'zbekiston bo'ylab",
        support: "Yordam markazi · Har kuni"
      },
      ru: {
        eyebrow: "Выбор FindIT",
        slides: [
          ["IELTS · ЯЗЫКИ", "Поднимите свои знания на новый уровень", "Изучайте IELTS и языки с наставниками, подтверждающими результаты учеников.", "IELTS", "bi-chat-square-text"],
          ["SAT · СЕРТИФИКАТ", "Готовьтесь к экзаменам уверенно", "Понятный план, практика и результат для SAT и национального сертификата.", "SAT", "bi-mortarboard"],
          ["IT · DATA · AI", "Готовьтесь к профессиям будущего уже сегодня", "Практические курсы по технологиям, данным и искусственному интеллекту.", "Tech skills", "bi-code-slash"]
        ],
        explore: "Смотреть курсы",
        footer: "Путь к знаниям начинается с FindIT.",
        online: "Онлайн-обучение по всему Узбекистану",
        support: "Центр помощи · Ежедневно"
      },
      en: {
        eyebrow: "FindIT picks",
        slides: [
          ["IELTS · LANGUAGES", "Take your skills to the next level", "Learn IELTS and languages with mentors whose student outcomes are proven.", "IELTS", "bi-chat-square-text"],
          ["SAT · CERTIFICATES", "Prepare for exams with confidence", "A clear plan, practice, and measurable progress for SAT and national exams.", "SAT", "bi-mortarboard"],
          ["IT · DATA · AI", "Build tomorrow's career, starting today", "Practical courses in technology, data, and artificial intelligence.", "Tech skills", "bi-code-slash"]
        ],
        explore: "Explore courses",
        footer: "Your learning journey starts with FindIT.",
        online: "Online learning across Uzbekistan",
        support: "Help center · Open daily"
      }
    };
    return data[lang] || data.uz;
  }

  function escape(value) {
    return FindIt.store.escapeHtml(value == null ? "" : String(value));
  }

  function makeSlides(t) {
    return '<div id="finditCourseCarousel" class="carousel slide findit-course-carousel">' +
      '<div class="carousel-indicators">' +
        t.slides.map(function (_, i) {
          return '<button type="button" data-bs-target="#finditCourseCarousel" data-bs-slide-to="' + i + '" ' +
            (i === 0 ? 'class="active" aria-current="true"' : '') + ' aria-label="Slide ' + (i + 1) + '"></button>';
        }).join("") +
      '</div><div class="carousel-inner">' +
        t.slides.map(function (slide, i) {
          return '<div class="carousel-item ' + (i === 0 ? "active" : "") + '">' +
            '<div class="findit-slide findit-slide--' + (i + 1) + '">' +
              '<div class="findit-slide__decor"><i class="bi ' + slide[4] + '"></i><span>' + escape(slide[0]) +
                '</span><b>' + (i === 0 ? "7.5+" : i === 1 ? "1500+" : "A+") + '</b></div>' +
              '<div class="findit-slide__copy"><span class="findit-slide__eyebrow"><i class="bi bi-stars"></i> ' +
                escape(t.eyebrow) + '</span><span class="findit-slide__tag">' + escape(slide[0]) +
                '</span><h2>' + escape(slide[1]) + '</h2><p>' + escape(slide[2]) +
                '</p><button type="button" class="btn findit-slide__button js-feature-category" data-category="' +
                escape(slide[3]) + '">' + escape(t.explore) + ' <i class="bi bi-arrow-right"></i></button></div>' +
            '</div></div>';
        }).join("") +
      '</div><button class="carousel-control-prev" type="button" data-bs-target="#finditCourseCarousel" ' +
        'data-bs-slide="prev" aria-label="Previous"><span class="carousel-control-prev-icon"></span></button>' +
      '<button class="carousel-control-next" type="button" data-bs-target="#finditCourseCarousel" ' +
        'data-bs-slide="next" aria-label="Next"><span class="carousel-control-next-icon"></span></button></div>';
  }

  function makeFooter(t) {
    return '<footer class="findit-market-footer"><div class="findit-footer-brand"><span class="findit-footer-mark">F</span>' +
      '<div><strong>FindIT</strong><span>' + escape(t.footer) + '</span></div></div>' +
      '<div class="findit-footer-info"><span><i class="bi bi-globe2"></i> ' + escape(t.online) +
      '</span><span><i class="bi bi-headset"></i> ' + escape(t.support) + '</span></div>' +
      '<div class="findit-footer-social" aria-label="Social links">' +
      '<a href="https://t.me" aria-label="Telegram"><i class="bi bi-telegram"></i></a>' +
      '<a href="https://instagram.com" aria-label="Instagram"><i class="bi bi-instagram"></i></a>' +
      '<a href="mailto:support@findit.uz" aria-label="Email"><i class="bi bi-envelope"></i></a></div>' +
      '<button type="button" class="findit-footer-top js-findit-top" aria-label="Back to top">' +
      '<i class="bi bi-arrow-up"></i></button></footer>';
  }

  function mountFeatures() {
    var main = document.getElementById("dashboard-top");
    if (!main || !FindIt.store || !FindIt.i18n) return;
    var hero = main.querySelector(".findit-hero");
    if (!hero) return;

    var t = textPack(FindIt.i18n.getLang ? FindIt.i18n.getLang() : "uz");
    var searchBar = main.querySelector(".search-bar-wrap");
    if (searchBar) searchBar.id = "market-courses";
    if (!main.querySelector(".findit-course-carousel")) {
      var carousel = document.createElement("div");
      carousel.innerHTML = makeSlides(t);
      var filters = searchBar && searchBar.nextElementSibling;
      if (filters) {
        filters.insertAdjacentElement("afterend", carousel.firstElementChild);
      } else {
        hero.insertAdjacentElement("afterend", carousel.firstElementChild);
      }
    }

    if (main.querySelector("[data-findit-feature-root]")) return;

    var footer = document.createElement("div");
    footer.setAttribute("data-findit-feature-root", "true");
    footer.innerHTML = makeFooter(t);
    main.appendChild(footer);
  }

  function bindFeatureEvents() {
    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== "function") return;

      var profileToggle = target.closest(".js-profile-menu-toggle");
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
        if (target.closest(".findit-profile-dropdown__item")) {
          openDropdown.classList.remove("is-open");
          var toggle = document.querySelector(".js-profile-menu-toggle");
          if (toggle) toggle.setAttribute("aria-expanded", "false");
        } else if (!target.closest(".findit-profile-menu")) {
          openDropdown.classList.remove("is-open");
          var openToggle = document.querySelector(".js-profile-menu-toggle");
          if (openToggle) openToggle.setAttribute("aria-expanded", "false");
        }
      }
      var categoryButton = target.closest(".js-feature-category");
      if (categoryButton) {
        FindIt.store.saveFilters({ category: categoryButton.getAttribute("data-category"), query: "" });
        if (FindIt.router) FindIt.router.renderRouteWithTransition(true);
        requestAnimationFrame(function () {
          var target = document.getElementById("market-courses");
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        return;
      }
      if (target.closest(".js-findit-top") || target.closest("#findit-back-to-top")) {
        global.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  function syncScrollChrome() {
    var top = document.getElementById("findit-back-to-top");
    var mobileTopbar = document.querySelector(".mobile-topbar");
    var y = global.scrollY || global.pageYOffset || 0;
    if (top) top.classList.toggle("is-visible", y > 420);
    if (mobileTopbar) mobileTopbar.classList.toggle("is-scrolled", y > 8);
  }

  function init() {
    bindFeatureEvents();
    mountFeatures();
    var root = document.getElementById("dashboard-top");
    if (root && "MutationObserver" in global) {
      new MutationObserver(mountFeatures).observe(root, { childList: true, subtree: true });
    }
    global.addEventListener("scroll", syncScrollChrome, { passive: true });
    global.addEventListener("resize", syncScrollChrome, { passive: true });
    syncScrollChrome();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(window);
