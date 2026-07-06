// function customRangePrinter(startingNumber, endingNumber) {
//   const result = [];
//   for (let i = startingNumber; i <= endingNumber; i++) {
//     if (i !== 5) result.push(i);
//   }
//   console.log(result);
//   return result;
// }
// customRangePrinter(1, 6);

// function customRangePrinter(startingNumber, endingNumber) {
//   for (let i = startingNumber; i <= endingNumber; i++) {
//     const arr = [i];
//     if (i !== 5) arr.push(i);
//   }    console.log(arr);

// }
// customRangePrinter(1, 6);

function printNumberBetweenRange(number_1, number_2){
  // const result = [];
  for(let i = number_1; i <= number_2; i++){
    if (i !== 5) return i;

  }
  // return result;
}
let result = printNumberBetweenRange(0, 10);
console.log(result);