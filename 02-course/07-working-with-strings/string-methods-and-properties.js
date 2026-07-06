let str = "String Interpolation.   ";
console.log(`String: ${str}`);
console.log(`The Actual String length is: ${str.length}`);

console.log(`The String length is: ${str.length}`);

/* 1. Maximum letters can be written. */
// Case-i:
function characterLimit() {
  if (str.length < 10) {
    console.log("Password is correct.");
  } else if (str.length > 10) {
    console.log(`"Letter exceeds the limit!"
You have to write 9 character onplay.`);

    // console.log('"Letter exceeds the limit!"\n' + 'You have to write 9 character onplay.');
  }
}
characterLimit();

// Case-ii:
function characterLimit() {
  if (str.length < 10) {
    return("Password is correct.");
  } else if (str.length > 10) {
    return(`"Letter exceeds the limit!"
You have to write 9 character onplay.`);

    // console.log('"Letter exceeds the limit!"\n' + 'You have to write 9 character onplay.');
  }
}
// console.log(characterLimit());


/* 2. */
console.log(str.toUpperCase());
// let newString = "String is immutable.";
// console.log(newString.toLowerCase());
console.log(str.toLowerCase());

/* 3. */
console.log(str.charAt(2));
console.log(str[2]);

/* 4. */
console.log(str.indexOf("l")) 