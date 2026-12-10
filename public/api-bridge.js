(function (global) {
  "use strict";

  var FindIt = (global.FindIt = global.FindIt || {});
  var syncTimer = null;

  function scheduleSync() {
    if (!FindIt.store) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      var user = FindIt.store.getUser();
      if (!user || !user.hasCompletedLogin) return;
      fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          user: user,
          enrollments: FindIt.store.getEnrollments(),
          likedIds: FindIt.store.getLikedIds()
        })
      }).catch(function () {});
    }, 350);
  }

  function hookStoreForBackendSync() {
    if (!FindIt.store) return;
    ["updateUser", "applyForCourse", "removeEnrollment", "toggleLessonComplete", "toggleLikeCourse", "logTodayActivityHours"].forEach(function (fnName) {
      var orig = FindIt.store[fnName];
      if (typeof orig === "function") {
        FindIt.store[fnName] = function () {
          var res = orig.apply(this, arguments);
          scheduleSync();
          return res;
        };
      }
    });
  }

  function loadAdminOverview() {
    var keyInput = document.getElementById("admin-key-input");
    var container = document.getElementById("admin-overview-container");
    if (!container) return;
    var esc = FindIt.store.escapeHtml;
    var key = keyInput ? keyInput.value.trim() : "";
    if (!key) {
      container.innerHTML = '<div class="card p-3 text-muted small">' + esc(FindIt.i18n.t("admin.enter_key")) + "</div>";
      return;
    }
    container.innerHTML = '<div class="card p-4 text-center text-muted">Loading...</div>';

    fetch("/api/admin/overview", {
      headers: { "X-Admin-Key": key },
      credentials: "same-origin"
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data || data.error) {
          container.innerHTML = '<div class="card p-4 border-danger text-danger fw-bold">' + esc((data && data.error) || "Request failed") + "</div>";
          return;
        }
        var usersRows = (data.users || []).map(function (u) {
          return (
            "<tr>" +
              "<td><code>" + esc(u.id) + "</code></td>" +
              '<td class="fw-bold">' + esc(u.name) + "</td>" +
              "<td>" + esc(u.email) + "</td>" +
              '<td><span class="badge rounded-pill" style="background:var(--accent-pill-bg);color:var(--accent-pill-text);">' + esc(u.role) + "</span></td>" +
              "<td>" + esc(u.role === "teacher" ? u.subject_cert : u.major) + "</td>" +
              "<td>" + esc(u.payment_card_masked) + "</td>" +
              '<td><button type="button" class="btn btn-sm btn-outline-danger rounded-pill js-admin-del-user" data-user-id="' + esc(u.id) + '">Delete</button></td>' +
            "</tr>"
          );
        }).join("");

        var logsRows = (data.auditLogs || []).slice(0, 12).map(function (l) {
          return "<tr><td>" + esc(l.id) + '</td><td><span class="badge bg-secondary">' + esc(l.action) + "</span></td><td>" + esc(l.details) + '</td><td class="small text-muted">' + esc(l.created_at) + "</td></tr>";
        }).join("");

        container.innerHTML =
          '<div class="row g-3 mb-4">' +
            '<div class="col-md-4"><div class="card p-3"><div class="small text-muted">Users</div><div class="h3 fw-bold mb-0">' + Number(data.metrics.registeredUsers || 0) + "</div></div></div>" +
            '<div class="col-md-4"><div class="card p-3"><div class="small text-muted">Enrollments</div><div class="h3 fw-bold mb-0">' + Number(data.metrics.totalEnrollments || 0) + "</div></div></div>" +
            '<div class="col-md-4"><div class="card p-3"><div class="small text-muted">Likes</div><div class="h3 fw-bold mb-0">' + Number(data.metrics.totalLikes || 0) + "</div></div></div>" +
          "</div>" +
          '<div class="card p-4 mb-4"><h3 class="h6 fw-bold mb-3">Users (SQLite)</h3><div class="table-responsive"><table class="table align-middle mb-0"><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Track</th><th>Card</th><th>Action</th></tr></thead><tbody>' + (usersRows || '<tr><td colspan="7" class="text-center text-muted">No registered users yet</td></tr>') + "</tbody></table></div></div>" +
          '<div class="card p-4"><h3 class="h6 fw-bold mb-3">Audit Log</h3><div class="table-responsive"><table class="table align-middle mb-0"><thead><tr><th>#</th><th>Action</th><th>Details</th><th>Timestamp</th></tr></thead><tbody>' + logsRows + "</tbody></table></div></div>";
      })
      .catch(function () {
        container.innerHTML = '<div class="card p-4 text-muted">Backend server unreachable.</div>';
      });
  }

  document.addEventListener("DOMContentLoaded", function () {
    hookStoreForBackendSync();

    document.addEventListener("submit", function (e) {
      if (e.target && e.target.id === "login-gate-form") {
        var fd = new FormData(e.target);
        var payload = {
          role: String(fd.get("role") || "student"),
          email: String(fd.get("email") || "").trim(),
          username: String(fd.get("username") || "").trim(),
          password: String(fd.get("password") || "findit2026"),
          major: String(fd.get("major") || "Computer Science & Engineering").trim(),
          subjectCert: String(fd.get("subjectCert") || "").trim(),
          honors: String(fd.get("honors") || "").trim(),
          pastStudentsResult: String(fd.get("pastStudentsResult") || "").trim(),
          paymentCard: String(fd.get("paymentCard") || "").trim(),
          coursePrice: Number(fd.get("coursePrice")) || 420000
        };
        fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify(payload)
        })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (res && res.ok) scheduleSync();
          })
          .catch(function () {});
      }
    });

    document.addEventListener("click", function (e) {
      if (e.target && e.target.id === "admin-load-btn") {
        loadAdminOverview();
        return;
      }
      var delBtn = e.target.closest(".js-admin-del-user");
      if (delBtn) {
        var uid = delBtn.getAttribute("data-user-id");
        var keyInput = document.getElementById("admin-key-input");
        var key = keyInput ? keyInput.value.trim() : "";
        fetch("/api/admin/users/" + encodeURIComponent(uid), {
          method: "DELETE",
          headers: { "X-Admin-Key": key },
          credentials: "same-origin"
        })
          .then(function () { loadAdminOverview(); })
          .catch(function () {});
      }
    });
  });
})(window);
