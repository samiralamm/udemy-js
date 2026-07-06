let students = ["Das", "Boss", "Anup"];
console.log("Initial array: ", students);

let resultUnshift = students.unshift("Aditya");
console.log("result:", resultUnshift,"\n" ,"After unshift:", students);
// students.unshift("Aditya");
// console.log("After unshift:", students);

students.push("Aditya");
console.log("After push:", students);

// ----------------------------------------
students.pop("Aditya");
console.log("After shift:", students);

students.shift("Aditya");
console.log("Final array:", students);

/* 

    students.shift(); // removes first element
    students.pop(); // removes last element

    students.unshift();
    students.push(); // returns new length (number)

*/

/*

let result = students.push("Aditya");
console.log(result);

You'll see: 4

Now you immediately know: push() returns a number, not an array."

*/