// Sprint 2 - Character Management and Dice Rolling

const rollButton = document.getElementById("rollButton");
const dice = document.getElementById("dice");
const result = document.getElementById("result");
const characterNumber = document.getElementById("characterNumber");
const comparison = document.getElementById("comparison");

const characterName = document.getElementById("characterName");
const characterStyle = document.getElementById("characterStyle");
const characterRole = document.getElementById("characterRole");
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

function updateCharacter() {

    const name = characterName.value.trim() || "Unnamed";
    const style = characterStyle.value || "Not selected";
    const role = characterRole.value || "Not selected";

    characterSummary.textContent =
        "Character: " + name +
        " | Style: " + style +
        " | Role: " + role;
}

rollButton.addEventListener("click", rollDice);
characterNumber.addEventListener("change", compareRoll);

characterName.addEventListener("input", updateCharacter);
characterStyle.addEventListener("change", updateCharacter);
characterRole.addEventListener("change", updateCharacter);

updateCharacter();