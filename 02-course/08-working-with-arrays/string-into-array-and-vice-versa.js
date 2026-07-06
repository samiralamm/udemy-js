function stringToArray(params) {
  //   let greet = "Afan, Falak, Afaque, Nahid";
  //   let greet = "Afan Falak Afaque Nahid";
  let greet = "Afan-Falak-Afaque-Nahid";
//   greet.split(",");
//   let greetOutput = greet.split("-");
  console.log(greet.split("-"));
}

function arrayToString(params) {
  let array = ["Hello", "guy", "how", "are", "you", "!"];
  array = array.join(" ")
  console.log(array);
//   console.log(array.join(" "));
}

stringToArray();
arrayToString();
