let isTuesday = true;
let hasLoyaltyCard = true;
let noDiscount = true;
let age = 25;
let ticketPrice;


  console.log("Special discount! ticket price will be $5 only.");

    if (age < 3 || noDiscount) {
    console.log("Your ticket is free!");
  } else if (age >= 3 && age <= 12) {
    console.log(`Your ticket price is $5`);
  } else if (age >= 13 && age <= 17) {
    console.log("Your ticket price is $7.");
  } else if (age >= 18 && age <= 64) {
    console.log("Your ticket price is $10.");
  } else {
    console.log("Your ticket price is $6.");
  }

//  else if (hasLoyaltyCard) {
//   console.log(
//     `Special discount! ticket price will be $${ticketPrice - 2} only.`);
// } 
