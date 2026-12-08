// Sprint 2 - Character Management and Dice Rolling

const rollButton = document.getElementById("rollButton");
const dice = document.getElementById("dice");
const result = document.getElementById("result");
const characterNumber = document.getElementById("characterNumber");
const comparison = document.getElementById("comparison");
const characterName = document.getElementById("characterName");
const characterSummary = document.getElementById("characterSummary");

let lastRoll = null;

function compareRoll() {

    if (lastRoll === null) return;

    const number = Number(characterNumber.value);

    if (lastRoll < number) {
        comparison.textContent = "Dice roll is below your character number.";
    } else if (lastRoll > number) {
        comparison.textContent = "Dice roll is above your character number.";
    } else {
        comparison.textContent = "Dice roll matches your character number!";
    }
}

function rollDice() {

    lastRoll = Math.floor(Math.random() * 6) + 1;

    dice.textContent = lastRoll;
    result.textContent = "You rolled: " + lastRoll;

    compareRoll();
}

function updateCharacterName() {

    const name = characterName.value.trim() || "Unnamed";

    characterSummary.textContent = "Character: " + name;
}

rollButton.addEventListener("click", rollDice);
characterNumber.addEventListener("change", compareRoll);
characterName.addEventListener("input", updateCharacterName);