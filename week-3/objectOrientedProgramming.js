/**
 * OBJECT-ORIENTED PROGRAMMING (OOP) 
 */

// 1. THE CLASS (The Blueprint)
// Think of a Class as a blueprint for a house. The house itself is the Object.
class Car {
    constructor(brand, color) {
        this.brand = brand; // Property
        this.color = color; // Property
        this.speed = 0;     // Default Property
    }

    // A Method (A function inside a class)
    accelerate() {
        this.speed += 10;
        console.log(`${this.brand} is now going ${this.speed} km/h`);
    }
}

// Creating an Instance (The Object)
const myCar = new Car("Toyota", "Red");
myCar.accelerate();

// ---------------------------------------------------------
// THE FOUR PILLARS OF OOP
// ---------------------------------------------------------

// 1. ENCAPSULATION
// Hiding the internal details and only showing what is necessary.
// In JS, we use '#' to make properties private.
class BankAccount {
    #balance = 0; // Private property: cannot be accessed outside the class

    deposit(amount) {
        this.#balance += amount;
        console.log(`Deposited ${amount}. Current balance: ${this.#balance}`);
    }

    getBalance() {
        return `Your balance is secret, but I'll tell you: $${this.#balance}`;
    }
}

// 2. INHERITANCE
// One class takes properties and methods from another class.
class Animal {
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(`${this.name} is eating...`);
    }
}

// Dog "Inherits" from Animal
class Dog extends Animal {
    bark() {
        console.log("Woof! Woof!");
    }
}

const myDog = new Dog("Buddy");
myDog.eat();  // Inherited method
myDog.bark(); // Own method

// 3. POLYMORPHISM
// "Many forms." Different classes can have the same method name but act differently.
class Cat extends Animal {
    makeSound() {
        console.log("Meow!");
    }
}

class Cow extends Animal {
    makeSound() {
        console.log("Moo!");
    }
}

// 4. ABSTRACTION
// Hiding complex logic behind simple methods.
// The user doesn't need to know HOW the engine starts, just that they can 'start()'.
class CoffeeMachine {
    start() {
        this.#boilWater();
        this.#brewCoffee();
        console.log("Coffee is ready! ☕");
    }

    #boilWater() { console.log("Boiling water..."); }
    #brewCoffee() { console.log("Brewing..."); }
}

const myCoffee = new CoffeeMachine();
myCoffee.start(); // Simple command, complex internal steps.