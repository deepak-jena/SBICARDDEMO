const loginForm = document.getElementById("login-form");
const username = document.getElementById("username");
const password = document.getElementById("password");
const errorMsg = document.getElementById("error-msg");
const loginPage = document.getElementById("login-page");
const dashboardPage = document.getElementById("dashboard-page");
const logoutBtn = document.getElementById("logout");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (username.value === "800728185" && password.value === "professordj") {
    loginPage.classList.remove("active");
    dashboardPage.classList.add("active");
    errorMsg.textContent = "";
  } else {
    errorMsg.textContent = "Invalid credentials. Please try again.";
  }
});

logoutBtn.addEventListener("click", () => {
  dashboardPage.classList.remove("active");
  loginPage.classList.add("active");
  username.value = "";
  password.value = "";
});
