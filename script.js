function login() {
  const u = document.getElementById("user").value;
  const p = document.getElementById("pass").value;
  const msg = document.getElementById("msg");

  if ((u === "admin" || u.includes("@")) && p === "admin123") {
    window.location.href = "dashboard.html";
  } else {
    msg.textContent = "Invalid credentials";
  }
}

function googleLogin() {
  alert("Google Login successful (Demo Mode)");
  window.location.href = "dashboard.html";
}

function githubLogin() {
  alert("GitHub Login successful (Demo Mode)");
  window.location.href = "dashboard.html";
}
