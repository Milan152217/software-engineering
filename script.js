
// Lasers and Feelings
// Sprint 1 - Dice Rolling Functionality

const rollButton = document.getElementById("rollButton");
const dice = document.getElementById("dice");
const result = document.getElementById("result");

function rollDice() {
    // Generate a random number between 1 and 6
    const diceResult = Math.floor(Math.random() * 6) + 1;

    // Display the dice result
    dice.textContent = diceResult;

    // Display the result message
    result.textContent = "You rolled: " + diceResult;
}

rollButton.addEventListener("click", rollDice);
