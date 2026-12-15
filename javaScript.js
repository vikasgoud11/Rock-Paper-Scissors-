let roundsPlayed = 0;
let playerScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll("button");

// user choice based on what the button clicked.
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", () => {
    if (roundsPlayed < 5) {
      let playerChoice = buttons[i].id;
      playRound(playerChoice);
    }
  });
}

// to get computer choice
function getComputerChoice() {
  let randomNum = Math.floor(Math.random() * 3);
  if (randomNum === 0) {
    return "rock";
  } else if (randomNum === 1) {
    return "paper";
  } else {
    return "scissors";
  }
}

// play a single round

function playRound(playerChoice) {
  let computerChoice = getComputerChoice();
  roundsPlayed = roundsPlayed + 1;

  let message = "";

  if (playerChoice === computerChoice) {
    message =
      "Round" +
      roundsPlayed +
      ": Both choose " +
      playerChoice +
      ". It's a tie!";
  } else if (
    (playerChoice == "rock" && computerChoice == "scissors") ||
    (playerChoice == "scissors" && computerChoice == "paper") ||
    (playerChoice == "paper" && computerChoice == "rock")
  ) {
    playerScore = playerScore + 1;
    message =
      "Round " +
      roundsPlayed +
      ": You win! " +
      playerChoice +
      " beats " +
      computerChoice +
      ".";
  } else {
    computerScore = computerScore + 1;
    message =
      "Round " +
      roundsPlayed +
      ": Computer wins! " +
      computerChoice +
      " beats " +
      playerChoice +
      ".";
  }

  document.getElementById("result").textContent = message;
  document.getElementById("score").textContent =
    "You: " + playerScore + " | Computer: " + computerScore;

  if (roundsPlayed === 5) {
    endGame();
  }
}

function endGame() {
  // Use another 'for' loop to disable all buttons
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
  }
  let finalMessage = "";
  if (playerScore > computerScore) {
    finalMessage = "Game Over! You won the 5 rounds!";
  } else if (computerScore > playerScore) {
    finalMessage = "Game Over! Computer won the 5 rounds!";
  } else {
    finalMessage = "Game Over! It's a draw!";
  }

  document.getElementById("final-result").textContent = finalMessage;
}
