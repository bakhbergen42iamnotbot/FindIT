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

  function renderTablerIcon(name) {
    var icons = {
      award:
        '<circle cx="12" cy="8" r="5"/>' +
        '<path d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9"/>' +
        '<path d="m12 5 1 2 2 .3-1.5 1.5.4 2.2-1.9-1-1.9 1 .4-2.2L8 7.3l2-.3z"/>',
      bell:
        '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/>' +
        '<path d="M10 21h4"/>',
      chart:
        '<path d="M4 19V5m0 14h17"/>' +
        '<path d="M8 15v-4m5 4V7m5 8V9"/>',
      chalkboard:
        '<path d="M8 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11"/>' +
        '<path d="M11 17a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z"/>',
      close:
        '<path d="m18 6-12 12M6 6l12 12"/>',
      "file-check":
        '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
        '<path d="M14 2v6h6m-12 6 2 2 4-4"/>',
      file:
        '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
        '<path d="M14 2v6h6M8 13h8m-8 4h8"/>',
      flame:
        '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-2-1-3-3-3-5-3 3-5 6-5 9a8 8 0 0 0 8 7z"/>' +
        '<path d="M12 22a4 4 0 0 0 4-4c0-2-2-3-3-5-1 2-2 3-2 4-1-1-2-2-2-3-1 2-1 3-1 4a4 4 0 0 0 4 4z"/>',
      folder:
        '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
      "folder-open":
        '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2"/>' +
        '<path d="M3 12a2 2 0 0 1 2-2h16l-2 8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
      heart:
        '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>',
      message:
        '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
      "sun-moon":
        '<circle cx="12" cy="12" r="4"/>' +
        '<path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4"/>' +
        '<path d="M17 3a7 7 0 0 0 4 12.8A8 8 0 0 1 17 3z"/>',
      school:
        '<path d="m22 9-10-4L2 9l10 4 10-4v6"/>' +
        '<path d="M6 10.6V16a6 3 0 0 0 12 0v-5.4"/>',
      "shield-check":
        '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/>' +
        '<path d="m9 12 2 2 4-4"/>',
      trophy:
        '<path d="M8 21h8m-4-4v4m-5-18h10v5a5 5 0 0 1-10 0z"/>' +
        '<path d="M7 5H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4"/>',
      users:
        '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>' +
        '<circle cx="10" cy="7" r="4"/>' +
        '<path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
      video:
        '<rect x="3" y="5" width="13" height="14" rx="1"/>' +
        '<path d="m16 10 5-3v10l-5-3z"/>',
      "user-circle":
        '<path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0"/>' +
        '<path d="M9 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0"/>' +
        '<path d="M6.168 18.849A4 4 0 0 1 10 16h4a4 4 0 0 1 3.834 2.855"/>',
      settings:
        '<path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 0 0 2.572-1.065"/>' +
        '<circle cx="12" cy="12" r="3"/>',
      login:
        '<path d="M15 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2"/>' +
        '<path d="M21 12H8m3-3-3 3 3 3"/>'
    };
    if (!Object.prototype.hasOwnProperty.call(icons, name)) {
      throw new Error("Unknown Tabler icon: " + name);
    }
    return '<svg class="findit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">' +
      icons[name] +
      '</svg>';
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
    var pendingReview = course.status === "draft";

    return (
      '<div class="course-item-col">' +
        '<article class="stepik-course-card" data-course-id="' + esc(course.id) + '" data-course-slug="' + esc(course.slug) + '" aria-expanded="false">' +
          '<div class="stepik-card__media" role="img" aria-label="' + esc(t("card.video_unavailable")) + '">' +
            '<svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">' +
              '<rect x="8" y="13" width="25" height="26" rx="4" stroke="currentColor" stroke-width="2.2"/>' +
              '<path d="m33 21 11-6v22l-11-6" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>' +
              '<path d="m11 9 32 34" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>' +
            '</svg>' +
          '</div>' +
          '<button type="button" class="stepik-like-btn js-like-course-btn ' + (liked ? "is-liked" : "") + '" data-course-id="' + esc(course.id) + '" aria-label="' + esc(t("card.i_like_it")) + '" aria-pressed="' + (liked ? "true" : "false") + '">' +
            '<svg width="17" height="17" viewBox="0 0 24 24" fill="' + (liked ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
          '</button>' +
          '<div class="stepik-card__content">' +
            '<div class="stepik-card__top">' +
              '<div class="stepik-card__info">' +
                '<h3 class="stepik-card__title"><button type="button" class="stepik-card__title-toggle js-course-expand" aria-expanded="false" aria-controls="course-details-' + esc(course.id) + '">' + esc(FindIt.i18n.tr(course.title)) + '</button></h3>' +
                '<div class="stepik-card__author">' + esc(course.creatorName) + (pendingReview ? ' · <span class="text-warning">Pending review</span>' : '') + '</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="stepik-card__more-info js-course-expand" aria-expanded="false" aria-controls="course-details-' + esc(course.id) + '">' + esc(t("card.more_info")) + '<i class="bi bi-chevron-down stepik-card__more-info-icon" aria-hidden="true"></i></button>' +
              '<div class="stepik-card__details" id="course-details-' + esc(course.id) + '" aria-hidden="true">' +
                '<div class="stepik-card__details-inner">' +
                  (course.teacherHonors ? '<div class="stepik-card__honors">' + renderTablerIcon("award") + ' ' + esc(FindIt.i18n.tr(course.teacherHonors)) + '</div>' : '') +
                  '<div class="stepik-card__meta-stats">' +
                    '<span class="stepik-card__meta-item">' + esc(course.subscribers) + ' students</span>' +
                    '<span class="stepik-card__meta-item">' + esc(course.durationHours) + ' ' + esc(t("unit.hours_short")) + '</span>' +
                    '<span class="stepik-card__meta-item">' + esc(course.reviewCount) + ' reviews</span>' +
                  '</div>' +
                  (course.pastStudentsResult ? '<div class="stepik-card__student-result">' + renderTablerIcon("school") + ' ' + esc(FindIt.i18n.tr(course.pastStudentsResult)) + '</div>' : '') +
                '</div>' +
            '</div>' +
            '<div class="stepik-card__bottom">' +
              '<div class="stepik-card__price-wrap">' +
                '<span class="stepik-card__price">' + esc(formatUzs(course.price)) + '</span>' +
                renderFiveStars(course.rating) +
              '</div>' +
              (enrolled
                ? '<a href="#/courses/' + esc(course.slug) + '" class="btn btn-sm btn-primary rounded-pill px-3">' + esc(t("card.continue_btn")) + '</a>'
                : pendingReview
                  ? '<span class="small text-muted">Not listed yet</span>'
                  : '<button type="button" class="btn btn-sm stepik-card__buy js-open-checkout" data-course-id="' + esc(course.id) + '"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg><span>' + esc(t("card.apply_btn")) + '</span></button>'
              ) +
            '</div>' +
          '</div>' +
        '</article>' +
      '</div>'
    );
  }

  
  function renderSkeletonGrid(count, columns) {
    var n = count || 4;
    var cards = "";
    for (var i = 0; i < n; i++) {
      cards +=
        '<article class="stepik-skeleton-card" aria-hidden="true">' +
          '<div class="stepik-skeleton-media"></div>' +
          '<div class="stepik-skeleton-content">' +
            '<div class="skel-bar mb-2" style="width: 82%; height: 18px;"></div>' +
            '<div class="skel-bar mb-3" style="width: 48%; height: 12px;"></div>' +
            '<div class="skel-bar mb-2" style="width: 38%; height: 12px;"></div>' +
            '<div class="stepik-skeleton-footer">' +
              '<div class="skel-bar" style="width: 34%; height: 18px;"></div>' +
              '<div class="skel-bar" style="width: 42%; height: 36px; border-radius: 10px;"></div>' +
            '</div>' +
          '</div>' +
        '</article>';
    }
    return '<div class="stepik-skeleton-grid' + (columns === 2 ? ' stepik-skeleton-grid--two' : '') + '">' + cards + '</div>';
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

  function renderProfilePageSkeleton() {
    return (
      '<div class="profile-page-skeleton" data-testid="skeleton-profile-page" aria-hidden="true">' +
        '<div class="profile-skeleton-header">' +
          '<div class="skeleton-avatar"></div>' +
          '<div class="profile-skeleton-identity">' +
            '<div class="skel-bar mb-2" style="width: 52%; height: 22px;"></div>' +
            '<div class="skel-bar" style="width: 78%; height: 14px;"></div>' +
          '</div>' +
          '<div class="profile-skeleton-stats"><div></div><div></div></div>' +
        '</div>' +
        '<div class="profile-skeleton-banner"></div>' +
        '<div class="profile-skeleton-heatmap"></div>' +
        '<div class="skel-bar mb-3" style="width: 210px; height: 20px;"></div>' +
        renderSkeletonGrid(3, 3) +
      '</div>'
    );
  }

  function renderCoursesSkeleton() {
    return (
      '<div class="courses-page-skeleton" data-testid="skeleton-courses-page" aria-hidden="true">' +
        '<div class="courses-skeleton-heading">' +
          '<div><div class="skel-bar mb-2" style="width: 210px; height: 24px;"></div>' +
          '<div class="skel-bar" style="width: 280px; height: 14px;"></div></div>' +
          '<div class="skel-bar" style="width: 120px; height: 36px; border-radius: 999px;"></div>' +
        '</div>' +
        '<div class="courses-skeleton-layout">' +
          '<div class="courses-skeleton-nav">' +
            '<div class="skel-bar mb-3" style="width: 46%; height: 16px;"></div>' +
            '<div class="courses-skeleton-nav-item"></div>' +
            '<div class="courses-skeleton-nav-item"></div>' +
            '<div class="courses-skeleton-nav-item"></div>' +
          '</div>' +
          '<div class="courses-skeleton-detail">' +
            '<div class="skel-bar mb-3" style="width: 28%; height: 24px; border-radius: 999px;"></div>' +
            '<div class="skel-bar mb-2" style="width: 68%; height: 22px;"></div>' +
            '<div class="skel-bar mb-4" style="width: 44%; height: 14px;"></div>' +
            '<div class="courses-skeleton-lesson"></div>' +
            '<div class="courses-skeleton-lesson"></div>' +
            '<div class="courses-skeleton-lesson"></div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderMainMenuSkeleton() {
    return (
      '<div class="main-menu-with-static-profile" data-testid="skeleton-main-menu">' +
        '<div class="findit-main-topnav"><div class="profile-skeleton-toggle"></div></div>' +
        '<section class="findit-hero skeleton-home-hero">' +
          '<div class="skel-bar mb-2" style="width: 30%; height: 12px;"></div>' +
          '<div class="skel-bar mb-2" style="width: 64%; height: 24px;"></div>' +
          '<div class="skel-bar" style="width: 76%; height: 14px;"></div>' +
          '<div class="skeleton-hero-stats"><span></span><span></span><span></span></div>' +
        '</section>' +
        '<div class="skeleton-search-row"><span></span></div>' +
        '<div class="skeleton-filter-row"><span></span><span></span><span></span><span></span><span></span><span></span></div>' +
        '<div class="skeleton-featured-promo"></div>' +
        '<div class="skeleton-results-heading"><span></span><span></span></div>' +
        renderSkeletonGrid(6, 3) +
      '</div>'
    );
  }

  function renderStepikYearlyHeatmap() {
    var user = FindIt.store.getUser();
    var esc = FindIt.store.escapeHtml;
    var t = FindIt.i18n.t;
    var rawArr = user && Array.isArray(user.yearlyActivityHours) ? user.yearlyActivityHours : [];

    var hoursArr = rawArr.slice(-546);
    while (hoursArr.length < 546) {
      hoursArr.unshift(0);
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
              esc(t('profile.current_streak')) + ': <strong>' + renderTablerIcon("flame") + ' ' + currentStreak + ' ' + esc(t('unit.days')) + '</strong> · ' +
              esc(t('profile.longest_streak')) + ': <strong>' + renderTablerIcon("trophy") + ' ' + longestStreak + ' ' + esc(t('unit.days')) + '</strong>' +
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
    var rawArr = user && Array.isArray(user.yearlyActivityHours) ? user.yearlyActivityHours.slice(-546) : [];
    while (rawArr.length < 546) rawArr.unshift(0);

    var startOffset = 546 - 112;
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
            '<span class="small fw-bold text-truncate" style="max-width: 175px;">' + renderTablerIcon("folder") + ' ' + esc(c.title) + '</span>' +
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
              renderTablerIcon(user.role === "teacher" ? "chalkboard" : "school") + ' ' +
              esc(user.role === "teacher" ? "Teacher" : "Student") +
            '</span>' +
          '</div>' +

          
          '<div class="text-center p-3 mb-3 rounded-3" style="background:var(--surface-bg); border:1px solid var(--border-color);">' +
            '<div class="avatar-circle mx-auto mb-2">' + renderTablerIcon("user-circle") + '</div>' +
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
                '<div class="text-muted" style="font-size:0.66rem;">' + renderTablerIcon("heart") + ' Liked</div>' +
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
    var t = FindIt.i18n.t;
    var user = FindIt.store.getUser();
    var enrollments = FindIt.store.getEnrollments();
    var likedIds = FindIt.store.getLikedIds();

    var folderEl = document.getElementById("sidebar-courses-folder");
    var countEl = document.getElementById("applied-courses-count");
    var likedCountEl = document.getElementById("liked-courses-count");
    var studioItem = document.getElementById("sidebar-studio-item");
    var adminItem = document.getElementById("sidebar-admin-item");

    if (countEl) countEl.textContent = String(enrollments.length);
    if (likedCountEl) likedCountEl.textContent = String(likedIds.length);

    
    if (studioItem) {
      if (user && user.role === "teacher") {
        studioItem.classList.remove("d-none");
      } else {
        studioItem.classList.add("d-none");
      }
    }
    if (adminItem) adminItem.classList.toggle("d-none", !user || user.role !== "admin");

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
        '<div class="small text-muted mt-1">' + renderTablerIcon("school") + ' ' + esc(FindIt.i18n.tr(course.pastStudentsResult)) + '</div>' +
      '</div>' +
      '<div class="card p-3 mb-3">' +
        '<div class="d-flex justify-content-between align-items-center mb-2">' +
          '<span class="small text-muted">' + esc(FindIt.i18n.t('checkout.course_price')) + '</span>' +
          '<span class="fw-bold">' + esc(formatUzs(course.price)) + '</span>' +
        '</div>' +
        '<div class="d-flex justify-content-between align-items-center pt-2 border-top">' +
          '<span class="fw-bold">' + esc(FindIt.i18n.t('checkout.total_pay')) + '</span>' +
          '<span class="h6 fw-bold mb-0" id="checkout-total-amount" style="color:var(--accent-secondary);">' + esc(formatUzs(course.price)) + '</span>' +
        '</div>' +
      '</div>' +
      '<form id="checkout-payment-form" data-course-id="' + esc(course.id) + '">' +
        (Number(course.subscriptionPrice) > 0
          ? '<div class="mb-3"><label class="form-label small fw-bold">Access type</label><div class="d-flex flex-column gap-2">' +
              '<label class="card p-2 d-flex flex-row align-items-center gap-2"><input type="radio" name="paymentType" value="purchase" data-price="' + esc(course.price) + '" checked class="form-check-input m-0"><span class="small">Lifetime · ' + esc(formatUzs(course.price)) + '</span></label>' +
              '<label class="card p-2 d-flex flex-row align-items-center gap-2"><input type="radio" name="paymentType" value="subscription" data-price="' + esc(course.subscriptionPrice) + '" class="form-check-input m-0"><span class="small">One-month subscription · ' + esc(formatUzs(course.subscriptionPrice)) + '</span></label>' +
            '</div></div>'
          : "") +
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
        '<p class="small text-muted">Access is granted only after an administrator verifies the provider transaction.</p>' +
        '<button type="submit" class="btn btn-primary w-100 rounded-pill py-2">Request payment</button>' +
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
    renderTablerIcon: renderTablerIcon,
    renderCourseThumbSvg: renderCourseThumbSvg,
    renderFiveStars: renderFiveStars,
    renderStepikCourseCard: renderStepikCourseCard,
    renderSkeletonGrid: renderSkeletonGrid,
    renderProfileSidebarSkeleton: renderProfileSidebarSkeleton,
    renderProfilePageSkeleton: renderProfilePageSkeleton,
    renderCoursesSkeleton: renderCoursesSkeleton,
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
  var renderTablerIcon = FindIt.ui.renderTablerIcon;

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
      : '<div class="course-grid-empty card p-4 text-center text-muted">' + esc(t('search.no_results')) + '</div>';

    return (
      '<div class="main-menu-with-static-profile">' +
        '<div class="findit-main-topnav">' +
          '<div class="findit-profile-menu">' +
            '<button type="button" class="findit-profile-icon js-profile-menu-toggle" aria-haspopup="true" aria-expanded="false" aria-label="' + esc(t('nav.profile')) + '" title="' + esc(user.name || '') + '">' + renderTablerIcon("user-circle") + '</button>' +
            '<div class="findit-profile-dropdown" id="findit-profile-dropdown">' +
              '<div class="findit-profile-dropdown__header">' +
                '<strong>' + esc(user.name || '') + '</strong>' +
                '<span>' + renderTablerIcon(user.role === 'teacher' ? 'chalkboard' : 'school') + ' ' + esc(user.role === 'teacher' ? 'Teacher' : 'Student') + '</span>' +
              '</div>' +
              '<a href="#/profile" class="findit-profile-dropdown__item">' + renderTablerIcon("user-circle") + ' ' + esc(t('nav.profile')) + '</a>' +
              '<a href="#/settings" class="findit-profile-dropdown__item">' + renderTablerIcon("settings") + ' ' + esc(t('nav.settings')) + '</a>' +
              '<button type="button" class="findit-profile-dropdown__item js-open-login-gate">' + renderTablerIcon("login") + ' ' + esc(t('nav.switch_user')) + '</button>' +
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
                ? '<button type="button" class="btn btn-sm text-muted border-0 px-3" id="clear-search-btn" title="Clear" aria-label="Clear search">' + renderTablerIcon("close") + '</button>'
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

          
          '<div class="course-card-grid" id="courses-grid">' +
            cardsHtml +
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
          '<h2 class="h5 fw-bold mb-2">' + renderTablerIcon("folder") + ' ' + esc(FindIt.i18n.t('courses.empty_title')) + '</h2>' +
          '<p class="text-muted small mb-3">' + esc(FindIt.i18n.t('courses.empty_sub')) + '</p>' +
          '<div><a href="#/" class="btn btn-primary rounded-pill px-4">' + esc(FindIt.i18n.t('courses.browse_btn')) + '</a></div>' +
        '</div>'
      );
    }

    var activeCourse = null;
    if (selectedSlug) {
      activeCourse = FindIt.store.getCourseBySlugOrId(selectedSlug);
    }

    var folderTabsHtml = enrollments.map(function (enr, idx) {
      var c = FindIt.store.getCourseBySlugOrId(enr.courseId);
      if (!c) return "";
      var prog = FindIt.store.getCourseProgress(c.id);
      var isSelected = activeCourse && activeCourse.id === c.id;
      return (
        '<a href="#/courses/' + esc(c.slug) + '" class="card p-3 mb-2 text-decoration-none d-block" style="border: 2px solid ' + (isSelected ? "var(--accent-secondary)" : "var(--border-color)") + '; background:' + (isSelected ? "var(--card-elevated)" : "var(--card-bg)") + ';">' +
          '<div class="d-flex justify-content-between align-items-center mb-1">' +
            '<span class="fw-bold small" style="color:var(--text-main);">' + renderTablerIcon("folder") + ' ' + (idx + 1) + '. ' + esc(c.title) + '</span>' +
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
                '<div class="fw-bold small">' + renderTablerIcon(isDone ? "file-check" : "file") + ' ' + esc(FindIt.i18n.tr(les.title)) + '</div>' +
                '<div class="text-muted" style="font-size:0.75rem;">' + esc((les.type || "video").toUpperCase()) + ' · ' + esc(les.durationMin || 25) + ' ' + esc(FindIt.i18n.t('unit.minutes')) + ' — ' + esc(FindIt.i18n.tr(les.content || "")) + '</div>' +
              '</div>' +
              '<button type="button" class="btn btn-sm ' + (isDone ? "btn-primary" : "btn-outline-primary") + ' rounded-pill px-3 js-toggle-lesson" data-course-id="' + esc(activeCourse.id) + '" data-lesson-id="' + esc(les.id) + '" data-completed="' + String(isDone) + '">' +
                (isDone ? FindIt.i18n.t('courses.lesson_done') : FindIt.i18n.t('courses.lesson_mark')) +
              '</button>' +
            '</div>'
          );
        }).join("");

        return (
          '<div class="mb-3">' +
            '<h4 class="h6 fw-bold mb-2">' + renderTablerIcon("folder-open") + ' ' + esc(FindIt.i18n.tr(sec.title)) + '</h4>' +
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
      : '<div class="course-grid-empty card p-5 text-center"><h3 class="h6 fw-bold mb-2">' + esc(FindIt.i18n.t('liked.empty_title')) + '</h3><p class="small text-muted mb-3">' + esc(FindIt.i18n.t('liked.empty_sub')) + '</p><div><a href="#/" class="btn btn-primary rounded-pill px-4">' + esc(FindIt.i18n.t('courses.browse_btn')) + '</a></div></div>';

    return (
      '<div>' +
        '<div class="d-flex justify-content-between align-items-center mb-3">' +
          '<div>' +
            '<h2 class="h4 fw-bold mb-1">' + renderTablerIcon("heart") + ' ' + esc(FindIt.i18n.t('liked.title')) + '</h2>' +
            '<div class="small text-muted">' + esc(FindIt.i18n.t('liked.subtitle_prefix')) + courses.length + esc(FindIt.i18n.t('liked.subtitle_suffix')) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="course-card-grid">' + cardsHtml + '</div>' +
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
              '<span class="badge rounded-pill" style="background:var(--accent-pill-bg); color:var(--accent-pill-text);">' + renderTablerIcon("trophy") + ' VERIFIED CERTIFICATE</span>' +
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
              '<div class="avatar-circle">' + renderTablerIcon("user-circle") + '</div>' +
              '<div>' +
                '<div class="d-flex align-items-center gap-2">' +
                  '<h2 class="h4 fw-bold mb-0">' + esc(user.name) + '</h2>' +
                  '<span class="badge rounded-pill" style="background:var(--accent-pill-bg); color:var(--accent-pill-text);">' +
                    esc(user.role === "teacher" ? "Teacher" : "Student") +
                  '</span>' +
                '</div>' +
                '<div class="small text-muted">' + esc(user.email) + ' · ' + esc(t('profile.major_label')) + ': <strong>' + esc(user.role === "teacher" ? user.subjectCert : user.major) + '</strong></div>' +
                (user.role === "teacher"
                  ? '<div class="small text-muted mt-1">' + renderTablerIcon("award") + ' ' + esc(t('profile.honors_label')) + ': ' + esc(FindIt.i18n.tr(user.honors)) + '</div>'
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

        '<button type="button" class="progress-share-banner js-progress-share-open" aria-haspopup="dialog" aria-controls="progress-share-dialog">' +
          '<span class="progress-share-banner__mark" aria-hidden="true">' +
            '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
              '<path d="M12 20V10"/><path d="m18 14 2-2-2-2"/><path d="M20 12h-5"/>' +
              '<path d="M6 19a4 4 0 0 1-.6-7.95A6 6 0 0 1 17 9.5"/>' +
            '</svg>' +
          '</span>' +
          '<span class="progress-share-banner__copy">' +
            '<strong>' + esc(t("progress.share_banner")) + '</strong>' +
            '<span>' + esc(t("progress.share_banner_subtitle")) + '</span>' +
          '</span>' +
          '<span class="progress-share-banner__arrow" aria-hidden="true">↗</span>' +
        '</button>' +

        
        FindIt.ui.renderStepikYearlyHeatmap() +

        
        '<div class="mb-4">' +
          '<h3 class="h5 fw-bold mb-3">' + renderTablerIcon("school") + ' ' + esc(t("profile.earned_certs")) + '</h3>' +
          '<div class="row g-3">' +
            certsHtml +
          '</div>' +
        '</div>' +

        '<dialog class="progress-share-dialog" id="progress-share-dialog" aria-labelledby="progress-share-title">' +
          '<div class="progress-share-dialog__surface">' +
            '<header class="progress-share-dialog__header">' +
              '<div>' +
                '<div class="progress-share-dialog__eyebrow">' + esc(t("progress.dialog_eyebrow")) + '</div>' +
                '<h2 class="progress-share-dialog__title" id="progress-share-title">' + esc(t("progress.dialog_title")) + '</h2>' +
                '<p class="progress-share-dialog__subtitle">' + esc(t("progress.dialog_subtitle")) + '</p>' +
              '</div>' +
              '<button type="button" class="progress-share-dialog__close" data-progress-close aria-label="' + esc(t("progress.close")) + '">×</button>' +
            '</header>' +
            '<section class="progress-share-options" id="progress-share-options">' +
              '<div class="progress-share-period-grid">' +
                '<button type="button" class="progress-share-period" data-progress-period="day"><span>' + esc(t("progress.period_day")) + '</span><span aria-hidden="true">01</span></button>' +
                '<button type="button" class="progress-share-period" data-progress-period="week"><span>' + esc(t("progress.period_week")) + '</span><span aria-hidden="true">07</span></button>' +
                '<button type="button" class="progress-share-period" data-progress-period="month"><span>' + esc(t("progress.period_month")) + '</span><span aria-hidden="true">30</span></button>' +
                '<button type="button" class="progress-share-period" data-progress-period="year"><span>' + esc(t("progress.period_year")) + '</span><span aria-hidden="true">365</span></button>' +
              '</div>' +
              '<p class="progress-share-utc-note">' + esc(t("progress.utc_note")) + '</p>' +
            '</section>' +
            '<section class="progress-share-result" id="progress-share-result" aria-live="polite" hidden></section>' +
          '</div>' +
        '</dialog>' +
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
      return c.creatorId === user.id;
    });

    var summary = FindIt.fees.calculateStudioSummary(teacherCourses);
    var reviews = FindIt.store.getReviews();

    var courseRowsHtml = teacherCourses.map(function (c) {
      var econ = FindIt.fees.calculateCourseEconomics(c.price, c.subscribers);
      return (
        '<tr>' +
          '<td>' +
            '<div class="fw-bold">' + esc(c.title) + '</div>' +
            '<div class="small text-muted">' + renderTablerIcon("school") + ' ' + esc(c.pastStudentsResult) + '</div>' +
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
            '<h2 class="h4 fw-bold mb-1">' + renderTablerIcon("chart") + ' ' + esc(t("studio.title")) + ' — ' + esc(user.name) + '</h2>' +
            '<div class="small text-muted">' + esc(t('profile.honors_label')) + ': ' + esc(FindIt.i18n.tr(user.honors)) + ' · Payments are recorded after verified settlement.</div>' +
          '</div>' +
        '</div>' +

        '<div class="card p-4 mb-4">' +
          '<h3 class="h6 fw-bold mb-3">Create a course</h3>' +
          '<div id="studio-course-feedback" class="alert alert-danger d-none" role="alert"></div>' +
          '<form class="js-course-create-form">' +
            '<div class="row g-3">' +
              '<div class="col-md-6"><label class="form-label small fw-bold">Course title</label><input class="form-control" name="title" minlength="4" maxlength="120" required></div>' +
              '<div class="col-md-6"><label class="form-label small fw-bold">Category</label><input class="form-control" name="category" maxlength="60" required></div>' +
              '<div class="col-12"><label class="form-label small fw-bold">Description</label><textarea class="form-control" name="shortDesc" minlength="20" maxlength="500" required></textarea></div>' +
              '<div class="col-md-6"><label class="form-label small fw-bold">Section title</label><input class="form-control" name="sectionTitle" value="Course content" required></div>' +
              '<div class="col-md-6"><label class="form-label small fw-bold">Lessons (one title per line)</label><textarea class="form-control" name="lessons" rows="4" required></textarea></div>' +
              '<div class="col-md-6"><label class="form-label small fw-bold">One-time price (UZS)</label><input class="form-control" type="number" name="price" min="50000" max="20000000" step="1000" required></div>' +
              '<div class="col-md-6"><label class="form-label small fw-bold">Optional monthly subscription (UZS)</label><input class="form-control" type="number" name="subscriptionPrice" min="0" max="20000000" step="1000" value="0"></div>' +
              '<div class="col-12"><button class="btn btn-primary rounded-pill px-4" type="submit">Save draft for review</button></div>' +
            '</div>' +
          '</form>' +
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
              '<div class="small text-muted">' + renderTablerIcon("school") + ' ' + esc(user.pastStudentsResult) + '</div>' +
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
          '<h3 class="h5 fw-bold mb-3">' + renderTablerIcon("message") + ' ' + esc(t("studio.reviews")) + '</h3>' +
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
        '<h2 class="h4 fw-bold mb-4">' + renderTablerIcon("settings") + ' ' + esc(t("settings.title")) + '</h2>' +
        '<div class="row g-4">' +
          
          '<div class="col-12 col-lg-6">' +
            '<div class="card p-4 h-100">' +
              '<h3 class="h6 fw-bold mb-2">' + renderTablerIcon("sun-moon") + ' ' + esc(t("settings.theme")) + '</h3>' +
              '<p class="small text-muted mb-3">' + esc(t('settings.theme_desc')) + '</p>' +
              '<div class="d-flex gap-2">' +
                '<button type="button" class="btn ' + (!isDark ? "btn-primary" : "btn-outline-primary") + ' rounded-pill flex-grow-1 py-2 js-theme-switch" data-theme="light">' + renderTablerIcon("sun-moon") + ' ' + esc(t('settings.light_btn')) + '</button>' +
                '<button type="button" class="btn ' + (isDark ? "btn-primary" : "btn-outline-primary") + ' rounded-pill flex-grow-1 py-2 js-theme-switch" data-theme="dark">' + renderTablerIcon("sun-moon") + ' ' + esc(t('settings.dark_btn')) + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          
          '<div class="col-12 col-lg-6">' +
            '<div class="card p-4 h-100">' +
              '<h3 class="h6 fw-bold mb-2">' + renderTablerIcon("user-circle") + ' ' + esc(t("settings.account")) + '</h3>' +
              '<p class="small text-muted mb-3">' + esc(t('settings.current_role')) + ': <strong>' + esc(user.role === "teacher" ? "Teacher (Studio)" : "Student") + '</strong>. ' + esc(t('settings.role_desc')) + '</p>' +
              '<div class="d-flex flex-wrap gap-2">' +
                '<button type="button" class="btn ' + (user.role === "student" ? "btn-primary" : "btn-outline-primary") + ' rounded-pill px-3 js-quick-role-switch" data-role="student">' + renderTablerIcon("school") + ' ' + esc(t('settings.student_mode')) + '</button>' +
                '<button type="button" class="btn ' + (user.role === "teacher" ? "btn-primary" : "btn-outline-primary") + ' rounded-pill px-3 js-quick-role-switch" data-role="teacher">' + renderTablerIcon("chalkboard") + ' ' + esc(t('settings.teacher_mode')) + '</button>' +
                '<button type="button" class="btn btn-outline-primary rounded-pill px-3" id="settings-open-login-btn">' + esc(t('settings.open_login_btn')) + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          
          '<div class="col-12 col-lg-6">' +
            '<div class="card p-4 h-100">' +
              '<h3 class="h6 fw-bold mb-3">' + renderTablerIcon("bell") + ' ' + esc(t("settings.notifications")) + '</h3>' +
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
              '<h3 class="h6 fw-bold mb-3">' + renderTablerIcon("video") + ' ' + esc(t("settings.video")) + '</h3>' +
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
    var t = FindIt.i18n.t;
    var formatUzs = FindIt.i18n.formatUzs;
    if (!course) {
      return '<div class="card p-4">' + FindIt.i18n.t('detail.not_found') + ' <a href="#/">' + FindIt.i18n.t('detail.back_main') + '</a></div>';
    }

    var enrolled = FindIt.store.getEnrollmentForCourse(course.id);
    var pendingReview = course.status === "draft";
    var liked = FindIt.store.isCourseLiked(course.id);
    var reviews = FindIt.store.getReviews().filter(function (r) { return r.courseId === course.id; });

    return (
      '<div class="card p-4">' +
        '<div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-3 pb-3 border-bottom">' +
          '<div>' +
            '<span class="badge rounded-pill mb-2" style="background:var(--accent-pill-bg); color:var(--accent-pill-text);">' + esc(t('cat.' + course.category, course.category)) + ' · ' + esc(course.certificateTarget) + '</span>' +
            '<h2 class="h4 fw-bold mb-1">' + esc(FindIt.i18n.tr(course.title)) + '</h2>' +
            '<div class="small text-muted mb-1">' + esc(FindIt.i18n.t('courses.teacher_label')) + ': <strong>' + esc(course.creatorName) + '</strong> · ' + renderTablerIcon("award") + ' ' + esc(FindIt.i18n.tr(course.teacherHonors)) + '</div>' +
            '<div class="small fw-semibold" style="color:var(--accent-secondary);">' + renderTablerIcon("school") + ' ' + esc(FindIt.i18n.tr(course.pastStudentsResult)) + '</div>' +
          '</div>' +
          '<div class="d-flex align-items-center gap-2">' +
            '<button type="button" class="stepik-like-btn position-static js-like-course-btn ' + (liked ? "is-liked" : "") + '" data-course-id="' + esc(course.id) + '" aria-label="I like it">' +
              '<span class="stepik-like-btn__tooltip">I like it</span>' +
              '<svg width="17" height="17" viewBox="0 0 24 24" fill="' + (liked ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
            '</button>' +
            (enrolled
              ? '<a href="#/courses/' + esc(course.slug) + '" class="btn btn-primary rounded-pill px-4">' + esc(FindIt.i18n.t('detail.open_in_folder')) + '</a>'
              : pendingReview
                ? '<span class="text-muted small">Pending admin review</span>'
                : '<button type="button" class="btn btn-primary rounded-pill px-4 js-open-checkout" data-course-id="' + esc(course.id) + '">' + esc(FindIt.i18n.t('card.apply_btn')) + ' · ' + esc(formatUzs(course.price)) + '</button>'
            ) +
          '</div>' +
        '</div>' +
        '<p class="mb-3">' + esc(FindIt.i18n.tr(course.shortDesc)) + '</p>' +
        '<div class="d-flex flex-wrap gap-3 align-items-center mb-4 small text-muted">' +
          '<span>' + esc(FindIt.i18n.t('detail.price_label')) + ' <strong style="color:var(--accent-secondary);">' + esc(formatUzs(course.price)) + '</strong></span>' +
          FindIt.ui.renderFiveStars(course.rating) +
          '<span>' + renderTablerIcon("users") + ' ' + esc(course.subscribers) + ' ' + esc(FindIt.i18n.t('unit.students')) + '</span>' +
          '<span>' + renderTablerIcon("chart") + ' ' + esc(course.durationHours) + ' ' + esc(FindIt.i18n.t('unit.hours_short')) + '</span>' +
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
            '<h2 class="h4 fw-bold mb-1">' + renderTablerIcon("shield-check") + ' ' + FindIt.i18n.t('admin.title') + '</h2>' +
            '<div class="small text-muted">' + FindIt.i18n.t('admin.subtitle') + '</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-primary rounded-pill px-4 mb-4" id="admin-load-btn">' + FindIt.i18n.t('admin.load_btn') + '</button>' +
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
