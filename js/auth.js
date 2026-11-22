let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 1. Валідація форми реєстрації (reg.html)
function validateRegister() {
  document.getElementById("namef").textContent = "";
  document.getElementById("emailf").textContent = "";
  document.getElementById("passf").textContent = "";
  document.getElementById("pass2f").textContent = "";

  let isValid = true;

  let name = document.getElementById("regName").value.trim();
  let email = document.getElementById("regEmail").value.trim();
  let pass1 = document.getElementById("regPass").value;
  let pass2 = document.getElementById("regPass2").value;

  if (name.length < 2) {
    document.getElementById("namef").textContent = "*введіть ім'я (мінімум 2 символи)";
    isValid = false;
  }

  if (!emailRegex.test(email)) {
    document.getElementById("emailf").textContent = "*введіть коректну email адресу";
    isValid = false;
  }

  if (pass1.length < 6) {
    document.getElementById("passf").textContent = "*пароль має містити щонайменше 6 символів";
    isValid = false;
  }

  if (pass1 !== pass2 || pass2.length === 0) {
    document.getElementById("pass2f").textContent = "*паролі не співпадають";
    isValid = false;
  }

  if (isValid) {
    alert("Ви успішно зареєструвалися!");
    document.forms["regForm"].reset();
  }
  return false; // не перезавантажуємо сторінку
}

// 2. Валідація форми авторизації (auth.html)
function validateLogin() {
  document.getElementById("loginEmailError").textContent = "";
  document.getElementById("loginPassError").textContent = "";

  let isValid = true;

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;

  if (email === "") {
    document.getElementById("loginEmailError").textContent = "*поле Email обов'язкове для заповнення";
    isValid = false;
  } else if (!emailRegex.test(email)) {
    document.getElementById("loginEmailError").textContent = "*введіть коректну email адресу";
    isValid = false;
  }

  if (password === "") {
    document.getElementById("loginPassError").textContent = "*поле Пароль обов'язкове для заповнення";
    isValid = false;
  }

  if (isValid) {
    alert("Ви успішно увійшли в обліковий запис!");
    document.forms["loginForm"].reset();
  }
  return false;
}