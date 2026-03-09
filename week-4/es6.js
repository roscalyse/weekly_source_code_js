
// let and const
// arrow functions
// templae literals 
// destructuring 
// default parameters
// rest and spread operators
// modules
// promises
// async and await
// higher order functions (map, filter, reduce)

let colors =['Red', 'black','white'];
// let [first, second] = colors;
// let [first, ,third] = colors;
let [first, ...rest] = colors;

console.log(rest);
let person ={
    names: "Proscovia",
    age: 30
}
let {names} = person;
console.log(names);
