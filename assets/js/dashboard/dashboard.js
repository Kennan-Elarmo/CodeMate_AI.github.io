const HOME_PAGE = "../index.html";

document.addEventListener("DOMContentLoaded", function () {


    const auth = window.CodeMateAuth;

    if (!auth || !auth.isSignedIn()) {
        window.location.replace("login.html");
        return;
    }

    const user = JSON.parse(localStorage.getItem("codemateUser")) || {};

    const fullName = user.name || "Student";
    const firstName = fullName.split(" ")[0];

    setText("userName", fullName);
    setText("welcomeName", firstName);

    function logout(event) {
        event.preventDefault();
        auth.signOut();
        window.location.href = HOME_PAGE;
    }

    on("logoutBtn", "click", logout);
    on("logoutMenu", "click", logout);

    const sidebar = getElement("sidebar");

    on("sidebarToggle", "click", function () {
        if (sidebar) sidebar.classList.toggle("open");
    });

    // Close the mobile sidebar after choosing a link
    document.querySelectorAll(".sidebar-nav a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (sidebar) sidebar.classList.remove("open");
        });
    });

    // Highlight the sidebar link of the section being viewed
    const spyLinks = Array.from(
        document.querySelectorAll('.sidebar-nav a[href^="#"]:not([href="#"])')
    );

    const spySections = spyLinks
        .map(function (link) {
            return document.querySelector(link.getAttribute("href"));
        })
        .filter(Boolean);

    if ("IntersectionObserver" in window) {

        const spy = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    spyLinks.forEach(function (link) {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === "#" + entry.target.id
                        );
                    });

                }

            });

        }, { rootMargin: "-30% 0px -60% 0px" });

        spySections.forEach(function (section) {
            spy.observe(section);
        });
    }

    // Show saved progress numbers
    updateProgress();

    // Recalculate the lesson numbers for the selected language
    // (progress.js only knows the old total of 5 lessons)
    if (window.CodeMateCourse) {
        window.CodeMateCourse.refresh();
    }
});
