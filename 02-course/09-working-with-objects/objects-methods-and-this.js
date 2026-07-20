function method() {
  const person = {
    firstname: "samir.",
    lastname: "alam_",
    sayHello: function () {
      // both works.
      console.log(`Hello! everyone, my name is ${this.firstname}`);
      console.log(`Hello! everyone, my name is ${person.firstname}`);
    },
  };
  // call it as function,
  // unlike other methods,
  // where we just use key name.
  sayHello();
}

function newMethod() {
  function sayHello() {
    console.log(`Hello! everyone, my name is ${this.firstname}`);
  }

  const person = {
    firstname: "samir.",
    lastname: "alam_",
    sayHello: sayHello,
  };

  const otherPerson = {
    firstname: "piyush",
    lastname: "bhowmick",
    sayHello: sayHello,
  };

  person.sayHello();
  otherPerson.sayHello();
}
newMethod();
method();