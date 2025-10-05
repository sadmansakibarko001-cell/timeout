function updateTimeRemaining() {
  const now = new Date();
  const localTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));

  // Time remaining today in minutes
  const endOfDay = new Date(localTime);
  endOfDay.setHours(23, 59, 59, 999);
  const remainingToday = endOfDay - localTime;
  const minutesRemainingToday = Math.floor(remainingToday / (1000 * 60));

  document.getElementById('todayTime').textContent = `${minutesRemainingToday} minutes remaining today`;

  // Time remaining this year in hours
  const endOfYear = new Date(localTime.getFullYear(), 11, 31, 23, 59, 59, 999);
  const remainingThisYear = endOfYear - localTime;
  const hoursRemainingThisYear = Math.floor(remainingThisYear / (1000 * 60 * 60));

  document.getElementById('yearTime').textContent = `${hoursRemainingThisYear} hours remaining this year`;
}

// Update time every minute
setInterval(updateTimeRemaining, 60000);

// Initial call to display the time immediately
updateTimeRemaining();
