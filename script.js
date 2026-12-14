const QUESTIONS = [
  {
    number: 1,
    text: "You arrive at the entrance of a vast new world.\nWhat's your first instinct?",
    options: [
      { text: "Scout ahead and identify the best route.", role: "archer" },
      { text: "Stay close to the group and make sure everyone starts together.", role: "tank" },
      { text: "Study the map for clues and hidden paths.", role: "mage" },
      { text: "Check that everyone has what they need for the journey.", role: "healer" },
      { text: "Jump straight into the adventure and see what happens.", role: "warrior" }
    ]
  },
  {
    number: 2,
    text: "Your team reaches a fork in the road.\nWhich path do you choose?",
    options: [
      { text: "The one with the clearest route to the destination.", role: "archer" },
      { text: "The safest route for the whole team.", role: "tank" },
      { text: "The mysterious route that could reveal something unexpected.", role: "mage" },
      { text: "The route most of the team feels comfortable taking.", role: "healer" },
      { text: "The challenging route that promises the biggest reward.", role: "warrior" }
    ]
  },
  {
    number: 3,
    text: "An unexpected obstacle appears and blocks the path.\nWhat's your move?",
    options: [
      { text: "Look carefully for a precise way around it.", role: "archer" },
      { text: "Take the lead in clearing the path for everyone.", role: "tank" },
      { text: "Figure out how the obstacle works and outsmart it.", role: "mage" },
      { text: "Help any teammates who are struggling first.", role: "healer" },
      { text: "Tackle the obstacle head-on.", role: "warrior" }
    ]
  },
  {
    number: 4,
    text: "The team realizes there is less time left than expected.\nWhat do you do?",
    options: [
      { text: "Focus only on the most important objective.", role: "archer" },
      { text: "Keep everyone moving steadily without losing anyone.", role: "tank" },
      { text: "Search for a shortcut that others may have missed.", role: "mage" },
      { text: "Make sure everyone has the energy and support to continue.", role: "healer" },
      { text: "Rally the team for a final push.", role: "warrior" }
    ]
  }
];

let currentQuestionIndex = 0;
let isTransitioning = false;

const scores = {
  archer: 0,
  tank: 0,
  mage: 0,
  healer: 0,
  warrior: 0
};

const quizContainer = document.getElementById("quizContainer");
const questionLabel = document.getElementById("questionLabel");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const progressDots = document.querySelectorAll(".progress-dot");

function shuffleOptions(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderQuestion() {
  const current = QUESTIONS[currentQuestionIndex];
  questionLabel.textContent = `Question ${current.number}`;

  questionText.textContent = "";
  current.text.split("\n").forEach((line, idx) => {
    if (idx > 0) questionText.appendChild(document.createElement("br"));
    questionText.appendChild(document.createTextNode(line));
  });

  optionsList.textContent = "";
  shuffleOptions(current.options).forEach((option) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = option.text;
    btn.addEventListener("click", () => handleSelect(option.role, btn));
    optionsList.appendChild(btn);
  });

  progressDots.forEach((dot, idx) => {
    dot.classList.remove("active", "done");
    if (idx < currentQuestionIndex) dot.classList.add("done");
    if (idx === currentQuestionIndex) dot.classList.add("active");
  });

  quizContainer.classList.remove("fade-in");
  void quizContainer.offsetWidth;
  quizContainer.classList.add("fade-in");
}

function handleSelect(role, clickedBtn) {
  if (isTransitioning) return;
  isTransitioning = true;

  clickedBtn.classList.add("selected");
  scores[role] += 1;

  setTimeout(() => {
    currentQuestionIndex += 1;

    if (currentQuestionIndex < QUESTIONS.length) {
      renderQuestion();
      isTransitioning = false;
    } else {
      const winningRole = calculateResult();
      sessionStorage.setItem("questResult", winningRole);
      window.location.href = "result.html";
    }
  }, 220);
}

function calculateResult() {
  const maxScore = Math.max(...Object.values(scores));
  const topRoles = Object.keys(scores).filter((role) => scores[role] === maxScore);
  return topRoles[Math.floor(Math.random() * topRoles.length)];
}

renderQuestion();