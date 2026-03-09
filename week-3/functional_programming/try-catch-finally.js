
// try {
//   console.log("Start");
//   let data = JSON.parse('{"invalid json": "invalid"}');
// } catch (error) {
//   console.error(error.message);
// } finally {
//   console.log("This always runs/ executes");
// }
// console.log("--------------------------------------------------");



// try {
//   console.log("New Try");
//   console.log(result);


// } catch (error) {
//   console.log("Error:", error.message);
// } finally {
//   console.log("This always runs");
// }

// console.log("--------------------------------------------------");
// console.log("The remaining code in a file");
// // console.log(100 + 600);


try {
  function add(num1, num2) {
    return `Sum of ${num1} and ${num2} is ${num1 + num2}`;
  }
  let firstNumber = 100;
  let secondNumber = "moon";
  if (isNaN(firstNumber) || isNaN(secondNumber)) {
    throw new Error("input is not a number");
  }

  console.log(add(firstNumber, secondNumber));

} catch (error) {
  console.error(error.message);
} finally {
  console.log("end of program");
}