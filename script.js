$(function () {
  const timeDisplay = document.getElementById("timeDisplay");
  const startBtn = document.getElementById("startBtn");
  const stopBtn = document.getElementById("stopBtn");
  const resetBtn = document.getElementById("resetBtn");

  let startTime = 0;
  let elapsedTime = 0;
  let timerId = null;

  function formatTime(ms) {
    const totalCentiseconds = Math.floor(ms / 10);
    const centiseconds = totalCentiseconds % 100;
    const totalSeconds = Math.floor(totalCentiseconds / 100);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const hours = Math.floor(totalMinutes / 60);

    return [
      String(hours).padStart(2, "0"),
      String(minutes).padStart(2, "0"),
      String(seconds).padStart(2, "0")
    ].join(":") + "." + String(centiseconds).padStart(2, "0");
  }

  function renderStopwatch() {
    timeDisplay.textContent = formatTime(elapsedTime);
  }

  function startStopwatch() {
    if (timerId !== null) return;

    startTime = Date.now() - elapsedTime;
    timerId = window.setInterval(function () {
      elapsedTime = Date.now() - startTime;
      renderStopwatch();
    }, 10);
  }

  function stopStopwatch() {
    if (timerId === null) return;

    window.clearInterval(timerId);
    timerId = null;
  }

  startBtn.addEventListener("click", startStopwatch);
  stopBtn.addEventListener("click", stopStopwatch);

  resetBtn.addEventListener("click", function () {
    stopStopwatch();
    elapsedTime = 0;
    renderStopwatch();
  });
});
