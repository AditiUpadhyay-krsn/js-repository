const userEmail = "a@aditi.ai"

if(userEmail){
    console.log("Got user Email");
} else{
    console.log("Don't have user Email");
}

const userEmail2 = ""

if(userEmail2){
    console.log("Got user Email");
} else{
    console.log("Don't have user Email");
}

const userEmail3 = []

if(userEmail3.length === 0){
    console.log("Empty");
} else{
    console.log("Not Empty");
} 

// Falsy values

// false, 0, -0, BigInt 0n, "", null, undefined, NaN

// Truthy values

// true, "0", 'false', " ", [], {}, function(){}

const emptyObj = {}

if(Object.keys(emptyObj).length === 0){
    console.log("Object is Empty");
}

// Nullish Coalescing Operator (??): null undefined

let val1;
// val1 = 5 ?? 10
// console.log(val1); // 5

// val1 = null ?? 10
// val1 = undefined ?? 10
// console.log(val1); // 10

val1 = null ?? 10 ?? 20
console.log(val1); // 10

// Terniary Operator

// condition ?  true : false

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("Less than 80") : console.log("More than 80")