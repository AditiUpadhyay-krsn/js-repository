const user = {
    username: "aditi",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username}, welcome to website`);
        console.log(this)
    }

}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);

// function chai(){
//     let username = "aditi"
//     console.log(this.username);
// }

// chai()

// const chai = function(){
//     let username = "hitesh"
//     console.log(this);
// }

const chai = () => {
    let username = "hitesh"
    console.log(this);
}

// chai()

//      Explicit return
// const add = (num1, num2) => {
    // return num1 + num2
// }

//     Inplicit return

// const add = (num1, num2) => num1 + num2

// const add = (num1, num2) => (num1 + num2)

// console.log(add(3,6));

const add = (num1, num2) => ({username: "Aditi"})  // () parenthesis works as return

console.log(add(2, 3))