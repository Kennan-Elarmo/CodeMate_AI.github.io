document.addEventListener("DOMContentLoaded", function () {

    function updateCourse() {

        const language = getElement("language").value;
        const level = getElement("level").value;

        document.querySelectorAll("#lessonCards .badge").forEach(function (badge, index) {
            badge.textContent = "Lesson 0" + (index + 1) + " · " + level;
        });

        console.log("Selected language:", language, "Level:", level);
    }

    on("language", "change", updateCourse);
    on("level", "change", updateCourse);

});
