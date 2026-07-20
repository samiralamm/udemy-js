/*

Practice challenge

Create an array named friends with 3 friend objects. Each friend should have:

name
age
city
state
favoriteLanguage
instagram-username (later add)

Then:

Print the second friend's name.
Print the third friend's city.
Add a new property called isStudent to the first friend.
Add a fourth friend using push().

*/

// actually, here we created array[]
const friends = [
  {
    name: "Anup Sagar",
    age: 23,
    city: "Siwan",
    state: "Bihar",
    favoriteLanguage: "Bhojpuri",
  },

  {
    name: "Arslan Ahmed",
    age: 24,
    city: "Patna",
    state: "Bihar",
    favoriteLanguage: "Maghai",
  },

  {
    name: "Virendra Tarwan",
    age: 22,
    city: "Jaipur",
    state: "Rajasthan",
    favoriteLanguage: "Marwari",
  },
];

console.log(friends[1].name);
console.log(friends[2].city);

// splice() method belongs to array only.
friends[0].isStudent = true;
console.log(friends[0]);

friends.push({
  name: "Haris",
  age: 23,
  city: "Gopalganj",
  state: "Bihar",
  favoriteLanguage: "Bhojpuri",
});
// index[3] in array.
console.log(friends[3]);
