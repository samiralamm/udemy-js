// for-in() function.
// this is for object oriented only.
function printObjectProperties() {
  const instagramUsers = {
    username: "samir.alam_",
    followers: 228,
    verified: true,
  };

  for (const key in instagramUsers) {
    const user = instagramUsers[key];
    console.log(key);

    console.log(user);
  }
}

// array only.
// reuse every time.
function getInstagramUsers() {
  const instagramUsers = [
    {
      username: "samir.alam_",
      followers: 228,
      verified: true,
    },
    {
      username: "anupsagar",
      followers: 136,
      verified: true,
    },

    {
      username: "arslan.1z",
      followers: 483,
      verified: true,
    },

    {
      username: "_harisnasim",
      followers: 555,
      verified: true,
    },

    {
      username: "prince7._____",
      followers: 1015,
      verified: true,
    },
  ];

  return instagramUsers;
}

function printUsersForIn() {
  const instagramUsers = getInstagramUsers();

  for (const key in instagramUsers) {
    // console.log(key);

    const currentUsername = instagramUsers[key].username;
    console.log(currentUsername);
  }
}

// for-of() function.
// use for array only.
function printUsersForOf() {
  const instagramUsers = getInstagramUsers();

  for (const user of instagramUsers) {
    console.log(user.username);
  }
}
// printObjectProperties();
// printUsersForIn();
// printUsersForOf();

console.log("-");
// ------------------------------------------------------------------

function showObjectMethods() {
  const instagramUsers = getInstagramUsers();
  // const values = Object.values(instagramUsers[0]);
  // console.log(values);

  console.log("Keys:");
  console.log(Object.keys(instagramUsers[0]));
  console.log("Values:");
  console.log(Object.values(instagramUsers[1]));
  console.log("Entries:");
  console.log(Object.entries(instagramUsers));
}
showObjectMethods();

console.log("-");

function forEachFunction() {
  const instagramUsers = getInstagramUsers();

  // key.
  const instagramKeys = Object.keys(instagramUsers);
  instagramKeys.forEach((user) => {
    console.log(user); // key only.
    console.log(instagramUsers[user]); // key-value pair.
  });

  // value.
  const instagramValue = Object.values(instagramUsers);
  instagramValue.forEach((value) => {
    console.log(value);
  });

  // entries.
  Object.entries(instagramUsers).forEach((entry) => {
    console.log(entry);
    // let key = entry[0];
    // let value = entry[1];
    // console.log("Key:", key);
    // console.log("Value:", value);
  });
}
forEachFunction();
