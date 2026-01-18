// form & inputs
const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const submitBtn = document.getElementById("submitBtn");

// email pattern
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// prevent reload + show alert
form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!submitBtn.disabled) {
    alert("Registered successfully");
    form.reset();
    submitBtn.disabled = true;
  }
});

// real-time validation
nameInput.addEventListener("input", validateForm);
emailInput.addEventListener("input", validateForm);
passwordInput.addEventListener("input", validateForm);

function validateForm() {
  let valid = true;

  // Name
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name is required";
    valid = false;
  } else {
    nameError.textContent = "";
  }

  // Email
  if (!emailPattern.test(emailInput.value)) {
    emailError.textContent = "Enter valid email";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  // Password
  if (passwordInput.value.length < 6) {
    passwordError.textContent = "Minimum 6 characters required";
    valid = false;
  } else {
    passwordError.textContent = "";
  }

  submitBtn.disabled = !valid;
}