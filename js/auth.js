// LOGIN FUNCTION
function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = users.find(function (u) {
    return u.email === email && u.password === password;
  });

  if (!user) {
    alert("Invalid email or password");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));

  alert("Login successful");

  // REDIRECT TO SHOP PAGE
  window.location.href = "shop.html";
}

// SIGNUP FUNCTION
function signup() {
  let fname = document.getElementById("fname").value;
  let lname = document.getElementById("lname").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let exists = users.find(function (u) {
    return u.email === email;
  });

  if (exists) {
    alert("Email already exists");
    return;
  }

  users.push({ fname, lname, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful");

  // REDIRECT TO LOGIN PAGE
  window.location.href = "login.html";
}
