function birthDaySong(name, age) {
  console.log(`happy birthday to you`);
  console.log(`happy birthday to you`);
  console.log(`happy birthday to you ${name}`);
  console.log(`how old are you now`);
  console.log(`i am ${age} years old`);
}

birthDaySong("Rita", 10);
console.log("------------------------------------------");
birthDaySong("Sarah", 20);
console.log("------------------------------------------");

birthDaySong("Maya", 15);


const person = {
  name: "Alice",
greet() {
    setTimeout(() => {
      console.log("Hello, " + this.name);
    }, 1000);
  }
};
person.greet(); // Hello, Alice