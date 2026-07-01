function sayMyName(){
    console.log("A");
    console.log("D");
    console.log("I");
    console.log("T");
    console.log("I");
}

// sayMyName()

// function addTwoNumbers(number1, number2){ // parameters
//     console.log(number1 + number2);
// }
// addTwoNumbers(2, "a") // arguments    Output = 2a

function addTwoNumbers(number1, number2){ // parameters
    // let result = number1 + number2
    // return result

    return number1 + number2
}

const result = addTwoNumbers(3, 5)
// console.log("Result: ", result);

function loginUserMessage(username){  // username = "sam"
    if(!username){
        console.log("Please enter a username");
        return
    }
    return `${username} just logged in`
}

// console.log(loginUserMessage("hitesh"));
// console.log(loginUserMessage());

function calculateCartPrice(val1, val2, ...num1){  // ...  rest operator
    return num1
}

// console.log(calculateCartPrice(2, 4, 1, 8)); // 1, 8

const user = {
    username: "Aditi",
    price: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`)
}

// handleObject(user)
handleObject({
    username: "Aditi",
    price: 399
})

const myNewArray = [200, 300, 400, 600]

function returnSecondvalue(getArray){
    return getArray[1]
}

console.log(returnSecondvalue(myNewArray));
console.log(returnSecondvalue([900, 700, 400]));