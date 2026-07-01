// For of loop is for arrays and map 
// For in loop is for objects

// Array specific loops

// for of

// ["", "", ""]
// [{}, {}, {}]

const arr = [1, 2, 3, 4, 5]

for (const num of arr) {
    // console.log(num);
}

const greetings = "Hello world!"

for(const greet of greetings){
    // console.log(`Each char is ${greet}`);
}

// Maps

const map = new Map()
map.set('in', "India")
map.set('us', 'USA')
map.set('fr', 'france')
map.set('in', "India")

console.log(map);  // ye sab ek ek karke array me print kara dega

for(const [key] of map){
    console.log(key)  // in  us  fr
}

for(const [key, value] of map){
    console.log(key, ":", value);  // in : India   us : USA   fr : france

}