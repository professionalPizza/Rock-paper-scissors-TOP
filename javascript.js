let humanScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll("button");
const resultText = document.querySelector("#results");
const para = document.querySelector("p");
const buttonDiv = document.querySelector("div");

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        playRound(button.textContent, getComputerChoice());
    });
});

//function getRandomInt to return a random int from 0-max (not including max)
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

//function getComputerChoice to return random move as string
function getComputerChoice() {
    options = ["Rock", "Paper", "Scissors"];
    return options[getRandomInt(3)];
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();
    if (humanChoice == computerChoice) {
        resultText.textContent = "draw /:";
    } else if ((humanChoice == "rock" && computerChoice == "scissors") || (humanChoice == "scissors" && computerChoice == "paper") || (humanChoice == "paper" && computerChoice == "rock")) {
        humanScore += 1;
        resultText.textContent = "You win! " + humanChoice + " beats " + computerChoice;
    } else {
        computerScore += 1;
        resultText.textContent = "You lose! HAHAHAHHAHAHAHAHAAHHHHAAA " + computerChoice + " beats " + humanChoice;
    }
    const score = document.createElement("p");
    if (humanScore >= 5) {
        score.textContent = "😱YOU WIN!!!!!!!😱";
        buttonDiv.remove();
        para.remove();
    } else if (computerScore >= 5) {
        score.textContent = "💀💀💀YOU LOSE!!!💀💀💀";
        buttonDiv.remove();
        para.remove();
    } else {
        score.textContent = "Score: you [" + humanScore + "] - [" + computerScore + "] computer";
    }
    resultText.appendChild(score);
}