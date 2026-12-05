document.addEventListener("DOMContentLoaded", function () {

    // ---------- Navigation active link ----------
    const navLinks = document.querySelectorAll(
        '.navbar .nav-link[href^="#"]:not([data-open-chat])'
    );

    const sections = Array.from(navLinks)
        .map(function (link) {
            return document.querySelector(link.getAttribute("href"));
        })
        .filter(Boolean);

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    navLinks.forEach(function (link) {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === "#" + entry.target.id
                        );
                    });

                }

            });

        }, { rootMargin: "-30% 0px -60% 0px" });

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }

    // ---------- Contact form ----------

    on("contactForm", "submit", function (event) {

        event.preventDefault();

        setText(
            "contactStatus",
            "Thank you! Your message has been recorded in this demo. No email was sent."
        );

        getElement("contactForm").reset();
    });

});
