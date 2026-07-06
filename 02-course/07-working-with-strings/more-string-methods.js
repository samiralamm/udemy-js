let greeting = "Say, Hello!";

function greetAndAppreciate() {
  console.log(greeting.toLowerCase().includes("hello"));

  let appreciate = "Good one.";
  console.log(appreciate);
  console.log(appreciate.toLowerCase().startsWith("good"));
  console.log(appreciate.toLowerCase().endsWith("one"));
}

// ------------------------------------------------------------------

/* Check if user's email contains @ symbol */
let userEmail = ["mrsamir@gmail.com", "anupsagar@gmail.com"];

for (let email of userEmail) {
  console.log(email.includes("@"));
}

// ---------------------------------------------------------------------

/* Check if phone number starts with country code */
let countryCode = {
  India: "+91",
  Pakistan: "+90",
  USA: "+1",
}; // In python - dictionary method
// In JS - we say object

for (let mycountryCode in countryCode) {
  console.log(mycountryCode);
}
// -----------------------------------------------------------------------

/* Check if, web addresses are starts with https:// */

/* Check if, file name ends with .pdf, .txt etc. */
let fileName = "resume.pdf";
console.log(fileName.toLowerCase().endsWith(".pdf"));

greetAndAppreciate();
