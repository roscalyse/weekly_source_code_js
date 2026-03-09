let parkingData = [
  {
    driverName: "Clara",
    numberPlate: "UAD 894",
    vehicleType: "Personal Cars",
    hoursParkedfee: 3000,
    isSignedOut: true,
    checkInDate: new Date("2026/02/19, 12:00"),
    checkOutDate: new Date("2026/02/19, 18:00"),
    isDay() {
      let hours = this.checkInDate.getHours();
      if (hours >= 6 && hours < 19) {
        return "Day";
      } else {
        return "Night";
      }
    },
    duration() {
      return (this.checkOutDate - this.checkInDate) / (1000 * 60 * 60);
    },
  },
  {
    driverName: "Johnson",
    numberPlate: "UAD 334",
    vehicleType: "Trucks",
    hoursParkedfee: 7000,
    isSignedOut: false,
    checkInDate: new Date("2026/02/19, 15:00"),
    checkOutDate: new Date("2026/02/19, 17:00"),
    isDay() {
      let hours = this.checkInDate.getHours();
      if (hours >= 6 && hours < 19) {
        return "Day";
      } else {
        return "Night";
      }
    },
    duration() {
      return (this.checkOutDate - this.checkInDate) / (1000 * 60 * 60);
    }
  },
  {
    driverName: "Peter",
    numberPlate: "UJS 334",
    vehicleType: "Taxis",
    hoursParkedfee: 5000,
    isSignedOut: true,
    checkInDate: new Date("2026/02/19, 20:00"),
    checkOutDate: new Date("2026/02/19, 23:00"),
    isDay() {
      let hours = this.checkInDate.getHours();
      if (hours >= 6 && hours < 19) {
        return "Day";
      } else {
        return "Night";
      }
    },
    duration() {
      return (this.checkOutDate - this.checkInDate) / (1000 * 60 * 60);
    }
  },
];

let parking_charges = [
  {
    vehicleType: "Trucks",
    day: 5000,
    night: 10000,
    short: 2000
  },
  {
    vehicleType: "Personal Cars",
    day: 3000,
    night: 2000,
    short: 2000
  },
  {
    vehicleType: "Taxis",
    day: 3000,
    night: 2000,
    short: 2000
  },
  {
    vehicleType: "Coasters",
    day: 4000,
    night: 2000,
    short: 2000
  },
  {
    vehicleType: "Boda-bodas",
    day: 2000,
    night: 20000,
    short: 1000
  }
];


// function findVehicleType(vehicleType, parking_charges, time) {
//   for (let result of parking_charges) {
//     if (result.vehicleType === vehicleType) {
// return result.time;
//     }
//   }
// }

function findVehicleType(vehicleType, parking_charges, time) {
  for (let x=0; x<parking_charges.length; x++) {
    if (parking_charges[x].vehicleType === vehicleType) {
return  (parking_charges[x].day === time)? parking_charges[x].day: 0;
    }
  }
}

console.log(findVehicleType("Trucks", parking_charges, "day"));
// function to check if parking duration is less tha 3
function isShort(duration) {
  return duration < 3;
}

// function printVehicleStatus(info) {
//   for (let x = 0; x < info.length; x++) {
//     if (info[x].isSignedOut) {
//       console.log(`${info[x].numberPlate} checked in during ${info[x].isDay()} and was parked for ${info[x].duration()} hours before being checked out by ${info[x].driverName}`);
//       console.log("-------------------------------------------------------------------------------");
//     } else {
//       console.log(`${info[x].numberPlate} checked in during ${info[x].isDay()} and is still in the parking`);
//       console.log("-------------------------------------------------------------------------------");
//     }

//   }
// }

function printVehicleStatus(info) {
  for (let result of info) {
    if (result.isSignedOut) {
      if (isShort(result.duration())) {
        console.log("The stay was short");
        // console.log(`the parking charge was ${}`);
      } else {
        console.log("The stay was long");
      }
      console.log(`${result.numberPlate} checked in during ${result.isDay()} and was parked for ${result.duration()} hours before being checked out by ${result.driverName}`);
      console.log("-------------------------------------------------------------------------------");
    } else {
      console.log(`${result.numberPlate} checked in during ${result.isDay()} and is still in the parking`);
      console.log("-------------------------------------------------------------------------------");
    }

  }
}
// printVehicleStatus(parkingData);
