// const tinderUser = new Object()       OR
const tinderUser = {};

tinderUser.id = "123abc"
tinderUser.name = "Adi"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userFullName: {
            firstName: "Aditi",
            lastName: "Upadhyay"
        }
    }
}

console.log(regularUser.fullname.userFullName);

const obj1 = {1: "a",2: "b"}
const obj2 = {3: "a",4: "b"}
// const obj3 = { obj1, obj2 }

// const obj3 = Object.assign({}, obj1, obj2) // {} => target and ob1, obj2 => source

const obj3 = {...obj1, ...obj2}

// console.log(obj3);

const users = [
    {
        id: 1,
        email: "a@gmail.com"
    },
    {
        id: 1,
        email: "a@gmail.com"
    },    
    {
        id: 1,
        email: "a@gmail.com"
    },
]

users[1].email
console.log(tinderUser);

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));

console.log(tinderUser.hasOwnProperty('isLoggedIn'));
console.log(tinderUser.hasOwnProperty('isLogged'));

const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

// course.courseInstructor

const {courseInstructor} = course 
console.log(courseInstructor);

// OR

const {courseInstructor: instructor} = course
console.log(instructor);

// const navbar = ({company}) => {      // destructuring

// }

// navbar(company = "hitesh")



// API

// {
//     "name": "aditi",
//     "course": "js in hindi",
//     "price": "free"
// }

[
    {},
    {},
    {}
]