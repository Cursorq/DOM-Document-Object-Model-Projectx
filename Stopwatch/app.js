const time1 = document.querySelector('.time');
const play = document.getElementById('startstop');
const reset = document.getElementById('reset');
let seconds = 0;
let minutes = 0;
let hours = 0;
let leadingseconds = 0;
let leadingminutes = 0;
let leadinghours = 0;
let cnt = 0;
reset.addEventListener('click', function () {
    cnt++;
    leadingseconds = 0;
    leadingminutes = 0;
    leadinghours = 0;
    time1.innerText = "0" + leadinghours + ":" + "0" + leadingminutes + ":" + "0" + leadingseconds;

})

function stopwatch() {
    if (cnt != 0) {
        seconds = 0;
        minutes = 0;
        hours = 0;
        cnt = 0;
    }
    seconds++;
    if (seconds / 60 === 1) {
        seconds = 0;
        minutes += 1;

    }
    if (minutes / 60 === 1) {
        minutes = 0
        hours += 1;
    }
    if (seconds < 10) {
        leadingseconds = "0" + seconds.toString();
    }
    else {
        leadingseconds = seconds;

    }
    if (minutes < 10) {
        leadingminutes = "0" + minutes.toString();
    }
    else {
        leadingminutes = minutes;

    }
    if (hours < 10) {
        leadinghours = "0" + hours.toString();
    }
    else {
        leadinghours = hours;

    }

    time1.innerText = leadinghours + ":" + leadingminutes + ":" + leadingseconds;


}
let count = 0;
let timer = "stopped";
let timerint;
play.addEventListener('click', function () {
    if (timer === "stopped") {
        timerint = window.setInterval(stopwatch, 1000);
        play.innerHTML = `<i class= "fa-solid fa-pause" id="pause"></i>`;
        timer = "started";
    }
    else {
        window.clearInterval(timerint);
        play.innerHTML = ` <i class="fa-solid fa-play" id="play"></i>`;
        timer = "stopped";
    }
});
