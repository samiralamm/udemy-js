var see = "Global scope";
function functionScope(){
    let see = "This works only in this function only - 'Function scope'";
    console.log(see);
} 

console.log(see); 
functionScope();