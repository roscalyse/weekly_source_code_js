// non premitive datatypes
//a list of items is an array
//array of numbers
let numbers = [300, 900, 840];
numbers[0] = [1000, 6000];
console.log(numbers);

//array of fruits
let fruits =["Jackfruit", "apple", "watermelon"];
//array of prices
let prices = [2000, 6000, 3000, 7000];
//array of number plates
let numberplates = ["UAD 667J", "UAV 790L"];

console.log(prices);
console.log(fruits);
console.log(numberplates);

// javascript objects

let vehicle = {
    driveName: 'Proscovia',
    vehicleType: 'SUV',
    vehiclePlateNumber: 'UAN 7832',
    vehicleColor: 'Black',
    arrivalTime: '8:00am',
    isCheckedIn: true,
    arrivalDate: new Date(),
    nin: null,
    greet() {
        console.log('We')
    },
    sayBye() {
        console.log('Bye Bye')
    }
}

console.log(car);