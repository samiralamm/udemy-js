// works for objects.
function spreadOperatorInObjects() {
  const stateAndCaptical = {
    bihar: "patna",
    "u.p": "lucknow",
    delhi: "new delhi",
    haryana: "chandigarh",
  };

  const unionTerritory = {
    ...stateAndCaptical,
    chandigarh: "chandigarh",
    "andaman and nicobar": "andaman and nicobar",
  };
}

// works for array.
function spreadOperatorInArrays() {
  const array = [1, 2, 3];
  const newArray = [4, 5, 6];

  console.log([...array, ...newArray]);
  console.log([...array, 4, 5, 6]);
  console.log([array[0], array[1], array[2], ...newArray]);
}

// works for strings.
function spreadOperatorInStrings() {
  const string = "Hello!";
  console.log(...(string + "Samir"));

  const newString = "Samir";
  console.log(...string, ...newString);
}

spreadOperatorInObjects();
spreadOperatorInArrays();
spreadOperatorInStrings();
