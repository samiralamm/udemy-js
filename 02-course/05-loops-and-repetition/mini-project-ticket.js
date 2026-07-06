/* 
You are building a ticket system that decides:

    Whether a user can enter

    Ticket price

    Discounts

    Special access messages

*/
// const { is } = require("express/lib/request");

let userName = "Samir";
let age = 21;
let isLoggedIn = true;
let isStudent = true;
let hasVIPPass = false;
let day = "Tuesday"; // Tuesday has special discount

/*

TASK 1: Login Check (FOUNDATION)
Rules:
    If user is not logged in → "Please log in to continue"

    If logged in → "Welcome <userName>"

 */

if (!isLoggedIn) {
    console.log(`Please log in to continue`);
    if(hasVIPPass){
        console.log("VIP Lounge Access Granted");
    } else{
        console.log("Standard Access")
    }
} else {
    console.log(`Welcome ${userName}`);
}

// let continueUser =
//     isLoggedIn ? `Welcome ${userName}` : "Please log in to continue";

/* 
TASK 2: Ticket Price Logic (CORE THINKING)
Base Ticket Price:

    Age < 5 → Free

    Age 5–17 → ₹100

    Age 18–60 → ₹150

    Age > 60 → ₹80
*/

let ticketPrice;
if (age < 5) {
    console.log("Free!");
} else if (day || hasVIPPass) {
    console.log(`You will be charged ₹${ticketPrice=50}`);

    if (5 <= age < 18) {
        console.log(`You will be charged: ₹${ticketPrice=100}`);
    } else if (18 <= age <= 60) {
                console.log(`You will be charged: ₹${ticketPrice=150}`);

        if (isStudent) {
            console.log(`You will be charged: ₹${ticketPrice=130}`);
        }
    } else {
        console.log(`You will be charged: ₹${ticketPrice=80}`);
    }
}

/*

TASK 3: Student Discount (LOGICAL OPERATOR)
Rule:

If isStudent === true
→ ₹20 discount

But:

If ticket is already Free, don’t reduce further

*/

// isStudent? "₹20 discount" : "Free ticket."

/*
TASK 4: Special Day Offer (OR OPERATOR)
Rule:

If day is "Tuesday" OR user has VIP pass
→ Ticket becomes ₹50 (unless free)
*/

/*

TASK 5: VIP Access Message (NESTED IF)
Rule:

If user is logged in:

If has VIP pass → "VIP Lounge Access Granted"

Else → "Standard Access"
*/


/*
TASK 6: FINAL OUTPUT (STRING + VARIABLES)

Print ALL of this:

User: Samir
Age: 21
Final Ticket Price: ₹130
Access Level: Standard Access
*/

console.log(userName);
console.log(age);
console.log(isStudent="You will be charged: ₹130");
console.log(hasVIPPass = "You will be charged ₹50");

console.log(ticketPrice == 130);
console.log(ticketPrice === 130);

/*

BONUS CHALLENGES (DO NOT SKIP)
Bonus 1: Output Prediction
Before running your code, answer:

* What will the final ticket price be?

* Which condition runs first?

* Which conditions override others?


Bonus 2: Equality Trap

Add this line at the end and predict output:

* console.log(ticketPrice == "130");
* console.log(ticketPrice === "130");

Explain WHY.
*/