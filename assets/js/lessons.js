(function () {
  "use strict";

  // Backup lesson content, used only if lessons in data.js is missing or empty
  var FALLBACK = [
    {
      title: "Introduction to Programming",
      description: "Programming means giving a computer step-by-step instructions to solve a problem.",
      example: 'print("Hello, World!")'
    },
    {
      title: "Variables and Data Types",
      description: "A variable stores information. Common types are numbers, text (strings) and True/False values.",
      example: 'name = "Kennan"\nage = 18\nis_student = True'
    },
    {
      title: "Conditional Statements",
      description: "Conditions let a program make decisions using if, elif and else.",
      example: 'score = 85\nif score >= 75:\n    print("Passed")\nelse:\n    print("Try again")'
    },
    {
      title: "Loops",
      description: "Loops repeat instructions so you don't have to write them again and again.",
      example: 'for i in range(5):\n    print("Count:", i)'
    },
    {
      title: "Functions",
      description: "A function is a reusable block of code that you can call whenever you need it.",
      example: 'def greet(name):\n    return "Hello, " + name\n\nprint(greet("Kennan"))'
    }
  ];

  var active = null;
  var fallbackSaved = { completed: [], xp: 0, streak: 0 };

  function byId(id) {
    return document.getElementById(id);
  }

  function put(id, value) {
    var el = byId(id);
    if (el) el.textContent = (value == null ? "" : value);
  }

  function getSaved() {
    var s = (typeof saved !== "undefined" && saved) ? saved : fallbackSaved;
    if (!Array.isArray(s.completed)) s.completed = [];
    return s;
  }

  function getLesson(key) {
    var src = (typeof lessons !== "undefined" && lessons) ? lessons : null;
    return (src && src[key]) || FALLBACK[key];
  }

  function openLesson(key) {
    var viewer = byId("lessonViewer");
    if (!viewer) {
      console.error("Lessons: #lessonViewer not found in the HTML");
      return;
    }

    var lesson = getLesson(key);
    if (!lesson) {
      console.error("Lessons: no lesson found for", key);
      return;
    }

    active = Number(key);

    var s = getSaved();
    var done = s.completed.indexOf(active) !== -1;
