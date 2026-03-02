const input = document.getElementById("timerInput");
const display = document.getElementById("timerDisplay");
const startBtn = document.getElementById("startTimerBtn");
const resetBtn = document.getElementById("resetTimerBtn");

let intervalId = null;
let timeoutId = null;

function wait(seconds) {
    return new Promise((resolve) => {
        timeoutId = setTimeout(resolve, seconds * 1000);
    });
}

function clearAllTimers() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
    if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
    }
}

function startTimer() {
    clearAllTimers();

    let seconds = Number(input.value);

    if (seconds <= 0 || isNaN(seconds)) {
        alert("Введите число больше нуля!");
        return;
    }

    display.textContent = seconds;

    intervalId = setInterval(() => {
        seconds--;

        if (seconds <= 0) {
            clearAllTimers();
            return;
        }

        display.textContent = seconds;
    }, 1000);

    wait(seconds).then(() => {
        display.textContent = "Время вышло!";
        document.body.style.backgroundColor = "#ffe6e6";
    });
}

function resetTimer() {
    clearAllTimers();
    display.textContent = "0";
    input.value = "";
    document.body.style.backgroundColor = "";
}

startBtn.addEventListener("click", startTimer);
resetBtn.addEventListener("click", resetTimer);