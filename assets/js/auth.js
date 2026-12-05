// Shared by login.js and signup.js

// Where to go after a successful sign in / sign up (login.html and dashboard.html are both in /pages)
const REDIRECT_URL = 'dashboard.html';
const SWITCH_MS = 750; // keep in sync with --slide in style.css

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
let errorCount = 0;

const rules = {
    text: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
    email: (v) => {
        if (!v.trim()) return 'Please enter your email.';
        return EMAIL_RE.test(v.trim()) ? '' : 'Enter a valid email address.';
    },
    password: (v, isSignUp) => {
        if (!v) return 'Please enter your password.';
        return isSignUp && v.length < 8 ? 'Use at least 8 characters.' : '';
    },
};

/* ---------- Slide between Sign in and Sign up ---------- */
function initSlideSwitch() {
    const container = document.querySelector('.container');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stacked = window.matchMedia('(max-width: 760px)');
    const switchLink = document.querySelector('.overlay .btn-light');
    let switching = false;

    if (!container || !switchLink) return;

    switchLink.addEventListener('click', (e) => {
        // Let new-tab clicks and plain navigation (small screens, reduced motion) work normally
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
        if (reduceMotion.matches || stacked.matches) return;

        e.preventDefault();
        if (switching) return;
        switching = true;
        container.classList.add('is-switching');

        const href = switchLink.href;
        setTimeout(() => { window.location.href = href; }, SWITCH_MS);
    });

    // Back button restores the page from cache: reset the animation state
    window.addEventListener('pageshow', (e) => {
        if (e.persisted) {
            switching = false;
            container.classList.remove('is-switching');
        }
    });
}

/* ---------- Validation ---------- */
function setError(input, message) {
    let note = input.nextElementSibling;
    if (!note || !note.classList.contains('error')) {
        if (!message) return;
        note = document.createElement('p');
        note.className = 'error';
        note.id = 'error-' + (++errorCount);
        note.setAttribute('role', 'alert');
        input.insertAdjacentElement('afterend', note);
        input.setAttribute('aria-describedby', note.id);
    }
    note.textContent = message;
    note.hidden = !message;
    input.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

/* ---------- Remember who signed in (used by the dashboard) ---------- */
function saveUser(form, isSignUp) {
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput ? emailInput.value.trim() : '';

    let account = null;
    try {
        account = JSON.parse(localStorage.getItem('codemateAccount'));
    } catch (error) {
        account = null;
    }

    let name = '';

    if (isSignUp) {
        // Sign up: join all name fields (first + last name)
        name = Array.from(form.querySelectorAll('input[type="text"]'))
            .map((input) => input.value.trim())
            .filter(Boolean)
            .join(' ');

        localStorage.setItem('codemateAccount', JSON.stringify({ name: name, email: email }));
    } else if (account && account.email &&
               account.email.toLowerCase() === email.toLowerCase()) {
        // Login with the email that signed up on this browser
        name = account.name;
    } else {
        // Fallback: use the part of the email before the @
        const local = email.split('@')[0] || 'Student';
        name = local.charAt(0).toUpperCase() + local.slice(1);
    }

    localStorage.setItem('codemateUser', JSON.stringify({ name: name || 'Student', email: email }));
}

function initForm(form, isSignUp) {
    if (!form) return;
    const fields = Array.from(form.querySelectorAll('input.input'));

    const check = (input) => {
        const rule = rules[input.type];
        const message = rule ? rule(input.value, isSignUp) : '';
        setError(input, message);
        return !message;
    };

    fields.forEach((input) => {
        input.addEventListener('input', () => {
            if (input.classList.contains('is-invalid')) check(input);
        });
        input.addEventListener('blur', () => {
            if (input.value) check(input);
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const results = fields.map(check);
        const firstBad = results.indexOf(false);
        if (firstBad !== -1) {
            fields[firstBad].focus();
            return;
        }

        const button = form.querySelector('button[type="submit"]');
        button.disabled = true;
        button.textContent = isSignUp ? 'Creating account...' : 'Signing in...';

        // Save the signed-in user so the dashboard can show their name
        saveUser(form, isSignUp);

        // TODO: send the form to your backend here, then redirect when it succeeds.
        setTimeout(() => { window.location.href = REDIRECT_URL; }, 600);
    });
}

/* "Forgot your password?" has no page yet: stop it jumping to the top */
function initForgotLink() {
    document.querySelectorAll('a.forgot[href="#"]').forEach((link) => {
        link.addEventListener('click', (e) => e.preventDefault());
    });
}
