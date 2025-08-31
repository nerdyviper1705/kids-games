const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const numbers = Array.from({ length: 20 }, (_, i) => i + 1);

let score = 0;
let currentQuestion;
let correctAnswer;
let gameMode = ""; // 'letters' or 'numbers'
let questionType = ""; // 'before' or 'after'

function startGame(mode) {
  gameMode = mode;
  score = 0;
  document.getElementById("menu").style.display = "none";
  document.getElementById("quiz").style.display = "block";
  document.getElementById("score").innerText = "Score: 0";
  newQuestion();
}

function goBack() {
  document.getElementById("quiz").style.display = "none";
  document.getElementById("menu").style.display = "block";
}

function newQuestion() {
  document.getElementById("answer").value = "";

  // Randomly decide if it's a 'before' or 'after' question
  questionType = Math.random() > 0.5 ? "before" : "after";

  if (gameMode === "letters") {
    let idx = Math.floor(Math.random() * letters.length);

    if (questionType === "before") {
      if (idx === 0) idx = 1; // avoid A
      currentQuestion = `What comes before ${letters[idx]}?`;
      correctAnswer = letters[idx - 1];
    } else {
      if (idx === letters.length - 1) idx = letters.length - 2; // avoid Z
      currentQuestion = `What comes after ${letters[idx]}?`;
      correctAnswer = letters[idx + 1];
    }
  } else if (gameMode === "numbers") {
    let idx = Math.floor(Math.random() * numbers.length);

    if (questionType === "before") {
      if (idx === 0) idx = 1; // avoid 1
      currentQuestion = `What comes before ${numbers[idx]}?`;
      correctAnswer = numbers[idx - 1].toString();
    } else {
      if (idx === numbers.length - 1) idx = numbers.length - 2; // avoid 20
      currentQuestion = `What comes after ${numbers[idx]}?`;
      correctAnswer = numbers[idx + 1].toString();
    }
  }

  document.getElementById("question").innerText = currentQuestion;
  document.getElementById("answer").focus();
}

function checkAnswer() {
  let ans = document.getElementById("answer").value.trim().toUpperCase();

  if (ans === correctAnswer.toString().toUpperCase()) {
    score++;
    showPopup("😊 👍", "Correct!", true);
  } else {
    showPopup("😢", `Wrong! The right answer was ${correctAnswer}`, false);
  }

  document.getElementById("score").innerText = `Score: ${score}`;
}

function showPopup(emoji, message, isCorrect) {
  document.getElementById("popup-emoji").innerText = emoji;
  document.getElementById("popup-message").innerText = message;
  document.getElementById("popup").style.display = "flex";

  if (isCorrect) {
    document.getElementById("sound-correct").play();
  } else {
    document.getElementById("sound-wrong").play();
  }
}

function closePopup() {
  document.getElementById("popup").style.display = "none";

  // Stop and reset sounds
  const correctSound = document.getElementById("sound-correct");
  const wrongSound = document.getElementById("sound-wrong");
  correctSound.pause();
  correctSound.currentTime = 0;
  wrongSound.pause();
  wrongSound.currentTime = 0;

  newQuestion();
}
