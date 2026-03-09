// high order functions that take in functions as arguments

// First-Class: Storing a function in a variable
const greetings = (name) => `Hello, ${name}`;

// Higher-Order: Taking a function as an argument
const formalGreet = (action, name) => action(name).toUpperCase();
console.log(formalGreet(greetings, "Ruth"));



console.log("-----------How to do it--------------");
//how to do it
function filterAge(ageArray) {
    let result = [];
    for (let i = 0; i < ageArray.length; i++) {
        if (ageArray[i] > 10 && ageArray[i] < 40) {
            result.push(ageArray[i]);
        }
    }
    return result;
}

// console.log("Age Filter one: ", filterAge([10, 20, 30, 40, 18, 14, 29])); 


console.log("-----------What to do--------------");
//filter() function
let ages = [10, 20, 30, 40, 50];
let ageFilter = ages.filter(n => n>18 && n<40 );
// console.log("Age Filter two: ", ageFilter);

let parkingDetails = [
    {plateNumber: "UAZ 677", vehicleType: "truck", color: "white", fee: 4000},
    {plateNumber: "ULZ 567", vehicleType: "truck", color: "black", fee: 5000},
    {plateNumber: "UBC 9977", vehicleType: "boda boda", color: "red", fee: 2000},
    {plateNumber: "UAA 437", vehicleType: "taxi", color: "white", fee: 10000},
    {plateNumber: "ULS 677", vehicleType: "truck", color: "brown", fee: 3000},
];

let truckDetails = parkingDetails.filter(item=>{
    return item.vehicleType.includes("truck");
});
// console.log(truckDetails); 


//map() function
//using map() to double items in a number array
let numbers = [10, 20, 30, 40, 50];
let double = numbers.map(n => n * 2);
// console.log("Original Array: ", numbers); // [10, 20, 30, 40, 50]
// console.log("Double Array: ", double); // [ 20, 40, 60, 80, 100 ]

// returning all number plates in parkingDetails array
let allNumberplates = parkingDetails.map(item => item.plateNumber);
// console.log(allNumberplates);

//using the map function to return an an array object with names in uppercase
let group = [
    {name: "Proscovia", city: "Gulu", year: 1995},
    {name: "Ruth", city: "Kampala", year: 2003}
];
let updatedGroup = group.map(n => {
    n.name= n.name.toUpperCase();
    return n;
});
// console.log("updated group: ", updatedGroup); 


//reduce() function
let marks = [70, 80, 45, 90, 50];
let totalMarks = marks.reduce((total, currentMark) => total + currentMark, 0);
// console.log(totalMarks);

let parkingRevenue = parkingDetails.map(item=>item.fee).reduce((revenue, currentFee)=> {
    return revenue+currentFee
}, 0);
// console.log(parkingRevenue);

// high order functions that return functions

function nameCharCount(name) {
    return function() {
        return `The name "${name}" has ${name.length} characters`;
    }
}
let myCount = nameCharCount("Namukasa Proscovia")
console.log(myCount());

let greet = function (salutation) {
    return (firstName) => {
        return `${salutation} ${firstName}`;
    };

}
let hello = greet("Hello");

console.log(hello("Ruth"));



