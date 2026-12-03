const boxHour = document.getElementById('stunde');
const boxMinute = document.getElementById('minute');
const boxSecond = document.getElementById('sekunde');

const boxDayOfWeek = document.getElementById('wochentag');
const boxDay = document.getElementById('tag');
const boxMonth = document.getElementById('monat');
const boxYear = document.getElementById('jahr');


const monthName = [
    'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
    'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
];

const dayName = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];


clock();

setInterval(function() {
    clock();
}, 1000);


function clock() {
    // Zeitstring aus Systemzeit lesen
    const date = new Date();

    let seconds = date.getSeconds().toString();
    let minutes = date.getMinutes().toString();
    let hours = date.getHours().toString();

    let day = date.getDate().toString();
    let month = date.getMonth();
    let year = date.getFullYear().toString();
    let dayOfWeek = date.getDay();

    boxHour.innerHTML = hours.padStart(2, '0');
    boxMinute.innerHTML = minutes.padStart(2, '0');
    boxSecond.innerHTML = seconds.padStart(2, '0');

    boxDayOfWeek.innerHTML = dayName[dayOfWeek];
    boxDay.innerHTML = day;
    boxMonth.innerHTML = monthName[month];
    boxYear.innerHTML = year;
}



// setInterval(function() {
//     sec += 1;
//     boxSecond.innerHTML = sec;
// }, 1000);