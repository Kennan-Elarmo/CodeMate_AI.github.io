// ============================================================
// chat.js - CodeMate AI floating chatbot (complete file)
// Replace your whole old chat.js with this one.
// Needs data.js loaded first (lessonsByLanguage, tutorAnswers).
// Opening and closing the chat window is handled by the small
// inline script in dashboard.html, so this file does not do that.
// ============================================================

(function () {
    "use strict";

    if (window.__codemateChatV2) return;
    window.__codemateChatV2 = true;

    function byId(id) {
        return document.getElementById(id);
    }


    // ---------- BASIC ANSWERS ----------

    const builtInAnswers = [
        { keywords: ["hello", "hi", "hey"],
          answer: "Hi! I'm CodeMate AI. Ask me about programming, Python, Java, C++, JavaScript, variables, data types, conditionals, loops, or functions." },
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

    // Answers from data.js too, if they exist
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
        "Good question! I can explain programming, Python, Java, C++, JavaScript, variables, data types, input, operators, conditionals, switch, loops, functions, arrays, lists, dictionaries, and classes. " +
        "You can also ask for a lesson by number, like \"lesson 5 in Java\", or ask me to \"show lessons\".";


    // ---------- MATCHING HELPERS ----------

    function escapeRegex(text) {
        return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    // Whole word or phrase, with simple plurals (loop -> loops).
    // Also works for keywords like "c++".
    function wordRegex(keyword) {
        const k = keyword.toLowerCase().trim();
        const plural = /[a-z]$/.test(k) ? "(?:e?s)?" : "";
        return new RegExp("(^|\\W)" + escapeRegex(k) + plural + "(?=$|\\W)");
    }


    // ---------- LESSON KNOWLEDGE (from data.js) ----------

    const LANGUAGE_WORDS = {
        "Python":     ["python"],
        "Java":       ["java"],
        "C++":        ["c++", "cpp"],
        "JavaScript": ["javascript", "js"]
    };

    // ask = words a student might use, title = which lesson titles they point to
    const LESSON_TOPICS = [
        { ask: ["introduction", "intro", "first program", "hello world", "hello, world"], title: /^intro/i },
        { ask: ["variable", "data type", "datatype"],                                      title: /variable|data type/i },
        { ask: ["user input", "input", "scanner", "prompt", "cin", "getline"],             title: /input/i },
        { ask: ["arithmetic", "calculation"],                                              title: /arithmetic/i },
        { ask: ["comparison", "logical", "and or not"],                                    title: /comparison|logical/i },
        { ask: ["conditional", "condition", "if statement", "if else", "if-else", "elif", "else if"], title: /conditional|if, else/i },
        { ask: ["switch"],                                                                 title: /switch/i },
        { ask: ["loop", "for loop", "while loop", "while"],                                title: /loop/i },
        { ask: ["function", "method", "def"],                                              title: /function|method/i },
        { ask: ["array", "list", "vector"],                                                title: /array|list|vector/i },
        { ask: ["dictionary", "key-value", "key value"],                                   title: /dictionar/i },
        { ask: ["class", "object", "oop", "object-oriented", "constructor"],               title: /class|object|constructor/i },
        { ask: ["document object model", "dom"],                                           title: /dom/i }
    ];

    function lessonData() {
        try {
            if (typeof lessonsByLanguage !== "undefined" && lessonsByLanguage) return lessonsByLanguage;
        } catch (e) {}
        return null;
    }

    function detectLanguage(text) {
        const names = Object.keys(LANGUAGE_WORDS);
        for (let i = 0; i < names.length; i++) {
            const found = LANGUAGE_WORDS[names[i]].some(function (word) {
                return wordRegex(word).test(text);
            });
            if (found) return names[i];
        }
        return null;
    }

    // The language chosen on the dashboard, or Python
    function selectedLanguage() {
        try {
            if (window.CodeMateCourse && window.CodeMateCourse.getLanguage) {
                return window.CodeMateCourse.getLanguage();
            }
        } catch (e) {}
        return "Python";
    }

    function formatLesson(language, index, lesson, showTip) {
        let reply =
            language + " · Lesson " + (index + 1) + ": " + lesson.title + "\n\n" +
            lesson.description + "\n\n" +
            "Example:\n" + lesson.example;

        if (showTip) {
            reply += "\n\n(This is the " + language + " lesson. Add the language to your question, like \"loops in Java\", to see another one.)";
        }
        return reply;
    }

    function lessonReply(text) {
        const data = lessonData();
        if (!data) return null;

        const askedLanguage = detectLanguage(text);
        const language = askedLanguage || selectedLanguage();
        const list = data[language] || data.Python;
        if (!list) return null;

        // 1. "show lessons", "list lessons", "what lessons are available"
        if (/\b(list|show|all|available|what)\b.*\blessons\b|\blessons\b.*\b(available|list)\b/.test(text) &&
            !/\blesson\s*#?\d/.test(text)) {
            return language + " lessons:\n" + list.map(function (lesson, i) {
                return (i + 1) + ". " + lesson.title;
            }).join("\n") + "\n\nAsk for one by number, like \"lesson 3\", or by topic, like \"loops\".";
        }

        // 2. "lesson 5", "lesson 3 in java"
        const numberMatch = text.match(/\blesson\s*#?(\d{1,2})\b/);
        if (numberMatch) {
            const index = Number(numberMatch[1]) - 1;
            if (list[index]) {
                return formatLesson(language, index, list[index], !askedLanguage);
            }
            return language + " has " + list.length + " lessons. Pick a number from 1 to " + list.length + ".";
        }

        // 3. a topic: "explain loops", "what are variables", "switch in c++"
        let best = null;
        let bestLength = 0;

        LESSON_TOPICS.forEach(function (topic) {
            topic.ask.forEach(function (word) {
                if (wordRegex(word).test(text) && word.length > bestLength) {
                    best = { topic: topic, word: word };
                    bestLength = word.length;
                }
            });
        });

        if (!best) return null;

        const matches = [];
        list.forEach(function (lesson, index) {
            if (best.topic.title.test(lesson.title)) matches.push(index);
        });
        if (!matches.length) return null;   // e.g. Python has no switch lesson

        // If several lessons fit (JavaScript: Variables / Data Types), prefer the one named in the question
        const word = best.word.toLowerCase();
        let chosen = matches[0];
        for (let i = 0; i < matches.length; i++) {
            if (list[matches[i]].title.toLowerCase().indexOf(word) !== -1) {
                chosen = matches[i];
                break;
            }
        }

        return formatLesson(language, chosen, list[chosen], !askedLanguage);
    }


    // ---------- CHOOSING THE ANSWER ----------

    function getAIResponse(question) {
        const text = question.toLowerCase();

        // Lessons first: they have the full explanation and a code example
        try {
            const fromLessons = lessonReply(text);
            if (fromLessons) return fromLessons;
        } catch (e) {
            console.error("Chat: lesson answer failed:", e);
        }

        // Otherwise the longest matching keyword wins
        let best = null;
        let bestScore = 0;

        allAnswers().forEach(function (item) {
            (item.keywords || []).forEach(function (keyword) {
                const length = keyword.trim().length;
                if (length > bestScore && wordRegex(keyword).test(text)) {
                    bestScore = length;
                    best = item.answer;
                }
            });
        });

        return best || fallbackAnswer;
    }


    // ---------- CHAT WINDOW ----------

    function addMessage(message, sender) {
        const box = byId("chatMessages");
        if (!box) return null;

        const el = document.createElement("div");
        el.classList.add("message", sender + "-message");
        el.style.whiteSpace = "pre-wrap";   // keeps code indentation
        el.textContent = message;

        box.appendChild(el);
        box.scrollTop = box.scrollHeight;
        return el;
    }

    function sendQuestion(question) {
        question = (question || "").trim();
        if (!question) return;

        addMessage(question, "user");

        const typing = addMessage("Typing...", "bot");

        setTimeout(function () {
            let reply;
            try {
                reply = getAIResponse(question);
            } catch (e) {
                console.error("Chat: could not answer:", e);
                reply = fallbackAnswer;
            }

            if (typing) {
                typing.textContent = reply;
                const box = byId("chatMessages");
                if (box) box.scrollTop = box.scrollHeight;
            } else {
                addMessage(reply, "bot");
            }
        }, 350);
    }

    function setup() {
        const form = byId("chatForm");
        const input = byId("userQuestion");

        if (!form || !input) {
            console.error("Chat: #chatForm or #userQuestion not found");
            return;
        }

        // Capture phase, so an older handler cannot answer a second time
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            event.stopImmediatePropagation();

            const question = input.value;
            input.value = "";
            sendQuestion(question);
        }, true);

        input.addEventListener("keydown", function (event) {
            if (event.key !== "Enter") return;

            event.preventDefault();
            event.stopImmediatePropagation();

            const question = input.value;
            input.value = "";
            sendQuestion(question);
        }, true);

        document.addEventListener("click", function (event) {
            const target = event.target;
            if (!target || !target.closest) return;

            const chip = target.closest(".suggestion-btn");
            if (!chip) return;

            event.preventDefault();
            event.stopImmediatePropagation();
            sendQuestion(chip.getAttribute("data-question") || chip.textContent);
        }, true);

        console.log("CodeMate chat ready");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", setup);
    } else {
        setup();
    }

    window.CodeMateChat = { getAIResponse: getAIResponse };
})();
