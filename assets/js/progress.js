const STORAGE_KEY = "codemateProgress";

let saved = {};

try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
} catch (error) {
    saved = {};
}

if (!Array.isArray(saved.completed)) saved.completed = [];
if (typeof saved.xp !== "number") saved.xp = saved.completed.length * 20;
if (typeof saved.streak !== "number") saved.streak = 0;

function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}

// Update progress numbers (skips anything not on this page)
function updateProgress() {

    const completed = saved.completed.length;
    const percentage = Math.round((completed / lessons.length) * 100);

    setText("dashboardProgress", percentage + "%");
    setText("completedLessons", completed + " / " + lessons.length);
    setText("learningStreak", saved.streak + " Days");
    setText("totalXP", saved.xp + " XP");
    setText("progressPercentage", percentage + "%");
    setText("progressText", completed + " of " + lessons.length + " lessons completed");

    const progressFill = getElement("progressFill");

    if (progressFill) {
        progressFill.style.width = percentage + "%";
        progressFill.setAttribute("aria-valuenow", percentage);
    }

    // Module progress list
    const progressLessons = getElement("progressLessons");

    if (!progressLessons) return;

    let progressHTML = "";

    lessons.forEach(function (lesson, index) {

        const isCompleted = saved.completed.includes(index);

        progressHTML += `
            <div class="module-row">

                <div>
                    <strong>
                        ${index + 1}. ${lesson.title}
                    </strong>

                    <br>

                    <small>
                        ${isCompleted ? "Completed" : "Not completed yet"}
                    </small>
                </div>

                <span class="${isCompleted ? "text-success" : "text-muted"}">
                    ${isCompleted ?
                        '<i class="bi bi-check-circle-fill"></i>' :
                        '<i class="bi bi-circle"></i>'}
                </span>

            </div>
        `;
    });

    progressLessons.innerHTML = progressHTML;
}
