// create a form using bootstrap
// DOM selection/ grab elements / declare variables
// listen for events

let form = document.getElementById("reg-form");
let message = document.getElementById("message");
    let tableBody = document.getElementById("tableBody");
    document.addEventListener("DOMContentLoaded", function(){
        let userData = JSON.parse(localStorage.getItem("NewParkEaseUser"));

        let row =document.createElement("tr");
        row.innerHTML = `<td>${userData.userName}</td>
                <td>${userData.fullName}</td>
                <td>${userData.phoneNumber}</td>
                <td>${userData.email}</td>
                <td>${userData.role}</td>`
                tableBody.appendChild(row);
    })
// form handling

form.addEventListener("submit", function(event) {

    event.preventDefault(); //prevents automatic page reloading
    let fullName = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let phoneNumber = document.getElementById("phoneNumber").value.trim();
    let userName = document.getElementById("userName").value.trim();
    let role = document.getElementById("role").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    //this is for clearing the message
    message.textContent = "";
    message.className = "massage";

    //we are now validating patterns
    let phoneregEx = /^(?:\+256|0)7\d{8}$/;

    if (!fullName || !email || !phoneNumber || !confirmPassword || !userName) {
        message.textContent = "All fields are required";
        message.classList.add("error");
        return;
    }
        if (!phoneregEx.test(phoneNumber)) {
        message.textContent = "Enter valid phone number";
             message.classList.add("error");
        return;
    }
    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match";
             message.classList.add("error");
        return;
    }
    // if (phoneNumber.length < 10) {
    //     message.textContent = "Phone Number incorrect"
    //          message.classList.add("error");
    //     return;
    // }
        if (!role) {
        message.textContent = "Please Select a user role";
             message.classList.add("error");
        return;
    }

    let user ={
        userName: userName,
        fullName: fullName,
        phoneNumber: phoneNumber,
        email: email,
        role: role
    };
    console.log("New ParkEase User: ", user);
    localStorage.setItem("NewParkEaseUser", JSON.stringify(user));
    message.textContent = "Submission successful"
    form.reset();
    
});
