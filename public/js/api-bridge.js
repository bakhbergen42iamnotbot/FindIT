(function (global) {
  "use strict";

  var FindIt = (global.FindIt = global.FindIt || {});
  var syncTimer = null;
  var suppressSync = false;

  function scheduleSync() {
    if (!FindIt.store || suppressSync) return;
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
          likedIds: FindIt.store.getLikedIds()
        })
      }).then(function (response) {
        if (!response.ok) throw new Error("Unable to save profile changes.");
      }).catch(function (error) {
        console.error(error);
      });
    }, 350);
  }

  function hookStoreForBackendSync() {
    if (!FindIt.store) return;
    ["updateUser", "toggleLikeCourse", "logTodayActivityHours"].forEach(function (fnName) {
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
    var container = document.getElementById("admin-overview-container");
    if (!container) return;
    var esc = FindIt.store.escapeHtml;
    container.innerHTML = '<div class="card p-4 text-center text-muted">Loading...</div>';

    fetch("/api/admin/overview", {
      credentials: "same-origin"
    })
      .then(function (response) {
        return response.json().then(function (data) {
          return { ok: response.ok, data: data };
        });
      })
      .then(function (result) {
        var data = result.data;
        if (!result.ok || !data || data.error) {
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
              '<td><button type="button" class="btn btn-sm btn-outline-danger rounded-pill js-admin-del-user" data-user-id="' + esc(u.id) + '">Delete</button></td>' +
            "</tr>"
          );
        }).join("");

        var logsRows = (data.auditLogs || []).slice(0, 12).map(function (l) {
          return "<tr><td>" + esc(l.id) + '</td><td><span class="badge bg-secondary">' + esc(l.action) + "</span></td><td>" + esc(l.details) + '</td><td class="small text-muted">' + esc(l.created_at) + "</td></tr>";
        }).join("");
        var paymentRows = (data.payments || []).map(function (payment) {
          return "<tr><td><code>" + esc(payment.id) + "</code></td><td>" + esc(payment.name) + " · " + esc(payment.email) + "</td><td>" + esc(payment.course_id) + "</td><td>" + esc(payment.payment_type) + " · " + esc(payment.payment_method) + "</td><td>" + esc(payment.amount) + "</td><td>" + esc(payment.status) + "</td><td>" +
            (payment.status === "pending" ? '<button type="button" class="btn btn-sm btn-success js-admin-confirm-payment" data-payment-id="' + esc(payment.id) + '">Confirm verified payment</button>' : "") +
            "</td></tr>";
        }).join("");
        var courseRows = (data.courses || []).map(function (course) {
          return "<tr><td>" + esc(course.title) + "</td><td>" + esc(course.creator_name) + "</td><td>" + esc(course.status) + "</td><td>" +
            (course.status === "draft" ? '<button type="button" class="btn btn-sm btn-primary js-admin-publish-course" data-course-id="' + esc(course.id) + '">Publish</button>' : "") +
            "</td></tr>";
        }).join("");

        container.innerHTML =
          '<div class="row g-3 mb-4">' +
            '<div class="col-md-4"><div class="card p-3"><div class="small text-muted">Users</div><div class="h3 fw-bold mb-0">' + Number(data.metrics.registeredUsers || 0) + "</div></div></div>" +
            '<div class="col-md-4"><div class="card p-3"><div class="small text-muted">Enrollments</div><div class="h3 fw-bold mb-0">' + Number(data.metrics.totalEnrollments || 0) + "</div></div></div>" +
            '<div class="col-md-4"><div class="card p-3"><div class="small text-muted">Likes</div><div class="h3 fw-bold mb-0">' + Number(data.metrics.totalLikes || 0) + "</div></div></div>" +
          "</div>" +
          '<div class="card p-4 mb-4"><h3 class="h6 fw-bold mb-3">Payments (manual verification)</h3><div class="table-responsive"><table class="table align-middle mb-0"><thead><tr><th>Order</th><th>Client</th><th>Course</th><th>Type / Method</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>' + (paymentRows || '<tr><td colspan="7" class="text-center text-muted">No payments yet</td></tr>') + "</tbody></table></div></div>" +
          '<div class="card p-4 mb-4"><h3 class="h6 fw-bold mb-3">Course review</h3><div class="table-responsive"><table class="table align-middle mb-0"><thead><tr><th>Course</th><th>Creator</th><th>Status</th><th>Action</th></tr></thead><tbody>' + (courseRows || '<tr><td colspan="4" class="text-center text-muted">No teacher-created courses yet</td></tr>') + "</tbody></table></div></div>" +
          '<div class="card p-4 mb-4"><h3 class="h6 fw-bold mb-3">Users (SQLite)</h3><div class="table-responsive"><table class="table align-middle mb-0"><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Track</th><th>Action</th></tr></thead><tbody>' + (usersRows || '<tr><td colspan="6" class="text-center text-muted">No registered users yet</td></tr>') + "</tbody></table></div></div>" +
          '<div class="card p-4"><h3 class="h6 fw-bold mb-3">Audit Log</h3><div class="table-responsive"><table class="table align-middle mb-0"><thead><tr><th>#</th><th>Action</th><th>Details</th><th>Timestamp</th></tr></thead><tbody>' + logsRows + "</tbody></table></div></div>";
      })
      .catch(function (error) {
        container.innerHTML = '<div class="card p-4 border-danger text-danger">' + esc(error.message || "Unable to load admin data.") + '</div>';
      });
  }

  function showLoginError(message) {
    var feedback = document.getElementById("login-error-feedback");
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.toggle("d-none", !message);
  }

  function refreshCourseCatalog() {
    return fetch("/api/courses", { credentials: "same-origin" })
      .then(function (response) {
        return response.json().then(function (data) {
          if (!response.ok) throw new Error(data.error || "Unable to load courses.");
          return data;
        });
      })
      .then(function (data) {
        FindIt.store.replaceCourses(data.courses);
      });
  }

  function restoreSession() {
    var gate = document.getElementById("login-gate-overlay");
    Promise.all([
      fetch("/api/state", { credentials: "same-origin" }),
      fetch("/api/courses", { credentials: "same-origin" })
    ])
      .then(function (responses) {
        return Promise.all(responses.map(function (response) {
          if (!response.ok) throw new Error("Unable to load account or course data.");
          return response.json();
        }));
      })
      .then(function (results) {
        var state = results[0];
        FindIt.store.replaceCourses(results[1].courses);
        if (state.authenticated && state.user) {
          suppressSync = true;
          FindIt.store.hydrateFromServer(state);
          suppressSync = false;
          if (gate) gate.classList.add("is-hidden");
          showLoginError("");
        } else {
          suppressSync = true;
          FindIt.store.hydrateFromServer({
            user: Object.assign({}, FindIt.seed.DEFAULT_USER, { id: "", role: "student", hasCompletedLogin: false }),
            enrollments: [],
            likedIds: []
          });
          suppressSync = false;
          if (gate) gate.classList.remove("is-hidden");
        }
        FindIt.ui.updateSidebarFolderAndCounts();
        if (FindIt.router) FindIt.router.renderRouteWithTransition(true);
      })
      .catch(function (error) {
        suppressSync = false;
        if (gate) gate.classList.remove("is-hidden");
        showLoginError(error.message);
      });
  }

  document.addEventListener("DOMContentLoaded", function () {
    hookStoreForBackendSync();
    restoreSession();

    document.addEventListener("submit", function (e) {
      if (e.target && e.target.classList.contains("js-course-create-form")) {
        e.preventDefault();
        var courseForm = e.target;
        var courseFormData = new FormData(courseForm);
        var lessonTitles = String(courseFormData.get("lessons") || "")
          .split(/\r?\n/)
          .map(function (title) { return title.trim(); })
          .filter(Boolean);
        var coursePayload = {
          title: String(courseFormData.get("title") || "").trim(),
          category: String(courseFormData.get("category") || "").trim(),
          shortDesc: String(courseFormData.get("shortDesc") || "").trim(),
          price: Number(courseFormData.get("price")),
          subscriptionPrice: Number(courseFormData.get("subscriptionPrice")) || 0,
          sections: [{
            title: String(courseFormData.get("sectionTitle") || "Course content").trim(),
            lessons: lessonTitles.map(function (title) {
              return { title: title, type: "text", durationMin: 25, content: "" };
            })
          }]
        };
        fetch("/api/courses", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify(coursePayload)
        })
          .then(function (response) {
            return response.json().then(function (data) {
              if (!response.ok) throw new Error(data.error || "Unable to create course.");
              return data;
            });
          })
          .then(function (result) {
            FindIt.store.replaceCourses([result.course].concat(FindIt.store.getCourses()));
            courseForm.reset();
            FindIt.ui.showToast("Course saved as a draft for admin review.");
            if (FindIt.router) FindIt.router.renderRouteWithTransition(true);
          })
          .catch(function (error) {
            var feedback = document.getElementById("studio-course-feedback");
            if (feedback) {
              feedback.textContent = error.message;
              feedback.classList.remove("d-none");
            } else {
              FindIt.ui.showToast(error.message);
            }
          });
        return;
      }

      if (e.target && e.target.id === "login-gate-form") {
        e.preventDefault();
        showLoginError("");
        var fd = new FormData(e.target);
        var payload = {
          role: String(fd.get("role") || "student"),
          email: String(fd.get("email") || "").trim(),
          username: String(fd.get("username") || "").trim(),
          password: String(fd.get("password") || ""),
          major: String(fd.get("major") || "Computer Science & Engineering").trim(),
          subjectCert: String(fd.get("subjectCert") || "").trim(),
          honors: String(fd.get("honors") || "").trim(),
          pastStudentsResult: String(fd.get("pastStudentsResult") || "").trim()
        };
        fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify(payload)
        })
          .then(function (response) {
            return response.json().then(function (data) {
              return { ok: response.ok, data: data };
            });
          })
          .then(function (result) {
            var res = result.data;
            if (!result.ok || !res || !res.ok) {
              showLoginError((res && res.error) || "Unable to sign in.");
              return;
            }

            suppressSync = true;
            FindIt.store.hydrateFromServer(res);
            suppressSync = false;
            var passwordInput = document.getElementById("lg-password");
            if (passwordInput) passwordInput.value = "";
            var gate = document.getElementById("login-gate-overlay");
            if (gate) gate.classList.add("is-hidden");
            showLoginError("");
            FindIt.ui.updateSidebarFolderAndCounts();
            if (FindIt.router) {
              if (
                Array.isArray(res.enrollments) &&
                res.enrollments.length === 0 &&
                FindIt.router.getActiveHash().indexOf("#/courses") === 0
              ) {
                FindIt.router.navigateTo("#/", true);
              } else {
                FindIt.router.renderRouteWithTransition(false);
              }
            }
            refreshCourseCatalog().then(function () {
              if (FindIt.router) FindIt.router.renderRouteWithTransition(true);
            }).catch(function (error) { console.error(error); });
            FindIt.ui.showToast("Welcome, " + res.user.name + "!");
          })
          .catch(function (error) {
            showLoginError(error.message || "Unable to reach the authentication server.");
          });
      }
    });

    document.addEventListener("click", function (e) {
      if (e.target && e.target.id === "admin-load-btn") {
        loadAdminOverview();
        return;
      }
      var confirmPaymentBtn = e.target.closest(".js-admin-confirm-payment");
      if (confirmPaymentBtn) {
        var paymentReference = global.prompt("Enter the verified provider transaction reference:");
        if (!paymentReference) return;
        fetch("/api/admin/payments/" + encodeURIComponent(confirmPaymentBtn.getAttribute("data-payment-id")) + "/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ paymentReference: paymentReference })
        })
          .then(function (response) {
            return response.json().then(function (data) {
              if (!response.ok) throw new Error(data.error || "Unable to confirm payment.");
              return data;
            });
          })
          .then(function () {
            FindIt.ui.showToast("Payment confirmed and access granted.");
            loadAdminOverview();
          })
          .catch(function (error) { FindIt.ui.showToast(error.message); });
        return;
      }
      var publishCourseBtn = e.target.closest(".js-admin-publish-course");
      if (publishCourseBtn) {
        fetch("/api/admin/courses/" + encodeURIComponent(publishCourseBtn.getAttribute("data-course-id")) + "/publish", {
          method: "POST",
          credentials: "same-origin"
        })
          .then(function (response) {
            return response.json().then(function (data) {
              if (!response.ok) throw new Error(data.error || "Unable to publish course.");
              return data;
            });
          })
          .then(function () {
            FindIt.ui.showToast("Course published.");
            loadAdminOverview();
          })
          .catch(function (error) { FindIt.ui.showToast(error.message); });
        return;
      }
      var delBtn = e.target.closest(".js-admin-del-user");
      if (delBtn) {
        var uid = delBtn.getAttribute("data-user-id");
        fetch("/api/admin/users/" + encodeURIComponent(uid), {
          method: "DELETE",
          credentials: "same-origin"
        })
          .then(function (response) {
            if (!response.ok) throw new Error("Unable to delete this user.");
            loadAdminOverview();
          })
          .catch(function (error) {
            var container = document.getElementById("admin-overview-container");
            if (container) container.innerHTML = '<div class="card p-4 border-danger text-danger">' + FindIt.store.escapeHtml(error.message) + '</div>';
          });
      }
    });
  });
})(window);
