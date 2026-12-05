(function () {
    'use strict';

    // =================================
    // SETTINGS
    // =================================

    const LOGIN_PAGE = 'login.html';
    const REDIRECT_URL = 'dashboard.html'; // all pages are in /pages
    const SWITCH_MS = 750;                 // keep in sync with --slide in style.css

    const ACCOUNTS_KEY = 'codemateAccounts';
    const USER_KEY = 'codemateUser';

    // Is this script protecting the page (dashboard)?
    const protectPage = Boolean(
        document.currentScript && document.currentScript.hasAttribute('data-protect')
    );


    // =================================
    // 1. DASHBOARD LOCK (runs right away)
    // =================================

    // Signed in = a saved user whose account really exists.
    // (Old or fake "codemateUser" entries without an account do NOT unlock anything.)
    function isSignedIn() {
        try {
            const user = JSON.parse(localStorage.getItem(USER_KEY));
            if (!user || !user.email) return false;
            return Boolean(getAccounts()[user.email.toLowerCase()]);
        } catch (error) {
            return false;
        }
    }

    function signOut() {
        localStorage.removeItem(USER_KEY);
    }

    // Other scripts (dashboard.js) use this to ask "is someone signed in?"
    window.CodeMateAuth = { isSignedIn: isSignedIn, signOut: signOut };

    function lockPage() {
        document.documentElement.classList.add('locked');
    }

    function unlockPage() {
        document.documentElement.classList.remove('locked');
    }

    // ---------------------------------
    // LOG OUT (button on the dashboard)
    // ---------------------------------

    // Any element with data-logout or id="logoutBtn" logs the user out
    document.addEventListener('click', function (event) {
        const button = event.target.closest('[data-logout], #logoutBtn');
        if (!button) return;

        event.preventDefault();
        signOut();
        window.location.replace(LOGIN_PAGE);
    });

    // If the dashboard has no Log Out button yet, add one (top-right corner)
    function addLogoutButton() {
        if (document.querySelector('[data-logout], #logoutBtn')) return;

        const button = document.createElement('button');
        button.type = 'button';
        button.id = 'logoutBtn';
        button.textContent = 'Log Out';
        button.style.cssText =
            'position:fixed;top:16px;right:16px;z-index:9999;padding:10px 18px;' +
            'border:0;border-radius:999px;background:#635bdb;color:#fff;' +
            'font:600 14px "DM Sans",sans-serif;cursor:pointer;' +
            'box-shadow:0 6px 18px rgba(99,91,219,.35);';
        document.body.appendChild(button);
    }

    if (protectPage) {

        // Hide the page right away so nothing flashes before the check
        const style = document.createElement('style');
        style.textContent = 'html.locked body { visibility: hidden; }';
        document.head.appendChild(style);

        lockPage();

        if (isSignedIn()) {
            unlockPage();
        } else {
            signOut(); // clear any leftover fake/old login
            window.location.replace(LOGIN_PAGE);
        }

        // Add the Log Out button once the page is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', addLogoutButton);
        } else {
            addLogoutButton();
        }

        // Back/forward button can show an old cached copy (e.g. after logout)
        window.addEventListener('pageshow', function (event) {
            if (!event.persisted) return;

            if (isSignedIn()) {
                unlockPage();
            } else {
                lockPage();
                window.location.replace(LOGIN_PAGE);
            }
        });

        // Logging out in another tab locks this one too
        window.addEventListener('storage', function (event) {
            if (event.key === USER_KEY && !isSignedIn()) {
                lockPage();
                window.location.replace(LOGIN_PAGE);
            }
        });

        return; // nothing else to do on the dashboard
    }


    // =================================
    // 2. ACCOUNTS (stored in this browser)
    // =================================

    function getAccounts() {
        try {
            return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || {};
        } catch (error) {
            return {};
        }
    }

    function saveAccounts(accounts) {
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    }

    function randomSalt() {
        const bytes = new Uint8Array(8);
        crypto.getRandomValues(bytes);
        return Array.from(bytes).map(function (b) {
            return b.toString(16).padStart(2, '0');
        }).join('');
    }

    // The password is never stored as plain text, only a salted hash
    async function hashPassword(password, salt) {
        const data = new TextEncoder().encode(salt + password);

        if (window.crypto && crypto.subtle) {
            const buffer = await crypto.subtle.digest('SHA-256', data);
            return Array.from(new Uint8Array(buffer)).map(function (b) {
                return b.toString(16).padStart(2, '0');
            }).join('');
        }

        // Fallback for browsers without crypto.subtle (not secure, demo only)
        let h = 5381;
        data.forEach(function (b) { h = ((h << 5) + h + b) >>> 0; });
        return 'x' + h.toString(16);
    }

    // UNLOCK the dashboard: it opens only when "codemateUser" exists
    function unlockDashboard(account) {
        localStorage.setItem(
            USER_KEY,
            JSON.stringify({ name: account.name || 'Student', email: account.email })
        );
        window.location.href = REDIRECT_URL;
    }


    // =================================
    // 3. VALIDATION
    // =================================

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let errorCount = 0;

    const rules = {
        text: function (v) {
            return v.trim().length >= 2 ? '' : 'Please enter your name.';
        },
        email: function (v) {
            if (!v.trim()) return 'Please enter your email.';
            return EMAIL_RE.test(v.trim()) ? '' : 'Enter a valid email address.';
        },
        password: function (v, isSignUp) {
            if (!v) return 'Please enter your password.';
            return isSignUp && v.length < 8 ? 'Use at least 8 characters.' : '';
        }
    };

    function setError(input, message) {
        // A checkbox sits inside a label: show its error after the label
        const anchor = input.type === 'checkbox' ? (input.closest('label') || input) : input;
        let note = anchor.nextElementSibling;

        if (!note || !note.classList.contains('error')) {
            if (!message) return;
            note = document.createElement('p');
            note.className = 'error';
            note.id = 'error-' + (++errorCount);
            note.setAttribute('role', 'alert');
            anchor.insertAdjacentElement('afterend', note);
            input.setAttribute('aria-describedby', note.id);
        }

        note.textContent = message;
        note.hidden = !message;
        input.classList.toggle('is-invalid', Boolean(message));
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }


    // =================================
    // 4. SIGN UP and LOG IN
    // =================================

    // Sign up: create the account, then unlock
    async function signUp(form) {
        const emailInput = form.querySelector('input[type="email"]');
        const passwordInput = form.querySelector('input[type="password"]');

        const email = emailInput.value.trim();
        const key = email.toLowerCase();

        // Join all name fields (first + last name)
        const name = Array.from(form.querySelectorAll('input[type="text"]'))
            .map(function (input) { return input.value.trim(); })
            .filter(Boolean)
            .join(' ');

        const accounts = getAccounts();

        if (accounts[key]) {
            setError(emailInput, 'An account with this email already exists. Please sign in.');
            emailInput.focus();
            return false;
        }

        const salt = randomSalt();
        const hash = await hashPassword(passwordInput.value, salt);

        const courseSelect = form.querySelector('select');
        const course = courseSelect ? courseSelect.value : '';

        accounts[key] = { name: name, email: email, course: course, salt: salt, hash: hash };
        saveAccounts(accounts);

        unlockDashboard(accounts[key]);
        return true;
    }

    // Log in: check the account, then unlock
    async function logIn(form) {
        const emailInput = form.querySelector('input[type="email"]');
        const passwordInput = form.querySelector('input[type="password"]');

        const email = emailInput.value.trim();
        const account = getAccounts()[email.toLowerCase()];

        if (!account) {
            setError(emailInput, 'No account found with this email. Please sign up first.');
            emailInput.focus();
            return false;
        }

        const hash = await hashPassword(passwordInput.value, account.salt);

        if (hash !== account.hash) {
            setError(passwordInput, 'Incorrect password. Please try again.');
            passwordInput.focus();
            return false;
        }

        unlockDashboard(account);
        return true;
    }

    function initForm(form, isSignUp) {
        if (!form) return;

        // Sign up only: confirm password, course and terms
        const passwordInputs = form.querySelectorAll('input[type="password"]');
        const passwordInput = passwordInputs[0];
        const confirmInput = isSignUp && passwordInputs.length > 1 ? passwordInputs[1] : null;
        const courseSelect = isSignUp ? form.querySelector('select') : null;
        const termsBox = isSignUp ? form.querySelector('input[type="checkbox"][name="terms"]') : null;

        // Every field that must be valid, in page order
        const fields = Array.from(
            form.querySelectorAll('input.input, select, input[type="checkbox"][name="terms"]')
        ).filter(function (el) {
            return el.matches('input.input') || el === courseSelect || el === termsBox;
        });

        function check(input) {
            let message = '';

            if (input === confirmInput) {
                if (!input.value) message = 'Please confirm your password.';
                else if (input.value !== passwordInput.value) message = 'Passwords do not match.';
            } else if (input === courseSelect) {
                if (!input.value) message = 'Please choose your course.';
            } else if (input === termsBox) {
                if (!input.checked) message = 'Please accept the Terms & Conditions.';
            } else {
                const rule = rules[input.type];
                message = rule ? rule(input.value, isSignUp) : '';
            }

            setError(input, message);
            return !message;
        }

        fields.forEach(function (input) {
            const recheck = function () {
                if (input.classList.contains('is-invalid')) check(input);
            };
            input.addEventListener('input', recheck);
            input.addEventListener('change', recheck);
            input.addEventListener('blur', function () {
                if (input.value && input.type !== 'checkbox') check(input);
            });
        });

        // Changing the password re-checks the confirm field
        if (confirmInput) {
            passwordInput.addEventListener('input', function () {
                if (confirmInput.value) check(confirmInput);
            });
        }

        form.addEventListener('submit', async function (e) {
            e.preventDefault();

            const results = fields.map(check);
            const firstBad = results.indexOf(false);

            if (firstBad !== -1) {
                fields[firstBad].focus();
                return;
            }

            const button = form.querySelector('button[type="submit"]');
            const originalText = button.textContent;
            button.disabled = true;
            button.textContent = isSignUp ? 'Creating account...' : 'Signing in...';

            let success = false;

            try {
                success = isSignUp ? await signUp(form) : await logIn(form);
            } catch (error) {
                console.error(error);
            }

            // Wrong details: stay on the page and let the user try again
            if (!success) {
                button.disabled = false;
                button.textContent = originalText;
            }
        });
    }


    // =================================
    // 5. PAGE EXTRAS
    // =================================

    // Slide between Sign in and Sign up
    function initSlideSwitch() {
        const container = document.querySelector('.container');
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const stacked = window.matchMedia('(max-width: 760px)');
        const switchLink = document.querySelector('.overlay .btn-light');
        let switching = false;

        if (!container || !switchLink) return;

        switchLink.addEventListener('click', function (e) {
            // Let new-tab clicks and plain navigation (small screens, reduced motion) work normally
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
            if (reduceMotion.matches || stacked.matches) return;

            e.preventDefault();
            if (switching) return;
            switching = true;
            container.classList.add('is-switching');

            const href = switchLink.href;
            setTimeout(function () { window.location.href = href; }, SWITCH_MS);
        });

        // Back button restores the page from cache: reset the animation state
        window.addEventListener('pageshow', function (e) {
            if (e.persisted) {
                switching = false;
                container.classList.remove('is-switching');
            }
        });
    }

    // "Forgot your password?" has no page yet: stop it jumping to the top
    function initForgotLink() {
        document.querySelectorAll('a.forgot[href="#"]').forEach(function (link) {
            link.addEventListener('click', function (e) { e.preventDefault(); });
        });
    }


    // =================================
    // 6. START (login and sign up pages)
    // =================================

    document.addEventListener('DOMContentLoaded', function () {

        // Each call does nothing if its form is not on this page
        initSlideSwitch();
        initForm(document.getElementById('signInForm'), false);
        initForm(document.getElementById('signUpForm'), true);
        initForgotLink();

    });

})();
