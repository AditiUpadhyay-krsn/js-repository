const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: 'ruby',
    swift: 'swift by apple'
}

for (const key in myObject) {
    console.log(key);
}

for (const key in myObject) {
    console.log(`${key} shortcut is for ${myObject[key]}`);
}

const programming = ["js", "rb", "py", "java", "cpp"]

for(const key in programming){
    console.log(programming[key]);   // index is printed
}

//Cannot use for in loop for map because map is not iterable

// const map = new Map()
// map.set('in', "India")
// map.set('us', 'USA')
// map.set('fr', 'france')
// map.set('in', "India")

// for (const key in map) {
//     console.log(key);
// }