// Primitive
const score = 100;
const scoreVlaue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail; // undefined
 
const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId); // false

const bigNumber = 3354465495093049340590n;
console.log(typeof bigNumber); // bigint

// Refernce or Non-Primitive
//Array, Objects, Functions

const heroes = ["shaktiman", "naagraj", "doga"]
let myObj = {
    name: "Aditi",
    age: 20,
    city: "vns"
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof myFunction)

// https://262.ecma-international.org/5.1/#sec-11.4.3

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// Stack (Primitive), Heap (Non-Primitive)

let myYoutubename = "youtube.com/@uaditimuse"

let anotherName = myYoutubename
anotherName = "chaiaurcode"
console.log(anotherName);

let userOne = {
    email: "user@google.com",
    upi: "user@ybl"
}

let userTwo = userOne

userTwo.email = "aditiupadhyay1707@gmail.com"
console.log(userOne.email)
console.log(userTwo.email)