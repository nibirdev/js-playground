const words = [
    "javascript", "coding", "developer", "keyboard",
    "monitor", "internet", "design", "function",
    "variable", "object", "browser", "project"
];

const wordDisplay = document.getElementById("word");
const userInput = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const resultModal = document.getElementById("resultModal");
const resultText = document.getElementById("resultText");

let time = 10;
let score = 0;
let timer;
let currentWord;
let isPlaying = false;

function randomWord() {
    return words[Math.floor(Math.random() * words.length)];
}

function startGame() {
    score = 0;
    time = 10;
    isPlaying = true;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = time;

    input.value = "";
    input.disabled = false;
    input.focus();

    nextWord();

    clearInterval(timer);
    timer = setInterval(updateTime, 1000);
}

function nextWord() {
    currentWord = randomWord();
    wordDisplay.textContent = currentWord;
}


function updateTime() {
    if (!isPlaying) return;

    time--;
    timeDisplay.textContent = time;

    if (time <= 0) {
        endGame();
    }
}

function endGame() {
    clearInterval(timer);
    isPlaying = false;
    input.disabled = true;

    resultText.innerText = "Your Final Score: " + score;
    resultModal.classList.add("active");
}

function closeResult() {
    resultModal.classList.remove("active");
    startGame();
}

userInput.addEventListener("input", () => {
    if (!isPlaying) return;

    if (input.value.trim() === currentWord) {
        score++;
        scoreDisplay.textContent = score;

        input.value = "";
        time = 10; // reset time
        nextWord();
    }
});