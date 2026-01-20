const form = document.querySelector("form");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showError(input) {
  const group = input.parentElement.parentElement;
  const icon = input.nextElementSibling;
  const errorMessage = group.querySelector(".error-message");

  input.classList.add("error");
  icon.classList.remove("hidden");
  errorMessage.classList.remove("hidden");
}

function hideError(input) {
  const group = input.parentElement.parentElement;
  const icon = input.nextElementSibling;
  const errorMessage = group.querySelector(".error-message");

  input.classList.remove("error");
  icon.classList.add("hidden");
  errorMessage.classList.add("hidden");
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  if (firstName.value.trim() === "") {
    showError(firstName);
    isValid = false;
  } else {
    hideError(firstName);
  }

  if (lastName.value.trim() === "") {
    showError(lastName);
    isValid = false;
  } else {
    hideError(lastName);
  }

  if (email.value.trim() === "" || !isValidEmail(email.value.trim())) {
    showError(email);
    isValid = false;
  } else {
    hideError(email);
  }

  if (password.value.trim() === "") {
    showError(password);
    isValid = false;
  } else {
    hideError(password);
  }

  if (isValid) {
    alert("Form berhasil disubmit!");
    form.reset();
  }
});

[firstName, lastName, password].forEach((input) => {
  input.addEventListener("input", function () {
    if (this.value.trim() !== "") {
      hideError(this);
    }
  });
});

email.addEventListener("input", function () {
  if (this.value.trim() !== "" && isValidEmail(this.value.trim())) {
    hideError(this);
  }
});
