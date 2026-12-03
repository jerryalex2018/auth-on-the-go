const API = "/api";

const authSection = document.getElementById("auth-section");
const profileSection = document.getElementById("profile-section");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const tabLogin = document.getElementById("tab-login");
const tabSignup = document.getElementById("tab-signup");
const messageEl = document.getElementById("message");
const userNameEl = document.getElementById("user-name");
const userEmailEl = document.getElementById("user-email");
const meBtn = document.getElementById("me-btn");
const meOutput = document.getElementById("me-output");
const logoutBtn = document.getElementById("logout-btn");

function showMessage(text, type = "error") {
  messageEl.textContent = text;
  messageEl.className = type;
}

function clearMessage() {
  messageEl.textContent = "";
  messageEl.className = "";
}

// One function for every call to the API
async function request(path, options = {}) {
  const token = localStorage.getItem("token");
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(API + path, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

// Show the right section depending on whether a token is saved
function renderView() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (token && user) {
    authSection.hidden = true;
    profileSection.hidden = false;
    userNameEl.textContent = user.name;
    userEmailEl.textContent = user.email;
  } else {
    authSection.hidden = false;
    profileSection.hidden = true;
  }
  meOutput.textContent = "";
}

function showTab(which) {
  const isLogin = which === "login";
  loginForm.hidden = !isLogin;
  signupForm.hidden = isLogin;
  tabLogin.classList.toggle("active", isLogin);
  tabSignup.classList.toggle("active", !isLogin);
  clearMessage();
}

tabLogin.addEventListener("click", () => showTab("login"));
tabSignup.addEventListener("click", () => showTab("signup"));

// ---- Login ----
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearMessage();
  const button = loginForm.querySelector("button[type=submit]");
  button.disabled = true;

  const { email, password } = Object.fromEntries(new FormData(loginForm));

  try {
    const data = await request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    loginForm.reset();
    renderView();
  } catch (err) {
    showMessage(err.message);
  } finally {
    button.disabled = false;
  }
});

// ---- Signup ----
signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearMessage();
  const button = signupForm.querySelector("button[type=submit]");
  button.disabled = true;

  const { name, email, password } = Object.fromEntries(
    new FormData(signupForm),
  );

  try {
    await request("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    signupForm.reset();
    showTab("login");
    showMessage("Account created. You can log in now.", "success");
  } catch (err) {
    showMessage(err.message);
  } finally {
    button.disabled = false;
  }
});

// ---- Protected route ----
meBtn.addEventListener("click", async () => {
  clearMessage();
  try {
    const data = await request("/me");
    meOutput.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    renderView();
    showMessage("Session expired. Please log in again.");
  }
});

// ---- Logout ----
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  renderView();
  showTab("login");
});

renderView();
