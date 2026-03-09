// javascript objects
// these can store both variables and functions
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
        console.log('Hello, Welcome to parkease')
    },
    sayBye() {
        console.log('Bye Bye')
    }
}

console.log(vehicle);
console.log(vehicle.vehiclePlateNumber);
console.log(vehicle.greet());

