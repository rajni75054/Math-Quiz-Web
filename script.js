import { supabase } from "./supabase.js";

// ==========================
// VARIABLES
// ==========================

let score = 0;
let total = 0;
let questionNumber = 0;
let maxQuestions = 20;

let currentAnswer = 0;

let timeLeft = 300;
let timer = null;

let playerName = "";
let level = "";

// ==========================
// BUTTONS
// ==========================

document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("submitBtn").addEventListener("click", checkAnswer);
document.getElementById("restartBtn").addEventListener("click", restartQuiz);
document.getElementById("historyBtn").addEventListener("click", viewHistory);
// ==========================
// START QUIZ
// ==========================

function startQuiz() {

    playerName = document.getElementById("name").value.trim();

    if (playerName === "") {
        alert("Please Enter Your Name!");
        return;
    }

    level = document.getElementById("level").value;

    score = 0;
    total = 0;
    questionNumber = 0;

    timeLeft = 300;

    clearInterval(timer);

    updateTimer();

    timer = setInterval(updateTimer, 1000);

    document.getElementById("score").innerHTML = "Score : 0/0";
    document.getElementById("timer").innerHTML = "Time Left : 5:00";
    document.getElementById("result").innerHTML = "";
    document.getElementById("answer").value = "";
    document.getElementById("submitBtn").disabled = false;

    newQuestion();

}
// ==========================
// NEW QUESTION
// ==========================

function newQuestion() {

    if (questionNumber >= maxQuestions) {

        clearInterval(timer);

        saveScore();

        document.getElementById("question").innerHTML =
            `🎉 Quiz Completed<br><br>Final Score : ${score}/${total}`;

        return;
    }

    questionNumber++;

    let num1;
    let num2;

    if (level === "Easy") {

        num1 = Math.floor(Math.random() * 20) + 1;
        num2 = Math.floor(Math.random() * 20) + 1;

    } else if (level === "Medium") {

        num1 = Math.floor(Math.random() * 50) + 1;
        num2 = Math.floor(Math.random() * 50) + 1;

    } else {

        num1 = Math.floor(Math.random() * 100) + 1;
        num2 = Math.floor(Math.random() * 100) + 1;

    }

    const operators = ["+", "-", "*"];

    const op = operators[Math.floor(Math.random() * operators.length)];

    if (op === "+") {

        currentAnswer = num1 + num2;

    } else if (op === "-") {

        if (num1 < num2) {

            [num1, num2] = [num2, num1];

        }

        currentAnswer = num1 - num2;

    } else {

        currentAnswer = num1 * num2;

    }

    document.getElementById("question").innerHTML =
        `Question ${questionNumber}/${maxQuestions}<br><br>${num1} ${op} ${num2}`;

}
// ==========================
// CHECK ANSWER
// ==========================

function checkAnswer() {

    let ans = document.getElementById("answer").value.trim();

    if (ans === "") {

        alert("Please enter your answer!");
        return;

    }

    total++;

    if (Number(ans) === currentAnswer) {

        score++;

        document.getElementById("result").innerHTML = "✅ Correct Answer";
        document.getElementById("result").style.color = "green";

    } else {

        document.getElementById("result").innerHTML =
            `❌ Wrong! Correct Answer : ${currentAnswer}`;

        document.getElementById("result").style.color = "red";

    }

    document.getElementById("score").innerHTML =
        `Score : ${score}/${total}`;

    document.getElementById("answer").value = "";

    setTimeout(() => {

        document.getElementById("result").innerHTML = "";

        if (questionNumber >= maxQuestions) {

            clearInterval(timer);

            saveScore();

            document.getElementById("question").innerHTML =
                `🎉 Quiz Completed<br><br>Final Score : ${score}/${total}`;

            return;

        }

        newQuestion();

    }, 800);

}
// ==========================
// TIMER
// ==========================

function updateTimer() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("timer").innerHTML =
        `Time Left : ${minutes}:${seconds.toString().padStart(2, "0")}`;

    if (timeLeft <= 0) {

        clearInterval(timer);

        saveScore();

        document.getElementById("question").innerHTML =
            `⏰ Time Over<br><br>Final Score : ${score}/${total}`;

        document.getElementById("submitBtn").disabled = true;

        return;
    }

    timeLeft--;

}
// ==========================
// RESTART QUIZ
// ==========================

function restartQuiz() {

    clearInterval(timer);

    score = 0;
    total = 0;
    questionNumber = 0;

    timeLeft = 300;

    document.getElementById("score").innerHTML = "Score : 0/0";
    document.getElementById("timer").innerHTML = "Time Left : 5:00";
    document.getElementById("question").innerHTML = "Press Start Quiz";
    document.getElementById("answer").value = "";
    document.getElementById("result").innerHTML = "";

    document.getElementById("submitBtn").disabled = false;

}
// ==========================
// SAVE SCORE
// ==========================

async function saveScore() {

    const { error } = await supabase
        .from("quiz_scores")
        .insert([
            {
                name: playerName,
                level: level,
                score: score,
                total: total
            }
        ]);

    if (error) {

        console.error(error);

    } else {

        console.log("Score Saved Successfully");

    }

}
// ==========================
// VIEW HISTORY
// ==========================

async function viewHistory() {

    const { data, error } = await supabase
        .from("quiz_scores")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        alert("History Load Failed!");
        console.log(error);
        return;
    }

    const body = document.getElementById("historyBody");

    body.innerHTML = "";

    data.forEach((row) => {

        body.innerHTML += `
        <tr>
            <td>${row.name}</td>
            <td>${row.level}</td>
            <td>${row.score}</td>
            <td>${row.total}</td>
        </tr>
        `;

    });

}