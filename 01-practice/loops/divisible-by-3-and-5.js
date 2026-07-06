/* 

Print numbers divisible by both 3 and 5.

*/

let number = 100;

// if ((number%3===0) && (number%5==0)){
//     return number;
// }
// console.log(number);

for (let i = 1; i <= number; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log(i);
  }
}
