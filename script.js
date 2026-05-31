// CHAPTER 31 TO 34
document.write('<div class="output-container">');
// TASK 1
document.write("<h1>TASK 1</h1>");
let currentDate = new Date();
document.write("Current Date and Time: " + currentDate + "<br><br>");

// TASK 2
document.write("<h1>TASK 2</h1>");
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

let currentMonth = months[new Date().getMonth()];
alert("Current Month: " + currentMonth);
document.write("<br>");

// TASK 3
document.write("<h1>TASK 3</h1>");
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

let currentDay = days[new Date().getDay()];
alert("Today is " + currentDay);
document.write("<br>");

// TASK 4
document.write("<h1>TASK 4</h1>");
const fullDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

let day = new Date().getDay();

if (day === 0 || day === 6) {
  document.write("It's Fun day<br>");
} else {
  document.write("Today is " + fullDays[day] + "<br>");
}

// TASK 5
document.write("<h1>TASK 5</h1>");
let date = new Date().getDate();

if (date < 16) {
  document.write("First fifteen days of the month<br>");
} else {
  document.write("Last days of the month<br>");
}

// TASK 6
document.write("<h1>TASK 6</h1>");
let now = new Date();

let milliseconds = now.getTime();
let minutes = milliseconds / (1000 * 60);

document.write("Current Date: " + now + "<br>");
document.write(
  "Elapsed milliseconds since January 1, 1970: " + milliseconds + "<br>",
);
document.write("Elapsed minutes since January 1, 1970: " + minutes + "<br>");

// TASK 7
document.write("<h1>TASK 7</h1>");
let hours = new Date().getHours();

if (hours < 12) {
  alert("It's AM");
  document.write("It's AM<br>");
} else {
  alert("It's PM");
  document.write("It's PM<br>");
}

// TASK 8
document.write("<h1>TASK 8</h1>");
let laterDate = new Date("December 31, 2020");
document.write("Later Date: " + laterDate + "<br>");

// TASK 9
document.write("<h1>TASK 9</h1>");
let ramadanDate = new Date("2015-06-18");
let today = new Date();

let diff = today - ramadanDate;
let daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));

document.write("1st Ramadan, 2015: " + ramadanDate + "<br>");
document.write(daysPassed + " days have passed since 1st Ramadan, 2015");

alert(daysPassed + " days have passed since 1st Ramadan, 2015");

// TASK 10
document.write("<h1>TASK 10</h1>");
let referenceDate = new Date();
let beginningOf2015 = new Date("2015-01-01");

let secondsElapsed = Math.floor((referenceDate - beginningOf2015) / 1000);

document.write("Reference Date: " + referenceDate + "<br>");
document.write(
  "Seconds elapsed since beginning of 2015: " + secondsElapsed + "<br>",
);

// TASK 11
document.write("<h1>TASK 11</h1>");
let date1 = new Date();

document.write("Current Date: " + date1 + "<br>");

let oneHourBack = new Date(date1);
oneHourBack.setHours(date1.getHours() - 1);

document.write("1 hour ago, it was: " + oneHourBack + "<br>");

// TASK 12
document.write("<h1>TASK 12</h1>");
let date2 = new Date();

document.write("Current Date: " + date2 + "<br>");

let past100Years = new Date(date2);
past100Years.setFullYear(date2.getFullYear() - 100);

alert("100 years back, it was: " + past100Years);

document.write("100 years back, it was: " + past100Years + "<br>");

// TASK 13
document.write("<h1>TASK 13</h1>");
let age = prompt("Enter your age:");

let currentYear = new Date().getFullYear();
let birthYear = currentYear - age;

document.write("Your age is: " + age + "<br>");
document.write("Your birth year is: " + birthYear + "<br>");

// TASK 14
document.write("<h1>TASK 14</h1>");

let customerName = prompt("Enter Customer Name:");
let numberOfUnits = +prompt("Enter Number of Units:");

const chargesPerUnit = 16;
const latePaymentSurcharge = 350;

const monthList = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

let currentBillMonth = monthList[new Date().getMonth()];

let netAmount = (numberOfUnits * chargesPerUnit).toFixed(2);
let grossAmount = (parseFloat(netAmount) + latePaymentSurcharge).toFixed(2);

document.write(`
<div class="bill">

    <div class="bill-header">
        <h2>K-Electric Bill</h2>
        <p>Electricity Consumption Statement</p>
    </div>

    <div class="bill-body">

        <div class="bill-row">
            <span class="title">Customer Name</span>
            <span class="value">${customerName}</span>
        </div>

        <div class="bill-row">
            <span class="title">Month</span>
            <span class="value">${currentBillMonth}</span>
        </div>

        <div class="bill-row">
            <span class="title">Number of Units</span>
            <span class="value">${numberOfUnits}</span>
        </div>

        <div class="bill-row">
            <span class="title">Charges Per Unit</span>
            <span class="value">Rs. ${chargesPerUnit.toFixed(2)}</span>
        </div>

        <div class="amount-section">

            <div class="bill-row">
                <span class="title">Net Amount Payable</span>
                <span class="value">Rs. ${netAmount}</span>
            </div>

            <div class="bill-row">
                <span class="title">Late Payment Surcharge</span>
                <span class="value">Rs. ${latePaymentSurcharge.toFixed(2)}</span>
            </div>

        </div>

        <div class="grand-total">
            <h3>Gross Amount Payable</h3>
            <h1>Rs. ${grossAmount}</h1>
        </div>

        <div class="bill-footer">
            Thank You For Using K-Electric Services
        </div>

    </div>

</div>
`);
document.write('</div>');