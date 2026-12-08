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

const saveCharacter = document.getElementById("saveCharacter");
const saveStatus = document.getElementById("saveStatus");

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

function saveProfile() {

    if (characterName.value.trim() === "") {
        saveStatus.textContent = "Please enter a character name.";
        return;
    }

    if (characterStyle.value === "" || characterRole.value === "") {
        saveStatus.textContent = "Please select a style and role.";
        return;
    }

    const character = {
        name: characterName.value.trim(),
        style: characterStyle.value,
        role: characterRole.value,
        number: characterNumber.value
    };

    try {
        localStorage.setItem("characterProfile", JSON.stringify(character));
        saveStatus.textContent = "Character saved successfully!";
    } catch (error) {
        saveStatus.textContent = "Unable to save character.";
    }
}

function loadProfile() {

    try {
        const savedCharacter = localStorage.getItem("characterProfile");

        if (savedCharacter) {

            const character = JSON.parse(savedCharacter);

            characterName.value = character.name;
            characterStyle.value = character.style;
            characterRole.value = character.role;
            characterNumber.value = character.number;

            updateCharacter();

            saveStatus.textContent = "Saved character loaded.";
        }
    } catch (error) {
        saveStatus.textContent = "Unable to load saved character.";
    }
}

rollButton.addEventListener("click", rollDice);
characterNumber.addEventListener("change", compareRoll);

characterName.addEventListener("input", updateCharacter);
characterStyle.addEventListener("change", updateCharacter);
characterRole.addEventListener("change", updateCharacter);

saveCharacter.addEventListener("click", saveProfile);

updateCharacter();
loadProfile();