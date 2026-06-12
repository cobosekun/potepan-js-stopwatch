$(function () {
  const timeDisplay = document.getElementById("timeDisplay");
  const startStopBtn = document.getElementById("startStopBtn");
  const resetBtn = document.getElementById("resetBtn");
  const lapBtn = document.getElementById("lapBtn");
  const lapList = document.getElementById("lapList");

  let startTime = 0;
  let elapsedTime = 0;
  let timerId = null;
  let lapCount = 0;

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
    startTime = Date.now() - elapsedTime;
    timerId = window.setInterval(function () {
      elapsedTime = Date.now() - startTime;
      renderStopwatch();
    }, 10);

    $(startStopBtn).text("Stop").addClass("running");
  }

  function stopStopwatch() {
    window.clearInterval(timerId);
    timerId = null;
    $(startStopBtn).text("Start").removeClass("running");
  }

  startStopBtn.addEventListener("click", function () {
    if (timerId) {
      stopStopwatch();
    } else {
      startStopwatch();
    }
  });

  resetBtn.addEventListener("click", function () {
    stopStopwatch();
    elapsedTime = 0;
    lapCount = 0;
    renderStopwatch();
    $(lapList).empty();
  });

  lapBtn.addEventListener("click", function () {
    if (elapsedTime === 0) return;

    lapCount += 1;
    $("<li>")
      .append($("<span>").text("Lap " + lapCount))
      .append($("<strong>").text(formatTime(elapsedTime)))
      .prependTo(lapList);
  });
});
