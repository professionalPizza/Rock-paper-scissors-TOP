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

for (let i = 0; i < 10; i++) {
    console.log(getHumanChoice());
    console.log("Computer played " + getComputerChoice());
}