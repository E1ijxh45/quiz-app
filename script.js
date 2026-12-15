const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const progress = document.getElementById("progress");
const questionText = document.getElementById("questionText");
const options = document.getElementById("options");
const scoreText = document.getElementById("scoreText");
const timerText = document.getElementById("timerText");

const questions = [
    {
        question: "What does CSS stand for?",
        options: ["Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets", "Candy Selling Station"],
        answer: 1
    },
    {
        question: "Which keyword declares a variable that can't be reassigned?",
        options: ["let", "var", "const", "static"],
        answer: 2
    },
    {
        question: "Which method adds an item to the end of an array?",
        options: ["push", "pop", "shift", "splice"],
        answer: 0
    },
    {
        question: "Which fish is known for its long body and sharp teeth?",
        options: ["Bluegill", "Longnose gar", "Channel catfish", "Crappie"],
        answer: 1
    },
    {
        question: "Who is the current United States president?",
        options: ["Hillary Clinton", "Joe Biden", "Barack Obama", "Donald Trump"],
        answer: 3
    },
    {
        question: "Who hosted the show River Monsters?",
        options: ["Gary Yamamoto", "Carl", "Jeremy Wade", "Finactic"],
        answer: 2
    },
    {
        question: "Who has hit the most 3pt shots of all time?",
        options: ["Steph Curry", "Ray Allen", "Bobby Portis", "Kyle Korver"],
        answer: 0
    },
    {
        question: "Which one of these mammals can sting you?",
        options: ["Deer", "Honeybee", "Gorilla", "Platypus"],
        answer: 3
    },
    {
        question: "What is the maximum FPS a Playstation 5 can run at?",
        options: ["180", "30", "120", "60"],
        answer: 2
    },
    {
        question: "What is the most isolated place on earth?",
        options: ["My house", "Hawaii", "Great wall of China", "Point Nemo"],
        answer: 3
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const TIME_LIMIT = 15;
let timeLeft = TIME_LIMIT;
let timerId = null;

function showScreen(screen) {
    [startScreen, quizScreen, resultScreen].forEach(function (s) {
        s.hidden = s !== screen;
    });
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startTimer() {
    clearInterval(timerId);
    timeLeft = TIME_LIMIT;
    timerText.textContent = "Time left: " + timeLeft;

    timerId = setInterval(function () {
        timeLeft--;
        timerText.textContent = "Time left: " + timeLeft;

        if (timeLeft === 0) {
            clearInterval(timerId);
            timeUp();
        }
    }, 1000);
}

function timeUp() {
    answered = true;
    options.children[questions[currentQuestion].answer].classList,add("correct");
    nextBtn.hidden = false;
}

function showQuestion() {
    const q = questions[currentQuestion];
    answered = false;

    progress.textContent = "Question " + (currentQuestion + 1) + " of " + questions.length;
    questionText.textContent = q.question;
    nextBtn.hidden = true;
    nextBtn.textContent = currentQuestion === questions.length - 1 ? "See results" : "Next";

    options.innerHTML = "";
    q.options.forEach(function (text, i) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = text;
        btn.dataset.index = i;
        options.appendChild(btn);
    });

    startTimer();
}

function startQuiz() {
    shuffle(questions);
    currentQuestion = 0;
    score = 0;
    showScreen(quizScreen);
    showQuestion();
}

function showResults() {
    showScreen(resultScreen);

    const best = Number(localStorage.getItem("bestScore")) || 0;
    if (score > best) {
        localStorage.setItem("bestScore", score);
    }
    scoreText.textContent =
       "You got " + score + " out of " + questions.length + " correct. " +
       "Best score: " + Math.max(score, best) + ".";
}

startBtn.addEventListener("click", startQuiz);

options.addEventListener("click", function (event) {
    const btn = event.target.closest("button");
    if (!btn || answered) return;

    answered = true;

    clearInterval(timerId);

    const chosen = Number(btn.dataset.index);
    const correct = questions[currentQuestion].answer;

    if (chosen === correct) {
        score++;
        btn.classList.add("correct");
    } else {
        btn.classList.add("wrong");
        options.children[correct].classList.add("correct");
    }

    nextBtn.hidden = false;
});

nextBtn.addEventListener("click", function () {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

restartBtn.addEventListener("click", startQuiz);