// to get computer choice
function getComputerChoice() {
  let randomNum = Math.floor(Math.random() * 3);
  if (randomNum === 1) {
    return "rock";
  } else if (randomNum === 0) {
    return "paper";
  } else {
    return "scissors";
  }
}

// to get human choice

function getHumanChoice() {
  let choice = prompt("enter rock, paper, or scissors:").toLowerCase();
  if (choice === "rock" || choice === "paper" || choice === "scissors") {
    return choice;
  }
}
// playGame
function playGame() {
  // declare the player score

  let humanScore = 0;
  let computerScore = 0;
  //   for loop for 5 rounds
  for (let i = 0; i < 5; i++) {
    const humanCh = getHumanChoice();
    const compCh = getComputerChoice();
    console.log(playRound(humanCh, compCh));
  }
  if (humanScore > computerScore) {
    console.log("human won!");
  } else if (computerScore > humanScore) {
    console.log("computer Won!");
  } else {
    console.log("tie");
  }
  // play a single round

  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      return "tie";
    } else if (
      (humanChoice == "rock" && computerChoice == "scissors") ||
      (humanChoice == "scissors" && computerChoice == "paper") ||
      (humanChoice == "paper" && computerChoice == "rock")
    ) {
      humanScore += 1;
      return `You Win! ${humanChoice} beats ${computerChoice}`;
    } else {
      computerScore += 1;
      return `You Lose! ${computerChoice} beats ${humanChoice}`;
    }
  }
}

playGame();
