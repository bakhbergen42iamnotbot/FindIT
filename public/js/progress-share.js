(function (global) {
  "use strict";

  var FindIt = (global.FindIt = global.FindIt || {});
  var activeReport = null;
  var posterTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  var periodKeys = {
    day: "progress.period_day",
    week: "progress.period_week",
    month: "progress.period_month",
    year: "progress.period_year"
  };

  function t(key) {
    return FindIt.i18n.t(key);
  }

  function esc(value) {
    return FindIt.store.escapeHtml(value);
  }

  function locale() {
    return { uz: "uz-UZ", ru: "ru-RU", en: "en-US" }[FindIt.i18n.getLang()] || "en-US";
  }

  function formatDate(dateValue, options) {
    var date = new Date(String(dateValue).slice(0, 10) + "T00:00:00Z");
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat(locale(), Object.assign({ timeZone: "UTC" }, options || {})).format(date);
  }

  function formatDateRange(report) {
    var options = { month: "short", day: "numeric", year: "numeric" };
    return formatDate(report.startDate, options) + " - " + formatDate(report.endDate, options);
  }

  function formatDuration(minutes) {
    var totalMinutes = Math.max(0, Math.round(Number(minutes) || 0));
    var hours = Math.floor(totalMinutes / 60);
    var remainingMinutes = totalMinutes % 60;
    if (hours && remainingMinutes) return hours + "h " + remainingMinutes + "m";
    if (hours) return hours + "h";
    return totalMinutes + "m";
  }

  function getActivityBins(activity, maximumBins) {
    var days = Array.isArray(activity) ? activity : [];
    var count = Math.min(maximumBins || 12, days.length);
    if (!count) return [];

    var bins = [];
    for (var index = 0; index < count; index += 1) {
      var start = Math.floor(index * days.length / count);
      var end = Math.floor((index + 1) * days.length / count);
      var slice = days.slice(start, end);
      var totalHours = slice.reduce(function (sum, day) {
        return sum + Math.max(0, Number(day.hours) || 0);
      }, 0);
      var lastDay = slice[slice.length - 1];
      bins.push({
        hours: totalHours,
        label: lastDay ? formatDate(lastDay.date, { month: "short", day: "numeric" }) : ""
      });
    }
    return bins;
  }

  function renderActivityChart(report, opening) {
    return buildPosterSvg(report, posterTheme, { opening: opening !== false });
  }

  function renderPoster(report, opening) {
    var canExportVideo = supportsVideoExport();
    return (
      '<div class="progress-share-theme" role="group" aria-label="' + esc(t("progress.poster_theme")) + '">' +
        '<span>' + esc(t("progress.poster_theme")) + '</span>' +
        '<button type="button" data-progress-theme="light" aria-pressed="' + (posterTheme === "light") + '">' + esc(t("progress.theme_light")) + '</button>' +
        '<button type="button" data-progress-theme="dark" aria-pressed="' + (posterTheme === "dark") + '">' + esc(t("progress.theme_dark")) + '</button>' +
      '</div>' +
      '<article class="progress-poster" id="progress-poster" data-poster-theme="' + posterTheme + '">' +
        renderActivityChart(report, opening) +
      '</article>' +
      '<div class="progress-share-actions">' +
        '<button type="button" class="progress-share-action progress-share-action--primary" data-progress-share>' + esc(t("progress.share_action")) + '</button>' +
        '<button type="button" class="progress-share-action" data-progress-download>' + esc(t("progress.download_action")) + '</button>' +
        '<button type="button" class="progress-share-action" data-progress-video' + (canExportVideo ? '' : ' disabled aria-describedby="progress-video-note"') + '>' + esc(t("progress.video_action")) + '</button>' +
        '<button type="button" class="progress-share-action progress-share-action--quiet" data-progress-periods>' + esc(t("progress.choose_period")) + '</button>' +
      '</div>' +
      (canExportVideo ? '' : '<p class="progress-share-video-note" id="progress-video-note">' + esc(t("progress.video_unavailable")) + '</p>') +
      '<p class="progress-share-feedback" id="progress-share-feedback" role="status" aria-live="polite"></p>'
    );
  }

  function renderEmptyState() {
    return (
      '<div class="progress-share-empty">' +
        '<div class="progress-share-empty__art" aria-hidden="true">' +
          '<svg width="64" height="64" viewBox="0 0 64 64" fill="none">' +
            '<path d="M32 52V30m0 9c-9 0-15-6-15-15 9 0 15 6 15 15Zm0-7c0-10 6-16 16-16 0 10-6 16-16 16Z" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<path d="M17 52h30" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' +
          '</svg>' +
        '</div>' +
        '<h3>' + esc(t("progress.no_progress_title")) + '</h3>' +
        '<p>' + esc(t("progress.no_progress_body")) + '</p>' +
        '<button type="button" class="progress-share-action progress-share-action--primary" data-progress-periods>' + esc(t("progress.try_another")) + '</button>' +
      '</div>'
    );
  }

  function renderError(period) {
    return (
      '<div class="progress-share-error" role="alert">' +
        '<p>' + esc(t("progress.load_error")) + '</p>' +
        '<button type="button" class="progress-share-action progress-share-action--primary" data-progress-period="' + esc(period) + '">' + esc(t("progress.try_again")) + '</button>' +
      '</div>'
    );
  }

  function resetDialog(dialog) {
    var options = dialog.querySelector("#progress-share-options");
    var result = dialog.querySelector("#progress-share-result");
    activeReport = null;
    if (options) options.hidden = false;
    if (result) {
      result.hidden = true;
      result.removeAttribute("aria-busy");
      result.innerHTML = "";
    }
  }

  async function loadProgress(dialog, period) {
    var options = dialog.querySelector("#progress-share-options");
    var result = dialog.querySelector("#progress-share-result");
    if (!periodKeys[period] || !options || !result) return;

    options.hidden = true;
    result.hidden = false;
    result.setAttribute("aria-busy", "true");
    result.innerHTML =
      '<div class="progress-share-loading" role="status">' +
        '<span class="progress-share-loading__mark" aria-hidden="true"></span>' +
        '<span>' + esc(t("progress.loading")) + '</span>' +
      '</div>';

    try {
      var response = await fetch("/api/progress/share?period=" + encodeURIComponent(period), {
        credentials: "same-origin",
        headers: { Accept: "application/json" }
      });
      var report = await response.json();
      if (!response.ok) throw new Error(report.error || "Progress request failed.");
      if (
        !report ||
        report.period !== period ||
        typeof report.hasProgress !== "boolean" ||
        !Array.isArray(report.activity) ||
        !Array.isArray(report.courses)
      ) {
        throw new Error("Progress response was incomplete.");
      }

      activeReport = report.hasProgress ? report : null;
      result.innerHTML = report.hasProgress ? renderPoster(report, true) : renderEmptyState();
    } catch (error) {
      activeReport = null;
      result.innerHTML = renderError(period);
    } finally {
      result.removeAttribute("aria-busy");
    }
  }

  function escapeXml(value) {
    return String(value === null || value === undefined ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function clipText(value, maxLength) {
    var text = String(value === null || value === undefined ? "" : value);
    return text.length > maxLength ? text.slice(0, maxLength - 3) + "..." : text;
  }

  function getPosterColors(theme) {
    var colors = theme === "dark"
      ? { bg: "#111d2a", panel: "#1a2a39", text: "#f1f5f2", muted: "#b5c4be", accent: "#a1d2b4", line: "#344755", panelSolid: "#1a2a39" }
      : { bg: "#f4f3eb", panel: "#fffef9", text: "#1d3440", muted: "#5e716a", accent: "#5e8d70", line: "#dce5dc", panelSolid: "#fffef9" };
    return colors;
  }

  function getPosterCourses(report) {
    return (Array.isArray(report.courses) ? report.courses : []).map(function (course) {
      var units = Array.isArray(course.units) ? course.units : [];
      var totalUnits = Math.max(0, Number(course.totalUnits) || 0);
      var progressPercent = totalUnits
        ? Math.min(100, Math.round((units.length / totalUnits) * 100))
        : Math.max(0, Math.min(100, Number(course.progressPercent) || 0));
      return {
        title: course.title,
        units: units,
        progressPercent: progressPercent
      };
    });
  }

  function getOverallCourseProgress(report) {
    var courses = getPosterCourses(report);
    var completed = courses.reduce(function (sum, course) {
      return sum + course.units.length;
    }, 0);
    var total = (report.courses || []).reduce(function (sum, course) {
      return sum + Math.max(0, Number(course.totalUnits) || 0);
    }, 0);
    return total ? Math.min(100, Math.round((completed / total) * 100)) : 0;
  }

  function buildActivityRingSegments(report, centerX, centerY, radius, colors, progressScale) {
    var bins = getActivityBins(report.activity, 12);
    var maximum = bins.reduce(function (value, bin) {
      return Math.max(value, bin.hours);
    }, 0);
    var sliceAngle = (Math.PI * 2) / Math.max(1, bins.length);
    var segmentAngle = sliceAngle * 0.78;
    return bins.map(function (bin, index) {
      if (!maximum || !bin.hours) return "";
      var ratio = Math.min(1, bin.hours / maximum) * progressScale;
      var start = -Math.PI / 2 + index * sliceAngle;
      var finish = start + segmentAngle * ratio;
      var startX = centerX + radius * Math.cos(start);
      var startY = centerY + radius * Math.sin(start);
      var endX = centerX + radius * Math.cos(finish);
      var endY = centerY + radius * Math.sin(finish);
      return '<path d="M' + startX.toFixed(2) + ' ' + startY.toFixed(2) + ' A' + radius + ' ' + radius + ' 0 0 1 ' + endX.toFixed(2) + ' ' + endY.toFixed(2) + '" pathLength="100" fill="none" stroke="' + colors.accent + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="' + (progressScale ? 0 : 100) + '" class="progress-poster__time-segment" style="--segment-delay:' + (index * 0.035) + 's"/>';
    }).join("");
  }

  function buildPosterSvg(report, theme, options) {
    var settings = options || {};
    var progressScale = settings.progressScale === undefined ? 1 : settings.progressScale;
    var colors = getPosterColors(theme);
    var bins = getActivityBins(report.activity, 12);
    var maxHours = bins.reduce(function (maximum, bin) { return Math.max(maximum, bin.hours); }, 0);
    var posterCourses = getPosterCourses(report);
    var visibleCourses = posterCourses.slice(0, 3);
    var activityTop = Math.max(740, 624 + visibleCourses.length * 116 + 38);
    var barMaximumHeight = Math.min(300, Math.max(32, 1198 - activityTop - 86));
    var barsSvg = bins.map(function (bin, index) {
      var height = maxHours ? Math.max(8, Math.round((bin.hours / maxHours) * barMaximumHeight)) : 4;
      var step = bins.length > 1 ? 820 / (bins.length - 1) : 0;
      var width = bins.length > 1 ? Math.min(34, step * 0.48) : 28;
      var x = 130 + index * step;
      return (
        '<rect x="' + (x - width / 2) + '" y="' + (1198 - height) + '" width="' + width + '" height="' + height + '" rx="' + Math.min(17, width / 2) + '" fill="url(#poster-bars)"/>' +
        '<text x="' + x + '" y="1222" text-anchor="middle" fill="' + colors.muted + '" font-size="12" font-family="Inter,Arial,sans-serif">' + escapeXml(bin.label) + '</text>'
      );
    }).join("");
    var courseRows = visibleCourses.map(function (course, index) {
      var y = 624 + index * 116;
      var unitLines = course.units.slice(0, 2).map(function (unit, unitIndex) {
        var unitY = y + 62 + unitIndex * 20;
        return '<text x="104" y="' + unitY + '" fill="' + colors.text + '" font-size="17" font-family="Inter,Arial,sans-serif"><tspan fill="' + colors.accent + '">·</tspan> ' + escapeXml(clipText(unit.title, 58)) + '</text>';
      }).join("");
      var moreUnits = course.units.length > 2
        ? '<text x="104" y="' + (y + 100) + '" fill="' + colors.muted + '" font-size="13" font-family="Inter,Arial,sans-serif">+' + (course.units.length - 2) + ' ' + escapeXml(t("progress.more_units")) + '</text>'
        : "";
      return (
        '<rect x="68" y="' + y + '" width="944" height="106" rx="18" fill="' + colors.panel + '" stroke="' + colors.line + '"/>' +
        '<text x="104" y="' + (y + 36) + '" fill="' + colors.text + '" font-size="20" font-weight="700" font-family="Inter,Arial,sans-serif">' + escapeXml(clipText(course.title, 48)) + '</text>' +
        '<text x="976" y="' + (y + 39) + '" fill="' + colors.accent + '" font-size="19" font-weight="800" text-anchor="end" font-family="Inter,Arial,sans-serif">' + course.progressPercent + '%</text>' +
        unitLines + moreUnits
      );
    }).join("");
    var moreCourses = posterCourses.length > visibleCourses.length
      ? '<text x="104" y="986" fill="' + colors.muted + '" font-size="13" font-family="Inter,Arial,sans-serif">+' + (posterCourses.length - visibleCourses.length) + ' ' + escapeXml(t("progress.more_courses")) + '</text>'
      : "";
    var noCourses = posterCourses.length
      ? ""
      : '<text x="104" y="672" fill="' + colors.muted + '" font-size="17" font-family="Inter,Arial,sans-serif">' + escapeXml(t("progress.no_units")) + '</text>';
    var overallProgress = getOverallCourseProgress(report);
    var courseRingOffset = 100 - Math.round(overallProgress * progressScale);
    var studyTimeSegments = buildActivityRingSegments(report, 780, 428, 71, colors, progressScale);
    var previewWidth = global.innerWidth < 576 ? global.innerWidth - 64 : 420;
    var confettiScale = Math.min(1, Math.max(0.22, previewWidth / 1080));
    var confetti = settings.opening
      ? Array.from({ length: 64 }, function (_, index) {
        var fromLeft = index % 2 === 0;
        var sideIndex = Math.floor(index / 2);
        var travelX = 180 + ((sideIndex * 79) % 440);
        var apexY = -(210 + ((sideIndex * 47) % 310));
        var midX = Math.round(travelX * 0.48);
        var dropY = 360 + ((sideIndex * 61) % 470);
        var sourceX = fromLeft ? 82 : 998;
        var rotation = (index % 3 === 0 ? -1 : 1) * (320 + ((index * 67) % 690));
        var delay = (index * 0.012).toFixed(3);
        var duration = (3.3 + (index % 5) * 0.14).toFixed(2);
        var color = ["#e6a85f", colors.accent, "#d98470", "#e7ce77"][index % 4];
        var shape = index % 4 === 0
          ? '<circle cx="' + sourceX + '" cy="1320" r="' + (5 + index % 5) + '"/>'
          : '<rect x="' + (sourceX - 4 - index % 3) + '" y="' + (1310 - index % 8) + '" width="' + (8 + index % 6) + '" height="' + (14 + index % 10) + '" rx="2"/>';
        var sign = fromLeft ? 1 : -1;
        return '<g class="progress-poster__confetti-piece" fill="' + color + '" style="--confetti-delay:' + delay + 's;--confetti-duration:' + duration + 's;--confetti-mid-x:' + (sign * midX * confettiScale).toFixed(1) + 'px;--confetti-flight-x:' + (sign * travelX * confettiScale).toFixed(1) + 'px;--confetti-end-x:' + (sign * Math.round(travelX * 1.18) * confettiScale).toFixed(1) + 'px;--confetti-apex-y:' + (apexY * confettiScale).toFixed(1) + 'px;--confetti-drift-y:' + ((apexY + 90) * confettiScale).toFixed(1) + 'px;--confetti-end-y:' + (dropY * confettiScale).toFixed(1) + 'px;--confetti-spin:' + rotation + 'deg;--confetti-mid-spin:' + (rotation * 0.35) + 'deg;--confetti-late-spin:' + (rotation * 1.35) + 'deg;--confetti-end-spin:' + (rotation * 1.7) + 'deg">' + shape + '</g>';
      }).join("")
      : "";
    var title = clipText(t("progress.poster_title"), 32);
    var periodLabel = t(periodKeys[report.period]);
    var range = formatDateRange(report) + " · UTC";
    var svgClass = settings.opening ? "progress-poster-svg is-opening" : "progress-poster-svg";
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" class="' + svgClass + '" width="1080" height="1350" viewBox="0 0 1080 1350" role="img" aria-label="' + escapeXml(t("progress.poster_title") + " · " + periodLabel) + '">' +
        '<defs>' +
          '<linearGradient id="poster-background" x1="0" y1="0" x2="1" y2="1"><stop stop-color="' + colors.bg + '"/><stop offset="1" stop-color="' + colors.panel + '"/></linearGradient>' +
          '<linearGradient id="poster-bars" x1="0" y1="0" x2="0" y2="1"><stop stop-color="' + colors.accent + '"/><stop offset="1" stop-color="' + (theme === "dark" ? "#547e6c" : "#b9d3be") + '"/></linearGradient>' +
        '</defs>' +
        '<rect width="1080" height="1350" rx="44" fill="url(#poster-background)"/>' +
        '<path d="M804 0h276v280c-89-50-187-117-276-280Z" fill="' + colors.accent + '" opacity=".08"/>' +
        '<text x="76" y="84" fill="' + colors.accent + '" font-size="18" font-weight="800" letter-spacing="4" font-family="Inter,Arial,sans-serif">FINDIT  /  STUDY STORY</text>' +
        '<rect x="825" y="48" width="180" height="42" rx="21" fill="' + colors.panel + '" stroke="' + colors.line + '"/>' +
        '<text x="915" y="75" text-anchor="middle" fill="' + colors.text + '" font-size="16" font-weight="700" font-family="Inter,Arial,sans-serif">' + escapeXml(periodLabel) + '</text>' +
        '<text x="76" y="171" fill="' + colors.text + '" font-size="52" font-weight="800" font-family="Inter,Arial,sans-serif">' + escapeXml(title) + '</text>' +
        '<text x="78" y="211" fill="' + colors.muted + '" font-size="21" font-family="Inter,Arial,sans-serif">' + escapeXml(t("progress.poster_subtitle")) + '</text>' +
        '<text x="78" y="249" fill="' + colors.muted + '" font-size="16" letter-spacing=".4" font-family="Inter,Arial,sans-serif">' + escapeXml(range) + '</text>' +
        '<rect x="68" y="284" width="452" height="260" rx="24" fill="' + colors.panel + '" stroke="' + colors.line + '"/>' +
        '<rect x="560" y="284" width="452" height="260" rx="24" fill="' + colors.panel + '" stroke="' + colors.line + '"/>' +
        '<text x="294" y="327" text-anchor="middle" fill="' + colors.muted + '" font-size="18" font-weight="700" font-family="Inter,Arial,sans-serif">' + escapeXml(t("progress.course_completion")) + '</text>' +
        '<text x="786" y="327" text-anchor="middle" fill="' + colors.muted + '" font-size="18" font-weight="700" font-family="Inter,Arial,sans-serif">' + escapeXml(t("progress.study_time")) + '</text>' +
        '<circle cx="294" cy="428" r="68" fill="none" stroke="' + colors.line + '" stroke-width="12"/>' +
        '<circle cx="294" cy="428" r="68" pathLength="100" fill="none" stroke="' + colors.accent + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="' + courseRingOffset + '" transform="rotate(-90 294 428)" class="progress-poster__ring-progress" style="--ring-offset:' + courseRingOffset + ';--ring-delay:0s"/>' +
        (progressScale ? '<text x="294" y="438" text-anchor="middle" fill="' + colors.text + '" font-size="35" font-weight="800" font-family="Inter,Arial,sans-serif">' + overallProgress + '%</text>' : '') +
        '<circle cx="786" cy="428" r="71" fill="none" stroke="' + colors.line + '" stroke-width="10"/>' +
        studyTimeSegments +
        '<text x="786" y="422" text-anchor="middle" fill="' + colors.text + '" font-size="24" font-weight="800" font-family="Inter,Arial,sans-serif">' + escapeXml(formatDuration(report.studyMinutes)) + '</text>' +
        '<text x="786" y="448" text-anchor="middle" fill="' + colors.muted + '" font-size="13" font-family="Inter,Arial,sans-serif">' + escapeXml(t("progress.total_time")) + '</text>' +
        '<text x="76" y="589" fill="' + colors.text + '" font-size="23" font-weight="800" font-family="Inter,Arial,sans-serif">' + escapeXml(t("progress.completed_units")) + '</text>' +
        courseRows +
        noCourses +
        moreCourses +
        '<rect x="68" y="' + activityTop + '" width="944" height="' + (1244 - activityTop) + '" rx="24" fill="' + colors.panel + '" stroke="' + colors.line + '"/>' +
        '<text x="98" y="' + (activityTop + 50) + '" fill="' + colors.text + '" font-size="21" font-weight="700" font-family="Inter,Arial,sans-serif">' + escapeXml(t("progress.activity_chart")) + '</text>' +
        barsSvg +
        '<line x1="76" y1="1268" x2="1004" y2="1268" stroke="' + colors.line + '"/>' +
        '<text x="78" y="1304" fill="' + colors.muted + '" font-size="15" letter-spacing="1" font-family="Inter,Arial,sans-serif">FINDIT  ·  ' + escapeXml(t("progress.poster_subtitle")) + '</text>' +
        confetti +
      '</svg>'
    );
  }

  async function createPosterPng(report) {
    var svg = buildPosterSvg(report, posterTheme);
    var imageUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    var canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    var context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas rendering is unavailable.");
    var image = new Image();
    await new Promise(function (resolve, reject) {
      image.onload = resolve;
      image.onerror = function () { reject(new Error("Poster image could not be rendered.")); };
      image.src = imageUrl;
    });
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (blob) {
        if (blob) resolve(blob);
        else reject(new Error("Poster image could not be exported."));
      }, "image/png");
    });
  }

  async function downloadPoster(report) {
    var blob = await createPosterPng(report);
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "findit-progress-" + report.period + "-" + posterTheme + ".png";
    link.hidden = true;
    document.body.appendChild(link);
    link.click();
    link.remove();
    global.setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
  }

  function videoMimeType() {
    if (!global.MediaRecorder || typeof global.MediaRecorder.isTypeSupported !== "function") return "";
    var candidates = [
      "video/mp4;codecs=avc1.42E01E",
      "video/mp4",
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm"
    ];
    for (var index = 0; index < candidates.length; index += 1) {
      if (global.MediaRecorder.isTypeSupported(candidates[index])) return candidates[index];
    }
    return "";
  }

  function supportsVideoExport() {
    return Boolean(
      videoMimeType() &&
      global.HTMLCanvasElement &&
      typeof global.HTMLCanvasElement.prototype.captureStream === "function"
    );
  }

  function drawVideoFrame(context, image, report, theme, elapsed) {
    var colors = getPosterColors(theme);
    var ringProgress = Math.max(0, Math.min(1, elapsed / 1350));
    ringProgress = 1 - Math.pow(1 - ringProgress, 3);
    context.clearRect(0, 0, 1080, 1350);
    context.drawImage(image, 0, 0, 1080, 1350);

    var courseProgress = getOverallCourseProgress(report) * ringProgress;
    context.beginPath();
    context.arc(294, 428, 68, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * courseProgress / 100);
    context.strokeStyle = colors.accent;
    context.lineWidth = 12;
    context.lineCap = "round";
    context.stroke();
    context.fillStyle = colors.text;
    context.font = "800 35px Inter, Arial, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(Math.round(courseProgress) + "%", 294, 428);

    var activity = getActivityBins(report.activity, 12);
    var maxHours = activity.reduce(function (maximum, bin) {
      return Math.max(maximum, bin.hours);
    }, 0);
    var sliceAngle = (Math.PI * 2) / Math.max(1, activity.length);
    activity.forEach(function (bin, index) {
      if (!maxHours || !bin.hours) return;
      var ratio = Math.min(1, bin.hours / maxHours) * ringProgress;
      var start = -Math.PI / 2 + index * sliceAngle;
      context.beginPath();
      context.arc(786, 428, 71, start, start + sliceAngle * 0.78 * ratio);
      context.strokeStyle = colors.accent;
      context.lineWidth = 10;
      context.lineCap = "round";
      context.stroke();
    });

    for (var pieceIndex = 0; pieceIndex < 64; pieceIndex += 1) {
      var pieceDelay = pieceIndex * 12;
      var pieceAgeMs = elapsed - pieceDelay;
      if (pieceAgeMs < 0 || pieceAgeMs > 3200) continue;
      var seconds = pieceAgeMs / 1000;
      var fromLeft = pieceIndex % 2 === 0;
      var sideIndex = Math.floor(pieceIndex / 2);
      var inwardSpeed = 190 + ((sideIndex * 73) % 310);
      var launchSpeed = 540 + ((sideIndex * 47) % 390);
      var gravity = 640 + ((sideIndex * 61) % 300);
      var direction = fromLeft ? 1 : -1;
      var x = (fromLeft ? 82 : 998) + direction * inwardSpeed * seconds;
      var y = 1316 - launchSpeed * seconds + 0.5 * gravity * seconds * seconds;
      context.save();
      context.globalAlpha = seconds < 0.16
        ? seconds / 0.16
        : seconds > 2.45
          ? Math.max(0, (3.2 - seconds) / 0.75)
          : 1;
      context.translate(x, y);
      context.rotate(seconds * (3.5 + (pieceIndex % 7) * 0.8) * (pieceIndex % 3 === 0 ? -1 : 1));
      context.fillStyle = ["#e6a85f", colors.accent, "#d98470", "#e7ce77"][pieceIndex % 4];
      if (pieceIndex % 4 === 0) {
        context.beginPath();
        context.arc(0, 0, 5 + pieceIndex % 5, 0, Math.PI * 2);
        context.fill();
      } else {
        context.fillRect(-4 - pieceIndex % 3, -7 - pieceIndex % 4, 9 + pieceIndex % 5, 16 + pieceIndex % 8);
      }
      context.restore();
    }
  }

  async function downloadAnimatedVideo(report) {
    var mimeType = videoMimeType();
    if (!mimeType || !supportsVideoExport()) {
      setFeedback(t("progress.video_unavailable"));
      return;
    }

    var canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    var context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas rendering is unavailable.");

    var svg = buildPosterSvg(report, posterTheme, { progressScale: 0 });
    var imageUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    var stream = null;
    var recorder = null;
    try {
      var image = new Image();
      await new Promise(function (resolve, reject) {
        image.onload = resolve;
        image.onerror = function () { reject(new Error("Poster image could not be rendered for video.")); };
        image.src = imageUrl;
      });
      stream = canvas.captureStream(24);
      recorder = new global.MediaRecorder(stream, { mimeType: mimeType });
      var chunks = [];
      var recordingStopped = new Promise(function (resolve, reject) {
        recorder.ondataavailable = function (event) {
          if (event.data && event.data.size) chunks.push(event.data);
        };
        recorder.onstop = resolve;
        recorder.onerror = function (event) {
          reject(event.error || new Error("Video recording failed."));
        };
      });
      var startTime = global.performance.now();
      recorder.start(100);
      await new Promise(function (resolve) {
        function renderFrame(now) {
          var elapsed = now - startTime;
          drawVideoFrame(context, image, report, posterTheme, elapsed);
          if (elapsed >= 4400) {
            resolve();
            return;
          }
          global.requestAnimationFrame(renderFrame);
        }
        global.requestAnimationFrame(renderFrame);
      });
      recorder.stop();
      await recordingStopped;
      var outputType = recorder.mimeType || mimeType;
      var videoBlob = new Blob(chunks, { type: outputType });
      if (!videoBlob.size) throw new Error("The browser produced an empty video.");
      var videoUrl = URL.createObjectURL(videoBlob);
      var link = document.createElement("a");
      var isMp4 = outputType.indexOf("video/mp4") === 0;
      link.href = videoUrl;
      link.download = "findit-progress-" + report.period + "-" + posterTheme + (isMp4 ? ".mp4" : ".webm");
      link.hidden = true;
      document.body.appendChild(link);
      link.click();
      link.remove();
      global.setTimeout(function () { URL.revokeObjectURL(videoUrl); }, 30000);
      setFeedback(t(isMp4 ? "progress.video_saved_mp4" : "progress.video_saved_webm"));
    } finally {
      if (recorder && recorder.state !== "inactive") recorder.stop();
      if (stream) stream.getTracks().forEach(function (track) { track.stop(); });
    }
  }

  function setFeedback(message) {
    var feedback = document.getElementById("progress-share-feedback");
    if (feedback) feedback.textContent = message || "";
  }

  async function sharePoster() {
    if (!activeReport) return;
    var image = await createPosterPng(activeReport);
    var file = new File([image], "findit-progress-" + activeReport.period + "-" + posterTheme + ".png", {
      type: "image/png"
    });
    if (
      typeof navigator.share === "function" &&
      typeof navigator.canShare === "function" &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        title: t("progress.poster_title"),
        text: t("progress.poster_subtitle"),
        files: [file]
      });
      return;
    }
    await downloadPoster(activeReport);
    setFeedback(t("progress.download_fallback"));
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || typeof target.closest !== "function") return;

    var themeButton = target.closest("[data-progress-theme]");
    if (themeButton) {
      posterTheme = themeButton.getAttribute("data-progress-theme") === "dark" ? "dark" : "light";
      var result = themeButton.closest("#progress-share-result");
      if (activeReport && result) result.innerHTML = renderPoster(activeReport, false);
      return;
    }

    if (target.closest(".js-progress-share-open")) {
      var dialog = document.getElementById("progress-share-dialog");
      if (!dialog || dialog.open) return;
      resetDialog(dialog);
      dialog.showModal();
      var firstPeriod = dialog.querySelector("[data-progress-period]");
      if (firstPeriod) firstPeriod.focus();
      return;
    }

    if (target.closest("[data-progress-video]")) {
      downloadAnimatedVideo(activeReport).catch(function () {
        setFeedback(t("progress.share_error"));
      });
      return;
    }

    var closeButton = target.closest("[data-progress-close]");
    if (closeButton) {
      var closeDialog = closeButton.closest("dialog");
      if (closeDialog) closeDialog.close();
      return;
    }

    var periodsButton = target.closest("[data-progress-periods]");
    if (periodsButton) {
      var periodDialog = periodsButton.closest("dialog");
      if (periodDialog) {
        resetDialog(periodDialog);
        var periodOptions = periodDialog.querySelector("#progress-share-options");
        var firstOption = periodDialog.querySelector("[data-progress-period]");
        if (periodOptions) periodOptions.hidden = false;
        if (firstOption) firstOption.focus();
      }
      return;
    }

    var periodButton = target.closest("[data-progress-period]");
    if (periodButton) {
      var selectedDialog = periodButton.closest("dialog");
      if (selectedDialog) loadProgress(selectedDialog, periodButton.getAttribute("data-progress-period"));
      return;
    }

    if (target.closest("[data-progress-download]")) {
      if (activeReport) downloadPoster(activeReport).catch(function () {
        setFeedback(t("progress.share_error"));
      });
      return;
    }

    if (target.closest("[data-progress-share]")) {
      sharePoster().catch(function (error) {
        if (error && error.name === "AbortError") return;
        setFeedback(t("progress.share_error"));
      });
    }
  });

  document.addEventListener("click", function (event) {
    var dialog = event.target;
    if (dialog && dialog.matches && dialog.matches(".progress-share-dialog")) {
      dialog.close();
    }
  });
})(window);
