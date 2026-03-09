// if statement
let vehicleType = "truck";
if (vehicleType === "truck") {
  console.log("charge 5000");
} else {
  console.log("charge 1000");
}

// else-if statement

if (vehicleType === "truck") {
  console.log("charge 5000");
} else if (vehicleType === "taxi") {
  console.log("charge 1000");
} else {
  console.log("charge 8000");
}

// switch statement
switch (vehicleType) {
  case "taxi": {
    console.log("charge 1000");
    break;
  }
  case "boda boda": {
    console.log("charge 1000");
    break;
  }
  case "truck": {
    console.log("charge 3000");
    break;
  }
  default:
    console.log("Unknow vehicleType");
}

// ternery operators
let hoursParked = 7;
let fee =
  hoursParked < 3 ? console.log("charge 100000") : console.log("9000000");
// console.log(fee)

function calculateFee(hoursParked, vehicleType) {
  if (hoursParked < 3) {
    console.log("paying 2000");
  } else {
    switch (vehicleType) {
      case "taxi": {
        console.log(`charge ${hoursParked *2000}`);
        break;
      }
      case "boda boda": {
         console.log(`charge ${hoursParked *1000}`);
        break;
      }
      case "truck": {
         console.log(`charge ${hoursParked *5000}`);
        break;
      }
      default:
        console.log("Unknown vehicleType");
    }
  }
}
calculateFee(hoursParked, vehicleType);
calculateFee(1, "vehicleType");

let number = prompt("Enter number ");

switch (true) {
  case number>0: {
    alert("it is positive");
    break;
  }
  case number = 0: {
    alert("it is 0");
    break;
  }
  case number<0: {
    alert("it is negative");
    break;
  }
  default:
    alert("Unknown vehicleType");
}