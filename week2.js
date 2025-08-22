// DOM(Document Object Model) Manipulation
const title = document.getElementById("title");//การเข้าถึง element ด้วย
title.textContent = "Welcome to INT151!";
title.style.color = "blue";

//Event Handling
const btn = document.querySelector("#myBtn");
btn.addEventListener("click", () => {
  alert("Button clicked!");
});

//Form Validation
const form = document.getElementById("signup");
form.addEventListener("submit", (e) => {
  const email = document.getElementById("email").value;
  if (!email.includes("@")) {
    alert("Invalid email!");
    e.preventDefault(); // หยุดส่งฟอร์ม
  }
});

//LocalStorage
localStorage.setItem("username", "Tosak");
console.log(localStorage.getItem("username")); // "Tosak"

//Fetch API
fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data => {
    data.forEach(user => console.log(user.name));
  })
  .catch(err => console.error(err));
