// Immediately Invoked Function Expressions (IIFE)    global scope ke polution se bachane ke liye

// Named IIFE   chai is a name
(function chai(){
    console.log(`DB Connected`);
})();

// Simple IIFE
((name) => {
    console.log(`DB Connected 2 ${name}`);
})("Aditi");