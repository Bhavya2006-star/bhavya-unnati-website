const users = [
  {email: "tankbhavya52@example.com", password: "12345"},
  {email: "unnatibarot07@example.com", password: "12345"}
];

document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const loginMsg = document.getElementById("loginMsg");

  const user = users.find(u => u.email === email && u.password === password);
  if(user){
    localStorage.setItem("loggedInUser", email);
    window.location.href = "index.html";
  } else {
    loginMsg.textContent = "Invalid email or password!";
    loginMsg.classList.remove("d-none");
  }
});