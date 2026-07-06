/*
1. create a function isEven(n)

2. returns true when the number is even

3. returns false when the number is odd

for example:
isEven(20) -> true
isEven(7) -> false
*/

// let isEvenNumber;
function isEven(isEvenNumber) {
    return isEvenNumber % 2 === 0;
}
let result = isEven(4);
console.log(result);