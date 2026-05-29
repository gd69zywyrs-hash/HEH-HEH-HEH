const questions = [
    { q: "When did we first talk?", a: "112625" },
    { q: "kailan ka nanligaw?", a: "010126" },
    { q: "What is my height?", a: "158" },
    { q: "What is my weight?", a: "48" },
    { q: "What is my shoe size?", a: "40" }
];

let currentQ = 0;
const inputField = document.getElementById('game-input');
const questionText = document.getElementById('question-text');

function updateQuestion() {
    if (currentQ < questions.length) {
        questionText.innerText = questions[currentQ].q;
        inputField.value = "";
    } else {
        document.getElementById('game-wrapper').classList.add('hidden');
        document.getElementById('main-content').classList.remove('hidden');
        window.scrollTo(0, 0);
    }
}

// FIXED: String addition keeps leading zeros (010126)
function appendNum(num) {
    inputField.value = inputField.value + num;
}

function clearInput() {
    inputField.value = "";
}

function checkAnswer() {
    if (inputField.value === questions[currentQ].a) {
        currentQ++;
        updateQuestion();
    } else {
        alert("Mali. Di mo na siguro ako mahal 🙄");
        clearInput();
    }
}

function showError() {
    alert("OPSX ERROR BAKIT MO PININDOT TO 👺👺👺");
}

function confettiEffect() {
    document.getElementById('proposal-content').classList.add('hidden');
    document.getElementById('success-message').classList.remove('hidden');
    alert("06.01.26 — the beginning of forever with the person I want to grow old with. I love you so much.");
}

updateQuestion();
