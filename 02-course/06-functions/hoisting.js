// A behavior where certain types of declarations (like functions) are moved to the top of their scope, before the code runs.

/* 'var' is hoisted only if declaration is there, not assignment operator.
    console.log(x);
    var x;
*/  

// var x;
// console.log(x);

console.log(neighbor("Alika"));
function neighbor(lovedOne, elseOne){
    const name = "her name is " + lovedOne;
    return name;
}
