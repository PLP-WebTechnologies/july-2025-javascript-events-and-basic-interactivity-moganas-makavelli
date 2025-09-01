/**
 * Assignment: Interactive Web Pages with JavaScript
 * This script handles all the interactive elements and form validation.
 */

// --- Part 1 & 2: Interactive Features ---

// 1. Light/Dark Mode Toggle
// This feature uses a button to toggle a 'dark-mode' class on the body element.
// The styling for both modes is defined in style.css.
document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });
});

// 2. Collapsible FAQ Section
// This feature makes the FAQ answers appear or disappear when the question is clicked.
// It uses event listeners on all elements with the 'faq-question' class.
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        // Toggle the 'hidden' class on the next sibling element (the answer).
        const answer = question.nextElementSibling;
        answer.classList.toggle('hidden');
    });
});

// --- Part 3: Form Validation ---

// This section handles custom form validation for the signup form.
// It prevents the form from submitting and displays user-friendly error messages.
const signupForm = document.getElementById('signup-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

signupForm.addEventListener('submit', (event) => {
    // Prevent the default form submission behavior.
    event.preventDefault();

    // Reset all previous error messages.
    clearErrorMessages();

    // Validate each field and track if the form is valid.
    let isFormValid = true;

    // Name Validation: Check if the name is not empty.
    if (nameInput.value.trim() === '') {
        displayError('name-error', 'Name is required.');
        isFormValid = false;
    }

    // Email Validation: Use a regular expression to check for a valid email format.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        displayError('email-error', 'Please enter a valid email address.');
        isFormValid = false;
    }

    // Password Validation: Check for a minimum length.
    if (passwordInput.value.length < 6) {
        displayError('password-error', 'Password must be at least 6 characters long.');
        isFormValid = false;
    }

    // If all fields are valid, you can proceed with form submission logic.
    if (isFormValid) {
        alert('Form submitted successfully!');
        // Here, you would typically send the form data to a server.
        // For this assignment, we'll just reset the form.
        signupForm.reset();
    }
});

/**
 * Helper function to display an error message.
 * @param {string} elementId - The ID of the span element to display the error.
 * @param {string} message - The error message to display.
 */
function displayError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

/**
 * Helper function to clear all error messages.
 */
function clearErrorMessages() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.textContent = '';
    });
}