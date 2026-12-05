document.addEventListener("DOMContentLoaded", function () {

    on("checkCodeBtn", "click", function () {

        const code = getElement("codeEditor").value.trim();
        const result = getElement("codeResult");

        result.className = "feedback-box mt-3";
        result.classList.remove("d-none", "success", "error");

        // Accept either single or double quotation marks.
        const normalized = code.replace(/\s+/g, "");
        const correct = /^print\((["'])Hello,World!\1\)$/i.test(normalized);

        if (correct) {

            result.classList.add("success");
            result.textContent = "Excellent! Your code is correct. You earned 10 XP!";

            if (!saved.practiceCompleted) {
                saved.practiceCompleted = true;
                saved.xp += 10;
                saveProgress();
                updateProgress();
            }

        } else {

            result.classList.add("error");
            result.textContent =
                'Not quite yet! Try print("Hello, World!") and check your spelling and quotation marks.';
        }
    });

    on("hintBtn", "click", function () {

        const hint = getElement("hint");

        hint.textContent =
            'Hint: Use the Python print() function. Example: print("Hello, World!")';

        hint.classList.remove("d-none");
    });

    on("resetCodeBtn", "click", function () {

        getElement("codeEditor").value = "";
        getElement("hint").classList.add("d-none");
        getElement("codeResult").classList.add("d-none");
    });

});
