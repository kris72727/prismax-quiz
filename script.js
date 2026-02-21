const quiz = [
  {
    question: "Prisma X is focused on?",
    answers: ["Robotics", "Gaming", "NFT"],
    correct: 0
  },
  {
    question: "Teleoperation allows?",
    answers: ["Remote control robots", "Music streaming", "Trading"],
    correct: 0
  }
  // Add 8 more questions here
];

let current = 0;
let score = 0;

function startQuiz() {
  document.getElementById("welcome-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  document.getElementById("question-number").innerText =
    "Question " + (current + 1) + " / " + quiz.length;

  document.getElementById("question").innerText =
    quiz[current].question;

  let answersHTML = "";
  quiz[current].answers.forEach((ans, index) => {
    answersHTML += `<button onclick="checkAnswer(${index})">${ans}</button>`;
  });

  document.getElementById("answers").innerHTML = answersHTML;
}

function checkAnswer(index) {
  if (index === quiz[current].correct) {
    score++;
  }
}

function nextQuestion() {
  if (current < quiz.length - 1) {
    current++;
    loadQuestion();
  } else {
    showResult();
  }
}

function prevQuestion() {
  if (current > 0) {
    current--;
    loadQuestion();
  }
}

function resetQuiz() {
  current = 0;
  score = 0;
  loadQuestion();
}

function showResult() {
  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");
  document.getElementById("final-score").innerText = score;
  loadLeaderboard();
}

function saveScore() {
  let name = document.getElementById("username").value;
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboard.push({ name: name, score: score });
  leaderboard.sort((a, b) => b.score - a.score);
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
  loadLeaderboard();
}

function loadLeaderboard() {
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  let list = "";
  leaderboard.forEach(entry => {
    list += `<li>${entry.name} - ${entry.score}</li>`;
  });
  document.getElementById("leaderboard").innerHTML = list;
}

function restart() {
  location.reload();
}
