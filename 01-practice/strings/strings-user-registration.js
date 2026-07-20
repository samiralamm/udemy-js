/*

Scenario

The user enters

"   Samir Alam   "

Convert it into

samir-alam

This will later become a profile URL.

*/

let userInput = "   Samir Alam   ";
console.log(userInput);
let modifieduserInput = userInput.replaceAll("Samir Alam", "samir-alam");
// console.log();
console.log(modifieduserInput.trim());

