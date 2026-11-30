const MOVES = ["rock", "paper", "scissors"];
const BEATS = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

const LABELS = {
  rock: "Rock",
  paper: "Paper",
  scissors: "Scissors",
};

const playerScoreEl = document.getElementById("player-score");
const drawScoreEl = document.getElementById("draw-score");
const cpuScoreEl = document.getElementById("cpu-score");
const playerPickEl = document.getElementById("player-pick");
const cpuPickEl = document.getElementById("cpu-pick");
const resultEl = document.getElementById("result");
const detailEl = document.getElementById("detail");
const resetBtn = document.getElementById("reset-btn");

const scores = { player: 0, draw: 0, cpu: 0 };

function getCpuMove() {
  return MOVES[Math.floor(Math.random() * MOVES.length)];
}

function playRound(playerMove) {
  const cpuMove = getCpuMove();

  playerPickEl.textContent = LABELS[playerMove];
  cpuPickEl.textContent = LABELS[cpuMove];

  resultEl.className = "result";

  if (playerMove === cpuMove) {
    scores.draw += 1;
    resultEl.textContent = "Draw";
    resultEl.classList.add("draw");
    detailEl.textContent = `Both chose ${LABELS[playerMove]}`;
  } else if (BEATS[playerMove] === cpuMove) {
    scores.player += 1;
    resultEl.textContent = "You win";
    resultEl.classList.add("win");
    detailEl.textContent = `${LABELS[playerMove]} beats ${LABELS[cpuMove]}`;
  } else {
    scores.cpu += 1;
    resultEl.textContent = "CPU wins";
    resultEl.classList.add("lose");
    detailEl.textContent = `${LABELS[cpuMove]} beats ${LABELS[playerMove]}`;
  }

  playerScoreEl.textContent = scores.player;
  drawScoreEl.textContent = scores.draw;
  cpuScoreEl.textContent = scores.cpu;
}

function resetGame() {
  scores.player = 0;
  scores.draw = 0;
  scores.cpu = 0;

  playerScoreEl.textContent = "0";
  drawScoreEl.textContent = "0";
  cpuScoreEl.textContent = "0";
  playerPickEl.textContent = "—";
  cpuPickEl.textContent = "—";

  resultEl.className = "result";
  resultEl.textContent = "Choose a move";
  detailEl.textContent = "";
}

document.querySelectorAll(".choice-btn").forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.dataset.move);
  });
});

resetBtn.addEventListener("click", resetGame);
