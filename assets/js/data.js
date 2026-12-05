const lessons = [
    {
        title: "Introduction to Programming",
        description: "Programming is the process of writing instructions that tell a computer what to do. Programmers use languages such as Python, Java, C++, and JavaScript to create programs.",
        example: 'print("Hello, World!")'
    },
    {
        title: "Variables and Data Types",
        description: "Variables are used to store information. Common data types include strings, integers, floats, and booleans.",
        example: 'name = "Alex"\nage = 16\nheight = 1.65\nis_student = True'
    },
    {
        title: "Conditional Statements",
        description: "Conditional statements allow programs to make decisions based on whether a condition is true or false.",
        example: 'score = 85\n\nif score >= 75:\n    print("Passed")\nelse:\n    print("Try again")'
    },
    {
        title: "Loops",
        description: "Loops allow programmers to repeat instructions. Python has for loops and while loops.",
        example: 'for number in range(1, 4):\n    print(number)'
    },
    {
        title: "Functions",
        description: "Functions are reusable blocks of code that perform specific tasks. They help organize programs.",
        example: 'def greet(name):\n    print("Hello, " + name)\n\ngreet("Alex")'
    }
];

// AI tutor answers
const tutorAnswers = [
    {
        keywords: ["variable", "data type", "datatype"],
        answer: "A variable is a named container that stores information, like name = \"Alex\" or age = 16. Common data types are strings (text), integers (whole numbers), floats (decimals), and booleans (True/False)."
    },
    {
        keywords: ["loop", "for loop", "while"],
        answer: "A loop repeats instructions. For example, for number in range(1, 4): print(number) prints 1, 2, and 3 without writing print three times. Python has for loops and while loops."
    },
    {
        keywords: ["function", "def "],
        answer: "A function is a reusable block of code that does a specific task. You define it once with def, then call it whenever you need it. Example: def greet(name): print(\"Hello, \" + name)"
    },
    {
        keywords: ["conditional", "condition", "if statement", "if else", "else"],
        answer: "Conditional statements let a program make decisions. With if / else, the program runs one block of code when a condition is true and another block when it is false."
    },
    {
        keywords: ["python"],
        answer: "Python is a beginner-friendly programming language with simple, readable code. It is used for web development, data science, automation, and AI. Example: print(\"Hello, World!\")"
    },
    {
        keywords: ["html"],
        answer: "HTML (HyperText Markup Language) is used to build the structure of a web page, such as headings, paragraphs, images, links, and buttons."
    },
    {
        keywords: ["css"],
        answer: "CSS (Cascading Style Sheets) controls how a web page looks: colors, fonts, spacing, and layout."
    },
    {
        keywords: ["programming", "coding", "code"],
        answer: "Programming is the process of writing instructions that tell a computer what to do. Programmers use languages such as Python, Java, C++, and JavaScript to create programs."
    }
];
