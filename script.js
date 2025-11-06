const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-btn");
const restartButton = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const progressBar = document.getElementById("progress");
const highScoreSpan = document.getElementById("high-score");
const categorySelect = document.getElementById("category");

// Question bank
const quizData = {
  general: [
    {
      question: "What is the capital of France?",
      answers: [
        { text: "London", correct: false },
        { text: "Berlin", correct: false },
        { text: "Paris", correct: true },
        { text: "Madrid", correct: false },
      ],
    },
    {
      question: "Which planet is known as the Red Planet?",
      answers: [
        { text: "Venus", correct: false },
        { text: "Mars", correct: true },
        { text: "Jupiter", correct: false },
        { text: "Saturn", correct: false },
      ],
    },
  ],
  science: [
    {
      question: "What gas do plants absorb during photosynthesis?",
      answers: [
        { text: "Oxygen", correct: false },
        { text: "Carbon Dioxide", correct: true },
        { text: "Nitrogen", correct: false },
        { text: "Helium", correct: false },
      ],
    },
    {
      question: "What is H2O commonly known as?",
      answers: [
        { text: "Hydrogen", correct: false },
        { text: "Water", correct: true },
        { text: "Oxygen", correct: false },
        { text: "Acid", correct: false },
      ],
    },
  ],
  history: [
    {
      question: "Who was the first President of India?",
      answers: [
        { text: "Jawaharlal Nehru", correct: false },
        { text: "Dr. Rajendra Prasad", correct: true },
        { text: "Mahatma Gandhi", correct: false },
        { text: "Sardar Patel", correct: false },
      ],
    },
    {
      question: "In which year did World War II end?",
      answers: [
        { text: "1942", correct: false },
        { text: "1945", correct: true },
        { text: "1950", correct: false },
        { text: "1939", correct: false },
      ],
    },
  ],
};

let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  const category = categorySelect.value;
  quizQuestions = quizData[category];

  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;
  totalQuestionsSpan.textContent = quizQuestions.length;
  maxScoreSpan.textContent = quizQuestions.length;

  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  questionText.textContent = currentQuestion.question;
  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(e) {
  if (answersDisabled) return;
  answersDisabled = true;

  const selected = e.target;
  const correct = selected.dataset.correct === "true";

  Array.from(answersContainer.children).forEach((btn) => {
    if (btn.dataset.correct === "true") btn.classList.add("correct");
    else if (btn === selected) btn.classList.add("incorrect");
  });

  if (correct) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) showQuestion();
    else showResults();
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;
  if (percentage === 100) resultMessage.textContent = "Perfect! You're a genius!";
  else if (percentage >= 80) resultMessage.textContent = "Great job! You know your stuff!";
  else if (percentage >= 60) resultMessage.textContent = "Good effort! Keep learning!";
  else if (percentage >= 40) resultMessage.textContent = "Not bad! Try again!";
  else resultMessage.textContent = "Keep studying! You'll get better!";

  const highScore = localStorage.getItem("highScore") || 0;
  if (score > highScore) localStorage.setItem("highScore", score);
  highScoreSpan.textContent = localStorage.getItem("highScore");
}

function restartQuiz() {
  startQuiz();
}
