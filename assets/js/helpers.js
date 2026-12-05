// Helpers (safe on every page)
function getElement(id) {
    return document.getElementById(id);
}

// Add an event listener only if the element exists on this page
function on(id, eventName, handler) {
    const el = getElement(id);
    if (el) el.addEventListener(eventName, handler);
}

function setText(id, text) {
    const el = getElement(id);
    if (el) el.textContent = text;
}
