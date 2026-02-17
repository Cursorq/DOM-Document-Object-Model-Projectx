function changingColors() {
    let hex = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)];
    }
    return color;
}
const start = document.querySelector('#start');
const stop = document.querySelector('#stop');
const body = document.querySelector('body');
let intervalid;
start.addEventListener('click', function () {
    intervalid = setInterval(() => {
        let retCol = changingColors();
        body.style.backgroundColor = retCol;
    }, 500);

});

stop.addEventListener('click', function () {

    clearInterval(intervalid);


});