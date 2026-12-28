(function (global) {
  "use strict";

  var FindIt = (global.FindIt = global.FindIt || {});
  var routeTransitionTimer = null;
  var currentRouteHash = "#/";

  function getActiveHash() {
    var raw = String(global.location.hash || "");
    if (raw && raw.indexOf("#/") === 0) {
      currentRouteHash = raw;
    }
    return currentRouteHash || "#/";
  }

  function navigateTo(hashTarget, instant) {
    var clean = String(hashTarget || "#/").trim();
    if (clean.indexOf("#") !== 0) clean = "#" + clean;
    currentRouteHash = clean;
    try {
      if (String(global.location.protocol || "").indexOf("data:") !== 0 && global.location.hash !== clean) {
        global.location.hash = clean;
      }
    } catch (e) {}
    renderRouteWithTransition(Boolean(instant));
  }

  function resolveRoute(hashStr) {
    var clean = String(hashStr || "#/").replace(/^#/, "");
    if (!clean || clean === "/") clean = "/";
    var parts = clean.split("/").filter(Boolean);
    var V = FindIt.views;

    if (parts.length === 0) {
      return { nav: "dashboard", usesCourseSkeleton: true, render: function () { return V.renderMainMenuView(); } };
    }
    if (parts[0] === "courses") {
      return { nav: "courses", usesCourseSkeleton: false, render: function () { return V.renderCoursesExplorerView(parts[1] || null); } };
    }
    if (parts[0] === "liked") {
      return { nav: "liked", usesCourseSkeleton: true, render: function () { return V.renderLikedCoursesView(); } };
    }
    if (parts[0] === "studio") {
      if (FindIt.store.getUser().role !== "teacher") {
        return { nav: "dashboard", usesCourseSkeleton: true, render: function () { return V.renderMainMenuView(); } };
      }
      return { nav: "studio", usesCourseSkeleton: false, render: function () { return V.renderStudioView(); } };
    }
    if (parts[0] === "profile") {
      return { nav: "profile", usesCourseSkeleton: false, render: function () { return V.renderProfileView(); } };
    }
    if (parts[0] === "settings") {
      return { nav: "settings", usesCourseSkeleton: false, render: function () { return V.renderSettingsView(); } };
    }
    if (parts[0] === "admin") {
      if (FindIt.store.getUser().role !== "admin") {
        return { nav: "dashboard", usesCourseSkeleton: true, render: function () { return V.renderMainMenuView(); } };
      }
      return { nav: "admin", usesCourseSkeleton: false, render: function () { return V.renderAdminView(); } };
    }
    if (parts[0] === "course" && parts[1]) {
      return { nav: "dashboard", usesCourseSkeleton: false, render: function () { return V.renderCourseDetailView(parts[1]); } };
    }
    return { nav: "dashboard", usesCourseSkeleton: true, render: function () { return V.renderMainMenuView(); } };
  }

  function syncActiveNav(navKey) {
    document.querySelectorAll("#sidebar-nav .nav-link, .sidebar__footer .nav-link").forEach(function (link) {
      var target = link.getAttribute("data-nav");
      if (target === navKey) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  
  function renderRouteWithTransition(instant) {
    var mainEl = document.getElementById("dashboard-top");
    if (!mainEl) return;

    var route = resolveRoute(getActiveHash());
    syncActiveNav(route.nav);
    FindIt.ui.updateSidebarFolderAndCounts();

    if (routeTransitionTimer) {
      clearTimeout(routeTransitionTimer);
      routeTransitionTimer = null;
    }

    if (instant) {
      mainEl.innerHTML = route.render();
      return;
    }

    if (route.nav === "dashboard" && route.usesCourseSkeleton) {
      mainEl.innerHTML = FindIt.ui.renderMainMenuSkeleton();
    } else if (route.nav === "profile") {
      mainEl.innerHTML = FindIt.ui.renderProfilePageSkeleton();
    } else if (route.nav === "courses") {
      mainEl.innerHTML = FindIt.ui.renderCoursesSkeleton();
    } else if (route.usesCourseSkeleton) {
      mainEl.innerHTML =
        '<div class="mb-3">' +
          '<div class="skel-bar mb-3" style="width: 280px; height: 24px;"></div>' +
          FindIt.ui.renderSkeletonGrid(6, 3) +
        '</div>';
    }

    
    routeTransitionTimer = setTimeout(function () {
      mainEl.innerHTML = route.render();
    }, 350);
  }

  function applyTheme(themeCode) {
    var mode = themeCode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", mode);
    FindIt.store.updateUser({ theme: mode });
  }

  function syncAllI18nStrings() {
    var t = FindIt.i18n.t;
    var lang = FindIt.i18n.getLang();

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    
    document.querySelectorAll(".lang-slider").forEach(function (slider) {
      slider.setAttribute("data-lang", lang);
      slider.querySelectorAll(".lang-slider__btn").forEach(function (btn) {
        if (btn.getAttribute("data-lang") === lang) {
          btn.classList.add("is-active");
        } else {
          btn.classList.remove("is-active");
        }
      });
    });
  }

  function setLoginGateRole(role) {
    var cleanRole = role === "teacher" ? "teacher" : "student";
    var track = document.getElementById("login-role-track");
    var roleInput = document.getElementById("login-role-input");
    var btnStu = document.getElementById("role-btn-student");
    var btnTea = document.getElementById("role-btn-teacher");
    var majorField = document.getElementById("student-major-field");
    var teacherFields = document.getElementById("teacher-extra-fields");

    if (track) track.setAttribute("data-role", cleanRole);
    if (roleInput) roleInput.value = cleanRole;
    if (btnStu) btnStu.classList.toggle("is-active", cleanRole === "student");
    if (btnTea) btnTea.classList.toggle("is-active", cleanRole === "teacher");
    if (majorField) majorField.classList.toggle("d-none", cleanRole === "teacher");
    if (teacherFields) teacherFields.classList.toggle("d-none", cleanRole !== "teacher");
  }

  function bindEvents() {
    global.addEventListener("hashchange", function () {
      renderRouteWithTransition(false);
    });

    document.addEventListener("click", function (e) {
      
      var roleBtn = e.target.closest("#role-btn-student, #role-btn-teacher");
      if (roleBtn) {
        setLoginGateRole(roleBtn.getAttribute("data-role"));
        return;
      }

      
      if (e.target.closest("#reopen-login-gate-btn") || e.target.closest("#settings-open-login-btn") || e.target.closest(".js-open-login-gate")) {
        var gate = document.getElementById("login-gate-overlay");
        var user = FindIt.store.getUser();
        setLoginGateRole(user.role || "student");
        if (gate) gate.classList.remove("is-hidden");
        return;
      }

      
      var logoLink = e.target.closest(".js-logo-main");
      if (logoLink) {
        e.preventDefault();
        navigateTo("#/", false);
        return;
      }

      
      var routeLink = e.target.closest('a[href^="#/"]');
      if (routeLink) {
        e.preventDefault();
        var href = routeLink.getAttribute("href") || "#/";
        
        if (routeLink.id === "nav-courses-toggle" && getActiveHash().indexOf("#/courses") === 0) {
          var treeEl = document.getElementById("sidebar-courses-folder");
          var chevEl = document.getElementById("courses-folder-chevron");
          if (treeEl) treeEl.classList.toggle("is-expanded");
          if (chevEl) chevEl.classList.toggle("is-rotated");
          return;
        }
        navigateTo(href, false);
        return;
      }

      var courseToggle = e.target.closest(".js-course-expand");
      if (courseToggle) {
        var courseCard = courseToggle.closest(".stepik-course-card");
        var courseColumn = courseCard && courseCard.closest(".course-item-col");
        var courseGrid = courseCard && courseCard.closest(".course-card-grid");
        var details = courseCard && courseCard.querySelector(".stepik-card__details");
        var expanded = courseCard && courseCard.getAttribute("aria-expanded") !== "true";
        if (expanded && courseGrid) {
          courseGrid.querySelectorAll(".course-item-col.is-expanded").forEach(function (openColumn) {
            if (openColumn === courseColumn) return;
            openColumn.classList.remove("is-expanded");
            var openCard = openColumn.querySelector(".stepik-course-card");
            var openDetails = openColumn.querySelector(".stepik-card__details");
            if (openCard) {
              openCard.setAttribute("aria-expanded", "false");
              openCard.querySelectorAll(".js-course-expand").forEach(function (toggle) {
                toggle.setAttribute("aria-expanded", "false");
              });
            }
            if (openDetails) {
              openDetails.classList.remove("is-open");
              openDetails.setAttribute("aria-hidden", "true");
            }
          });
        }
        if (courseCard) {
          courseCard.setAttribute("aria-expanded", String(expanded));
          courseCard.querySelectorAll(".js-course-expand").forEach(function (toggle) {
            toggle.setAttribute("aria-expanded", String(expanded));
          });
        }
        if (courseColumn) courseColumn.classList.toggle("is-expanded", expanded);
        if (details) {
          details.classList.toggle("is-open", expanded);
          details.setAttribute("aria-hidden", String(!expanded));
        }
        return;
      }

      
      var coursesToggle = e.target.closest("#nav-courses-toggle");
      if (coursesToggle) {
        var tree = document.getElementById("sidebar-courses-folder");
        var chev = document.getElementById("courses-folder-chevron");
        if (tree && global.location.hash.indexOf("#/courses") === 0) {
          e.preventDefault();
          tree.classList.toggle("is-expanded");
          if (chev) chev.classList.toggle("is-rotated");
          return;
        }
      }

      
      var langBtn = e.target.closest(".js-lang-btn");
      if (langBtn) {
        var code = langBtn.getAttribute("data-lang");
        FindIt.i18n.setLang(code);
        syncAllI18nStrings();
        renderRouteWithTransition(true);
        return;
      }

      
      var likeBtn = e.target.closest(".js-like-course-btn");
      if (likeBtn) {
        e.preventDefault();
        e.stopPropagation();
        var cId = likeBtn.getAttribute("data-course-id");
        var res = FindIt.store.toggleLikeCourse(cId);
        FindIt.ui.updateSidebarFolderAndCounts();
        renderRouteWithTransition(true);
        FindIt.ui.showToast(res.liked ? "Kurs 'Liked courses' ro’yxatiga qo'shildi!" : "Kurs yoqtirilganlardan olib tashlandi");
        return;
      }

      
      var catChip = e.target.closest(".js-cat-chip");
      if (catChip) {
        FindIt.store.saveFilters({ category: catChip.getAttribute("data-category") });
        renderRouteWithTransition(false);
        return;
      }

      
      if (e.target.closest("#clear-search-btn")) {
        FindIt.store.saveFilters({ query: "" });
        renderRouteWithTransition(true);
        return;
      }

      
      var applyBtn = e.target.closest(".js-open-checkout");
      if (applyBtn) {
        FindIt.ui.openCheckoutDrawer(applyBtn.getAttribute("data-course-id"));
        return;
      }

      
      if (e.target.closest(".js-close-offcanvas") || e.target.closest("#offcanvas-backdrop")) {
        FindIt.ui.closeAllDrawers();
        return;
      }

      
      var lessonBtn = e.target.closest(".js-toggle-lesson");
      if (lessonBtn) {
        var courseId = lessonBtn.getAttribute("data-course-id");
        var lessonId = lessonBtn.getAttribute("data-lesson-id");
        var completed = lessonBtn.getAttribute("data-completed") !== "true";
        lessonBtn.disabled = true;
        fetch("/api/courses/" + encodeURIComponent(courseId) + "/lessons/" + encodeURIComponent(lessonId), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ completed: completed })
        })
          .then(function (response) {
            return response.json().then(function (data) {
              if (!response.ok) throw new Error(data.error || "Unable to update lesson progress.");
              return data;
            });
          })
          .then(function (progress) {
            FindIt.store.setLessonProgress(courseId, progress.completedLessonIds, progress.total);
            var user = FindIt.store.getUser();
            var todayHours = (user.yearlyActivityHours && user.yearlyActivityHours[user.yearlyActivityHours.length - 1]) || 0;
            FindIt.store.logTodayActivityHours(Math.min(6, todayHours + (completed ? 1 : 0)));
            FindIt.ui.updateSidebarFolderAndCounts();
            renderRouteWithTransition(true);
            FindIt.ui.showToast("Lesson progress saved (" + progress.percent + "%).");
          })
          .catch(function (error) {
            lessonBtn.disabled = false;
            FindIt.ui.showToast(error.message);
          });
        return;
      }

      
      var logHoursBtn = e.target.closest(".js-log-today-hours");
      if (logHoursBtn) {
        var h = Number(logHoursBtn.getAttribute("data-hours")) || 0;
        FindIt.store.logTodayActivityHours(h);
        renderRouteWithTransition(true);
        FindIt.ui.showToast("Bugungi faollik: " + h + " soat belgilandi!");
        return;
      }

      
      var heatCell = e.target.closest(".stepik-heat-cell[data-day-index], .mini-heat-cell[data-day-index]");
      if (heatCell) {
        var idx = Number(heatCell.getAttribute("data-day-index"));
        var userObj = FindIt.store.getUser();
        var arr = userObj.yearlyActivityHours.slice();
        var cur = Number(arr[idx]) || 0;
        var nextHrs = cur === 0 ? 1.0 : (cur <= 1.0 ? 2.0 : (cur <= 2.2 ? 3.2 : (cur <= 3.5 ? 4.5 : 0)));
        arr[idx] = nextHrs;
        FindIt.store.updateUser({ yearlyActivityHours: arr });
        renderRouteWithTransition(true);
        return;
      }

      
      var themeBtn = e.target.closest(".js-theme-switch");
      if (themeBtn) {
        var nextTheme = themeBtn.getAttribute("data-theme");
        applyTheme(nextTheme);
        renderRouteWithTransition(true);
        FindIt.ui.showToast(nextTheme === "dark" ? "Night Mode (Code Dark + Amber Yellow) yoqildi" : "Light Mode yoqildi");
        return;
      }

      
      var quickRoleBtn = e.target.closest(".js-quick-role-switch");
      if (quickRoleBtn) {
        var newRole = quickRoleBtn.getAttribute("data-role");
        fetch("/api/profile/role", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ role: newRole })
        })
          .then(function (response) {
            return response.json().then(function (data) {
              if (!response.ok) throw new Error(data.error || "Unable to update your role.");
              return data;
            });
          })
          .then(function (data) {
            FindIt.store.hydrateFromServer({ user: data.user });
            return fetch("/api/courses", { credentials: "same-origin" })
              .then(function (response) {
                return response.json().then(function (catalog) {
                  if (!response.ok) throw new Error(catalog.error || "Unable to reload courses.");
                  return catalog;
                });
              })
              .then(function (catalog) {
                FindIt.store.replaceCourses(catalog.courses);
                FindIt.ui.updateSidebarFolderAndCounts();
                renderRouteWithTransition(true);
                FindIt.ui.showToast("Role updated: " + (newRole === "teacher" ? "Teacher" : "Student"));
              });
          })
          .catch(function (error) { FindIt.ui.showToast(error.message); });
        return;
      }

      
      if (e.target.closest("#mobile-menu-toggle")) {
        document.getElementById("app-sidebar").classList.add("is-open");
        document.getElementById("sidebar-backdrop").classList.add("is-open");
        return;
      }
      var sidebarToggle = e.target.closest("#sidebar-toggle-btn");
      if (sidebarToggle) {
        var wrapper = document.querySelector(".dashboard-wrapper");
        var collapsed = wrapper.classList.toggle("is-sidebar-collapsed");
        sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
        sidebarToggle.setAttribute("aria-label", collapsed ? "Open sidebar" : "Collapse sidebar");
        return;
      }
      if (e.target.closest("#sidebar-close-btn") && global.matchMedia("(min-width: 992px)").matches) {
        document.querySelector(".dashboard-wrapper").classList.add("is-sidebar-collapsed");
        return;
      }
      if (e.target.closest("#sidebar-close-btn") || e.target.closest("#sidebar-backdrop")) {
        document.getElementById("app-sidebar").classList.remove("is-open");
        document.getElementById("sidebar-backdrop").classList.remove("is-open");
        return;
      }
    });

    
    document.addEventListener("input", function (e) {
      if (e.target && e.target.id === "main-search-input") {
        var val = e.target.value;
        FindIt.store.saveFilters({ query: val });
        renderRouteWithTransition(true);
        var inputAfter = document.getElementById("main-search-input");
        if (inputAfter) {
          inputAfter.focus();
          try { inputAfter.setSelectionRange(val.length, val.length); } catch (err) {}
        }
      }
    });

    document.addEventListener("change", function (e) {
      var t = e.target;
      if (!t) return;
      if (t.name === "paymentType") {
        var amountEl = document.getElementById("checkout-total-amount");
        if (amountEl) amountEl.textContent = FindIt.i18n.formatUzs(Number(t.getAttribute("data-price")) || 0);
        return;
      }
      if (t.id === "filter-max-price") {
        FindIt.store.saveFilters({ maxPrice: Number(t.value) || 600000 });
        renderRouteWithTransition(false);
        return;
      }
      if (t.id === "filter-min-rating") {
        FindIt.store.saveFilters({ minRating: Number(t.value) || 0 });
        renderRouteWithTransition(false);
        return;
      }
      if (t.classList.contains("js-setting-toggle")) {
        var key = t.getAttribute("data-setting");
        var u = FindIt.store.getUser();
        var notif = Object.assign({}, u.notifications || {});
        notif[key] = t.checked;
        FindIt.store.updateUser({ notifications: notif });
        FindIt.ui.showToast("Bildirishnoma sozlamasi saqlandi");
        return;
      }
      if (t.classList.contains("js-video-autoplay")) {
        var u2 = FindIt.store.getUser();
        var vd = Object.assign({}, u2.videoDefaults || {}, { autoplayPreview: t.checked });
        FindIt.store.updateUser({ videoDefaults: vd });
        FindIt.ui.showToast("Video auto-play sozlamasi saqlandi");
        return;
      }
      if (t.id === "vid-quality") {
        var u3 = FindIt.store.getUser();
        var vd2 = Object.assign({}, u3.videoDefaults || {}, { defaultQuality: t.value });
        FindIt.store.updateUser({ videoDefaults: vd2 });
        FindIt.ui.showToast("Standart video sifati: " + t.value);
      }
    });

    
    document.addEventListener("submit", function (e) {
      var form = e.target;
      if (!form) return;

      if (form.id === "checkout-payment-form") {
        e.preventDefault();
        var courseId = form.getAttribute("data-course-id");
        var adapterInput = form.querySelector("input[name='paymentAdapter']:checked");
        var paymentTypeInput = form.querySelector("input[name='paymentType']:checked");
        fetch("/api/payments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            courseId: courseId,
            type: paymentTypeInput ? paymentTypeInput.value : "purchase",
            method: adapterInput ? adapterInput.value : "Payme"
          })
        })
          .then(function (response) {
            return response.json().then(function (data) {
              if (!response.ok) throw new Error(data.error || "Unable to create payment request.");
              return data;
            });
          })
          .then(function (result) {
            var escape = FindIt.store.escapeHtml;
            form.innerHTML =
              '<div class="alert alert-info mb-0" role="status">' +
                '<h3 class="h6 fw-bold">Payment request pending</h3>' +
                '<p class="small"><strong>Order:</strong> ' + escape(result.payment.id) + '</p>' +
                '<p class="small">' + escape(result.instructions) + '</p>' +
                '<p class="small mb-3">After an administrator verifies the transaction, refresh your account to access the course.</p>' +
                '<button type="button" class="btn btn-primary rounded-pill px-4 js-close-offcanvas">Close</button>' +
              '</div>';
          })
          .catch(function (error) { FindIt.ui.showToast(error.message); });
        return;
      }

      
      if (form.classList.contains("js-studio-reply-form")) {
        e.preventDefault();
        var rId = form.getAttribute("data-review-id");
        var inp = form.querySelector("input");
        if (inp && inp.value.trim()) {
          FindIt.store.replyToReview(rId, inp.value.trim());
          renderRouteWithTransition(true);
          FindIt.ui.showToast("Javobingiz saqlandi!");
        }
      }
    });
  }

  function init() {
    FindIt.store.initSeed();
    FindIt.store.hydrateFromServer({
      user: Object.assign({}, FindIt.seed.DEFAULT_USER, { id: "", role: "student", hasCompletedLogin: false }),
      enrollments: [],
      likedIds: []
    });
    var user = FindIt.store.getUser();
    applyTheme(user.theme || "light");
    FindIt.i18n.setLang(FindIt.i18n.getLang());
    syncAllI18nStrings();
    setLoginGateRole(user.role || "student");

    var gate = document.getElementById("login-gate-overlay");
    if (gate) {
      gate.classList.remove("is-hidden");
    }

    bindEvents();
    renderRouteWithTransition(true);
  }

  FindIt.router = {
    getActiveHash: getActiveHash,
    navigateTo: navigateTo,
    renderRouteWithTransition: renderRouteWithTransition
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
