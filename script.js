const choices = ["rock", "paper", "scissors"];
const icons = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️",
};

const playerScoreElement = document.querySelector("#player-score");
const computerScoreElement = document.querySelector("#computer-score");
const playerChoiceElement = document.querySelector("#player-choice");
const computerChoiceElement = document.querySelector("#computer-choice");
const roundLabelElement = document.querySelector("#round-label");
const roundMessageElement = document.querySelector("#round-message");
const moveButtons = document.querySelectorAll(".move-button");
const resetButton = document.querySelector("#reset-button");

let playerScore = 0;
let computerScore = 0;
let gameOver = false;
const winningScore = 5;

function getRoundResult(player, computer) {
  if (player === computer) {
    return "draw";
  }

  const playerWins =
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper");

  return playerWins ? "win" : "lose";
}

function playRound(playerChoice) {
  if (gameOver) {
    return;
  }

  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  const result = getRoundResult(playerChoice, computerChoice);

  playerChoiceElement.textContent = icons[playerChoice];
  computerChoiceElement.textContent = icons[computerChoice];

  if (result === "win") {
    playerScore += 1;
    roundLabelElement.textContent = "YOU WIN THIS ROUND";
    roundMessageElement.textContent = `${capitalize(playerChoice)} beats ${computerChoice}. Nice one!`;
  } else if (result === "lose") {
    computerScore += 1;
    roundLabelElement.textContent = "COMPUTER WINS THIS ROUND";
    roundMessageElement.textContent = `${capitalize(computerChoice)} beats ${playerChoice}. Try again!`;
  } else {
    roundLabelElement.textContent = "IT'S A DRAW";
    roundMessageElement.textContent = `You both picked ${playerChoice}. Have another go!`;
  }

  playerScoreElement.textContent = playerScore;
  computerScoreElement.textContent = computerScore;

  if (playerScore === winningScore || computerScore === winningScore) {
    gameOver = true;
    roundLabelElement.textContent = playerScore === winningScore ? "YOU WON THE GAME!" : "COMPUTER WON THE GAME!";
    roundMessageElement.textContent = "Play again? Reset the game to start a new match.";
    moveButtons.forEach((button) => {
      button.disabled = true;
    });
  }
}

function capitalize(word) {
  return word[0].toUpperCase() + word.slice(1);
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  gameOver = false;
  playerScoreElement.textContent = "0";
  computerScoreElement.textContent = "0";
  playerChoiceElement.textContent = "?";
  computerChoiceElement.textContent = "?";
  roundLabelElement.textContent = "READY?";
  roundMessageElement.textContent = "Make your move to start playing.";
  moveButtons.forEach((button) => {
    button.disabled = false;
  });
}

moveButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});

resetButton.addEventListener("click", resetGame);
