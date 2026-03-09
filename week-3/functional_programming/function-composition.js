let square = x => x * x;
let addOne = x => x + 1;
let result = x => square(addOne(x));

console.log(result(2)); 

let twoPlusOne = addOne(2); //3
let squareResult = square(twoPlusOne);

console.log(squareResult);

