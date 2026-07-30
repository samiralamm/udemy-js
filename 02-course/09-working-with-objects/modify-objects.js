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

const updatedUsername = (instagramUsers[1].username = "anupsagarks");
console.log(currentUser);

// delete method works only for object.property
// delete instagramUsers[0].username;
delete instagramUsers[0]; // expected output will be: undefined
console.log(instagramUsers);
console.log(instagramUsers.length);

// to remove the element and shrink the array: then use splice() method.
// instagramUsers.splice(0,1);
// console.log(instagramUsers);