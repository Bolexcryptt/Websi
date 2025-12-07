function updateCountdown() {
  // Fight date and time
  const fightDate = new Date("December 19, 2025 20:00:00 EST").getTime();
  const now = new Date().getTime();
  const gap = fightDate - now;

  // Time units
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  // Calculate remaining time
  const days = Math.floor(gap / day);
  const hours = Math.floor((gap % day) / hour);
  const minutes = Math.floor((gap % hour) / minute);
  const seconds = Math.floor((gap % minute) / second);

  // Update HTML
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

// Run every second
setInterval(updateCountdown, 1000);

// Run immediately on load
updateCountdown();