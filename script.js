// ================= QUIZ DATA =================
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        question: "Which is not a JavaScript framework?",
        options: ["React", "Angular", "Vue", "Django"],
        answer: 3
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "<!-- -->", "#", "**"],
        answer: 0
    },
    {
        question: "Which HTML tag is used to link JavaScript file?",
        options: ["<js>", "<script>", "<javascript>", "<link>"],
        answer: 1
    },
    {
        question: "Which property is used to change text color in CSS?",
        options: ["font-color", "color", "text-color", "fgcolor"],
        answer: 1
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Sun Microsystems", "Netscape", "Oracle"],
        answer: 2
    },
    {
        question: "Which method selects an element by ID?",
        options: [
            "getElementById()",
            "getElementsByClassName()",
            "querySelectorAll()",
            "getElementsByTagName()"
        ],
        answer: 0
    },
    {
        question: "Which CSS unit is relative to viewport height?",
        options: ["px", "em", "vh", "cm"],
        answer: 2
    },
    {
        question: "Which event occurs when a button is clicked?",
        options: ["onchange", "onmouseover", "onclick", "onload"],
        answer: 2
    }
];

// ================= VARIABLES =================
let currentIndex = 0;
let score = 0;
let correctCount = 0;
let incorrectCount = 0;
let selectedOption = null;

// ================= ELEMENTS =================
const instructions = document.getElementById("instructions");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const questionText = document.getElementById("questionText");
const optionsDiv = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const message = document.getElementById("message");

const currentQ = document.getElementById("currentQ");
const totalQ = document.getElementById("totalQ");

// ================= INITIALIZATION =================
document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("restartBtn").addEventListener("click", restartQuiz);
nextBtn.addEventListener("click", nextQuestion);

totalQ.textContent = questions.length;

// ================= FUNCTIONS =================

function startQuiz() {
    if (questions.length === 0) {
        alert("No questions available!");
        return;
    }
    instructions.classList.add("hidden");
    quiz.classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    message.textContent = "";
    nextBtn.disabled = true;
    selectedOption = null;

    optionsDiv.innerHTML = "";

    const q = questions[currentIndex];

    questionText.textContent = q.question;
    currentQ.textContent = currentIndex + 1;

    q.options.forEach((opt, index) => {
        const div = document.createElement("div");
        div.className = "option";
        div.textContent = opt; // Safe DOM insertion
        div.addEventListener("click", () => selectOption(div, index));
        optionsDiv.appendChild(div);
    });
}

function selectOption(element, index) {
    // Allow changing answer before clicking Next
    selectedOption = index;
    nextBtn.disabled = false;

    document.querySelectorAll(".option").forEach(opt => {
        opt.classList.remove("selected");
    });

    element.classList.add("selected");
}

function nextQuestion() {
    if (selectedOption === null) {
        message.textContent = "Please select an option!";
        return;
    }

    const correctAnswer = questions[currentIndex].answer;
    const options = document.querySelectorAll(".option");

    if (selectedOption === correctAnswer) {
        score++;
        correctCount++;
        options[selectedOption].classList.add("correct");
    } else {
        incorrectCount++;
        options[selectedOption].classList.add("wrong");
        options[correctAnswer].classList.add("correct");
    }

    // Lock options after submission
    options.forEach(opt => opt.style.pointerEvents = "none");

    setTimeout(() => {
        currentIndex++;
        if (currentIndex < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 800);
}

function showResult() {
    quiz.classList.add("hidden");
    result.classList.remove("hidden");

    document.getElementById("score").textContent = score;
    document.getElementById("correct").textContent = correctCount;
    document.getElementById("incorrect").textContent = incorrectCount;

    document.getElementById("status").textContent =
        score >= questions.length / 2 ? "PASS ✅" : "FAIL ❌";
}

function restartQuiz() {
    currentIndex = 0;
    score = 0;
    correctCount = 0;
    incorrectCount = 0;

    result.classList.add("hidden");
    instructions.classList.remove("hidden");
}
