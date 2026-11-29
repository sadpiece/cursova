const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegister() {
  document.getElementById("regNameError").textContent = "";
  document.getElementById("regEmailError").textContent = "";
  document.getElementById("regPassError").textContent = "";
  document.getElementById("regPass2Error").textContent = "";

  let isValid = true;

  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const pass1 = document.getElementById("regPass").value;
  const pass2 = document.getElementById("regPass2").value;

  if (name.length < 2) {
    document.getElementById("regNameError").textContent = "*введіть ім'я (мінімум 2 символи)";
    isValid = false;
  }

  if (!emailRegex.test(email)) {
    document.getElementById("regEmailError").textContent = "*введіть коректну email адресу";
    isValid = false;
  }

  if (pass1.length < 6 || pass1.trim().length === 0) {
    document.getElementById("regPassError").textContent = "*пароль має містити щонайменше 6 символів";
    isValid = false;
  }

  if (pass1 !== pass2 || pass2.length === 0) {
    document.getElementById("regPass2Error").textContent = "*паролі не співпадають";
    isValid = false;
  }

  if (isValid) {
    alert("Ви успішно зареєструвалися!");
    document.forms["regForm"].reset();
  }

  return false;
}

function validateLogin() {
  document.getElementById("loginEmailError").textContent = "";
  document.getElementById("loginPassError").textContent = "";

  let isValid = true;

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (email === "") {
    document.getElementById("loginEmailError").textContent = "*поле Email обов'язкове для заповнення";
    isValid = false;
  } else if (!emailRegex.test(email)) {
    document.getElementById("loginEmailError").textContent = "*введіть коректну email адресу";
    isValid = false;
  }

  if (password.trim() === "") {
    document.getElementById("loginPassError").textContent = "*поле Пароль обов'язкове для заповнення";
    isValid = false;
  }

  if (isValid) {
    alert("Ви успішно увійшли в обліковий запис!");
    document.forms["loginForm"].reset();
  }

  return false;
}
