'use strict';

const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm');
const successMessage = document.getElementById('successMessage');

function showError(input, message) {
  const group = input.parentElement;
  const error = group.querySelector('.error');
  error.textContent = message;
  input.classList.add('error-input');
  input.classList.remove('success-input');
}

function showSuccess(input) {
  const group = input.parentElement;
  const error = group.querySelector('.error');
  error.textContent = '';
  input.classList.remove('error-input');
  input.classList.add('success-input');
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function validatePassword(password) {
  return /^(?=.*\d).{8,}$/.test(password);
}

function validateInputs() {
  let valid = true;

  if (nameInput.value.trim().length < 3) {
    showError(nameInput, 'Name must be at least 3 characters.');
    valid = false;
  } else {
    showSuccess(nameInput);
  }

  if (!validateEmail(emailInput.value.trim())) {
    showError(emailInput, 'Enter a valid email.');
    valid = false;
  } else {
    showSuccess(emailInput);
  }

  if (!validatePassword(passwordInput.value.trim())) {
    showError(passwordInput, 'Password must be 8+ chars and include a number.');
    valid = false;
  } else {
    showSuccess(passwordInput);
  }

  if (confirmInput.value !== passwordInput.value || confirmInput.value === '') {
    showError(confirmInput, 'Passwords must match.');
    valid = false;
  } else {
    showSuccess(confirmInput);
  }

  return valid;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  successMessage.textContent = '';

  if (validateInputs()) {
    successMessage.textContent = 'Account created successfully!';
    form.reset();
    document.querySelectorAll('input').forEach(input => {
      input.classList.remove('success-input');
    });
  }
});