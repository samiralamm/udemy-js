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
function instagramUsersArray() {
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
  const instagramUsers = instagramUsersArray();

  for (const key in instagramUsers) {
    // console.log(key);

    const currentUsername = instagramUsers[key].username;

    // how to print value?
    // const valueElement = instagramUsers[key].value;

    console.log(currentUsername);
  }
}

// for-of() function.
// use for array only.
function printUsersForOf() {
  const instagramUsers = instagramUsersArray();

  for (const user of instagramUsers) {
    console.log(user.username);
  }
}
printObjectProperties();
printUsersForIn();
printUsersForOf();

// ------------------------------------------------------------------

// function objectValuesEntries(){

// }
