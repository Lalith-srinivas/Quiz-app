// script.js (improved logic)

// Question bank
const questions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    answer: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: 3
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Vincent Van Gogh", "Leonardo da Vinci", "Picasso", "Michelangelo"],
    answer: 1
  },
  {
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    answer: 2
  },
  {
    question: "Which is the smallest country in the world?",
    options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
    answer: 1
  },
  {
    question: "What year did the Titanic sink?",
    options: ["1910", "1911", "1912", "1913"],
    answer: 2
  },
  {
    question: "Which element has the atomic number 1?",
    options: ["Helium", "Hydrogen", "Lithium", "Carbon"],
    answer: 1
  },
  {
    question: "What is the largest mammal in the world?",
    options: ["Elephant", "Blue Whale", "Sperm Whale", "Giraffe"],
    answer: 1
  },
  {
    question: "In which year did World War II end?",
    options: ["1944", "1945", "1946", "1947"],
    answer: 1
  }
];

const startBtn = document.getElementById("startbtn");
const quizInfo = document.querySelector(".quiz-info");
const container = document.querySelector(".container");
const continueBtn = document.querySelector(".continue");
const fromSpan = document.getElementById("from");
const toSpan = document.getElementById("to");

let currentQuestion = 0;
let score = 0;

quizInfo.style.display = "none";

// Start quiz
startBtn.addEventListener("click", () => {
  container.style.display = "none";
  quizInfo.style.display = "flex";
  toSpan.textContent = questions.length;
  loadQuestion();
});

// Load question dynamically
function loadQuestion() {
  const qData = questions[currentQuestion];
  quizInfo.querySelectorAll(".quiz-questions").forEach(q => q.remove()); // clear old
  
  const box = document.createElement("div");
  box.className = "quiz-questions";
  box.innerHTML = `
    <div class="question">
      <h2>${qData.question}</h2>
      <div class="options">
        ${qData.options.map((opt, i) => `<div data-index="${i}"><span>${String.fromCharCode(65+i)}</span> ${opt}</div>`).join("")}
      </div>
    </div>
  `;
  quizInfo.insertBefore(box, continueBtn);
  
  fromSpan.textContent = currentQuestion + 1;
  attachOptionListeners(box, qData.answer);
}

// Handle option clicks
function attachOptionListeners(box, correctIndex) {
  const options = box.querySelectorAll(".options div");
  options.forEach(opt => {
    opt.addEventListener("click", () => {
      options.forEach(o => o.style.pointerEvents = "none");
      const chosen = parseInt(opt.dataset.index);
      if (chosen === correctIndex) {
        opt.style.backgroundColor = "green";
        score++;
      } else {
        opt.style.backgroundColor = "red";
        options[correctIndex].style.backgroundColor = "green";
      }
    });
  });
}

// Continue button
continueBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    quizInfo.innerHTML = `
      <h2>Quiz Completed 🎉</h2>
      <p>Your Score: ${score} / ${questions.length}</p>
      <button onclick="location.reload()">Restart</button>
    `;
  }
});
