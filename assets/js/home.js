document.addEventListener("DOMContentLoaded", function () {

    // ---------- Navigation active link ----------

    // Skip the AI Tutor link (href="#"): "#" is not a valid selector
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

    // ---------- Dashboard needs an account ----------
    // Any link to dashboard.html goes to the dashboard only when signed in.
    // Visitors who are not signed in are sent to the login page first.

    const auth = window.CodeMateAuth; // comes from auth.js
    const signedIn = Boolean(auth && auth.isSignedIn());

    document.querySelectorAll('a[href*="dashboard.html"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            if (signedIn) return; // signed in: open the dashboard normally

            event.preventDefault();

            window.location.href = link
                .getAttribute("href")
                .replace("dashboard.html", "login.html");

        });

    });

    // Optional: show/hide buttons depending on sign-in status
    //   data-guest-only -> only visible when NOT signed in (Login, Sign up)
    //   data-user-only  -> only visible when signed in (Dashboard)
    document.querySelectorAll("[data-guest-only]").forEach(function (el) {
        el.classList.toggle("d-none", signedIn);
    });

    document.querySelectorAll("[data-user-only]").forEach(function (el) {
        el.classList.toggle("d-none", !signedIn);
    });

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
