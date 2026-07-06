let userLoggedIn = true;
let adminAccess = false;

if (userLoggedIn) {
  console.log("Welcome, user!");

  if (adminAccess) {
    console.log("Admin access granted.");
  } else {
    console.log("User access granted.");
  }
} else {
  console.log("Sign up! please");
}
