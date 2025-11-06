let intervalId;
let seconds = 0;
const hoursDisplay = document.getElementById("hoursDisplay");
const minutesDisplay = document.getElementById("minutesDisplay");
const secondsDisplay = document.getElementById("secondsDisplay");
const startBtn = document.getElementById("startButton");
const stopBtn = document.getElementById("stopButton");
const restartBtn = document.getElementById("restartButton");

function updateTimer() {
  seconds++;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  hoursDisplay.textContent = String(hours).padStart(2, "0");
  minutesDisplay.textContent = String(minutes).padStart(2, "0");
  secondsDisplay.textContent = String(secs).padStart(2, "0");
}

function startTimer() {
  if (!intervalId) {
    intervalId = setInterval(updateTimer, 1000);
    startBtn.disabled = true;
    stopBtn.disabled = false;
  }
}

function stopTimer() {
  clearInterval(intervalId);
  intervalId = null;
  startBtn.disabled = false;
  stopBtn.disabled = true;
}

function restartTimer() {
  clearInterval(intervalId);
  intervalId = null;
  seconds = 0;
  hoursDisplay.textContent = "00";
  minutesDisplay.textContent = "00";
  secondsDisplay.textContent = "00";
  startBtn.disabled = false;
  stopBtn.disabled = true;
}
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
restartBtn.addEventListener("click", restartTimer);

const testBtn = document.getElementById("testButton");
const finishBtn = document.getElementById("finishButton");
const retestBtn = document.getElementById("retestButton");

function updateTimer() {
  seconds++;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  hoursDisplay.textContent = String(hours).padStart(2, "0");
  minutesDisplay.textContent = String(minutes).padStart(2, "0");
  secondsDisplay.textContent = String(secs).padStart(2, "0");
}

function testTimer() {
  if (!intervalId) {
    intervalId = setInterval(updateTimer, 1000);
    startBtn.disabled = true;
    stopBtn.disabled = false;
  }
}

function finishTimer() {
  clearInterval(intervalId);
  intervalId = null;
  startBtn.disabled = false;
  stopBtn.disabled = true;
}

function retestTimer() {
  clearInterval(intervalId);
  intervalId = null;
  seconds = 0;
  hoursDisplay.textContent = "00";
  minutesDisplay.textContent = "00";
  secondsDisplay.textContent = "00";
  startBtn.disabled = false;
  stopBtn.disabled = true;
}
testBtn.addEventListener("click", testTimer);
finishBtn.addEventListener("click", finishTimer);
retestBtn.addEventListener("click", retestTimer);

const sitBtn = document.getElementById("sitButton");
const leaveBtn = document.getElementById("leaveButton");
const resitBtn = document.getElementById("resitButton");

function updateTimer() {
  seconds++;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  hoursDisplay.textContent = String(hours).padStart(2, "0");
  minutesDisplay.textContent = String(minutes).padStart(2, "0");
  secondsDisplay.textContent = String(secs).padStart(2, "0");
}

function sitTimer() {
  if (!intervalId) {
    intervalId = setInterval(updateTimer, 1000);
    startBtn.disabled = true;
    stopBtn.disabled = false;
  }
}

function leaveTimer() {
  clearInterval(intervalId);
  intervalId = null;
  startBtn.disabled = false;
  stopBtn.disabled = true;
}

function resitTimer() {
  clearInterval(intervalId);
  intervalId = null;
  seconds = 0;
  hoursDisplay.textContent = "00";
  minutesDisplay.textContent = "00";
  secondsDisplay.textContent = "00";
  startBtn.disabled = false;
  stopBtn.disabled = true;
}
sitBtn.addEventListener("click", sitTimer);
leaveBtn.addEventListener("click", leaveTimer);
resitBtn.addEventListener("click", resitTimer);

const takeBtn = document.getElementById("takeButton");
const endBtn = document.getElementById("endButton");
const retakeBtn = document.getElementById("retakeButton");

function updateTimer() {
  seconds++;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  hoursDisplay.textContent = String(hours).padStart(2, "0");
  minutesDisplay.textContent = String(minutes).padStart(2, "0");
  secondsDisplay.textContent = String(secs).padStart(2, "0");
}

function takeTimer() {
  if (!intervalId) {
    intervalId = setInterval(updateTimer, 1000);
    startBtn.disabled = true;
    stopBtn.disabled = false;
  }
}

function endTimer() {
  clearInterval(intervalId);
  intervalId = null;
  startBtn.disabled = false;
  stopBtn.disabled = true;
}

function retakeTimer() {
  clearInterval(intervalId);
  intervalId = null;
  seconds = 0;
  hoursDisplay.textContent = "00";
  minutesDisplay.textContent = "00";
  secondsDisplay.textContent = "00";
  startBtn.disabled = false;
  stopBtn.disabled = true;
}
takeBtn.addEventListener("click", takeTimer);
endBtn.addEventListener("click", endTimer);
retakeBtn.addEventListener("click", retakeTimer);

document.addEventListener("DOMContentLoaded", function () {
  const cssAnswers = {
    cssQ1: "Cascading Style Sheets",
    cssQ2: "color",
    cssQ3: "background-color",
    cssQ4: "<link>",
    cssQ5: ".classname",
  };

  document
    .querySelector("#css #stopButton")
    .addEventListener("click", function () {
      let score = 0;
      for (let key in cssAnswers) {
        const selected = document.querySelector(
          `input[name="${key}"]:checked + label`
        );
        if (selected && selected.innerText.trim() === cssAnswers[key]) {
          score++;
        }
      }
      document.querySelector("#cssScore").innerText = `${score} / 5`;
      localStorage.setItem("cssScore", score);
    });

  const htmlAnswers = {
    htmlQ1: "Hyper Text Markup Language",
    htmlQ2: "<h1>",
    htmlQ3: "<br>",
    htmlQ4: "<em>",
    htmlQ5: "<a>",
  };

  document
    .querySelector("#html #stopButton")
    .addEventListener("click", function () {
      let score = 0;
      for (let key in htmlAnswers) {
        const selected = document.querySelector(
          `input[name="${key}"]:checked + label`
        );
        if (selected && selected.innerText.trim() === htmlAnswers[key]) {
          score++;
        }
      }

      const scoreDisplay = document
        .querySelector("#htmlCarousel")
        .querySelector(".score-display span");
      scoreDisplay.innerText = `${score} / 5`;
      localStorage.setItem("htmlScore", score);
    });

  const javaAnswers = {
    javaQ1: "James Gosling",
    javaQ2: ".java",
    javaQ3: "extends",
    javaQ4: "Oracle",
    javaQ5: "Use of pointers",
  };

  document
    .querySelector("#java #stopButton")
    .addEventListener("click", function () {
      let score = 0;
      for (let key in javaAnswers) {
        const selected = document.querySelector(
          `input[name="${key}"]:checked + label`
        );
        if (selected && selected.innerText.trim() === javaAnswers[key]) {
          score++;
        }
      }
      const scoreDisplay = document
        .querySelector("#javaCarousel")
        .querySelector(".score-display span");
      scoreDisplay.innerText = `${score} / 5`;
      localStorage.setItem("javaScore", score);
    });

  const bootstrapAnswers = {
    bootstrapQ1: "A Grid System based on a 12-column layout.",
    bootstrapQ2: "p-s-3",
    bootstrapQ3: "Card",
    bootstrapQ4: "col-lg-",
    bootstrapQ5: "btn-light",
  };

  document
    .querySelector("#bootstrap #stopButton")
    .addEventListener("click", function () {
      let score = 0;
      for (let key in bootstrapAnswers) {
        const selected = document.querySelector(
          `input[name="${key}"]:checked + label`
        );
        if (selected && selected.innerText.trim() === bootstrapAnswers[key]) {
          score++;
        }
      }

      const scoreDisplay = document
        .querySelector("#bootstrapCarousel")
        .querySelector(".score-display span");
      scoreDisplay.innerText = `${score} / 5`;
      localStorage.setItem("bootstrapScore", score);
    });

  if (localStorage.getItem("cssScore")) {
    document.querySelector("#cssScore").innerText =
      localStorage.getItem("cssScore") + " / 5";
  }
});
