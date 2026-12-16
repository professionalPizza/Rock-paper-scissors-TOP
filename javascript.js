//function getRandomInt to return a random int from 0-max (not including max)
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

//function getComputerChoice to return random move as string
function getComputerChoice() {
    options = ["Rock", "Paper", "Scissors"];
    return options[getRandomInt(3)];
}

//function getHumanChoice to prompt user and return input
function getHumanChoice() {
    return prompt("Enter your move:\nRock, Paper, Scissors... ");
}

//function playGame to play five rounds of Rock Paper Scissors
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    //function playRound to collect computer and human moves, play game of RPS
    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();
        computerChoice = computerChoice.toLowerCase();
        if (humanChoice == computerChoice) {
            console.log("draw...");
        } else if ((humanChoice == "rock" && computerChoice == "scissors") || (humanChoice == "scissors" && computerChoice == "paper") || (humanChoice == "paper" && computerChoice == "rock")) {
            humanScore += 1;
            console.log("You win! " + humanChoice + " beats " + computerChoice);
        } else {
            computerScore += 1;
            console.log("You lose! HAHAHAHAHA " + computerChoice + " beats " + humanChoice);
        }
    }
    for (let i = 0; i < 5; i++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        console.log("Score: You [" + humanScore + "] - [" + computerScore + "] Computer");
    }
}
playGame();