// const score = 400
// console.log(score);

// const balance = new Number(100)
// console.log(balance);

// console.log(balance.toString().length);
// console.log(balance.toFixed(2));

// const otherNumber = 7423.59499
// console.log(otherNumber.toPrecision(3));

// const hundreds = 1000000
// console.log(hundreds.toLocaleString()); // 1,000,000
// console.log(hundreds.toLocaleString('en-IN')); // 10,00,000

// +++++++++++++++++++++ Maths +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// console.log(Math); // object
// console.log(Math.abs(-3)); // 3
// console.log(Math.round(4.323)); // 4
// console.log(Math.ceil(4.2)); // 5
// console.log(Math.floor(4.99)); // 4

console.log(Math.random()); // between 0 and 1
console.log(Math.floor(Math.random()*10) + 1); // to avoid it, because it can be 0

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min)