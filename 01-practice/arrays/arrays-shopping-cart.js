/*

Question 1 (Frontend Scenario)
Scenario

You're building an E-commerce website.

The shopping cart contains:

let shoppingCart = [
    "Laptop",
    "Mouse",
    "Keyboard",
    "Headphones"
];

The customer clicks the 🗑 Remove button on Keyboard.

Requirements
Remove Keyboard.
Keep every other item.
Print the final cart.
Use the best array method.
Expected Output
[
    "Laptop",
    "Mouse",
    "Headphones"
]
Rules
    Don't use delete
    Don't create another array manually
    Use the appropriate array method
    Write it as if you're working in a real frontend project
Bonus (Interview)

After removing "Keyboard",

what does the method return?

Don't run the code.

Explain it.

*/

let shoppingCart = [
    "Laptop",
    "Mouse",
    "Keyboard",
    "Haedphones"
];
shoppingCart.splice(2,1); 
console.log(shoppingCart); // now, it returns updated array