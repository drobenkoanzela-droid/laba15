// Дата наступного Нового року (1 січня)
function getNewYearDate() {
  const now = new Date();
  const year = now.getFullYear();
  let newYear = new Date(year + 1, 0, 1, 0, 0, 0);

  // якщо зараз 1 січня до настання нового року минулого розрахунку - не потрібно,
  // бо new Date(year + 1, 0, 1) завжди в майбутньому відносно "now" з поточного року
  return newYear;
}

function addZero(num) {
  return num < 10 ? "0" + num : num;
}

function updateCountdown() {
  const now = new Date();
  const newYear = getNewYearDate();
  const diff = newYear - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = addZero(days);
  document.getElementById("hours").textContent = addZero(hours);
  document.getElementById("minutes").textContent = addZero(minutes);
  document.getElementById("seconds").textContent = addZero(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);
