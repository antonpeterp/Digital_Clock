setInterval(render, 1000);
const hourscontainer = document.getElementById("time-hours");
const minutescontainer = document.getElementById("time-minutes");
const secondscontainer = document.getElementById("time-seconds");

function render() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  hourscontainer.innerHTML = `<p>${hours}<p>`;
  minutescontainer.innerHTML = `<p>${minutes}</p>`;
  secondscontainer.innerHTML = `<p>${seconds}</p>`;
}
