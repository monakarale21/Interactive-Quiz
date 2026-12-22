
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which language is used for styling?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: 1
    },

    {
        question: "Which language makes a website interactive?",
        options: ["CSS", "HTML", "JavaScript", "SQL"],
        answer: 2
    },

    {
        question: "Which tag is used for a paragraph?",
        options: ["<h1>", "<p>", "<div>", "<br>"],
        answer: 1
    },

    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "#", "<!--", "**"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {

    const q = questions[currentQuestion];

    document.getElementById("question").innerText =
        q.question;

    const optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.innerText = option;
        button.className = "option";

        button.onclick = function() {
            checkAnswer(index, button);
        };

        optionsDiv.appendChild(button);

    });

}

function checkAnswer(selected, button) {

    const correct = questions[currentQuestion].answer;

    const buttons = document.querySelectorAll(".option");

    buttons.forEach(btn => btn.disabled = true);

    if (selected === correct) {

        score++;
        button.classList.add("correct");

    } else {

        button.classList.add("wrong");
        buttons[correct].classList.add("correct");

    }

}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        document.getElementById("question").innerText =
            "Quiz Completed!";

        document.getElementById("options").innerHTML = "";

        document.getElementById("result").innerText =
            "Your Score: " + score + " / " + questions.length;

        document.getElementById("nextBtn").style.display = "none";

    }

}

loadQuestion();
