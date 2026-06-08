// Scores
let playerScore = 0;
let computerScore = 0;

// Generate computer choice
function getComputerChoice(){

    const choices = ["Rock", "Paper", "Scissors"];

    const randomIndex =
        Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}

// Determine winner
function determineWinner(player, computer) {

    if(player === computer){
        return "Draw!";
    }

    if(
        (player === "Rock" && computer === "Scissors") ||
        (player === "Paper" && computer === "Rock") ||
        (player === "Scissors" && computer === "Paper")
    ){
        playerScore++;
        return "You Win!";
    }
      computerScore++;
    return "Computer Wins!";
}


// Main game function
function playGame(playerChoice){

    const computerChoice = getComputerChoice();

    const result =
        determineWinner(playerChoice, computerChoice);

    document.getElementById("playerChoice").textContent =
        playerChoice;

    document.getElementById("computerChoice").textContent =
        computerChoice;

    document.getElementById("result").textContent =
        result;

    document.getElementById("playerScore").textContent =
        playerScore;

    document.getElementById("computerScore").textContent =
        computerScore;
}

// Reset game
function resetGame(){

    playerScore = 0;
    computerScore = 0;

    document.getElementById("playerChoice").textContent = "-";
    document.getElementById("computerChoice").textContent = "-";

    document.getElementById("result").textContent =
        "Make your move!";

    document.getElementById("playerScore").textContent = "0";
    document.getElementById("computerScore").textContent = "0";
}