let activeLesson = null;

function openLesson(index) {

    const viewer = getElement("lessonViewer");

    if (!viewer) return;

    activeLesson = Number(index);

    const lesson = lessons[activeLesson];

    if (!lesson) return;

    setText("lessonTitle", lesson.title);
    setText("lessonDescription", lesson.description);
    setText("lessonExample", lesson.example);

    const completed = saved.completed.includes(activeLesson);

    setText("lessonStatus", completed ? "Already completed!" : "");

    const completeBtn = getElement("completeLessonBtn");

    if (completeBtn) {
        completeBtn.disabled = completed;
        completeBtn.textContent =
            completed ? "Lesson Completed ✓" : "Complete Lesson ✓";
    }

    viewer.classList.remove("d-none");

    viewer.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

document.addEventListener("DOMContentLoaded", function () {

    // Connect lesson buttons
    document.querySelectorAll(".open-lesson").forEach(function (button) {
        button.addEventListener("click", function () {
            openLesson(button.dataset.lesson);
        });
    });

    // Close lesson
    on("closeLesson", "click", function () {
        getElement("lessonViewer").classList.add("d-none");
    });

    // Complete lesson
    on("completeLessonBtn", "click", function () {

        if (activeLesson === null) return;

        if (saved.completed.includes(activeLesson)) return;

        saved.completed.push(activeLesson);
        saved.xp += 20;
        saved.streak = Math.max(saved.streak, 1);

        saveProgress();
        updateProgress();

        setText("lessonStatus", "Congratulations! You earned 20 XP!");

        const completeBtn = getElement("completeLessonBtn");
        completeBtn.disabled = true;
        completeBtn.textContent = "Lesson Completed ✓";
    });

});
