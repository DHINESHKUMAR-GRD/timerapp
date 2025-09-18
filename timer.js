document.addEventListener('DOMContentLoaded', () => {
  let countdownInterval;
  let totalTime = 0;
  let remainingTime = 0;

  const circle = document.querySelector('.progress-ring__circle');
  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference;

  // Get timer duration from URL
  const params = new URLSearchParams(window.location.search);
  const seconds = parseInt(params.get('seconds'), 10);

  if (seconds && seconds > 0) {
    startTimer(seconds);
  } else {
    document.getElementById('countdown').textContent = "Error";
  }

  function startTimer(duration) {
    clearInterval(countdownInterval);
    totalTime = duration;
    remainingTime = duration;
    updateCountdownDisplay();
    updateCircle();

    countdownInterval = setInterval(() => {
      remainingTime--;
      updateCountdownDisplay();
      updateCircle();

      if (remainingTime <= 0) {
        clearInterval(countdownInterval);
        document.getElementById("notification").classList.remove("hidden");
        // Optional: Play a sound
      }
    }, 1000);
  }

  function updateCountdownDisplay() {
    const mins = String(Math.floor(remainingTime / 60)).padStart(2, '0');
    const secs = String(remainingTime % 60).padStart(2, '0');
    document.getElementById("countdown").textContent = `${mins}:${secs}`;
    document.title = `${mins}:${secs} - Timer Running`;
  }

  function updateCircle() {
    // Ensure totalTime is not zero to avoid division by zero
    const progress = totalTime > 0 ? remainingTime / totalTime : 0;
    const offset = circumference * (1 - progress);
    circle.style.strokeDashoffset = offset;
  }
});