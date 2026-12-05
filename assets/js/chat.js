(function () {

    if (window.__codemateChatReady) return;
    window.__codemateChatReady = true;

    function byId(id) {
        return document.getElementById(id);
    }

    // ---------- TUTOR KNOWLEDGE ----------

    const builtInAnswers = [
        { keywords: ["hello", "hi", "hey"],
          answer: "Hi! I'm CodeMate AI. Ask me about programming, Python, HTML, CSS, variables, data types, conditionals, loops, or functions." },
        { keywords: ["what is programming", "programming", "coding"],
          answer: "Programming is writing step-by-step instructions that a computer can follow. You write code in a language like Python, Java, or JavaScript, and the computer runs it to solve a problem." },
        { keywords: ["python"],
          answer: "Python is a beginner-friendly language with clean, readable syntax. Example:\n\nprint(\"Hello, World!\")" },
        { keywords: ["html"],
          answer: "HTML is the structure of a web page. It uses tags like <h1>, <p>, <img>, and <a> to describe headings, paragraphs, images, and links." },
        { keywords: ["css"],
          answer: "CSS styles your HTML: colors, fonts, spacing, and layout. Example:\n\nh1 { color: #635bdb; }" },
        { keywords: ["javascript"],
          answer: "JavaScript makes web pages interactive: clicks, forms, animations, and more. Example:\n\nconsole.log(\"Hello!\");" },
        { keywords: ["variable", "variables"],
          answer: "A variable is a named container that stores a value. Example in Python:\n\nname = \"Kennan\"\nage = 18" },
        { keywords: ["data type", "data types", "datatype", "datatypes"],
          answer: "Data types describe what kind of value you have:\n- int: whole numbers (5)\n- float: decimals (3.14)\n- string: text (\"hello\")\n- boolean: True or False" },
        { keywords: ["conditional", "conditionals", "if statement", "if else", "condition"],
          answer: "Conditional statements let your program make decisions. Example in Python:\n\nif age >= 18:\n    print(\"Adult\")\nelse:\n    print(\"Minor\")" },
        { keywords: ["loop", "loops", "for loop", "while loop"],
          answer: "Loops repeat code. Example in Python:\n\nfor i in range(5):\n    print(i)" },
        { keywords: ["function", "functions"],
          answer: "A function is a reusable block of code that does one job. Example in Python:\n\ndef greet(name):\n    return \"Hello, \" + name" }
    ];

    // Use the answers from data.js too, if they exist
    function allAnswers() {
        let fromData = [];
        try {
            if (typeof tutorAnswers !== "undefined" && Array.isArray(tutorAnswers)) {
                fromData = tutorAnswers;
            }
        } catch (e) {}
        return fromData.concat(builtInAnswers);
    }

    const fallbackAnswer =
        "Good question! I can currently explain programming, Python, HTML, CSS, JavaScript, variables, data types, conditional statements, loops, and functions. Please ask about one of these topics.";

    function escapeRegex(text) {
        return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function getAIResponse(question) {
        const text = question.toLowerCase();
        let best = null;
        let bestScore = 0;

        allAnswers().forEach(function (item) {
            (item.keywords || []).forEach(function (keyword) {
                const pattern = new RegExp("\\b" + escapeRegex(keyword.toLowerCase()) + "\\b");
                if (pattern.test(text) && keyword.length > bestScore) {
                    bestScore = keyword.length;
                    best = item.answer;
                }
            });
        });

        return best || fallbackAnswer;
    }

    // ---------- CHAT MESSAGES ----------

    function addMessage(message, sender) {
        const box = byId("chatMessages");
        if (!box) return;

        const el = document.createElement("div");
        el.classList.add("message", sender + "-message");
        el.style.whiteSpace = "pre-line";
        el.textContent = message;
