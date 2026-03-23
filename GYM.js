function joinNow() {
    alert("Welcome! Start your fitness journey today 💪");
}

function selectPlan(plan) {
    alert("You selected " + plan + " plan");
}

function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if(name === "" || email === "") {
        alert("Please fill all fields");
    } else {
        alert("Thank you " + name + "! We will contact you soon.");
    }
}
// Signup
function signup() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "" || pass === "") {
        document.getElementById("message").innerText = "Fill all fields";
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    document.getElementById("message").innerText = "Signup successful!";
}

// Login
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");

    // if(user === storedUser && pass === storedPass) {
    //     document.getElementById("message").innerText = "Login successful 🎉";
    // } else {
    //     document.getElementById("message").innerText = "Invalid credentials";
    // 
     if(user === storedUser && pass === storedPass) {
        window.location.href = "GYM.html"; // redirect to main page
    } else {
        document.getElementById("message").innerText = "Invalid credentials";
    }
 }


function selectPlan(plan) {
    alert("You selected " + plan);
}

function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if(name === "" || email === "") {
        alert("Please fill all fields");
    } else {
        alert("Thank you " + name);
    }
}
function yoga() {
    document.getElementById("content").innerHTML = `
        <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b" width="300">
        <img src="https://t4.ftcdn.net/jpg/01/00/79/11/240_F_100791194_KbCZy9jdhOOF8yjZr4xBVkwCdBMzipVt.jpg" width="300">
    `;
}

function Exercise() {
    document.getElementById("content").innerHTML = 
    "<img src='https://images.unsplash.com/photo-1558611848-73f7eb4001a1' width='300'>";
}

function Diet() {
    document.getElementById("content").innerHTML = `
        <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061" width="300">
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836" width="300">
    `;
}