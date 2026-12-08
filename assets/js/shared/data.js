const lessonsByLanguage = {

    // ---------------------------------------------------------
    "Python": [
        {
            title: "Introduction to Python",
            icon: "💻",
            summary: "What Python is and your first program.",
            description: "Python is a high-level programming language used to create software, websites, games, applications, and tools for data analysis and artificial intelligence. It is popular because its syntax is readable and beginner-friendly. The print() function displays information on the screen.",
            example: `print("Hello, World!")
# Output: Hello, World!`
        },
        {
            title: "Variables and Data Types",
            icon: "📦",
            summary: "Learn how to store information.",
            description: "A variable is a named place to store information. You give a variable a value using the equals sign (=). Common data types: int (whole number), float (decimal number), str (text or words), and bool (True or False).",
            example: `name = "John"
age = 18
grade = 95.5
passed = True

print(name)
print(age)
print(grade)`
        },
        {
            title: "Getting User Input",
            icon: "⌨️",
            summary: "Read what the user types.",
            description: "The input() function lets a person type information while the program is running. By default, input() returns text (a string). Use int() to convert input into a whole number. Use float() when you need a decimal number.",
            example: `name = input("Enter your name: ")
print("Hello", name)

age = int(input("Enter your age: "))
print("Your age is", age)`
        },
        {
            title: "Arithmetic Operators",
            icon: "➕",
            summary: "Do calculations in your code.",
            description: "Arithmetic operators perform calculations: + addition, - subtraction, * multiplication, / division, // floor division (7 // 2 is 3), % remainder (7 % 2 is 1), and ** exponent (2 ** 3 is 8).",
            example: `num1 = 10
num2 = 5

print("Sum:", num1 + num2)
print("Difference:", num1 - num2)
print("Product:", num1 * num2)
print("Quotient:", num1 / num2)`
        },
        {
            title: "Conditional Statements",
            icon: "🔀",
            summary: "Learn how programs make decisions.",
            description: "Conditional statements let a program make decisions based on whether a condition is true or false. if checks the first condition. elif checks another condition if earlier conditions are false. else runs when no earlier condition is true. Python uses indentation (spaces at the start of a line) to show which statements belong inside a condition.",
            example: `grade = int(input("Enter your grade: "))

if grade >= 90:
    print("Excellent")
elif grade >= 75:
    print("Passed")
else:
    print("Failed")`
        },
        {
            title: "Comparison Operators",
            icon: "⚖️",
            summary: "Compare two values.",
            description: "Comparison operators compare two values. The result is either True or False. == equal to, != not equal to, > greater than, < less than, >= greater than or equal to, <= less than or equal to.",
            example: `a = 10
b = 5

print(a > b)    # True
print(a == b)   # False
print(a != b)   # True`
        },
        {
            title: "Logical Operators",
            icon: "🧩",
            summary: "Combine or reverse conditions.",
            description: "Logical operators combine or reverse conditions. and: both conditions must be true. or: at least one condition must be true. not: reverses True to False, or False to True.",
            example: `age = 20

if age >= 18 and age <= 30:
    print("Qualified")
else:
    print("Not qualified")`
        },
        {
            title: "Loops",
            icon: "🔁",
            summary: "Learn how to repeat instructions.",
            description: "Loops repeat a block of code. A for loop is useful when you know the number of repetitions. A while loop repeats while its condition remains true. range(5) produces the values 0, 1, 2, 3, and 4. The line count += 1 increases count by one each time.",
            example: `# For loop
for i in range(5):
    print("Hello")

# While loop
count = 1
while count <= 5:
    print(count)
    count += 1`
        },
        {
            title: "Functions",
            icon: "⚙️",
            summary: "Create reusable blocks of code.",
            description: "A function is a reusable block of code that performs a specific task. Define one with def, then call it by writing its name. Parameters (a and b) are inputs that a function receives. The call add(10, 5) passes 10 and 5 to the function.",
            example: `def greet():
    print("Hello, Student!")

greet()

# A function with parameters
def add(a, b):
    print(a + b)

add(10, 5)`
        },
        {
            title: "Lists",
            icon: "📋",
            summary: "Store many values in one variable.",
            description: "A list stores multiple values in one variable. List positions (indexes) start at 0. Useful list operations: append(value) adds an item, remove(value) removes a matching item, and len(list) returns the number of items.",
            example: `fruits = ["Apple", "Banana", "Mango"]

print(fruits[0])   # Apple
print(fruits[1])   # Banana
print(fruits[2])   # Mango

fruits.append("Orange")   # Add an item`
        },
        {
            title: "Dictionaries",
            icon: "🗂️",
            summary: "Store information as key-value pairs.",
            description: "A dictionary stores information as key-value pairs. Each value is accessed using its key. The example prints John, then 18. Dictionary keys are commonly strings, but they can also be other suitable immutable types.",
            example: `student = {
    "name": "John",
    "age": 18,
    "course": "BSIT"
}

print(student["name"])
print(student["age"])`
        },
        {
            title: "Introduction to Object-Oriented Programming",
            icon: "🏗️",
            summary: "Classes and objects.",
            description: "Object-oriented programming (OOP) organizes code around classes and objects. A class is a blueprint; an object is an instance created from that class. __init__() initializes a new object. self refers to the current object.",
            example: `class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

student1 = Student("John", 18)
print(student1.name)
print(student1.age)`
        }
    ],

    // ---------------------------------------------------------
    "Java": [
        {
            title: "Introduction to Java",
            icon: "☕",
            summary: "What Java is and your first program.",
            description: "Java is a popular programming language used for desktop software, Android apps, web backends, and other applications. Java code is compiled and runs on the Java Virtual Machine (JVM). System.out.println() displays text. The main method is the entry point of this simple program.",
            example: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
// Output: Hello, World!`
        },
        {
            title: "Variables and Data Types",
            icon: "📦",
            summary: "Declare variables with a data type.",
            description: "A variable stores a value. Java requires you to declare the data type. int is a whole number, double is a decimal number, char is a single character, String is text, and boolean is true or false.",
            example: `String name = "John";
int age = 18;
double grade = 95.5;
char section = 'A';
boolean passed = true;`
        },
        {
            title: "Getting User Input",
            icon: "⌨️",
            summary: "Read input with Scanner.",
            description: "Use Scanner to read information typed by the user. Add import java.util.Scanner; above your class. Use nextInt() for whole numbers, nextDouble() for decimal numbers, and nextLine() for a full line of text.",
            example: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name = input.nextLine();

        System.out.println("Hello, " + name);
        input.close();
    }
}`
        },
        {
            title: "Arithmetic Operators",
            icon: "➕",
            summary: "Do calculations in your code.",
            description: "Operators perform calculations: + addition, - subtraction, * multiplication, / division, and % remainder. Note: when both operands are integers, / performs integer division and drops the fractional part.",
            example: `int a = 10;
int b = 5;

System.out.println(a + b);   // 15
System.out.println(a - b);   // 5
System.out.println(a * b);   // 50
System.out.println(a / b);   // 2
System.out.println(7 % 2);   // 1`
        },
        {
            title: "If, Else If, and Else",
            icon: "🔀",
            summary: "Learn how programs make decisions.",
            description: "Conditional statements let a program make decisions. if checks a condition. else if checks another condition. else runs when all earlier conditions are false.",
            example: `int grade = 85;

if (grade >= 90) {
    System.out.println("Excellent");
} else if (grade >= 75) {
    System.out.println("Passed");
} else {
    System.out.println("Failed");
}`
        },
        {
            title: "Switch Statement",
            icon: "🎛️",
            summary: "Choose a branch based on a value.",
            description: "switch selects a branch based on a value. break exits a case; default handles values with no matching case.",
            example: `int day = 2;

switch (day) {
    case 1:
        System.out.println("Monday");
        break;
    case 2:
        System.out.println("Tuesday");
        break;
    default:
        System.out.println("Invalid day");
}`
        },
        {
            title: "Comparison and Logical Operators",
            icon: "⚖️",
            summary: "Compare values and combine conditions.",
            description: "Comparison operators: == equal, != not equal, > greater, < less, >= greater than or equal, <= less than or equal. Logical operators: && AND, || OR, ! NOT.",
            example: `int age = 20;

if (age >= 18 && age <= 30) {
    System.out.println("Qualified");
}`
        },
        {
            title: "Loops",
            icon: "🔁",
            summary: "Learn how to repeat instructions.",
            description: "Loops repeat instructions. A for loop is useful when you know the number of repetitions; a while loop repeats while its condition is true.",
            example: `// For loop
for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}

// While loop
int count = 1;
while (count <= 5) {
    System.out.println(count);
    count++;
}`
        },
        {
            title: "Methods",
            icon: "⚙️",
            summary: "Create reusable blocks of code.",
            description: "A method is a reusable block of code. It can receive parameters and return a value. void is used when a method does not return a value. return sends a result back to the caller.",
            example: `public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(add(10, 5));
    }
}`
        },
        {
            title: "Arrays",
            icon: "📋",
            summary: "Store many values of the same type.",
            description: "An array stores multiple values of the same type. Array indexes start at 0.",
            example: `String[] fruits = {"Apple", "Banana", "Mango"};

System.out.println(fruits[0]);       // Apple
System.out.println(fruits.length);   // 3`
        },
        {
            title: "Classes and Objects",
            icon: "🏗️",
            summary: "Blueprints and the things built from them.",
            description: "A class is a blueprint. An object is an instance of a class, with its own data.",
            example: `class Student {
    String name;
    int age;

    void introduce() {
        System.out.println("My name is " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "John";
        s1.age = 18;
        s1.introduce();
    }
}`
        },
        {
            title: "Constructors",
            icon: "🔧",
            summary: "Set up a new object when it is created.",
            description: "A constructor initializes a new object. It has the same name as the class and no return type.",
            example: `class Student {
    String name;
    int age;

    Student(String n, int a) {
        name = n;
        age = a;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student("John", 18);
        System.out.println(s1.name);
    }
}`
        }
    ],

    // ---------------------------------------------------------
    "C++": [
        {
            title: "Introduction to C++",
            icon: "⚡",
            summary: "What C++ is and your first program.",
            description: "C++ is a general-purpose programming language used for software, games, embedded systems, and performance-focused applications. A C++ program is usually compiled before it runs.",
            example: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`
        },
        {
            title: "Variables and Data Types",
            icon: "📦",
            summary: "Declare the type before the name.",
            description: "A variable stores a value. In C++, you declare its type before its name.",
            example: `int age = 18;
double grade = 95.5;
char section = 'A';
string name = "John";
bool passed = true;

cout << name << endl;
cout << age << endl;`
        },
        {
            title: "Getting User Input",
            icon: "⌨️",
            summary: "Read input with cin and getline().",
            description: "Use cin to read input. Use getline() when you need to read a full line of text. Include <string> when using string.",
            example: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;

    cout << "Enter your name: ";
    getline(cin, name);

    cout << "Hello, " << name << endl;
    return 0;
}`
        },
        {
            title: "Arithmetic Operators",
            icon: "➕",
            summary: "Do calculations in your code.",
            description: "Arithmetic operators perform calculations: + addition, - subtraction, * multiplication, / division, and % remainder (for integers).",
            example: `int a = 10, b = 5;

cout << a + b << endl;   // 15
cout << a - b << endl;   // 5
cout << a * b << endl;   // 50
cout << a / b << endl;   // 2
cout << 7 % 2 << endl;   // 1`
        },
        {
            title: "Conditional Statements",
            icon: "🔀",
            summary: "Learn how programs make decisions.",
            description: "Conditional statements (if, else if, else) let a program make decisions based on whether a condition is true or false.",
            example: `int grade = 85;

if (grade >= 90) {
    cout << "Excellent";
} else if (grade >= 75) {
    cout << "Passed";
} else {
    cout << "Failed";
}`
        },
        {
            title: "Switch Statement",
            icon: "🎛️",
            summary: "Choose a branch based on a value.",
            description: "A switch statement selects a branch based on the value of an expression. Use break to exit a case and default for unmatched values.",
            example: `int day = 2;

switch (day) {
    case 1:
        cout << "Monday";
        break;
    case 2:
        cout << "Tuesday";
        break;
    default:
        cout << "Invalid day";
}`
        },
        {
            title: "Comparison and Logical Operators",
            icon: "⚖️",
            summary: "Compare values and combine conditions.",
            description: "Comparison operators include ==, !=, >, <, >=, and <=. Logical operators are && (AND), || (OR), and ! (NOT).",
            example: `int age = 20;

if (age >= 18 && age <= 30) {
    cout << "Qualified";
}`
        },
        {
            title: "Loops",
            icon: "🔁",
            summary: "Learn how to repeat instructions.",
            description: "Loops repeat instructions. A for loop is useful when you know how many repetitions you need. A while loop repeats while its condition is true.",
            example: `// For loop
for (int i = 1; i <= 5; i++) {
    cout << i << endl;
}

// While loop
int count = 1;
while (count <= 5) {
    cout << count << endl;
    count++;
}`
        },
        {
            title: "Functions",
            icon: "⚙️",
            summary: "Create reusable blocks of code.",
            description: "A function is a reusable block of code. It can receive parameters and return a value.",
            example: `int add(int a, int b) {
    return a + b;
}

int main() {
    cout << add(10, 5);
    return 0;
}`
        },
        {
            title: "Arrays",
            icon: "📋",
            summary: "Store many values of the same type.",
            description: "An array stores multiple values of the same data type. Array indexes start at 0.",
            example: `string fruits[3] = {"Apple", "Banana", "Mango"};

cout << fruits[0] << endl;
cout << fruits[1] << endl;
cout << fruits[2] << endl;`
        },
        {
            title: "Vectors",
            icon: "📚",
            summary: "A resizable collection.",
            description: "A vector is a resizable collection provided by the C++ Standard Library. Include <vector> to use it.",
            example: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> numbers = {10, 20, 30};
    numbers.push_back(40);

    cout << numbers[0] << endl;
    cout << numbers.size() << endl;
    return 0;
}`
        },
        {
            title: "Classes and Objects",
            icon: "🏗️",
            summary: "Blueprints and the things built from them.",
            description: "A class is a blueprint for creating objects. An object is an instance of a class and can contain data and functions.",
            example: `class Student {
public:
    string name;
    int age;

    void introduce() {
        cout << "My name is " << name << endl;
    }
};

int main() {
    Student s1;
    s1.name = "John";
    s1.age = 18;
    s1.introduce();
    return 0;
}`
        }
    ],

    // ---------------------------------------------------------
    "JavaScript": [
        {
            title: "Introduction to JavaScript",
            icon: "🌐",
            summary: "What JavaScript is and your first program.",
            description: "JavaScript is a programming language commonly used to make websites interactive. It also runs on servers and in other environments. JavaScript is different from Java.",
            example: `console.log("Hello, World!");`
        },
        {
            title: "Variables",
            icon: "📦",
            summary: "let, const and var.",
            description: "Use let for a variable that may be reassigned, const for a binding that should not be reassigned, and var mainly when reading older code.",
            example: `let name = "John";
let age = 18;
const school = "ABC College";

console.log(name);
console.log(age);
console.log(school);`
        },
        {
            title: "Data Types",
            icon: "🏷️",
            summary: "Strings, numbers, booleans and more.",
            description: "JavaScript has several basic data types. Strings contain text, numbers represent numeric values, booleans are true or false, and arrays and objects store collections or structured information.",
            example: `let studentName = "John";   // string
let age = 18;               // number
let passed = true;          // boolean
let score = null;           // intentional empty value
let result;                 // undefined`
        },
        {
            title: "Getting User Input",
            icon: "⌨️",
            summary: "Ask the user with prompt().",
            description: "In a web browser, prompt() can ask the user for text. Convert the result with Number() when you need a number. In Node.js, input is handled differently.",
            example: `let name = prompt("Enter your name:");
console.log("Hello, " + name);

let age = Number(prompt("Enter your age:"));
console.log("Your age is " + age);`
        },
        {
            title: "Arithmetic Operators",
            icon: "➕",
            summary: "Do calculations in your code.",
            description: "Arithmetic operators include +, -, *, /, %, and **. The + operator can add numbers or join strings.",
            example: `let a = 10;
let b = 5;

console.log(a + b);   // 15
console.log(a - b);   // 5
console.log(a * b);   // 50
console.log(a / b);   // 2
console.log(7 % 2);   // 1
console.log(2 ** 3);  // 8`
        },
        {
            title: "Conditional Statements",
            icon: "🔀",
            summary: "Learn how programs make decisions.",
            description: "Use if, else if, and else to make decisions based on conditions.",
            example: `let grade = 85;

if (grade >= 90) {
    console.log("Excellent");
} else if (grade >= 75) {
    console.log("Passed");
} else {
    console.log("Failed");
}`
        },
        {
            title: "Comparison and Logical Operators",
            icon: "⚖️",
            summary: "Compare values and combine conditions.",
            description: "Comparison operators include === (strict equality), !== (strict inequality), >, <, >=, and <=. Logical operators are && (AND), || (OR), and ! (NOT). Prefer === when comparing values.",
            example: `let age = 20;

if (age >= 18 && age <= 30) {
    console.log("Qualified");
}`
        },
        {
            title: "Switch Statement",
            icon: "🎛️",
            summary: "Choose a branch based on a value.",
            description: "A switch statement chooses a case that matches an expression. Use break to prevent execution from continuing into the next case.",
            example: `let day = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    default:
        console.log("Invalid day");
}`
        },
        {
            title: "Loops",
            icon: "🔁",
            summary: "Learn how to repeat instructions.",
            description: "Loops repeat instructions. Use for when the repetition pattern is clear; use while when you want to repeat as long as a condition remains true.",
            example: `// For loop
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// While loop
let count = 1;
while (count <= 5) {
    console.log(count);
    count++;
}`
        },
        {
            title: "Functions",
            icon: "⚙️",
            summary: "Create reusable blocks of code.",
            description: "A function is reusable code that can accept inputs (parameters) and return a result.",
            example: `function add(a, b) {
    return a + b;
}

let answer = add(10, 5);
console.log(answer);`
        },
        {
            title: "Arrays",
            icon: "📋",
            summary: "Store many values in one variable.",
            description: "An array stores multiple values in one variable. Array indexes start at 0. Use push() to add an item to the end.",
            example: `let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits[0]);

fruits.push("Orange");
console.log(fruits.length);`
        },
        {
            title: "Objects",
            icon: "🗂️",
            summary: "Store related information as key-value pairs.",
            description: "An object stores related information as key-value pairs. Properties can be accessed with dot notation or bracket notation.",
            example: `let student = {
    name: "John",
    age: 18,
    course: "BSIT"
};

console.log(student.name);
console.log(student["age"]);`
        },
        {
            title: "DOM Basics",
            icon: "🖱️",
            summary: "Change a web page with JavaScript.",
            description: "In a browser, the Document Object Model (DOM) lets JavaScript read and change webpage elements. This example assumes the HTML page contains an element with id message.",
            example: `<p id="message">Original text</p>

<script>
  document.getElementById("message").textContent = "Hello!";
</script>`
        }
    ]
};

// The language shown first on the dashboard
const DEFAULT_LANGUAGE = "Python";

// The lessons of the language currently selected on the dashboard.
// course.js reassigns this when the language dropdown changes,
// so any older code that reads `lessons` keeps working.
let lessons = lessonsByLanguage[DEFAULT_LANGUAGE];


// ============================================================
// AI tutor answers (first matching entry wins)
// ============================================================
const tutorAnswers = [
    {
        keywords: ["variable", "data type", "datatype"],
        answer: "A variable is a named container that stores information. Python: name = \"John\". Java: String name = \"John\";. JavaScript: let name = \"John\";. Common data types are text (strings), whole numbers (int), decimals (float/double) and True/False values (booleans)."
    },
    {
        keywords: ["loop", "for loop", "while"],
        answer: "A loop repeats instructions. A for loop is useful when you know how many repetitions you need, and a while loop repeats while its condition is true. Python example: for i in range(5): print(\"Hello\") prints Hello five times."
    },
    {
        keywords: ["function", "method", "def "],
        answer: "A function (called a method in Java) is a reusable block of code that does a specific task. In Python you define one with def, then call it by name. Parameters are the inputs it receives, and return sends a result back."
    },
    {
        keywords: ["conditional", "condition", "if statement", "if else", "else"],
        answer: "Conditional statements let a program make decisions. With if / else if / else, the program runs one block of code when a condition is true and another block when it is false. In Python the keywords are if, elif and else."
    },
    {
        keywords: ["switch"],
        answer: "A switch statement selects a branch based on a value. Use break to exit a case so execution does not continue into the next one, and default to handle values with no matching case. It is available in Java, C++ and JavaScript."
    },
    {
        keywords: ["array", "list", "vector"],
        answer: "An array (or list) stores multiple values in one variable. Positions, called indexes, start at 0. Python uses lists like [\"Apple\", \"Banana\"], Java and C++ have arrays, C++ also has resizable vectors, and JavaScript arrays can grow with push()."
    },
    {
        keywords: ["dictionary", "key-value", "key value"],
        answer: "A dictionary stores information as key-value pairs, and you read a value by using its key. Python example: student = {\"name\": \"John\", \"age\": 18} and print(student[\"name\"]). JavaScript objects work in a similar way."
    },
    {
        keywords: ["class", "object", "oop", "constructor"],
        answer: "Object-oriented programming organizes code around classes and objects. A class is a blueprint and an object is an instance created from that class. A constructor (__init__ in Python) sets up a new object when it is created."
    },
    {
        keywords: ["input", "scanner", "prompt", "cin"],
        answer: "Input lets a program read what the user types. Python uses input(), Java uses Scanner, C++ uses cin or getline(), and JavaScript in the browser uses prompt(). Convert text to numbers when needed, for example int() in Python or Number() in JavaScript."
    },
    {
        keywords: ["operator", "arithmetic", "comparison", "logical"],
        answer: "Arithmetic operators calculate (+ - * / %). Comparison operators compare two values and give true or false (==, !=, >, <, >=, <=). Logical operators combine conditions: and / or / not in Python, and && / || / ! in Java, C++ and JavaScript."
    },
    {
        keywords: ["document object model", "the dom", "dom basics"],
        answer: "The DOM (Document Object Model) lets JavaScript read and change the elements of a web page. For example, document.getElementById(\"message\").textContent = \"Hello!\"; changes the text of the element with the id message."
    },
    {
        keywords: ["javascript"],
        answer: "JavaScript is a programming language commonly used to make websites interactive. It also runs on servers and in other environments. JavaScript is different from Java. Example: console.log(\"Hello, World!\");"
    },
    {
        keywords: ["java"],
        answer: "Java is a popular programming language used for desktop software, Android apps and web backends. Java code is compiled and runs on the Java Virtual Machine (JVM). You display text with System.out.println(\"Hello, World!\");"
    },
    {
        keywords: ["c++", "cpp"],
        answer: "C++ is a general-purpose programming language used for software, games, embedded systems and performance-focused applications. It is usually compiled before it runs. You display text with cout << \"Hello, World!\" << endl;"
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
