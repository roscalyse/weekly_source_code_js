function greet() {
  // document means the entire html and css
  document.getElementById("title").innerHTML = "Function";
    alert("Welcome");
}
greet();

// let number=prompt;
// // number("Enter Number");
// alert(number("Enter Number"));

function add(a, b) {
  return a + b;
}

function askName() {
    let userName=prompt("what is your name?");
    alert("Hello "+ userName);
}
// askName();

function greetGuests(name){
  let grt ="Hello";
  function msg() {
    console.log("welcome "+ name)
  }
  msg()
}

greetGuests("Namukasa");

function mallEntrance(name, callback, waiting) {
  console.log(`Welcome ${name} to the party`);
waiting();
  callback(name);
}

function greet(guest) {
  console.log(`Bye Bye ${guest}, come again next time`);
}
function shopping() {
  console.log(`Shopping still in progress`);
}

mallEntrance("Namukasa", greet, ()=>{console.log("System is down")});

// function to return true if the checkin time is day
function isDay(checkInDate) {
  let hours = checkInDate.getHours();
  return hours >= 6 && hours < 19;
}

// current timestamp
let checkInDate = new Date("2026/02/17, 5:00:00");
let day = isDay(checkInDate);
console.log(day);

// function to get total duration in hours
let duration = function (checkInDate, checkOutDate) {
  return (checkOutDate - checkInDate) / (1000 * 60 * 60);
};

// let checkInDate =new Date('2026/02/16, 2:00:00');
let checkOutDate = new Date();
let vehicleDuration = duration(checkInDate, checkOutDate);
console.log("Duration: " + vehicleDuration);

function isLess(duration) {
  return duration < 3;
}
let durationCheck = isLess(vehicleDuration);
console.log(durationCheck);
let fee;
if (durationCheck === true) {
  fee = 3000;
} else {
  if (day === true) {
    fee = 10000;
  } else {
    fee = 20000;
  }
}

console.log("the fee is " + fee);
