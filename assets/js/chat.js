document.addEventListener("DOMContentLoaded", function () {

    // ---------- OPEN / CLOSE ----------

    const chatToggle = getElement("chatToggle");
    const chatWidget = getElement("chatWidget");
    const chatClose  = getElement("chatClose");

    function setChat(open) {

        if (!chatWidget || !chatToggle) return;

        chatWidget.classList.toggle("d-none", !open);

        chatToggle.innerHTML = open
            ? '<i class="bi bi-x-lg"></i>'
            : '<i class="bi bi-robot"></i>';

        if (open) {
            const question = getElement("userQuestion");
            if (question) question.focus();
        }
    }

    if (chatToggle && chatWidget) {
        chatToggle.addEventListener("click", function () {
            setChat(chatWidget.classList.contains("d-none"));
        });
    }

    if (chatClose) {
        chatClose.addEventListener("click", function () {
            setChat(false);
        });
    }

    document.querySelectorAll("[data-open-chat]").forEach(function (el) {
        el.addEventListener("click", function (event) {
            event.preventDefault();
            setChat(true);
        });
    });

    // ---------- AI TUTOR ----------

    function getAIResponse(question) {

        const text = question.toLowerCase();

        const match = tutorAnswers.find(function (item) {
            return item.keywords.some(function (keyword) {
                return text.includes(keyword);
            });
        });

        if (match) return match.answer;

        return "Good question! I can currently explain programming, Python, HTML, CSS, variables, data types, conditional statements, loops, and functions. Please ask about one of these topics.";
    }

    function addMessage(message, sender) {

        const chatMessages = getElement("chatMessages");

        if (!chatMessages) return;

        const messageElement = document.createElement("div");
        messageElement.classList.add("message", sender + "-message");
        messageElement.textContent = message;

        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function sendQuestion(question) {

        const cleanQuestion = question.trim();

        if (!cleanQuestion) return;

        addMessage(cleanQuestion, "user");

        const input = getElement("userQuestion");
        if (input) input.value = "";

        setTimeout(function () {
            addMessage(getAIResponse(cleanQuestion), "bot");
        }, 400);
    }

    on("chatForm", "submit", function (event) {
        event.preventDefault();
        sendQuestion(getElement("userQuestion").value);
    });

    document.querySelectorAll(".suggestion-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            sendQuestion(button.dataset.question);
        });
    });

});
