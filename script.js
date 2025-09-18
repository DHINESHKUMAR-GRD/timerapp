// Timer data inside JS (no need for separate JSON file)
const timerData = {
  eggs: [
    { name: "Runny yolk", time: 3 },
    { name: "Jammy / Soft boiled", time: 8 },
    { name: "Classic hard-boiled", time: 10 },
    { name: "Very firm hard-boiled", time: 13 }
  ],
  tea: [
    { name: "Green tea", time: 2 },
    { name: "White tea", time: 3 },
    { name: "Oolong tea", time: 3 },
    { name: "Black tea", time: 5 },
    { name: "Herbal tea", time: 10 }
  ]
};

// Load preset timers into buttons
function loadPresetTimers(list, containerId) {
  const container = document.getElementById(containerId);
  list.forEach(item => {
    const btn = document.createElement("button");
    btn.textContent = `${item.name} (${item.time} min)`;
    btn.onclick = () => navigateToTimer(item.time * 60);
    container.appendChild(btn);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadPresetTimers(timerData.eggs, "egg-timers");
  loadPresetTimers(timerData.tea, "tea-timers");

  const customTimerForm = document.getElementById('custom-timer-form');
  customTimerForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent form from submitting the traditional way
    const minutes = document.getElementById("custom-minutes").value;
    if (!minutes || minutes <= 0) return alert("Please enter a valid number of minutes!");
    navigateToTimer(minutes * 60);
  });
});

function navigateToTimer(seconds) {
  window.location.href = `timer.html?seconds=${seconds}`;
}
