// const vehicle ={
//     plateNumber: "UAD 3829",
//     vehicleType: "suv",
//     vehicleColor: "Black",
//     isOwned: function() {
//         console.log("Still in factory");
//     }
// }
// // vehicle.isOwned();
// delete vehicle.vehicleType;
// vehicle.vehicleType = "red";
// console.log(vehicle);

function Person(name, age) {
    this.name = name,
    this.age = age
}
let person1 = new Person("Namukasa", 30);
console.log(typeof person1);