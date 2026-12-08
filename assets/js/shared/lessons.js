(function () {
    "use strict";

    var active = null;
    var fallbackSaved = { xp: 0, streak: 0 };

    function byId(id) {
        return document.getElementById(id);
    }

    function course() {
        return window.CodeMateCourse || null;
    }

    function getSaved() {
        return (typeof saved !== "undefined" && saved) ? saved : fallbackSaved;
    }

    function buildModal() {
        if (byId("lessonModal")) return;

        var wrap = document.createElement("div");
        wrap.innerHTML =
            '<div class="modal fade" id="lessonModal" tabindex="-1" aria-hidden="true" style="z-index:1060">' +
              '<div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">' +
                '<div class="modal-content">' +
                  '<div class="modal-header">' +
                    '<div>' +
                      '<h5 class="modal-title" id="mTitle"></h5>' +
                      '<small class="text-muted" id="mMeta"></small>' +
                    '</div>' +
                    '<button type="button" class="btn-close" data-lesson-close aria-label="Close"></button>' +
                  '</div>' +
                  '<div class="modal-body">' +
                    '<p id="mDesc"></p>' +
                    '<pre id="mExample" class="p-3 rounded" style="background:#20233a;color:#fff;white-space:pre-wrap;"></pre>' +
                  '</div>' +
                  '<div class="modal-footer justify-content-between">' +
                    '<span id="mStatus" class="text-success"></span>' +
                    '<div>' +
                      '<button type="button" class="btn btn-outline-secondary me-2" data-lesson-close>Close</button>' +
                      '<button type="button" class="btn btn-outline-primary me-2" id="mNext">Next Lesson →</button>' +
                      '<button type="button" class="btn btn-brand" id="mComplete">Complete Lesson ✓</button>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>';

        document.body.appendChild(wrap.firstChild);
    }

    function showModal() {
        var el = byId("lessonModal");

        if (window.bootstrap && window.bootstrap.Modal) {
            window.bootstrap.Modal.getOrCreateInstance(el).show();
        } else {
            el.classList.add("show");
            el.style.display = "block";
            el.removeAttribute("aria-hidden");
        }
    }

    function hideModal() {
        var el = byId("lessonModal");
        if (!el) return;

        if (window.bootstrap && window.bootstrap.Modal) {
            window.bootstrap.Modal.getOrCreateInstance(el).hide();
        } else {
            el.classList.remove("show");
            el.style.display = "none";
        }
    }

    function openLesson(key) {
        var c = course();
        if (!c) {
            console.error("Lessons: course.js has not loaded on this page");
            return;
        }

        var index = Number(key);
        var lesson = c.getLesson(index);

        if (!lesson) {
            console.error("Lessons: no lesson found for", key);
            return;
        }

        buildModal();
        active = index;

        var done = c.isCompleted(index);

        byId("mTitle").textContent = lesson.title || "";
        byId("mMeta").textContent = c.getLanguage() + " · Lesson " + (index + 1) + " of " + c.getTotal();
        byId("mDesc").textContent = lesson.description || "";
        byId("mExample").textContent = lesson.example || "";
        byId("mStatus").textContent = done ? "Already completed!" : "";

        var btn = byId("mComplete");
        btn.disabled = done;
        btn.textContent = done ? "Lesson Completed ✓" : "Complete Lesson ✓";

        // No "Next" button on the last lesson
        byId("mNext").style.display = (index < c.getTotal() - 1) ? "" : "none";

        showModal();
    }

    function completeLesson() {
        var c = course();
        if (!c || active === null || c.isCompleted(active)) return;

        c.markCompleted(active);

        var s = getSaved();
        s.xp = (s.xp || 0) + 20;
        s.streak = Math.max(s.streak || 0, 1);

        try { if (typeof saveProgress === "function") saveProgress(); }
        catch (e) { console.error("saveProgress failed:", e); }

        try { if (typeof updateProgress === "function") updateProgress(); }
        catch (e) { console.error("updateProgress failed:", e); }

        c.refresh();   // redraws the cards (Done ✓) and the progress numbers

        byId("mStatus").textContent = "Congratulations! You earned 20 XP!";

        var btn = byId("mComplete");
        btn.disabled = true;
        btn.textContent = "Lesson Completed ✓";
    }

    // Capture phase: runs before any older handler
    document.addEventListener("click", function (e) {
        var t = e.target;
        if (!t || !t.closest) return;

        var openBtn = t.closest(".open-lesson");
        if (openBtn) {
            e.preventDefault();
            e.stopImmediatePropagation();
            openLesson(openBtn.getAttribute("data-lesson"));
            return;
        }

        if (t.closest("[data-lesson-close]")) {
            e.preventDefault();
            hideModal();
            return;
        }

        if (t.closest("#mNext")) {
            e.preventDefault();
            if (active !== null) openLesson(active + 1);
            return;
        }

        if (t.closest("#mComplete")) {
            e.preventDefault();
            completeLesson();
        }
    }, true);

    window.openLesson = openLesson;
    window.CodeMateLessonsReady = true;
})();
