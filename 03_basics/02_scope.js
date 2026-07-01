// var c = 500
let a = 300

if(true){
    let a = 30
    const b = 40
    // var c = 50
}

// console.log(a)
// console.log(c)

function one(){
    const username = "aditi"

    function two(){
        const website = "www.youtube.com/@uaditimuse"
        console.log(username);
    }
    // console.log(website);

    two();

}

// one()

if(true){
    const username = "Aditi"
    if(username === "Aditi"){
        const website = "Youtube"
        console.log(username + " " + website);
    }
    // console.log(website);
}

// console.log(username);


// +++++++++++++++++++ interesting ++++++++++++++++++++

// +++++++++++++++++++ HOISTING +++++++++++++++++++++++

addone(5)

function addone(num){
    return num + 1
}

// addTwo(5)    cannot be called here

const addTwo = function(num){ // expression
    return num + 2
}

addTwo(5)