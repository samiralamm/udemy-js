/* Types of functions in Java:
        1. Normal
        2. Anonymous
        3. Arrow

*/

function normalFunction(){
        console.log("");
}

// ---------------------------------------------------------------------

/* Anonymous function returning multiple values as an array */
let sum = function(a, b){
        // return multiple values packed in an array (or use an object)
        return [a + b, a * b]; // [sum, product]
}

// Using the returned array directly
let result = sum(2, 3);
console.log("Sum:", result[0], "Product:", result[1]);

// Or using destructuring
let [s, p] = sum(5, 4);
console.log("Sum:", s, "Product:", p);

// ---------------------------------------------------------------------

/* Arrow functions */
let storeArrow = () => {
        // code
}
storeArrow();