let humanScore = 0;
let computerScore = 0;
let roundCount = 0;
let roundCountEnd = 5;

const content = document.createElement("div");
const header = document.createElement("h3");
const humanScoreBoard = document.createElement("p");
const computerScoreBoard = document.createElement("p");
const finalResult = document.createElement("p");
const scoreBoard = document.querySelector("#container");
const choiceButtons = document.querySelectorAll("button");

content.classList.add("content");
header.textContent = "Scoreboard";
humanScoreBoard.textContent = "You: " + humanScore;
computerScoreBoard.textContent = "Computer: " + computerScore;
content.appendChild(header);
content.appendChild(humanScoreBoard);
content.appendChild(computerScoreBoard);
content.appendChild(finalResult);
container.appendChild(content);

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.id);
    if (roundCount === roundCountEnd) {
      if (humanScore === computerScore) {
        finalResult.textContent = "Final result: Tie!";
      } else if (humanScore > computerScore) {
        finalResult.textContent = "Final result: You win!";
      } else {
        finalResult.textContent = "Final reuslt: You lose!";
      }
    }
  });
});

function getComputerChoice() {
  const n = Math.random();
  return n < 1 / 3 ? "rock" : n < 2 / 3 ? "paper" : "scissor";
}

function getHumanChoice() {
  const n = button.id;
  return n;
}

function humanWin(humanChoice, computerChoice) {
  winner = "human";
  alert("You Win! " + humanChoice + " beats " + computerChoice);
  humanScore++;
  humanScoreBoard.textContent = "You: " + humanScore;
}

function computerWin(humanChoice, computerChoice) {
  winner = "computer";
  alert("You Lose! " + computerChoice + " beats " + humanChoice);
  computerScore++;
  computerScoreBoard.textContent = "Computer: " + computerScore;
}

function playRound(humanChoice) {
  const computerChoice = getComputerChoice();
  const sameChoice = computerChoice === humanChoice;

  switch (sameChoice == true) {
    case true:
      winner = "none";
      alert("Tie! both " + humanChoice);
      break;
    case false:
      if (humanChoice === "paper" && computerChoice === "rock") {
        humanWin(humanChoice, computerChoice);
      } else if (humanChoice === "rock" && computerChoice === "scissor") {
        humanWin(humanChoice, computerChoice);
      } else if (humanChoice === "scissor" && computerChoice === "paper") {
        humanWin(humanChoice, computerChoice);
      } else {
        computerWin(humanChoice, computerChoice);
      }
  }
  roundCount++;
}
