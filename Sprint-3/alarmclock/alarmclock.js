let countdownIntervalId = null;
let remainingSeconds = 0;

const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  return `${formattedMinutes}:${formattedSeconds}`;
};

const renderTimeRemaining = (totalSeconds) => {
  const heading = document.getElementById("timeRemaining");
  if (heading) {
    heading.textContent = `Time Remaining: ${formatTime(totalSeconds)}`;
  }
};

function setAlarm() {
  const input = document.getElementById("alarmSet");
  const parsedValue = Number.parseInt(input.value, 10);

  if (Number.isNaN(parsedValue) || parsedValue < 0) {
    return;
  }

  if (countdownIntervalId !== null) {
    clearInterval(countdownIntervalId);
    countdownIntervalId = null;
  }

  remainingSeconds = parsedValue;
  renderTimeRemaining(remainingSeconds);

  countdownIntervalId = setInterval(() => {
    if (remainingSeconds <= 0) {
      clearInterval(countdownIntervalId);
      countdownIntervalId = null;
      window.playAlarm();
      return;
    }

    remainingSeconds -= 1;
    renderTimeRemaining(remainingSeconds);
  }, 1000);
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
