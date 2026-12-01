console.log("Hello Word");

function getComputerChoice(choice) {
  if (Math.floor(Math.random() * choice) === 1) {
    console.log("rock");
  } else if (Math.floor(Math.random() * choice) === 0) {
    console.log("paper");
  } else {
    console.log("scissors");
  }
}

console.log(getComputerChoice(3));
