const start = document.getElementById("start_btn");
const stop = document.getElementById("stop_btn");
const reset = document.getElementById("reset_btn");

const time_el = document.querySelector("#time");

let seconds = 0;
let interval = null;

// Event listeners
start.addEventListener("click", start_btn);
stop.addEventListener("click", stop_btn);
reset.addEventListener("click", reset_btn);

//Update the timer
function timer() {
  seconds++;

  //Format our time
  let hrs = Math.floor(seconds / 3600);
  let mins = Math.floor((seconds - hrs * 3600) / 60);
  let secs = seconds % 60;

  if (secs < 10) secs = "0" + secs;
  if (mins < 10) mins = "0" + mins;
  if (hrs < 10) hrs = "0" + hrs;

  time_el.innerText = `${hrs}:${mins}:${secs}`;
}

function start_btn() {
  if (interval) {
    return;
  }
  interval = setInterval(timer, 1000);
}

function stop_btn() {
  clearInterval(interval);
  interval = null;
}

function reset_btn() {
  stop_btn();
  seconds = 0;
  time_el.innerText = "00:00:00";
}
