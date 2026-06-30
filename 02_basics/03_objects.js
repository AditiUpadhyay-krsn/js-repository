// singleton   literal se singleton nhi bnta hai, but constructor se hmesa singleton bnta h
// Object.create

// object literals

const mySym = Symbol("key1")

const JsUser = {
    name: "Hitesh", // "name" is considered as string
    "name2": "Aditi",
    // mySym: "myKey1",
    [mySym]: "myKey1",
    age: 18,
    location: "Banaras",
    email: "aditiupadhyay@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"] 
}

// console.log(JsUser.email);
// console.log(JsUser["email"])
// console.log(JsUser["name2"]) // JsUser.name2  cannot be accessed because "name2" is a string
// console.log(JsUser[mySym]);
// console.log(typeof JsUser.mySym); // string
// console.log(typeof Object.getOwnPropertySymbols(JsUser)[0]);

// JsUser.email = "adit@gmail.com"
// console.log(JsUser.email);
// Object.freeze(JsUser)
// JsUser.email = "abcde@gmail.com"
// console.log(JsUser.email);

// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS User");
}

JsUser.greeting2 = function(){
    console.log(`Hello JS User, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greeting2());