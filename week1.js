// ประกาศตัวแปล
let name = "Tosak";
const age = 20;

// เรียกฟังชั้น
function greet(userName, userAge) {
  return `Hello ${userName}, you are ${userAge} years old.`;
}

console.log(greet(name, age));//Hello Tosak, you are 20 years old.

// ประกาศตัวแปลArray
let numbers = [1, 2, 3, 4, 5];

// วนลูปแบบ for
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

// ใช้ forEach
numbers.forEach(num => console.log(num * 2));

// สร้างobjectข้างในหลายตัว
let student = {
  id: 101,
  name: "Alice",
  score: 95
};

console.log(student.name); // Alice

// เข้าถึงelementต่างๆ
const btn = document.getElementById("myBtn");
const output = document.getElementById("output");

// เพิ่มevent
btn.addEventListener("click", () => {
  output.textContent = "Hello, JavaScript!";
});

// บันทึกค่า
localStorage.setItem("theme", "dark");

// ดึงค่า
let theme = localStorage.getItem("theme");
console.log("Theme:", theme);

