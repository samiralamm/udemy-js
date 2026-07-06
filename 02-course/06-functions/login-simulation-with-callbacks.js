function adminAccount() {
  console.log("Logging into admin account.");
}

function login(username, password, callback) {
  if (username === "" || password === "") {
    return "Username and password are required.";
  }

  if (username === "admin" && password === "123") {
    callback();
    // return 0;
  }
  else
  return "Login credentials are wrong.";
}

let result1 = login("admin", "123", adminAccount);
let result2 = login("", "123", adminAccount);
let result3 = login("admin", "", adminAccount);
let result4 = login("username", "456", adminAccount);

console.log(result1);

// login(adminAccount);
