//there are 5 things js can do with DOM
//1. Create elements
//2. Read elements
//3. Update elements
//4. Delete elements
//5. Listen for events
let button = document.getElementById("btn");
let Paragraph = document.getElementById("para");
let allTitles = document.getElementsByTagName("h1");

Paragraph.textContent = "Hello from Paragraph";

console.log(allTitles);
for (let title of allTitles) {
  console.log(title);
  console.log(title.textContent);
}
button.textContent = "New Text";
button.addEventListener("click", function () {
  alert("Button has been clicked");
  button.textContent = "CLicked";
});

