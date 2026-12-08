document.addEventListener("DOMContentLoaded", function () {

    var tabs = document.getElementById("languageTabs");     // language buttons
    var select = document.getElementById("language");       // optional old dropdown
    var cards = document.getElementById("lessonCards");

    if (!cards || (!tabs && !select)) return;

    var LANGUAGE_ICONS = { "Python": "🐍", "Java": "☕", "C++": "⚡", "JavaScript": "🌐" };

    var LANGUAGE_KEY = "codemateLanguage";
    var PROGRESS_KEY = "codemateLessonProgress";

    var lessonSets = (typeof lessonsByLanguage !== "undefined") ? lessonsByLanguage : null;
    var DEFAULT_LANG = (typeof DEFAULT_LANGUAGE !== "undefined") ? DEFAULT_LANGUAGE : "Python";

    var current = DEFAULT_LANG;
    var currentLessons = [];   // lessons of the selected language
    var store = {};            // { "Python": [0, 1], "Java": [0], ... } completed lesson numbers

    // Shows a clear message on the page when something is missing, instead of failing silently
    function showProblem(message) {
        console.error("Lessons: " + message);
        cards.innerHTML =
            '<div class="col-12"><div class="alert alert-danger mb-0">' +
            '<strong>The lessons could not load.</strong> ' + String(message).replace(/</g, "&lt;") +
            '</div></div>';
    }

    if (!lessonSets) {
        showProblem("data.js is missing or is the old version (no lessonsByLanguage found). Replace assets/js/shared/data.js with the new one.");
        return;
    }


    // ---------- small helpers ----------

    function setText(id, text) {
        var el = document.getElementById(id);
        if (el) el.textContent = text;
    }

    function escapeHtml(text) {
        return String(text).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }

    function pad(n) {
        return n < 10 ? "0" + n : String(n);
    }


    // ---------- saved progress (kept separately for each language) ----------

    function readStore() {
        try {
            return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
        } catch (e) {
            return {};
        }
    }

    function writeStore() {
        try {
            localStorage.setItem(PROGRESS_KEY, JSON.stringify(store));
        } catch (e) {
            console.warn("Could not save lesson progress:", e);
        }
    }

    function listFor(lang) {
        if (!Array.isArray(store[lang])) store[lang] = [];
        return store[lang];
    }

    // First run only: move progress from the old 5-lesson list to the matching Python lessons
    function migrateOldProgress() {
        var alreadyMigrated = false;
        try { alreadyMigrated = localStorage.getItem(PROGRESS_KEY) !== null; } catch (e) {}
        if (alreadyMigrated) return;

        if (typeof saved === "undefined" || !saved || !Array.isArray(saved.completed)) return;

        var oldToNew = [0, 1, 4, 7, 8]; // Intro, Variables, Conditionals, Loops, Functions
        var moved = [];

        saved.completed.forEach(function (oldIndex) {
            var n = oldToNew[oldIndex];
            if (n !== undefined && moved.indexOf(n) === -1) moved.push(n);
        });

        store.Python = moved;
        writeStore();
    }


    // ---------- progress numbers on the dashboard ----------

    function refreshStats() {
        var total = currentLessons.length;
        var done = listFor(current).filter(function (i) { return i < total; }).length;
        var percent = total ? Math.round((done / total) * 100) : 0;

        setText("dashboardProgress", percent + "%");
        setText("completedLessons", done + " / " + total);
        setText("progressPercentage", percent + "%");
        setText("progressText", done + " of " + total + " " + current + " lessons completed");

        var fill = document.getElementById("progressFill");
        if (fill) fill.style.width = percent + "%";
    }


    // ---------- lesson cards ----------

    function render() {
        var done = listFor(current);

        cards.innerHTML = currentLessons.map(function (lesson, index) {
            var finished = done.indexOf(index) !== -1;

            return '' +
                '<div class="col-md-6 col-xl-4">' +
                  '<div class="card course-card h-100">' +
                    '<div class="course-icon">' + escapeHtml(lesson.icon || "📘") + '</div>' +
                    '<div class="card-body">' +
                      '<span class="badge bg-brand">Lesson ' + pad(index + 1) + '</span>' +
                      (finished ? ' <span class="badge bg-success">Done ✓</span>' : '') +
                      '<h5>' + escapeHtml(lesson.title) + '</h5>' +
                      '<p>' + escapeHtml(lesson.summary || "") + '</p>' +
                      '<button type="button" class="btn btn-outline-primary btn-sm open-lesson" data-lesson="' + index + '">' +
                        (finished ? "Review Lesson" : "Start Lesson") +
                      '</button>' +
                    '</div>' +
                  '</div>' +
                '</div>';
        }).join("");

        setText("lessonCount", currentLessons.length + " " + current + " lessons");

        renderTabs();
        renderSummary();
    }


    // ---------- language buttons ----------

    function renderTabs() {
        if (!tabs) return;

        tabs.innerHTML = Object.keys(lessonSets).map(function (language) {
            var active = language === current;
            var count = lessonSets[language].length;

            return '<button type="button" role="tab" aria-selected="' + active + '" ' +
                       'class="btn ' + (active ? "btn-brand" : "btn-outline-secondary") + '" ' +
                       'data-language="' + escapeHtml(language) + '">' +
                     (LANGUAGE_ICONS[language] || "📘") + " " + escapeHtml(language) +
                     ' <span class="badge ' + (active ? "bg-light text-dark" : "bg-secondary") + ' ms-1">' + count + '</span>' +
                   '</button>';
        }).join("");
    }


    // ---------- summary + Start Learning button ----------

    function renderSummary() {
        var box = document.getElementById("courseSummary");
        if (!box) return;

        var total = currentLessons.length;
        var done = listFor(current);
        var doneCount = done.filter(function (i) { return i < total; }).length;
        var percent = total ? Math.round((doneCount / total) * 100) : 0;

        // first lesson that is not completed yet
        var next = -1;
        for (var i = 0; i < total; i++) {
            if (done.indexOf(i) === -1) { next = i; break; }
        }

        var label, target;
        if (next === -1) {
            label = "Review Lessons";
            target = 0;
        } else if (doneCount === 0) {
            label = "Start Learning";
            target = next;
        } else {
            label = "Continue: Lesson " + (next + 1);
            target = next;
        }

        box.innerHTML =
            '<div class="dash-card">' +
              '<div class="dash-card-body d-flex flex-wrap align-items-center justify-content-between gap-3">' +
                '<div class="flex-grow-1">' +
                  '<h5 class="mb-1">' + (LANGUAGE_ICONS[current] || "") + " " + escapeHtml(current) + ' lessons</h5>' +
                  '<p class="text-muted mb-2">' + total + ' lessons · ' + doneCount + ' completed</p>' +
                  '<div class="progress" style="height:8px;">' +
                    '<div class="progress-bar" style="width:' + percent + '%"></div>' +
                  '</div>' +
                '</div>' +
                '<button type="button" class="btn btn-brand btn-lg open-lesson" data-lesson="' + target + '">' +
                  escapeHtml(label) +
                '</button>' +
              '</div>' +
            '</div>';
    }


    // ---------- switching language ----------

    function useLanguage(language) {
        if (!lessonSets[language]) language = DEFAULT_LANG;
        if (!lessonSets[language]) language = Object.keys(lessonSets)[0];

        current = language;
        currentLessons = lessonSets[language];

        // keep the shared `lessons` list in sync (older code reads it). Ignored if it cannot be changed.
        try { lessons = currentLessons; } catch (e) {}

        // Let progress.js see this language's completed list
        if (typeof saved !== "undefined" && saved) {
            saved.completed = listFor(language);
        }

        if (select) select.value = language;
        try { localStorage.setItem(LANGUAGE_KEY, language); } catch (e) {}

        render();
        refreshStats();
    }


    // ---------- auto start learning ----------
    // Opens the lesson pop-up at the first unfinished lesson
    // (Lesson 1 if nothing is done yet, or if every lesson is done).

    function startLearning() {
        var total = currentLessons.length;
        if (!total) return;

        var done = listFor(current);
        var target = 0;
        for (var i = 0; i < total; i++) {
            if (done.indexOf(i) === -1) { target = i; break; }
        }

        // scroll to the lessons so the student sees the cards behind the pop-up
        var section = document.getElementById("courses");
        if (section && section.scrollIntoView) section.scrollIntoView({ behavior: "smooth" });

        // open the lesson pop-up (defined in lessons.js)
        if (typeof window.openLesson === "function") window.openLesson(target);
    }


    // ---------- start ----------

    store = readStore();
    migrateOldProgress();
    store = readStore();

    // progress.js writes its own "x / 5" text whenever it updates the page.
    // Wrap it so the numbers are always recalculated for the selected language.
    try {
        if (typeof updateProgress === "function") {
            var originalUpdateProgress = updateProgress;
            updateProgress = function () {
                var result = originalUpdateProgress.apply(this, arguments);
                refreshStats();
                return result;
            };
        }
    } catch (e) {
        console.warn("Could not wrap updateProgress:", e);
    }

    // Used by lessons.js and dashboard.js
    window.CodeMateCourse = {
        getLanguage: function () { return current; },
        getTotal: function () { return currentLessons.length; },
        getLesson: function (index) { return currentLessons[index]; },
        isCompleted: function (index) { return listFor(current).indexOf(index) !== -1; },
        markCompleted: function (index) {
            var list = listFor(current);
            if (list.indexOf(index) === -1) {
                list.push(index);
                writeStore();
            }
        },
        refresh: function () {
            render();
            refreshStats();
        }
    };

    var startLanguage = DEFAULT_LANG;
    try { startLanguage = localStorage.getItem(LANGUAGE_KEY) || DEFAULT_LANG; } catch (e) {}

    try {
        useLanguage(startLanguage);
    } catch (e) {
        showProblem("something went wrong while building the lesson cards (" + e.message + ").");
        return;
    }

    // lessons.js opens the lesson pop-up. Warn clearly if it is the old version.
    if (!window.CodeMateLessonsReady) {
        cards.insertAdjacentHTML("beforebegin",
            '<div class="alert alert-warning">Lessons cannot open yet because <strong>lessons.js</strong> is the old version. ' +
            'Replace assets/js/shared/lessons.js with the new one.</div>');
    }

    if (tabs) {
        tabs.addEventListener("click", function (event) {
            var button = event.target.closest ? event.target.closest("[data-language]") : null;
            if (button) {
                useLanguage(button.getAttribute("data-language"));
                startLearning();
            }
        });
    }

    if (select) {
        // only "change" (not "input" too), otherwise the pop-up would open twice
        select.addEventListener("change", function () {
            useLanguage(select.value);
            startLearning();
        });
    }

});
