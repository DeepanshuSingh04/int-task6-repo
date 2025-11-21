const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('success');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    let valid = true;

    // Name
    if (nameInput.value.trim() === "") {
        setError(nameInput, "Name is required");
        valid = false;
    } else {
        clearError(nameInput);
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === "") {
        setError(emailInput, "Email is required");
        valid = false;
    } else if (!emailRegex.test(emailInput.value)) {
        setError(emailInput, "Enter a valid email");
        valid = false;
    } else {
        clearError(emailInput);
    }

    // Message
    if (messageInput.value.trim() === "") {
        setError(messageInput, "Message cannot be empty");
        valid = false;
    } else {
        clearError(messageInput);
    }

    // If valid show success message
    if (valid) {
        successMessage.textContent = "Form submitted successfully!";
        form.reset();
    }
});

function setError(element, message) {
    const parent = element.parentElement;
    parent.querySelector('.error').textContent = message;
}

function clearError(element) {
    const parent = element.parentElement;
    parent.querySelector('.error').textContent = "";
}
