(function (global) {
  "use strict";

  var FindIt = (global.FindIt = global.FindIt || {});
  var toastTimer = null;

  function showToast(message) {
    var toastEl = document.getElementById("status-toast");
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.remove("d-none");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.add("d-none");
    }, 2600);
  }

  
  function renderCourseThumbSvg(iconType) {
    if (iconType === "data") {
      
      return (
        '<svg width="72" height="72" viewBox="0 0 72 72" fill="none">' +
          '<path d="M6 48 C 20 18, 36 18, 50 48 C 58 62, 64 56, 68 38" stroke="#EF4444" stroke-width="2.2" fill="none"/>' +
          '<path d="M6 36 C 22 58, 38 14, 54 36 C 60 44, 65 30, 68 22" stroke="#22C55E" stroke-width="2.2" fill="none"/>' +
          '<text x="36" y="24" text-anchor="middle" fill="#2563EB" font-size="9" font-weight="800" font-style="italic">pandas</text>' +
          '<text x="36" y="39" text-anchor="middle" fill="#1D4ED8" font-size="8.5" font-weight="800">matplotlib</text>' +
          '<text x="36" y="54" text-anchor="middle" fill="#2563EB" font-size="9" font-weight="800" font-style="italic">seaborn</text>' +
        '</svg>'
      );
    }
    if (iconType === "engineer") {
      
      return (
        '<svg width="72" height="72" viewBox="0 0 72 72" fill="none">' +
          '<circle cx="36" cy="36" r="24" stroke="#0EA5E9" stroke-width="2.5" stroke-dasharray="18 6"/>' +
          '<ellipse cx="36" cy="30" rx="9" ry="4" fill="#1E293B"/>' +
          '<path d="M27 30v12c0 2.2 4 4 9 4s9-1.8 9-4V30" fill="#334155"/>' +
          '<circle cx="36" cy="12" r="6" fill="#FACC15"/>' +
          '<rect x="52" y="22" width="11" height="9" rx="2" fill="#1E293B"/>' +
          '<circle cx="15" cy="24" r="5" fill="#F97316"/>' +
          '<rect x="50" y="44" width="10" height="10" rx="1.5" fill="#EAB308"/>' +
          '<circle cx="36" cy="60" r="5" fill="#10B981"/>' +
        '</svg>'
      );
    }
    if (iconType === "ielts") {
      return (
        '<svg width="68" height="68" viewBox="0 0 68 68" fill="none">' +
          '<rect x="8" y="10" width="52" height="48" rx="10" fill="rgba(84,101,255,0.12)" stroke="#5465FF" stroke-width="2"/>' +
          '<text x="34" y="33" text-anchor="middle" fill="#5465FF" font-size="12" font-weight="800">IELTS</text>' +
          '<text x="34" y="48" text-anchor="middle" fill="#16A34A" font-size="10" font-weight="800">7.5–8.5</text>' +
        '</svg>'
      );
    }
    if (iconType === "sat") {
      return (
        '<svg width="68" height="68" viewBox="0 0 68 68" fill="none">' +
          '<circle cx="34" cy="34" r="25" fill="rgba(245,158,11,0.14)" stroke="#F59E0B" stroke-width="2.2"/>' +
          '<text x="34" y="33" text-anchor="middle" fill="#D97706" font-size="12" font-weight="800">SAT</text>' +
          '<text x="34" y="47" text-anchor="middle" fill="#2563EB" font-size="9.5" font-weight="800">1500+</text>' +
        '</svg>'
      );
    }
    
    return (
      '<svg width="68" height="68" viewBox="0 0 68 68" fill="none">' +
        '<rect x="10" y="10" width="48" height="48" rx="12" fill="rgba(16,185,129,0.14)" stroke="#10B981" stroke-width="2"/>' +
        '<text x="34" y="39" text-anchor="middle" fill="#059669" font-size="16" font-weight="800">A+ ∑</text>' +
      '</svg>'
    );
  }

  
  function renderFiveStars(rating) {
    var r = Math.min(5, Math.max(1, Number(rating) || 5));
    var fullCount = Math.round(r);
    var stars = "";
    for (var i = 1; i <= 5; i++) {
      stars += i <= fullCount ? "★" : "☆";
    }
    return (
      '<span class="stepik-card__stars" title="Rating ' + r + ' / 5">' +
        '<span>' + stars + '</span>' +
        '<span class="ms-1">' + r.toFixed(1) + '</span>' +
      '</span>'
    );
  }

  
  function renderStepikCourseCard(course, isBestDeal) {
    var esc = FindIt.store.escapeHtml;
    var t = FindIt.i18n.t;
    var formatUzs = FindIt.i18n.formatUzs;
    var liked = FindIt.store.isCourseLiked(course.id);
    var enrolled = FindIt.store.getEnrollmentForCourse(course.id);
    var valueScore = FindIt.fees.calculateValueScore(course);

    var bestDealHtml = isBestDeal
      ? '<div class="best-deal-ribbon">' +
          '<span>' + esc(t("search.best_deal")) + '</span>' +
        '</div>'
      : '';

    return (
      '<div class="col-12 col-md-6 course-item-col">' +
        '<article class="stepik-course-card ' + (isBestDeal ? "is-best-deal" : "") + '" data-course-id="' + esc(course.id) + '">' +
          '<div>' +
            bestDealHtml +
            '<div class="stepik-card__top">' +
              '<div class="stepik-card__info">' +
                '<h3 class="stepik-card__title">' +
                  '<a href="#/course/' + esc(course.slug) + '">' + esc(FindIt.i18n.tr(course.title)) + '</a>' +
                '</h3>' +
                '<div class="stepik-card__author">' +
                  '<span>' + esc(course.creatorName) + '</span>' +
                '</div>' +
                (course.teacherHonors
                  ? '<div class="stepik-card__honors">🏅 ' + esc(FindIt.i18n.tr(course.teacherHonors)) + '</div>'
                  : ''
                ) +
                
                '<div class="stepik-card__meta-stats">' +
                  '<span class="stepik-card__meta-item" title="Students enrolled">' +
                    '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="5" r="3"/><path d="M2 14c0-3 2.7-5 6-5s6 2 6 5"/></svg>' +
                    '<span>' + esc(course.subscribers) + '</span>' +
                  '</span>' +
                  '<span class="stepik-card__meta-item" title="Course hours">' +
                    '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="6"/><polyline points="8 4.5 8 8 10.5 9.5"/></svg>' +
                    '<span>' + esc(course.durationHours) + ' ' + esc(t('unit.hours_short')) + '</span>' +
                  '</span>' +
                  '<span class="stepik-card__meta-item" title="Reviews">' +
                    '<span>💬 ' + esc(course.reviewCount) + '</span>' +
                  '</span>' +
                '</div>' +
                '<div class="stepik-card__student-result">' +
                  '<span>🎓 ' + esc(FindIt.i18n.tr(course.pastStudentsResult || "94% scored A/A+ in 2026")) + '</span>' +
                '</div>' +
              '</div>' +

              
              '<div class="stepik-card__thumb-wrap">' +
                renderCourseThumbSvg(course.iconType) +
                '<button type="button" class="stepik-like-btn js-like-course-btn ' + (liked ? "is-liked" : "") + '" data-course-id="' + esc(course.id) + '" aria-label="I like it">' +
                  '<span class="stepik-like-btn__tooltip">' + esc(t("card.i_like_it")) + '</span>' +
                  '<svg width="17" height="17" viewBox="0 0 24 24" fill="' + (liked ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
                    '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>' +
                  '</svg>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          
          '<div class="stepik-card__bottom">' +
            '<div class="stepik-card__price-wrap">' +
              '<span class="stepik-card__price">' + esc(formatUzs(course.price)) + '</span>' +
              renderFiveStars(course.rating) +
            '</div>' +
            '<div class="d-flex align-items-center gap-2">' +
              '<span class="stepik-card__module-pill">' + esc(course.modulesCount || 4) + ' ' + esc(t("card.modules")) + '</span>' +
              (enrolled
                ? '<a href="#/courses/' + esc(course.slug) + '" class="btn btn-sm btn-primary rounded-pill px-3" style="font-size:0.74rem;">' + esc(t("card.continue_btn")) + '</a>'
                : '<button type="button" class="btn btn-sm btn-outline-primary rounded-pill px-3 js-open-checkout" data-course-id="' + esc(course.id) + '" style="font-size:0.74rem;">' + esc(t("card.apply_btn")) + '</button>'
              ) +
            '</div>' +
          '</div>' +
        '</article>' +
      '</div>'
    );
  }

  
  function renderSkeletonGrid(count) {
    var n = count || 4;
    var cards = "";
    for (var i = 0; i < n; i++) {
      cards +=
        '<div class="col-12 col-md-6">' +
          '<div class="stepik-skeleton-card" aria-hidden="true">' +
            '<div class="d-flex justify-content-between align-items-start gap-3">' +
              '<div class="flex-grow-1">' +
                '<div class="skel-bar mb-2" style="width: 78%; height: 22px;"></div>' +
                '<div class="skel-bar mb-3" style="width: 58%; height: 18px;"></div>' +
                '<div class="skel-bar" style="width: 44%; height: 14px;"></div>' +
              '</div>' +
              '<div class="skel-thumb">' +
                '<svg width="36" height="36" viewBox="0 0 40 40" fill="none" opacity="0.28">' +
                  '<circle cx="20" cy="20" r="16" stroke="currentColor" stroke-width="4"/>' +
                  '<path d="M13 24l14-8" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
                '</svg>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<div class="skel-bar mb-2" style="width: 38%; height: 14px;"></div>' +
              '<div class="skel-bar" style="width: 24%; height: 22px;"></div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }
    return '<div class="row g-3">' + cards + '</div>';
  }

  
  function getHeatLevelForHours(hours) {
    var h = Number(hours) || 0;
    if (h <= 0) return 0;
    if (h <= 1.0) return 1;
    if (h <= 2.2) return 2;
    if (h <= 3.5) return 3;
    return 4;
  }

  function renderProfileSidebarSkeleton(isStaticRight) {
    var cells = "";
    for (var i = 0; i < 112; i++) {
      cells += '<div class="skeleton-heat-cell"></div>';
    }
    var extraCls = isStaticRight ? " stepik-skeleton-profile--static-right" : "";
    return (
      '<div class="stepik-skeleton-profile' + extraCls + '" data-testid="skeleton-profile-sidebar" aria-hidden="true">' +
        '<div>' +
          '<div class="d-flex justify-content-between align-items-center mb-3">' +
            '<div class="skel-bar" style="width: 48%; height: 18px;"></div>' +
            '<div class="skel-bar" style="width: 28%; height: 20px; border-radius: 999px;"></div>' +
          '</div>' +
          '<div class="text-center p-3 mb-3 rounded-3" style="background: var(--surface-muted); border: 1px solid var(--border-hairline);">' +
            '<div class="skeleton-avatar mx-auto mb-2"></div>' +
            '<div class="skel-bar mx-auto mb-2" style="width: 62%; height: 16px;"></div>' +
            '<div class="skel-bar mx-auto mb-2" style="width: 46%; height: 12px;"></div>' +
            '<div class="skel-bar mx-auto" style="width: 54%; height: 18px; border-radius: 999px;"></div>' +
          '</div>' +
          '<div class="skeleton-stat-grid mb-3">' +
            '<div class="skeleton-stat-box"></div>' +
            '<div class="skeleton-stat-box"></div>' +
            '<div class="skeleton-stat-box"></div>' +
          '</div>' +
          '<div class="mb-3">' +
            '<div class="d-flex justify-content-between align-items-center mb-2">' +
              '<div class="skel-bar" style="width: 46%; height: 12px;"></div>' +
              '<div class="skel-bar" style="width: 24%; height: 12px;"></div>' +
            '</div>' +
            '<div class="skeleton-heatmap-box">' + cells + '</div>' +
          '</div>' +
          '<div class="pt-3" style="border-top: 1px solid var(--border-hairline);">' +
            '<div class="skel-bar mb-2" style="width: 52%; height: 12px;"></div>' +
            '<div class="skeleton-course-row"></div>' +
            '<div class="skeleton-course-row"></div>' +
          '</div>' +
        '</div>' +
        '<div class="mt-auto pt-3" style="border-top: 1px solid var(--border-hairline);">' +
          '<div class="skel-bar" style="width: 100%; height: 36px; border-radius: 999px;"></div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderMainMenuSkeleton() {
    return (
      '<div class="main-menu-with-static-profile" data-testid="skeleton-main-menu">' +
        '<div>' +
          '<div class="stepik-skeleton-topbar">' +
            '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">' +
              '<div style="width: 220px;">' +
                '<div class="skel-bar mb-2" style="width: 85%; height: 18px;"></div>' +
                '<div class="skel-bar" style="width: 60%; height: 12px;"></div>' +
              '</div>' +
              '<div class="skeleton-search-pill" style="width: 280px; height: 40px;"></div>' +
            '</div>' +
            '<div class="d-flex gap-2 flex-wrap">' +
              '<div class="skel-bar" style="width: 78px; height: 30px; border-radius: 999px;"></div>' +
              '<div class="skel-bar" style="width: 92px; height: 30px; border-radius: 999px;"></div>' +
              '<div class="skel-bar" style="width: 98px; height: 30px; border-radius: 999px;"></div>' +
              '<div class="skel-bar" style="width: 84px; height: 30px; border-radius: 999px;"></div>' +
            '</div>' +
          '</div>' +
          renderSkeletonGrid(6) +
        '</div>' +
      '</div>'
    );
  }

  function renderStepikYearlyHeatmap() {
    var user = FindIt.store.getUser();
    var esc = FindIt.store.escapeHtml;
    var t = FindIt.i18n.t;
    var rawArr = (user && Array.isArray(user.yearlyActivityHours) && user.yearlyActivityHours.length >= 364)
      ? user.yearlyActivityHours
      : FindIt.seed.DEFAULT_USER.yearlyActivityHours;

    
    var hoursArr = rawArr.slice();
    while (hoursArr.length < 546) {
      hoursArr.unshift((hoursArr.length % 11 === 0) ? 2.0 : 0);
    }
    if (hoursArr.length > 546) {
      hoursArr = hoursArr.slice(hoursArr.length - 546);
    }

    var totalDays = 546;
    var cellsHtml = "";
    var activeDays = 0;
    var totalHours = 0;
    var currentStreak = 0;
    var longestStreak = 0;
    var tempStreak = 0;

    for (var i = 0; i < totalDays; i++) {
      var hrs = Number(hoursArr[i]) || 0;
      if (hrs > 0) {
        activeDays++;
        totalHours += hrs;
        tempStreak++;
        if (tempStreak > longestStreak) longestStreak = tempStreak;
      } else {
        tempStreak = 0;
      }
      var lvl = getHeatLevelForHours(hrs);
      var isToday = i === totalDays - 1;
      cellsHtml +=
        '<div class="stepik-heat-cell ' + (isToday ? "is-today" : "") + '" ' +
        'data-level="' + lvl + '" data-day-index="' + i + '" data-hours="' + hrs + '" ' +
        'title="' + (isToday ? "Bugun (Today): " : "Kun #" + (i + 1) + ": ") + hrs + ' soat faollik"></div>';
    }

    for (var s = totalDays - 1; s >= 0; s--) {
      if ((Number(hoursArr[s]) || 0) > 0) currentStreak++;
      else break;
    }

    var langCode = FindIt.i18n.getLang();
    var months18 = langCode === "en" ? ["Jun '25", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan '26", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"] : (langCode === "ru" ? ["июнь '25", "июль", "авг.", "сент.", "окт.", "нояб.", "дек.", "янв. '26", "февр.", "март", "апр.", "май", "июнь", "июль", "авг.", "сент.", "окт.", "нояб."] : ["Iyun '25", "Iyul", "Avg", "Sen", "Okt", "Noy", "Dek", "Yan '26", "Fev", "Mar", "Apr", "May", "Iyun", "Iyul", "Avg", "Sen", "Okt", "Noy"]);
    var monthsHtml = months18.map(function (m) {
      return '<span>' + m + '</span>';
    }).join("");

    var weekdays = langCode === "en" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : (langCode === "ru" ? ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"] : ["Dush", "Sesh", "Chor", "Pay", "Jum", "Shan", "Yak"]);
    var weekdaysHtml = weekdays.map(function (w) {
      return '<span>' + w + '</span>';
    }).join("");

    
    var recent12Names = langCode === "en" ? ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"] : (langCode === "ru" ? ["Дек", "Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя"] : ["Dek", "Yan", "Fev", "Mar", "Apr", "May", "Iyun", "Iyul", "Avg", "Sen", "Okt", "Noy"]);
    var monthlyCardsHtml = recent12Names.map(function (mName, mIdx) {
      var startIdx = 546 - 364 + mIdx * 30;
      var mHours = 0;
      var mActive = 0;
      for (var d = startIdx; d < Math.min(546, startIdx + 30); d++) {
        var hVal = Number(hoursArr[d]) || 0;
        if (hVal > 0) {
          mHours += hVal;
          mActive++;
        }
      }
      var barPct = Math.min(100, Math.round((mHours / 36) * 100));
      return (
        '<div class="col-6 col-sm-4 col-md-2 col-xl-1">' +
          '<div class="p-2 rounded-3 text-center h-100" style="background:var(--surface-bg); border:1px solid var(--border-color);">' +
            '<div class="fw-bold small">' + mName + '</div>' +
            '<div class="small fw-semibold" style="color:var(--accent-secondary); font-size:0.74rem;">' + Math.round(mHours * 10) / 10 + t('unit.hours_abbr') + '</div>' +
            '<div class="progress my-1" style="height:4px; background:var(--border-color);">' +
              '<div class="progress-bar" style="width:' + barPct + '%; background:var(--accent-secondary);"></div>' +
            '</div>' +
            '<div class="text-muted" style="font-size:0.65rem;">' + mActive + ' ' + t('unit.days') + '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    var todayHours = Number(hoursArr[totalDays - 1]) || 0;

    return (
      '<div class="stepik-activity-box mb-4" data-testid="extended-activity-calendar">' +
        '<div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">' +
          '<div>' +
            '<div class="d-flex align-items-center gap-2 mb-1">' +
              '<h3 class="h5 fw-bold mb-0">' + esc(t("profile.year_activity")) + '</h3>' +
              '<span class="badge rounded-pill" style="background:var(--accent-pill-bg); color:var(--accent-pill-text); font-size:0.72rem;">' + esc(t('profile.Extended_badge')) + '</span>' +
            '</div>' +
            '<div class="small text-muted">' +
              esc(t('profile.active_days')) + ': <strong>' + activeDays + ' ' + esc(t('unit.days')) + '</strong> · ' +
              esc(t('profile.total_hours')) + ': <strong>' + Math.round(totalHours * 10) / 10 + ' ' + esc(t('unit.hours_short')) + '</strong> · ' +
              esc(t('profile.current_streak')) + ': <strong>🔥 ' + currentStreak + ' ' + esc(t('unit.days')) + '</strong> · ' +
              esc(t('profile.longest_streak')) + ': <strong>🏆 ' + longestStreak + ' ' + esc(t('unit.days')) + '</strong>' +
            '</div>' +
          '</div>' +
          '<div class="d-flex align-items-center flex-wrap gap-2">' +
            '<span class="small fw-semibold text-muted">' + esc(t("profile.log_hours")) + '</span>' +
            [0, 1, 2, 3, 5].map(function (h) {
              var activeBtn = Math.round(todayHours) === h;
              return (
                '<button type="button" class="btn btn-sm ' + (activeBtn ? "btn-primary" : "btn-outline-primary") + ' rounded-pill px-2 py-1 js-log-today-hours" data-hours="' + h + '" style="font-size:0.72rem;">' +
                  (h === 0 ? '0' + t('unit.hours_abbr') : h + ' ' + t('unit.hours_short')) +
                '</button>'
              );
            }).join("") +
          '</div>' +
        '</div>' +

        '<div class="stepik-heatmap-scroll">' +
          '<div class="stepik-heatmap-layout">' +
            '<div class="stepik-weekdays-col">' + weekdaysHtml + '</div>' +
            '<div class="stepik-heatmap-grid" id="stepik-yearly-grid" style="--heatmap-weeks: 78;">' +
              cellsHtml +
            '</div>' +
          '</div>' +
          '<div class="stepik-months-row" style="--heatmap-months: 18;">' +
            monthsHtml +
          '</div>' +
        '</div>' +

        
        '<div class="mt-3 pt-3 border-top">' +
          '<div class="d-flex justify-content-between align-items-center mb-2">' +
            '<span class="small fw-bold">' + esc(t('profile.monthly_breakdown')) + '</span>' +
            '<span class="small text-muted">' + esc(t('profile.click_cell_hint')) + '</span>' +
          '</div>' +
          '<div class="row g-2">' +
            monthlyCardsHtml +
          '</div>' +
        '</div>' +

        '<div class="d-flex flex-wrap justify-content-between align-items-center mt-3 pt-2 border-top small text-muted">' +
          '<div class="d-flex align-items-center gap-2">' +
            '<span>' + esc(t('profile.less')) + '</span>' +
            '<span class="stepik-heat-cell" data-level="0" style="display:inline-block; width:13px; height:13px;"></span>' +
            '<span class="stepik-heat-cell" data-level="1" style="display:inline-block; width:13px; height:13px;"></span>' +
            '<span class="stepik-heat-cell" data-level="2" style="display:inline-block; width:13px; height:13px;"></span>' +
            '<span class="stepik-heat-cell" data-level="3" style="display:inline-block; width:13px; height:13px;"></span>' +
            '<span class="stepik-heat-cell" data-level="4" style="display:inline-block; width:13px; height:13px;"></span>' +
            '<span>' + esc(t('profile.more')) + '</span>' +
          '</div>' +
          '<div>' + esc(t("profile.next_day_utc")) + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  
  function renderRightProfileSidebar() {
    var user = FindIt.store.getUser();
    var esc = FindIt.store.escapeHtml;
    var t = FindIt.i18n.t;
    var enrollments = FindIt.store.getEnrollments();
    var likedIds = FindIt.store.getLikedIds();
    var certs = (user && user.certificates) || [];
    var rawArr = (user && Array.isArray(user.yearlyActivityHours) && user.yearlyActivityHours.length >= 364)
      ? user.yearlyActivityHours
      : FindIt.seed.DEFAULT_USER.yearlyActivityHours;

    
    var startOffset = rawArr.length - 112;
    var recentSlice = rawArr.slice(startOffset);
    var miniCells = "";
    var activeCount = 0;
    for (var i = 0; i < recentSlice.length; i++) {
      var hrs = Number(recentSlice[i]) || 0;
      if (hrs > 0) activeCount++;
      var lvl = getHeatLevelForHours(hrs);
      var isToday = i === recentSlice.length - 1;
      var absIdx = startOffset + i;
      miniCells += '<div class="mini-heat-cell ' + (isToday ? "is-today" : "") + '" data-level="' + lvl + '" data-day-index="' + absIdx + '" title="' + hrs + ' soat"></div>';
    }

    var activenessPercent = Math.min(100, Math.round((activeCount / 30) * 100));
    var todayHours = Number(rawArr[rawArr.length - 1]) || 0;

    var enrolledSummaryHtml = enrollments.slice(0, 3).map(function (enr) {
      var c = FindIt.store.getCourseBySlugOrId(enr.courseId);
      if (!c) return "";
      var prog = FindIt.store.getCourseProgress(c.id);
      return (
        '<a href="#/courses/' + esc(c.slug) + '" class="d-block text-decoration-none p-2 rounded-3 mb-2" style="background:var(--surface-bg); border:1px solid var(--border-color); color:var(--text-main);">' +
          '<div class="d-flex justify-content-between align-items-center mb-1">' +
            '<span class="small fw-bold text-truncate" style="max-width: 175px;">📁 ' + esc(c.title) + '</span>' +
            '<span class="badge rounded-pill" style="background:var(--accent-pill-bg); color:var(--accent-pill-text); font-size:0.65rem;">' + prog.percent + '%</span>' +
          '</div>' +
          '<div class="progress" style="height: 5px; background:var(--border-color);">' +
            '<div class="progress-bar" style="width:' + prog.percent + '%; background:var(--accent-secondary);"></div>' +
          '</div>' +
        '</a>'
      );
    }).join("");

    return (
      '<aside class="profile-panel profile-panel--static-right" data-testid="static-right-profile">' +
        '<div>' +
          
          '<div class="d-flex justify-content-between align-items-center mb-3">' +
            '<h3 class="h6 fw-bold mb-0">' + esc(t("profile.right_title")) + '</h3>' +
            '<span class="badge rounded-pill" style="background:var(--accent-pill-bg); color:var(--accent-pill-text); font-weight:700;">' +
              esc(user.role === "teacher" ? "👨‍🏫 Teacher" : "🎓 Student") +
            '</span>' +
          '</div>' +

          
          '<div class="text-center p-3 mb-3 rounded-3" style="background:var(--surface-bg); border:1px solid var(--border-color);">' +
            '<div class="avatar-circle mx-auto mb-2">' + esc(user.initials || "BX") + '</div>' +
            '<h4 class="h6 fw-bold mb-0">' + esc(user.name) + '</h4>' +
            '<div class="small text-muted mb-1">' + esc(user.email) + '</div>' +
            '<div class="small fw-semibold" style="color:var(--accent-secondary); font-size:0.75rem;">' +
              esc(user.role === "teacher" ? user.subjectCert : user.major) +
            '</div>' +
          '</div>' +

          
          '<div class="row g-2 text-center mb-3">' +
            '<div class="col-4">' +
              '<div class="p-2 rounded-3 h-100" style="background:var(--surface-bg); border:1px solid var(--border-color);">' +
                '<div class="fw-bold">' + enrollments.length + '</div>' +
                '<div class="text-muted" style="font-size:0.66rem;">' + esc(t("profile.courses_stat")) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="col-4">' +
              '<div class="p-2 rounded-3 h-100" style="background:var(--surface-bg); border:1px solid var(--border-color);">' +
                '<div class="fw-bold">' + likedIds.length + '</div>' +
                '<div class="text-muted" style="font-size:0.66rem;">♥ Liked</div>' +
              '</div>' +
            '</div>' +
            '<div class="col-4">' +
              '<div class="p-2 rounded-3 h-100" style="background:var(--surface-bg); border:1px solid var(--border-color);">' +
                '<div class="fw-bold">' + certs.length + '</div>' +
                '<div class="text-muted" style="font-size:0.66rem;">' + esc(t("profile.certs_stat")) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          
          '<div class="mb-3 p-3 rounded-3" style="background:var(--surface-bg); border:1px solid var(--border-color);">' +
            '<div class="d-flex justify-content-between align-items-center mb-2">' +
              '<span class="small fw-bold">' + esc(t("profile.activeness")) + '</span>' +
              '<span class="badge rounded-pill" style="background:var(--accent-pill-bg); color:var(--accent-pill-text); font-size:0.68rem;">' + activenessPercent + '% Active</span>' +
            '</div>' +
            '<div class="mini-heatmap-grid mb-2">' + miniCells + '</div>' +
            '<div class="d-flex justify-content-between align-items-center">' +
              '<span class="text-muted" style="font-size:0.68rem;">' + esc(t('right.today')) + ': ' + todayHours + ' ' + esc(t('unit.hours_short')) + '</span>' +
              '<a href="#/profile" class="small fw-bold text-decoration-none" style="color:var(--accent-secondary); font-size:0.72rem;">' + esc(t('right.calendar_link')) + '</a>' +
            '</div>' +
          '</div>' +

          
          '<div>' +
            '<div class="d-flex justify-content-between align-items-center mb-2">' +
              '<span class="small fw-bold">' + esc(t('right.active_courses')) + '</span>' +
              '<a href="#/courses" class="small text-decoration-none fw-semibold" style="color:var(--accent-secondary); font-size:0.72rem;">' + esc(t('right.folder')) + ' (' + enrollments.length + ') →</a>' +
            '</div>' +
            (enrolledSummaryHtml || '<div class="small text-muted">' + esc(t('right.no_enrolled')) + '</div>') +
          '</div>' +
        '</div>' +

        
        '<div class="mt-auto pt-3 border-top">' +
          '<a href="#/profile" class="btn btn-primary btn-sm rounded-pill w-100 py-2 fw-bold">' + esc(t('right.open_profile')) + '</a>' +
        '</div>' +
      '</aside>'
    );
  }

  function updateSidebarFolderAndCounts() {
    var esc = FindIt.store.escapeHtml;
    var user = FindIt.store.getUser();
    var enrollments = FindIt.store.getEnrollments();
    var likedIds = FindIt.store.getLikedIds();

    var folderEl = document.getElementById("sidebar-courses-folder");
    var countEl = document.getElementById("applied-courses-count");
    var likedCountEl = document.getElementById("liked-courses-count");
    var studioItem = document.getElementById("sidebar-studio-item");

    if (countEl) countEl.textContent = String(enrollments.length);
    if (likedCountEl) likedCountEl.textContent = String(likedIds.length);

    
    if (studioItem) {
      if (user && user.role === "teacher") {
        studioItem.classList.remove("d-none");
      } else {
        studioItem.classList.add("d-none");
      }
    }

    if (!folderEl) return;
    if (!enrollments.length) {
      folderEl.innerHTML =
        '<div class="small px-2 py-1" style="color:var(--sidebar-muted); font-size:0.72rem;">' + esc(t('sidebar.no_courses')) + '</div>';
      return;
    }

    var currentHash = (FindIt.router && FindIt.router.getActiveHash ? FindIt.router.getActiveHash() : (global.location.hash || "#/"));
    folderEl.innerHTML = enrollments.map(function (enr) {
      var c = FindIt.store.getCourseBySlugOrId(enr.courseId);
      if (!c) return "";
      var shortName = c.title.length > 25 ? c.title.slice(0, 23) + "…" : c.title;
      var targetHash = "#/courses/" + c.slug;
      var isActive = currentHash === targetHash;
      return (
        '<a href="' + esc(targetHash) + '" class="folder-tree__item ' + (isActive ? "is-active" : "") + '" title="' + esc(c.title) + '">' +
          '<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" style="flex-shrink:0;">' +
            '<path d="M1 3.5A1.5 1.5 0 0 1 2.5 2h2.764c.958 0 1.76.56 2.311 1.184C7.985 3.648 8.48 4 9 4h4.5A1.5 1.5 0 0 1 15 5.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 12.5v-9z"/>' +
          '</svg>' +
          '<span class="text-truncate">' + esc(shortName) + '</span>' +
        '</a>'
      );
    }).join("");
  }

  
  function openCheckoutDrawer(courseId) {
    var course = FindIt.store.getCourseBySlugOrId(courseId);
    if (!course) return;
    var t = FindIt.i18n.t;
    var esc = FindIt.store.escapeHtml;
    var formatUzs = FindIt.i18n.formatUzs;

    var bodyEl = document.getElementById("checkout-offcanvas-body");
    var drawerEl = document.getElementById("checkout-offcanvas");
    if (!bodyEl || !drawerEl) return;

    bodyEl.innerHTML =
      '<div class="mb-3">' +
        '<span class="badge rounded-pill mb-2" style="background:var(--accent-pill-bg); color:var(--accent-pill-text);">' + esc(t('cat.' + course.category, course.category)) + '</span>' +
        '<h4 class="h6 fw-bold mb-1">' + esc(FindIt.i18n.tr(course.title)) + '</h4>' +
        '<div class="small text-muted">' + esc(FindIt.i18n.t('courses.teacher_label')) + ': ' + esc(course.creatorName) + '</div>' +
        '<div class="small text-muted mt-1">🎓 ' + esc(FindIt.i18n.tr(course.pastStudentsResult)) + '</div>' +
      '</div>' +
      '<div class="card p-3 mb-3">' +
        '<div class="d-flex justify-content-between align-items-center mb-2">' +
          '<span class="small text-muted">' + esc(FindIt.i18n.t('checkout.course_price')) + '</span>' +
          '<span class="fw-bold">' + esc(formatUzs(course.price)) + '</span>' +
        '</div>' +
        '<div class="d-flex justify-content-between align-items-center pt-2 border-top">' +
          '<span class="fw-bold">' + esc(FindIt.i18n.t('checkout.total_pay')) + '</span>' +
          '<span class="h6 fw-bold mb-0" style="color:var(--accent-secondary);">' + esc(formatUzs(course.price)) + '</span>' +
        '</div>' +
      '</div>' +
      '<form id="checkout-demo-form" data-course-id="' + esc(course.id) + '">' +
        '<div class="mb-3">' +
          '<label class="form-label small fw-bold">' + esc(FindIt.i18n.t('checkout.choose_method')) + '</label>' +
          '<div class="d-flex flex-column gap-2">' +
            '<label class="card p-2 d-flex flex-row align-items-center gap-2" style="cursor:pointer;">' +
              '<input type="radio" name="paymentAdapter" value="Payme" checked class="form-check-input m-0">' +
              '<span class="small fw-bold">' + esc(FindIt.i18n.t('checkout.payme_desc')) + '</span>' +
            '</label>' +
            '<label class="card p-2 d-flex flex-row align-items-center gap-2" style="cursor:pointer;">' +
              '<input type="radio" name="paymentAdapter" value="Click Up" class="form-check-input m-0">' +
              '<span class="small fw-bold">' + esc(FindIt.i18n.t('checkout.click_desc')) + '</span>' +
            '</label>' +
            '<label class="card p-2 d-flex flex-row align-items-center gap-2" style="cursor:pointer;">' +
              '<input type="radio" name="paymentAdapter" value="Uzum Bank" class="form-check-input m-0">' +
              '<span class="small fw-bold">Uzum Bank / Humo</span>' +
            '</label>' +
          '</div>' +
        '</div>' +
        '<button type="submit" class="btn btn-primary w-100 rounded-pill py-2">' +
          esc(FindIt.i18n.t('checkout.submit_prefix')) + esc(formatUzs(course.price)) +
        '</button>' +
      '</form>';

    drawerEl.classList.add("show");
    drawerEl.style.visibility = "visible";
    drawerEl.setAttribute("aria-modal", "true");
    drawerEl.removeAttribute("aria-hidden");
    var backdrop = document.getElementById("offcanvas-backdrop");
    if (backdrop) backdrop.classList.add("is-open");
  }

  function closeAllDrawers() {
    var el = document.getElementById("checkout-offcanvas");
    if (el) {
      el.classList.remove("show");
      el.style.visibility = "hidden";
      el.setAttribute("aria-hidden", "true");
    }
    var backdrop = document.getElementById("offcanvas-backdrop");
    if (backdrop) backdrop.classList.remove("is-open");
  }

  FindIt.ui = {
    showToast: showToast,
    renderCourseThumbSvg: renderCourseThumbSvg,
    renderFiveStars: renderFiveStars,
    renderStepikCourseCard: renderStepikCourseCard,
    renderSkeletonGrid: renderSkeletonGrid,
    renderProfileSidebarSkeleton: renderProfileSidebarSkeleton,
    renderMainMenuSkeleton: renderMainMenuSkeleton,
    renderStepikYearlyHeatmap: renderStepikYearlyHeatmap,
    renderRightProfileSidebar: renderRightProfileSidebar,
    updateSidebarFolderAndCounts: updateSidebarFolderAndCounts,
    openCheckoutDrawer: openCheckoutDrawer,
    closeAllDrawers: closeAllDrawers
  };
})(window);

(function (global) {
  "use strict";

  var FindIt = (global.FindIt = global.FindIt || {});
  FindIt.views = {};

  function filterAndSortCoursesByValue() {
    var f = FindIt.store.getFilters();
    var all = FindIt.store.getCourses();
    var q = String(f.query || "").trim().toLowerCase();

    var filtered = all.filter(function (c) {
      if (f.category && f.category !== "all" && c.category !== f.category) {
        return false;
      }
      if (f.maxPrice && Number(c.price) > Number(f.maxPrice)) {
        return false;
      }
      if (f.minRating && Number(c.rating) < Number(f.minRating)) {
        return false;
      }
      if (q) {
        var hay = [
          c.title,
          c.creatorName,
          c.category,
          c.certificateTarget,
          c.teacherHonors,
          c.pastStudentsResult
        ].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    
    filtered.sort(function (a, b) {
      return FindIt.fees.calculateValueScore(b) - FindIt.fees.calculateValueScore(a);
    });

    return filtered;
  }

  
  function renderMainMenuView() {
    var esc = FindIt.store.escapeHtml;
    var t = FindIt.i18n.t;
    var formatUzs = FindIt.i18n.formatUzs;
    var f = FindIt.store.getFilters();
    var sortedCourses = filterAndSortCoursesByValue();
    var user = FindIt.store.getUser();
    var currentLang = FindIt.i18n.getLang();

    var categories = [
      "all",
      "IELTS",
      "Milliy Sertifikat",
      "SAT",
      "A-Level",
      "Tech skills",
      "Data Science & AI",
      "Grafik Dizayn",
      "Biznes & Moliya",
      "Chet tillari",
      "Kiberxavfsizlik"
    ];
    var categoryChipsHtml = categories.map(function (cat) {
      var active = (f.category || "all") === cat;
      return (
        '<button type="button" class="filter-chip js-cat-chip ' + (active ? "is-active" : "") + '" data-category="' + esc(cat) + '">' +
          esc(cat === "all" ? t("search.cat_all") : t("cat." + cat, cat)) +
        '</button>'
      );
    }).join("");

    var cardsHtml = sortedCourses.length
      ? sortedCourses.map(function (c, idx) {
          
          return FindIt.ui.renderStepikCourseCard(c, idx === 0);
        }).join("")
      : '<div class="col-12"><div class="card p-4 text-center text-muted">' + esc(t('search.no_results')) + '</div></div>';

    return (
      '<div class="main-menu-with-static-profile">' +
        '<div class="findit-main-topnav">' +
          '<div class="lang-slider lang-slider--surface" data-lang="' + esc(currentLang) + '" role="group" aria-label="Language selector">' +
            '<div class="lang-slider__cube"></div>' +
            '<button type="button" class="lang-slider__btn js-lang-btn' + (currentLang === 'uz' ? ' is-active' : '') + '" data-lang="uz">UZ</button>' +
            '<button type="button" class="lang-slider__btn js-lang-btn' + (currentLang === 'ru' ? ' is-active' : '') + '" data-lang="ru">RU</button>' +
            '<button type="button" class="lang-slider__btn js-lang-btn' + (currentLang === 'en' ? ' is-active' : '') + '" data-lang="en">EN</button>' +
          '</div>' +
          '<div class="findit-profile-menu">' +
            '<button type="button" class="findit-profile-icon js-profile-menu-toggle" aria-haspopup="true" aria-expanded="false" aria-label="' + esc(t('nav.profile')) + '" title="' + esc(user.name || '') + '">' + esc(user.initials || 'BX') + '</button>' +
            '<div class="findit-profile-dropdown" id="findit-profile-dropdown">' +
              '<div class="findit-profile-dropdown__header">' +
                '<strong>' + esc(user.name || '') + '</strong>' +
                '<span>' + esc(user.role === 'teacher' ? '👨‍🏫 Teacher' : '🎓 Student') + '</span>' +
              '</div>' +
              '<a href="#/profile" class="findit-profile-dropdown__item"><i class="bi bi-person"></i> ' + esc(t('nav.profile')) + '</a>' +
              '<a href="#/settings" class="findit-profile-dropdown__item"><i class="bi bi-gear"></i> ' + esc(t('nav.settings')) + '</a>' +
              '<button type="button" class="findit-profile-dropdown__item js-open-login-gate"><i class="bi bi-box-arrow-in-right"></i> ' + esc(t('nav.switch_user')) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div>' +
          
          '<section class="findit-hero mb-4">' +
          '<div class="d-flex flex-wrap justify-content-between align-items-end gap-3">' +
            '<div>' +
              '<div class="findit-hero__eyebrow">' + esc(t("hero.eyebrow")) + '</div>' +
              '<h1 class="findit-hero__title">' + esc(t("hero.title")) + '</h1>' +
              '<p class="findit-hero__subtitle mb-0">' + esc(t("hero.subtitle")) + '</p>' +
            '</div>' +
            '<div class="findit-hero__stats">' +
              '<span class="findit-hero__pill">' + esc(t("hero.stat_courses")) + '</span>' +
              '<span class="findit-hero__pill">' + esc(t("hero.stat_tracks")) + '</span>' +
              '<span class="findit-hero__pill findit-hero__pill--accent">★ ' + esc(t("hero.stat_verified")) + '</span>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<div class="search-bar-wrap mb-3">' +
            '<div class="input-group flex-grow-1">' +
              '<span class="input-group-text">' +
                '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>' +
              '</span>' +
              '<input type="text" id="main-search-input" class="form-control" value="' + esc(f.query || "") + '" placeholder="' + esc(t("search.placeholder")) + '" autocomplete="off">' +
              (f.query
                ? '<button type="button" class="btn btn-sm text-muted border-0 px-3" id="clear-search-btn" title="Clear">✕</button>'
                : ''
              ) +
            '</div>' +
          '</div>' +

          
          '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">' +
            '<div class="d-flex flex-wrap gap-2">' +
              categoryChipsHtml +
            '</div>' +
            '<div class="d-flex flex-wrap align-items-center gap-2">' +
              '<select id="filter-max-price" class="form-select form-select-sm rounded-pill px-3" style="width:auto;" aria-label="Filter by price">' +
                '<option value="1500000" ' + (Number(f.maxPrice) >= 1000000 ? "selected" : "") + '>' + esc(t("search.price_all")) + '</option>' +
                '<option value="250000" ' + (Number(f.maxPrice) === 250000 ? "selected" : "") + '>≤ ' + esc(formatUzs(250000)) + '</option>' +
                '<option value="400000" ' + (Number(f.maxPrice) === 400000 ? "selected" : "") + '>≤ ' + esc(formatUzs(400000)) + '</option>' +
                '<option value="600000" ' + (Number(f.maxPrice) === 600000 ? "selected" : "") + '>≤ ' + esc(formatUzs(600000)) + '</option>' +
                '<option value="800000" ' + (Number(f.maxPrice) === 800000 ? "selected" : "") + '>≤ ' + esc(formatUzs(800000)) + '</option>' +
              '</select>' +
              '<select id="filter-min-rating" class="form-select form-select-sm rounded-pill px-3" style="width:auto;" aria-label="Filter by rating">' +
                '<option value="0" ' + (Number(f.minRating) === 0 ? "selected" : "") + '>' + esc(t("search.rate_all")) + '</option>' +
                '<option value="4.2" ' + (Number(f.minRating) === 4.2 ? "selected" : "") + '>★ 4.20+ ' + esc(t('search.rate_and_up')) + '</option>' +
                '<option value="4.5" ' + (Number(f.minRating) === 4.5 ? "selected" : "") + '>★ 4.50+ ' + esc(t('search.rate_and_up')) + '</option>' +
                '<option value="4.8" ' + (Number(f.minRating) === 4.8 ? "selected" : "") + '>★ 4.80+ ' + esc(t('search.rate_and_up')) + '</option>' +
                '<option value="4.92" ' + (Number(f.minRating) === 4.92 ? "selected" : "") + '>★ 4.92+ Top</option>' +
              '</select>' +
            '</div>' +
          '</div>' +

          '<div class="d-flex justify-content-between align-items-center mb-3">' +
            '<h2 class="h5 fw-bold mb-0">' + esc(t("search.popular_title")) + '</h2>' +
            '<span class="small fw-semibold" style="color:var(--accent-secondary);">' + sortedCourses.length + ' ' + esc(t("search.results_count")) + '</span>' +
          '</div>' +

          
          '<div class="elastic-course-list" id="elastic-course-list">' +
            '<div class="row g-4" id="courses-grid">' +
              cardsHtml +
            '</div>' +
            '<div class="elastic-boundary-hint" id="elastic-boundary-hint">' +
              '↕ ' + esc(t("search.overscroll_end")) +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  
  function renderCoursesExplorerView(selectedSlug) {
    var esc = FindIt.store.escapeHtml;
    var enrollments = FindIt.store.getEnrollments();

    if (!enrollments.length) {
      return (
        '<div class="card p-5 text-center">' +
          '<h2 class="h5 fw-bold mb-2">' + esc(FindIt.i18n.t('courses.empty_title')) + '</h2>' +
          '<p class="text-muted small mb-3">' + esc(FindIt.i18n.t('courses.empty_sub')) + '</p>' +
          '<div><a href="#/" class="btn btn-primary rounded-pill px-4">' + esc(FindIt.i18n.t('courses.browse_btn')) + '</a></div>' +
        '</div>'
      );
    }

    var activeCourse = null;
    if (selectedSlug) {
      activeCourse = FindIt.store.getCourseBySlugOrId(selectedSlug);
    }
    if (!activeCourse) {
      activeCourse = FindIt.store.getCourseBySlugOrId(enrollments[0].courseId);
    }

    var folderTabsHtml = enrollments.map(function (enr, idx) {
      var c = FindIt.store.getCourseBySlugOrId(enr.courseId);
      if (!c) return "";
      var prog = FindIt.store.getCourseProgress(c.id);
      var isSelected = activeCourse && activeCourse.id === c.id;
      return (
        '<a href="#/courses/' + esc(c.slug) + '" class="card p-3 mb-2 text-decoration-none d-block" style="border: 2px solid ' + (isSelected ? "var(--accent-secondary)" : "var(--border-color)") + '; background:' + (isSelected ? "var(--card-elevated)" : "var(--card-bg)") + ';">' +
          '<div class="d-flex justify-content-between align-items-center mb-1">' +
            '<span class="fw-bold small" style="color:var(--text-main);">📁 ' + (idx + 1) + '. ' + esc(c.title) + '</span>' +
            '<span class="badge rounded-pill" style="background:var(--accent-pill-bg); color:var(--accent-pill-text);">' + prog.percent + '%</span>' +
          '</div>' +
          '<div class="small text-muted">' + esc(FindIt.i18n.t('courses.teacher_label')) + ': ' + esc(c.creatorName) + ' · ' + prog.completed + '/' + prog.total + ' ' + esc(FindIt.i18n.t('unit.lessons')) + '</div>' +
        '</a>'
      );
    }).join("");

    var courseContentHtml = "";
    if (activeCourse) {
      var progObj = FindIt.store.getCourseProgress(activeCourse.id);
      var enrObj = FindIt.store.getEnrollmentForCourse(activeCourse.id);
      var completedIds = (enrObj && enrObj.completedLessonIds) || [];

      var sectionsHtml = (activeCourse.sections || []).map(function (sec) {
        var lessonsHtml = (sec.lessons || []).map(function (les) {
          var isDone = completedIds.indexOf(les.id) !== -1;
          return (
            '<div class="d-flex justify-content-between align-items-center p-3 rounded-3 mb-2" style="background:var(--surface-bg); border:1px solid var(--border-color);">' +
              '<div>' +
                '<div class="fw-bold small">' + (isDone ? "✅ " : "📄 ") + esc(FindIt.i18n.tr(les.title)) + '</div>' +
                '<div class="text-muted" style="font-size:0.75rem;">' + esc((les.type || "video").toUpperCase()) + ' · ' + esc(les.durationMin || 25) + ' ' + esc(FindIt.i18n.t('unit.minutes')) + ' — ' + esc(FindIt.i18n.tr(les.content || "")) + '</div>' +
              '</div>' +
              '<button type="button" class="btn btn-sm ' + (isDone ? "btn-primary" : "btn-outline-primary") + ' rounded-pill px-3 js-toggle-lesson" data-course-id="' + esc(activeCourse.id) + '" data-lesson-id="' + esc(les.id) + '">' +
                (isDone ? FindIt.i18n.t('courses.lesson_done') : FindIt.i18n.t('courses.lesson_mark')) +
              '</button>' +
            '</div>'
          );
        }).join("");

        return (
          '<div class="mb-3">' +
            '<h4 class="h6 fw-bold mb-2">📂 ' + esc(FindIt.i18n.tr(sec.title)) + '</h4>' +
            lessonsHtml +
          '</div>'
        );
      }).join("");

      courseContentHtml =
        '<div class="card p-4">' +
          '<div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3 pb-3 border-bottom">' +
            '<div>' +
              '<span class="badge rounded-pill mb-2" style="background:var(--accent-pill-bg); color:var(--accent-pill-text);">' + esc(activeCourse.category) + '</span>' +
              '<h3 class="h5 fw-bold mb-1">' + esc(FindIt.i18n.tr(activeCourse.title)) + '</h3>' +
              '<div class="small text-muted">' + esc(FindIt.i18n.t('courses.teacher_label')) + ': ' + esc(activeCourse.creatorName) + ' · ' + esc(FindIt.i18n.t('courses.mastery_label')) + ': <strong>' + progObj.percent + '%</strong></div>' +
            '</div>' +
            '<button type="button" class="btn btn-sm btn-outline-danger rounded-pill js-unenroll-course" data-course-id="' + esc(activeCourse.id) + '">' + esc(FindIt.i18n.t('courses.unenroll_btn')) + '</button>' +
          '</div>' +
          sectionsHtml +
        '</div>';
    }

    return (
      '<div>' +
        '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">' +
          '<div>' +
            '<h2 class="h4 fw-bold mb-1">' + esc(FindIt.i18n.t('courses.title')) + '</h2>' +
            '<div class="small text-muted">' + esc(FindIt.i18n.t('courses.subtitle_prefix')) + enrollments.length + esc(FindIt.i18n.t('courses.subtitle_suffix')) + '</div>' +
          '</div>' +
          '<a href="#/" class="btn btn-sm btn-outline-primary rounded-pill px-3">' + esc(FindIt.i18n.t('courses.add_new')) + '</a>' +
        '</div>' +
        '<div class="row g-4">' +
          '<div class="col-12 col-lg-4">' +
            folderTabsHtml +
          '</div>' +
          '<div class="col-12 col-lg-8">' +
            courseContentHtml +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  
  function renderLikedCoursesView() {
    var esc = FindIt.store.escapeHtml;
    var likedIds = FindIt.store.getLikedIds();
    var courses = likedIds.map(function (id) {
      return FindIt.store.getCourseBySlugOrId(id);
    }).filter(Boolean);

    var cardsHtml = courses.length
      ? courses.map(function (c) {
          return FindIt.ui.renderStepikCourseCard(c, false);
        }).join("")
      : '<div class="col-12"><div class="card p-5 text-center"><h3 class="h6 fw-bold mb-2">' + esc(FindIt.i18n.t('liked.empty_title')) + '</h3><p class="small text-muted mb-3">' + esc(FindIt.i18n.t('liked.empty_sub')) + '</p><div><a href="#/" class="btn btn-primary rounded-pill px-4">' + esc(FindIt.i18n.t('courses.browse_btn')) + '</a></div></div></div>';

    return (
      '<div>' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<div>' +
            '<h2 class="h4 fw-bold mb-1">' + esc(FindIt.i18n.t('liked.title')) + '</h2>' +
            '<div class="small text-muted">' + esc(FindIt.i18n.t('liked.subtitle_prefix')) + courses.length + esc(FindIt.i18n.t('liked.subtitle_suffix')) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="elastic-course-list" id="elastic-course-list">' +
          '<div class="row g-3">' + cardsHtml + '</div>' +
          '<div class="elastic-boundary-hint" id="elastic-boundary-hint">↕ ' + esc(FindIt.i18n.t('search.overscroll_end')) + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  
  function renderProfileView() {
    var user = FindIt.store.getUser();
    var esc = FindIt.store.escapeHtml;
    var t = FindIt.i18n.t;
    var enrollments = FindIt.store.getEnrollments();
    var certs = (user && user.certificates) || [];

    var certsHtml = certs.map(function (cert) {
      return (
        '<div class="col-12 col-md-4">' +
          '<div class="card p-3 h-100">' +
            '<div class="d-flex justify-content-between align-items-start mb-2">' +
              '<span class="badge rounded-pill" style="background:var(--accent-pill-bg); color:var(--accent-pill-text);">🏆 VERIFIED CERTIFICATE</span>' +
              '<span class="small text-muted">' + esc(cert.issuedAt) + '</span>' +
            '</div>' +
            '<h4 class="h6 fw-bold mb-1">' + esc(cert.title) + '</h4>' +
            '<div class="small text-muted mb-2">' + esc(cert.issuer) + '</div>' +
            '<div class="mt-auto pt-2 border-top d-flex justify-content-between align-items-center small">' +
              '<strong style="color:var(--accent-secondary);">' + esc(cert.score) + '</strong>' +
              '<span class="text-muted">ID: ' + esc(cert.code) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    return (
      '<div>' +
        
        '<div class="card p-4 mb-4">' +
          '<div class="d-flex flex-wrap align-items-center justify-content-between gap-3">' +
            '<div class="d-flex align-items-center gap-3">' +
              '<div class="avatar-circle">' + esc(user.initials || "BX") + '</div>' +
              '<div>' +
                '<div class="d-flex align-items-center gap-2">' +
                  '<h2 class="h4 fw-bold mb-0">' + esc(user.name) + '</h2>' +
                  '<span class="badge rounded-pill" style="background:var(--accent-pill-bg); color:var(--accent-pill-text);">' +
                    esc(user.role === "teacher" ? "Teacher" : "Student") +
                  '</span>' +
                '</div>' +
                '<div class="small text-muted">' + esc(user.email) + ' · ' + esc(t('profile.major_label')) + ': <strong>' + esc(user.role === "teacher" ? user.subjectCert : user.major) + '</strong></div>' +
                (user.role === "teacher"
                  ? '<div class="small text-muted mt-1">🏅 ' + esc(t('profile.honors_label')) + ': ' + esc(FindIt.i18n.tr(user.honors)) + ' · 💳 ' + esc(t('profile.card_label')) + ': ' + esc(user.paymentCard) + '</div>'
                  : ''
                ) +
              '</div>' +
            '</div>' +
            '<div class="d-flex gap-3 text-center">' +
              '<div class="p-2 px-3 rounded-3" style="background:var(--surface-bg);">' +
                '<div class="h5 fw-bold mb-0">' + enrollments.length + '</div>' +
                '<div class="small text-muted">' + esc(t('profile.courses_stat')) + '</div>' +
              '</div>' +
              '<div class="p-2 px-3 rounded-3" style="background:var(--surface-bg);">' +
                '<div class="h5 fw-bold mb-0">' + certs.length + '</div>' +
                '<div class="small text-muted">' + esc(t('profile.certs_stat')) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        
        FindIt.ui.renderStepikYearlyHeatmap() +

        
        '<div class="mb-4">' +
          '<h3 class="h5 fw-bold mb-3">🎓 ' + esc(t("profile.earned_certs")) + '</h3>' +
          '<div class="row g-3">' +
            certsHtml +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  
  function renderStudioView() {
    var user = FindIt.store.getUser();
    var esc = FindIt.store.escapeHtml;
    var t = FindIt.i18n.t;
    var formatUzs = FindIt.i18n.formatUzs;
    var allCourses = FindIt.store.getCourses();

    
    var teacherCourses = allCourses.filter(function (c) {
      return c.id === "course-teacher-user" || c.creatorId === "creator-2" || c.creatorId === "creator-1";
    });

    var summary = FindIt.fees.calculateStudioSummary(teacherCourses);
    var reviews = FindIt.store.getReviews();

    var courseRowsHtml = teacherCourses.map(function (c) {
      var econ = FindIt.fees.calculateCourseEconomics(c.price, c.subscribers);
      return (
        '<tr>' +
          '<td>' +
            '<div class="fw-bold">' + esc(c.title) + '</div>' +
            '<div class="small text-muted">🎓 ' + esc(c.pastStudentsResult) + '</div>' +
          '</td>' +
          '<td><span class="badge rounded-pill" style="background:var(--accent-pill-bg); color:var(--accent-pill-text); font-weight:700;">96% ' + esc(t('studio.active_badge')) + ' · ' + esc(c.subscribers) + ' ' + esc(t('unit.students')) + '</span></td>' +
          '<td>' + esc(formatUzs(c.price)) + '</td>' +
          '<td class="fw-bold" style="color:var(--accent-secondary);">' + esc(formatUzs(econ.netEarnings)) + '</td>' +
          '<td>★ ' + esc(c.rating) + ' (' + esc(c.reviewCount) + ')</td>' +
        '</tr>'
      );
    }).join("");

    var reviewsHtml = reviews.map(function (rv) {
      var courseObj = FindIt.store.getCourseBySlugOrId(rv.courseId);
      return (
        '<div class="card p-3 mb-3">' +
          '<div class="d-flex justify-content-between align-items-center mb-1">' +
            '<div class="fw-bold small">' + esc(rv.userName) + ' <span class="text-muted">· ' + esc(courseObj ? courseObj.title : "") + '</span></div>' +
            '<span class="fw-bold" style="color:#F59E0B;">★ ' + esc(rv.rating) + '.0</span>' +
          '</div>' +
          '<p class="small mb-2">' + esc(rv.text) + '</p>' +
          (rv.creatorReply
            ? '<div class="p-2 rounded-3 small" style="background:var(--surface-bg); border-left:3px solid var(--accent-secondary);"><strong>' + esc(t('studio.your_reply')) + ':</strong> ' + esc(rv.creatorReply) + '</div>'
            : '<form class="d-flex gap-2 mt-2 js-studio-reply-form" data-review-id="' + esc(rv.id) + '">' +
                '<input type="text" class="form-control form-control-sm" placeholder="' + esc(t('studio.reply_placeholder')) + '" required>' +
                '<button type="submit" class="btn btn-sm btn-primary rounded-pill px-3">' + esc(t('studio.reply_btn')) + '</button>' +
              '</form>'
          ) +
        '</div>'
      );
    }).join("");

    return (
      '<div>' +
        '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">' +
          '<div>' +
            '<h2 class="h4 fw-bold mb-1">📊 ' + esc(t("studio.title")) + ' — ' + esc(user.name) + '</h2>' +
            '<div class="small text-muted">' + esc(t('studio.payout_card')) + ': <strong>' + esc(user.paymentCard || "8600 4921 •••• 7814") + '</strong> · ' + esc(t('profile.honors_label')) + ': ' + esc(FindIt.i18n.tr(user.honors)) + '</div>' +
          '</div>' +
        '</div>' +

        
        '<div class="row g-3 mb-4">' +
          '<div class="col-12 col-md-4">' +
            '<div class="card p-3 h-100">' +
              '<div class="small text-muted mb-1">' + esc(t("studio.activeness")) + '</div>' +
              '<div class="h4 fw-bold mb-1" style="color:var(--accent-secondary);">94.8% ' + esc(t('studio.active_badge')) + '</div>' +
              '<div class="small text-muted">' + esc(t('studio.total_students')) + ': <strong>' + summary.totalSubscribers + '</strong> · ' + esc(t('studio.high_attendance')) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="col-12 col-md-4">' +
            '<div class="card p-3 h-100">' +
              '<div class="small text-muted mb-1">' + esc(t("studio.profit")) + '</div>' +
              '<div class="h4 fw-bold mb-1" style="color:var(--accent-secondary);">' + esc(formatUzs(summary.totalNet)) + '</div>' +
              '<div class="small text-muted">' + esc(t('studio.gross_revenue')) + ': ' + esc(formatUzs(summary.totalGross)) + ' (' + esc(t('studio.net_share')) + ')</div>' +
            '</div>' +
          '</div>' +
          '<div class="col-12 col-md-4">' +
            '<div class="card p-3 h-100">' +
              '<div class="small text-muted mb-1">' + esc(t("studio.reviews")) + '</div>' +
              '<div class="h4 fw-bold mb-1" style="color:#F59E0B;">★ 4.96 (' + reviews.length + ' ' + esc(t('studio.reviews_count')) + ')</div>' +
              '<div class="small text-muted">🎓 ' + esc(user.pastStudentsResult) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        
        '<div class="card p-4 mb-4">' +
          '<h3 class="h6 fw-bold mb-3">' + esc(t('studio.table_title')) + '</h3>' +
          '<div class="table-responsive">' +
            '<table class="table align-middle mb-0" style="color:var(--text-main);">' +
              '<thead>' +
                '<tr>' +
                  '<th>' + esc(t('studio.col_course')) + '</th>' +
                  '<th>' + esc(t('studio.col_activeness')) + '</th>' +
                  '<th>' + esc(t('studio.col_price')) + '</th>' +
                  '<th>' + esc(t('studio.col_profit')) + '</th>' +
                  '<th>' + esc(t('studio.col_rating')) + '</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' + courseRowsHtml + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +

        
        '<div>' +
          '<h3 class="h5 fw-bold mb-3">💬 ' + esc(t("studio.reviews")) + '</h3>' +
          reviewsHtml +
        '</div>' +
      '</div>'
    );
  }

  
  function renderSettingsView() {
    var user = FindIt.store.getUser();
    var esc = FindIt.store.escapeHtml;
    var t = FindIt.i18n.t;
    var notif = (user && user.notifications) || {};
    var vid = (user && user.videoDefaults) || {};
    var isDark = user && user.theme === "dark";

    return (
      '<div>' +
        '<h2 class="h4 fw-bold mb-4">⚙️ ' + esc(t("settings.title")) + '</h2>' +
        '<div class="row g-4">' +
          
          '<div class="col-12 col-lg-6">' +
            '<div class="card p-4 h-100">' +
              '<h3 class="h6 fw-bold mb-2">🌗 ' + esc(t("settings.theme")) + '</h3>' +
              '<p class="small text-muted mb-3">' + esc(t('settings.theme_desc')) + '</p>' +
              '<div class="d-flex gap-2">' +
                '<button type="button" class="btn ' + (!isDark ? "btn-primary" : "btn-outline-primary") + ' rounded-pill flex-grow-1 py-2 js-theme-switch" data-theme="light">' + esc(t('settings.light_btn')) + '</button>' +
                '<button type="button" class="btn ' + (isDark ? "btn-primary" : "btn-outline-primary") + ' rounded-pill flex-grow-1 py-2 js-theme-switch" data-theme="dark">' + esc(t('settings.dark_btn')) + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          
          '<div class="col-12 col-lg-6">' +
            '<div class="card p-4 h-100">' +
              '<h3 class="h6 fw-bold mb-2">👤 ' + esc(t("settings.account")) + '</h3>' +
              '<p class="small text-muted mb-3">' + esc(t('settings.current_role')) + ': <strong>' + esc(user.role === "teacher" ? "Teacher (Studio)" : "Student") + '</strong>. ' + esc(t('settings.role_desc')) + '</p>' +
              '<div class="d-flex flex-wrap gap-2">' +
                '<button type="button" class="btn ' + (user.role === "student" ? "btn-primary" : "btn-outline-primary") + ' rounded-pill px-3 js-quick-role-switch" data-role="student">' + esc(t('settings.student_mode')) + '</button>' +
                '<button type="button" class="btn ' + (user.role === "teacher" ? "btn-primary" : "btn-outline-primary") + ' rounded-pill px-3 js-quick-role-switch" data-role="teacher">' + esc(t('settings.teacher_mode')) + '</button>' +
                '<button type="button" class="btn btn-outline-primary rounded-pill px-3" id="settings-open-login-btn">' + esc(t('settings.open_login_btn')) + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          
          '<div class="col-12 col-lg-6">' +
            '<div class="card p-4 h-100">' +
              '<h3 class="h6 fw-bold mb-3">🔔 ' + esc(t("settings.notifications")) + '</h3>' +
              '<div class="form-check form-switch mb-2">' +
                '<input class="form-check-input js-setting-toggle" type="checkbox" id="notif-updates" data-setting="courseUpdates" ' + (notif.courseUpdates !== false ? "checked" : "") + '>' +
                '<label class="form-check-label small fw-semibold" for="notif-updates">' + esc(t('settings.notif_updates')) + '</label>' +
              '</div>' +
              '<div class="form-check form-switch mb-2">' +
                '<input class="form-check-input js-setting-toggle" type="checkbox" id="notif-reviews" data-setting="studentReviews" ' + (notif.studentReviews !== false ? "checked" : "") + '>' +
                '<label class="form-check-label small fw-semibold" for="notif-reviews">' + esc(t('settings.notif_reviews')) + '</label>' +
              '</div>' +
              '<div class="form-check form-switch">' +
                '<input class="form-check-input js-setting-toggle" type="checkbox" id="notif-reminders" data-setting="dailyReminders" ' + (notif.dailyReminders !== false ? "checked" : "") + '>' +
                '<label class="form-check-label small fw-semibold" for="notif-reminders">' + esc(t('settings.notif_reminders')) + '</label>' +
              '</div>' +
            '</div>' +
          '</div>' +

          
          '<div class="col-12 col-lg-6">' +
            '<div class="card p-4 h-100">' +
              '<h3 class="h6 fw-bold mb-3">🎬 ' + esc(t("settings.video")) + '</h3>' +
              '<div class="form-check form-switch mb-3">' +
                '<input class="form-check-input js-video-autoplay" type="checkbox" id="vid-autoplay" ' + (vid.autoplayPreview !== false ? "checked" : "") + '>' +
                '<label class="form-check-label small fw-semibold" for="vid-autoplay">' + esc(t('settings.vid_autoplay')) + '</label>' +
              '</div>' +
              '<div>' +
                '<label class="form-label small fw-bold" for="vid-quality">' + esc(t('settings.vid_quality')) + '</label>' +
                '<select id="vid-quality" class="form-select form-select-sm rounded-3">' +
                  ["1080p HD", "720p", "480p Data Saver"].map(function (q) {
                    return '<option value="' + esc(q) + '" ' + (vid.defaultQuality === q ? "selected" : "") + '>' + esc(q) + '</option>';
                  }).join("") +
                '</select>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  
  function renderCourseDetailView(slug) {
    var course = FindIt.store.getCourseBySlugOrId(slug);
    var esc = FindIt.store.escapeHtml;
    var formatUzs = FindIt.i18n.formatUzs;
    if (!course) {
      return '<div class="card p-4">' + FindIt.i18n.t('detail.not_found') + ' <a href="#/">' + FindIt.i18n.t('detail.back_main') + '</a></div>';
    }

    var enrolled = FindIt.store.getEnrollmentForCourse(course.id);
    var liked = FindIt.store.isCourseLiked(course.id);
    var reviews = FindIt.store.getReviews().filter(function (r) { return r.courseId === course.id; });

    return (
      '<div class="card p-4">' +
        '<div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-3 pb-3 border-bottom">' +
          '<div>' +
            '<span class="badge rounded-pill mb-2" style="background:var(--accent-pill-bg); color:var(--accent-pill-text);">' + esc(t('cat.' + course.category, course.category)) + ' · ' + esc(course.certificateTarget) + '</span>' +
            '<h2 class="h4 fw-bold mb-1">' + esc(FindIt.i18n.tr(course.title)) + '</h2>' +
            '<div class="small text-muted mb-1">' + esc(FindIt.i18n.t('courses.teacher_label')) + ': <strong>' + esc(course.creatorName) + '</strong> · 🏅 ' + esc(FindIt.i18n.tr(course.teacherHonors)) + '</div>' +
            '<div class="small fw-semibold" style="color:var(--accent-secondary);">🎓 ' + esc(FindIt.i18n.tr(course.pastStudentsResult)) + '</div>' +
          '</div>' +
          '<div class="d-flex align-items-center gap-2">' +
            '<button type="button" class="stepik-like-btn position-static js-like-course-btn ' + (liked ? "is-liked" : "") + '" data-course-id="' + esc(course.id) + '" aria-label="I like it">' +
              '<span class="stepik-like-btn__tooltip">I like it</span>' +
              '<svg width="17" height="17" viewBox="0 0 24 24" fill="' + (liked ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
            '</button>' +
            (enrolled
              ? '<a href="#/courses/' + esc(course.slug) + '" class="btn btn-primary rounded-pill px-4">' + esc(FindIt.i18n.t('detail.open_in_folder')) + '</a>'
              : '<button type="button" class="btn btn-primary rounded-pill px-4 js-open-checkout" data-course-id="' + esc(course.id) + '">' + esc(FindIt.i18n.t('card.apply_btn')) + ' · ' + esc(formatUzs(course.price)) + '</button>'
            ) +
          '</div>' +
        '</div>' +
        '<p class="mb-3">' + esc(FindIt.i18n.tr(course.shortDesc)) + '</p>' +
        '<div class="d-flex flex-wrap gap-3 align-items-center mb-4 small text-muted">' +
          '<span>' + esc(FindIt.i18n.t('detail.price_label')) + ' <strong style="color:var(--accent-secondary);">' + esc(formatUzs(course.price)) + '</strong></span>' +
          FindIt.ui.renderFiveStars(course.rating) +
          '<span>👥 ' + esc(course.subscribers) + ' ' + esc(FindIt.i18n.t('unit.students')) + '</span>' +
          '<span>⏱ ' + esc(course.durationHours) + ' ' + esc(FindIt.i18n.t('unit.hours_short')) + '</span>' +
        '</div>' +
        '<h3 class="h6 fw-bold mb-2">' + esc(FindIt.i18n.t('detail.reviews_title')) + ' (' + reviews.length + ')</h3>' +
        (reviews.map(function (r) {
          return '<div class="p-3 rounded-3 mb-2" style="background:var(--surface-bg);"><div class="fw-bold small">' + esc(r.userName) + ' · ★ ' + esc(r.rating) + '</div><div class="small">' + esc(r.text) + '</div></div>';
        }).join("") || '<div class="small text-muted">' + esc(FindIt.i18n.t('detail.no_reviews')) + '</div>') +
      '</div>'
    );
  }

  
  function renderAdminView() {
    return (
      '<div>' +
        '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">' +
          '<div>' +
            '<h2 class="h4 fw-bold mb-1">' + FindIt.i18n.t('admin.title') + '</h2>' +
            '<div class="small text-muted">' + FindIt.i18n.t('admin.subtitle') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card p-4 mb-4">' +
          '<label class="form-label small fw-bold" for="admin-key-input">🔑 Master Admin Key (X-Admin-Key)</label>' +
          '<div class="input-group mb-2">' +
            '<input type="password" id="admin-key-input" class="form-control" placeholder="Paste your fi_adm_... key">' +
            '<button type="button" class="btn btn-primary px-4" id="admin-load-btn">' + FindIt.i18n.t('admin.load_btn') + '</button>' +
          '</div>' +
          '<div class="small text-muted">' + FindIt.i18n.t('admin.hint') + '</div>' +
        '</div>' +
        '<div id="admin-overview-container"></div>' +
      '</div>'
    );
  }

  FindIt.views = {
    renderMainMenuView: renderMainMenuView,
    renderAdminView: renderAdminView,
    renderCoursesExplorerView: renderCoursesExplorerView,
    renderLikedCoursesView: renderLikedCoursesView,
    renderProfileView: renderProfileView,
    renderStudioView: renderStudioView,
    renderSettingsView: renderSettingsView,
    renderCourseDetailView: renderCourseDetailView
  };
})(window);
