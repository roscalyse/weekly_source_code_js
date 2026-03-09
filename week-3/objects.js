// let car = Object.create();
// object.seal() // method seals an object, preventing adition of new property but allow modification
// object.freeze()
let car = {
    name: "Toyota",
    year: 2025
};
car.name = "SUV";

console.log(car);
let carKeys = object.keys(car);
console.log(carkeys);
let carEntries = object.entries(car);
console.log(carEntries);
// object.assign(objectTobeassigned, existingObject); //inheritance
