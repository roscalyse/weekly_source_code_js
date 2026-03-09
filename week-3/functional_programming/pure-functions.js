function add(a, b) {
  // console.log(a+b);
  return a + b;
}
add(2, 8); // 10
add(2, 8); // 10

function calculateDiscount(price, percentage) {
  return (price * percentage / 100);
}
calculateDiscount(50000, 10); // 5000


// impure function
let name = "Ruth"
function salute() {
  console.log(`Hello ${name}`);
}
salute(); //Ruth
name = "Proscovia";
salute(); // Proscovia

//pure
function salute2(name) {
  return `Hello ${name}`;
}
salute2("Ruth"); // Ruth

let count = 0;
let incrementGlobal = () => ++count;

console.log(incrementGlobal());  // 1
console.log(incrementGlobal());  // 2
console.log(incrementGlobal());  // 3
console.log(incrementGlobal());  // 4
console.log(count); // 4


// pure
function counter(number) {
  return count + 1;
}

console.log(counter(8)); // 9
