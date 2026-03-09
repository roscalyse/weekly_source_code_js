let parkers = [
  {
    driverName: "Clara",
    numberPlate: "UAD 894",
    vehicleType: "SUV",
    hoursParkedfee: 3000,
    isSignedOut: true,
    showDetails() {
      console.log(this.driverName + " " + this.numberPlate);
    },
    signOut() {
      console.log(this.driverName + " is signed out");
    },
  },
  {
    driverName: "Johnson",
    numberPlate: "UAD 334",
    vehicleType: "Truck",
    hoursParkedfee: 7000,
    isSignedOut: false,
    showDetails() {
      console.log(this.driverName + " " + this.numberPlate);
    },
    signOut() {
      console.log(this.driverName + " is signed out");
    },
  },
  {
    driverName: "Peter",
    numberPlate: "UJS 334",
    vehicleType: "Taxi",
    hoursParkedfee: 5000,
    isSignedOut: true,
    showDetails() {
      console.log(this.driverName + " " + this.numberPlate);
    },
    signOut() {
      console.log(this.driverName + " is signed out");
    },
  },
];

function Car(model, year) {
  this.model =model;
  this.year = year;
  this.drive = function() {
    console.log("driving " + this.model);
  }
}
let suv = new Car("suv", 2028);
console.log("suv.year");
console.log(`${suv.model} was made in ${suv.year}`);


console.log("yes ofcourse");
console.log (new String(788));