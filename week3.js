//Function Declaration (การประกาศฟังก์ชันปกติ)
function multiply(a, b) {
    return a * b;
}

console.log(multiply(2, 3)); // 6

//Function Expression (ฟังก์ชันเก็บในตัวแปร)
const multiply = function(a, b) {
    return a * b;
};

console.log(multiply(4, 2)); // 8

//Arrow Function (ฟังก์ชันลูกศร)
const multiply = (a, b) => a * b;

console.log(multiply(5, 2)); // 10

//Constructor Function (ฟังก์ชันสร้างออบเจกต์)
function Person(name) {
    this.name = name;
}

const p1 = new Person("Ice");
console.log(p1.name); // Ice

//Higher-Order Function (ฟังก์ชันชั้นสูง)
function doSomething(fn) {
    return fn(3, 5);
}

const multiply = (a, b) => a * b;

console.log(doSomething(multiply)); // 15
