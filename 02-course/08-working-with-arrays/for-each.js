// object
const friendFeatures = {
  name: "Aftab",
  education: "BA",
  age: 23,
};

// array including object.
const friendFeaturesList = [
  {
    name: "Aftab",
    education: "BA",
    age: 23,
  },
  {
    name: "Md Abdulla",
    education: "B. Tech",
    age: 22,
  },
];

// array only.
const friends = ["Samir", "Aftab", "Shoaib", "Chand"];

// 1. Callback function.
friends.forEach(function (friend) {
  console.log(friend);
});
// or
friends.forEach((friend) => {
  console.log(friend);
});

// ---------------------

// 2. function declaration
// hoisted
function friend(){
    console.log(friendFeaturesList);
};
// friend();

// 3. Function expression
const friend = function(){
    console.log(friendFeatures);
};
// friend();

// 4. Arrow function
const friend = () =>{
    console.log(friends);
}
friend();