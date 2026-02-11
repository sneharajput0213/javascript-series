const startBtn = document.getElementById("btn");
const homepage = document.querySelector(".homepage");
const quizContainer = document.querySelector(".quiz-container");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const nextBtn = document.getElementById("next-btn");
const resultScreen = document.getElementById("result-screen");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");
const lastScore = document.getElementById("last-score");
const progressBar = document.getElementById("progress-bar");

const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Hot Mail", "How To Make Landingpage"],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "What year was JavaScript created?",
    options: ["1996", "1995", "1994"],
    answer: "1995",
  },
  {
    question: "Who is the founder of Microsoft?",
    options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg"],
    answer: "Bill Gates",
  },
  {
    question: "What does CSS stand for?",
    options: ["Colorful Style Sheets", "Cascading Style Sheets", "Creative Style System"],
    answer: "Cascading Style Sheets",
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "JavaScript"],
    answer: "JavaScript",
  },
];

let currentQuestionIndex = 0;
let score = 0;

window.onload = () => {
  const last = localStorage.getItem("lastScore");
  lastScore.textContent = last ? `Last Score: ${last}/5` : "Last Score: Not Available";

  showScreen("homepage");
};

function showScreen(name) {
  homepage.classList.add("hide");
  quizContainer.classList.add("hide");
  resultScreen.classList.add("hide");

  if (name === "homepage") homepage.classList.remove("hide");
  if (name === "quiz") quizContainer.classList.remove("hide");
  if (name === "result") resultScreen.classList.remove("hide");
}

startBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  showScreen("quiz");
  showQuestion();
  updateProgressBar();
});

function showQuestion() {
  const current = questions[currentQuestionIndex];
  questionText.textContent = current.question;
  optionsList.innerHTML = "";

  current.options.forEach((option) => {
    const li = document.createElement("li");
    li.textContent = option;
    li.classList.add("option");
    li.addEventListener("click", () => {
      document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
      li.classList.add("selected");
    });
    optionsList.appendChild(li);
  });

  updateProgressBar();
}

nextBtn.addEventListener("click", () => {
  const selectedOption = document.querySelector(".option.selected");
  if (!selectedOption) {
    alert("Please select an answer.");
    return;
  }

  const answer = selectedOption.textContent;
  if (answer === questions[currentQuestionIndex].answer) {
    score++;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  showScreen("result");
  scoreText.textContent = `Your Score: ${score}/${questions.length}`;
  localStorage.setItem("lastScore", score);
}

restartBtn.addEventListener("click", () => {
  showScreen("homepage");
  progressBar.style.width = "0%";
});

function updateProgressBar() {
  const progress = (currentQuestionIndex / questions.length) * 100;
  progressBar.style.width = `${progress}%`;
}
