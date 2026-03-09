// // parkEase Application

// // services
// //  tyre clinic and battery hire services

// // Parking Management System 


// // Tyre Clinic Management



// // Battery Hire & Sales Management
// const appName ="parkEase";
// let userType="system admin"; // "section manager, parking attendant"

// // vehicle  registration
// let isRegistered = false;
// let driverName ="Namukasa Proscovia";
// let vehicleType = "personal car";
// let numberPlate = "UDD 4793";
// let vehicleModel ="SUV";
// let vehicleColor = "black";
// let arrivalTime = "8:00pm"
// let arrivalDate = "1/12/2026";
// let phoneNumber = "0788121927";
// let ninNumber;

// // parking charges
// let isSignedIn =true;
// let username="attendant";
// let password;
// let isAuthenticated =true;
// let duration = 6;
// let isDuration= duration < 3;
// // console.log(isDuration)
// let dayCharge = 4000;
// let nightCharge = 10000;

// // receipt management
// let receiptNumber=null;
// // console.log(typeof receiptNumber);
// // signout process
// let isSignedOut = true;
// let receiverName = "Namukasa Proscovia";
// let signoutDate = "2/12/2026 7:00am";
// let recieverContact = "0788121927";
// let receiverGender ="female";

// // Reporting
// let totalDailyRevenue = 1000000;
// let parkingDailyRevenue = 1000000;
// let tyreDailyRevenue = 1000000;
// let batteryDailyRevenue = 1000000;


// // battery section
// isHireBattery = true;
// isHadTyreService = false;
// let batteryPrice =4000;
// let tyrePrice = 30000;

// let age=25, country=39;

// // console.log("i am " +age);
// // function to return true if duration is less than 3
// function isLess(duration) {
//     return duration<3;
// }
// // let value = isLess(4.99);
// // console.log(value);

// // if(value==true) {
// //     console.log("These are facts");
// // } 
// // if(value==false) {
// //     console.log("These are not facts");
// // } 
// let checkin = "2026/02/14, 01:53:05";
// let newDate = new Date(checkin);
// let currentTime = new Date();
// let formatted = currentTime.toLocaleString();
// let durationN = function(){
//     return (currentTime - newDate)/(1000 * 60 * 60);
// }
// console.log(durationN());
// let value = isLess(durationN(currentTime, newDate));
// console.log(value);
// const [datePart, timePart] = checkin.split(', ');
// console.log(timePart);
// console.log(currentTime.getHours());
// const parkingRates = {
//   truck: {
//     day: 5000,
//     night: 10000,
//     short: 2000
//   },
//   personal_car: {
//     day: 3000,
//     night: 2000,
//     short: 2000
//   },
//   taxi: {
//     day: 3000,
//     night: 2000,
//     short: 2000
//   },
//   coaster: {
//     day: 4000,
//     night: 2000,
//     short: 3000
//   },
//   boda_boda: {
//     day: 2000,
//     night: 2000,
//     short: 1000
//   }
// };
// console.log(parkingRates.truck.day);




// let welcomeMessage=function(firstName) {
//     console.log(`${firstName}, Welcome to Javascript Class`);
// }
// welcomeMessage("Namukasa");

// difference between function declaration and initialization


// function to display average of marks
// let num = 3;
// function avgMark(html, Javascript, css){
//     let avg = (html+Javascript+css)/num;
//     return (`The average of ${html}, ${Javascript} and ${css} is ${avg}`);
//     // No code goes here
// };
// let msg = avgMark(70,80,30);
// console.log(msg);
// if(msg.includes('avege')) {
//     console.log("True");
// } else {
//     console.log("False");
// }



// function to calculate area of a circle

// function circleArea(radius) {
//     let pie = 3.14;
//     return pie * radius * radius; 
// }

// let area = circleArea(10);
// console.log(area);

// const person = {
//   name: 'Alice',
//   greet: function() {
//     console.log(`Hello, my name is ${this.name}`);
//   }
// };
// person.greet(); // Output: Hello, my name is Alice

// function processUser(name, callback) {
//   console.log("Processing " + name + "...");
//   callback(); // This is the "call back"
// }

// function showFinished() {
//   console.log("Done! User has been processed.");
// }

// processUser("John", showFinished);

// setTimeout(()=>{console.log("yes")},1000);
// function greet(name) {
//   console.log("Hello " + name);
// }
// function country(country) {
//   console.log("I am from " +country);
// }

// function processUser(callback, callback2) {
//   callback("Proscovia");
//   callback2("Uganda");
// }

// processUser(greet, country);


// function processPayment(amount, callback1, callback2) {
//   console.log("Processing payment of UGX " + amount + "...");

//   // After payment is processed
//   callback1();
//   callback2();
// }

// function sendReceipt() {
//   console.log("Receipt sent successfully!");
// }

// function showSuccessMessage() {
//   console.log("Payment completed successfully!");
// }

// processPayment(5000, showSuccessMessage, sendReceipt);

// function greet(name = "Guest") {
// console.log("Hello " + name);
// }
// greet ();       //Hello Guest
// greet("Ruth");  //Hello Ruth

// function outer() {
//     function inner() {
//         console.log("Inside!");
//     }
//     inner();
//     console.log("Outside!");
// }
// outer();

// // function to return true if the checkin time is day
// function isDay(checkInDate) {
//     let hours = checkInDate.getHours();
//     return (hours>=6 && hours <19);
// }

// // current timestamp
// let checkIn = new Date();
// console.log(isDay(checkIn));

// // function to get total duration in hours
// let duration = function(checkInDate, checkOutDate) {
//     return (checkOutDate-checkInDate)/(1000*60*60);
// }

// let checkInDate =new Date('2026/02/16, 2:00:00');
// let checkOutDate = new Date();
// let vehicleDuration = duration(checkInDate, checkOutDate);
// console.log(vehicleDuration);


// function to calculate item cost
let itemCost =(quantity, itemPrice) =>{
    return quantity * itemPrice;
}

console.log(itemCost(4, 10000));