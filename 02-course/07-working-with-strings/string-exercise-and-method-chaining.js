let email = "  Tom@Hotmale.com  ";
// output should be: "tom@hotmail.com"
console.log(email);

// let myEmail = email.trim();
// console.log(myEmail.toLowerCase());
// console.log(myEmail.replace("tom@hotmale.com", "tom@hotmail.com"));
// console.log(myEmail);

email = email.trim();
email = email.toLowerCase();
email = email.replace("hotmale", "hotmail");
console.log(email);

email = email.trim().toLowerCase().replace("male", "mail");
console.log(email);