const instagramUsers = [
  {
    username: "samir.alam_",
    followers: 228,
    verified: true,
  },

  {
    username: "anupsagarks",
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

console.log(instagramUsers[1].username);

// this is way we should code.
let userName = instagramUsers[2].username;
console.log(userName);

// developer way.
const selectedUser = instagramUsers[4];
console.log(selectedUser.username);
console.log(selectedUser.followers);
console.log(selectedUser.verified);
