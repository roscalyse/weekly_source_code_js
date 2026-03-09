// for(initialExpression; condition; updateExpression) {
//     // loop body
// }

// for(let x=2; x<6; x++){
//     console.log(x)
// }

// for(let x=0; x<20; x++){
//     if(x%2===0){
//     console.log(x)}
// }
let numberPlates = ["UAD 4839", "UAC 489", "USC 8392"];
// console.log(numberPlates.length);
for(let x=0; x<numberPlates.length; x++){
    console.log(numberPlates[x]);
}
// for/of loop for looping through items of an array
for(let numberPlate of numberPlates){
console.log(numberPlate);
}

let x=0;
while(x<=5){
    console.log(x);
    x++;
}
let paymentRecieved=false;
do{
    console.log("Confirming Payment.....");
    paymentRecieved=true;
} while(paymentRecieved===false);

let a=0;
do{
    console.log(a);
    a++;
}while(a<=5);


// how data is saved in javascript
let persons= [
    {
        name: "prossy",
        age: 8
    },
    {
        name: "Rose",
        age: 10
    },
    {
        name: "Chris",
        age: 9
    }
];
for (let b =0; b<persons.length; b++) {
    console.log(persons[b]);
     console.log(persons[b].name);
      console.log(persons[b].age);
}