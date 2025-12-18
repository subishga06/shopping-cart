// Load current user from localStorage
let user = JSON.parse(localStorage.getItem("currentUser"));

if(!user){
  alert("Please login first");
  window.location.href = "login.html";
}

// Fill input fields with user data
document.getElementById("fname").value = user.fname;
document.getElementById("lname").value = user.lname;
document.getElementById("email").value = user.email;
document.getElementById("password").value = user.password;

// Update profile button
document.getElementById("updateBtn").addEventListener("click", function(){
  let fname = document.getElementById("fname").value;
  let lname = document.getElementById("lname").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if email already exists (for other user)
  let exists = users.find(u => u.email === email && u.email !== user.email);
  if(exists){
    alert("Email already used by another account");
    return;
  }

  // Update users array
  users = users.map(u => {
    if(u.email === user.email){
      return {fname, lname, email, password};
    }
    return u;
  });

  // Save updates
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify({fname, lname, email, password}));

  alert("Profile updated successfully!");
});
