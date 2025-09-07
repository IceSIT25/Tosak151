const words = ['mango','apple','mangosteen','orange']
let uppercase = words.map((word) => word.toUpperCase())
console.log(uppercase);

const students = [
  { id: 1, name: "Somchai Jaidee" },
  { id: 2, name: "Suda Deejai" },
  { id: 3, name: "John Smith" }
]
const mapid2 = students.map((students) => students.id).filter(id => id % 2=== 0)
console.log(mapid2)

const word = ['mango','apple','mangosteen','orange']
const casesen = word.map(word => word.toLowerCase())
if(casesen.find(x => x === 'apple')){
    console.log(`has apple`)
}
else{console.log("does not have apple")
}
console.log(casesen)

const cart = [
  { productId: 1001, price: 500, quantity: 2 },
  { productId: 1002, price: 10, quantity: 3 },
  { productId: 1003, price: 5, quantity: 10 },
]
let sum = 0
for (const item of cart) {
  sum += item.price * item.quantity
}
const result = { total: sum }
console.log(result)