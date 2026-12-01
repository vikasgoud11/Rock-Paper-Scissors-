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

// declare the player score

let humanScore = 0;
let computerScore = 0;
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
    console.log(`You Win! ${humanChoice} beats ${computerChoice}`);
  } else {
    computerScore += 1;
    console.log(`You Lose! ${computerChoice} beats ${humanChoice}`);
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log(playRound(humanSelection, computerSelection));
