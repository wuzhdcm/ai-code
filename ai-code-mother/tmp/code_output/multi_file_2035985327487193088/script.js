// DOM elements
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passwordError');
const statusMessage = document.getElementById('statusMessage');
const rememberMeCheckbox = document.getElementById('rememberMe');
const forgotPasswordLink = document.querySelector('.forgot-password');
const signupLink = document.querySelector('.signup-link');

// Validation functions
function validateUsername(username) {
    // Simple validation: username must be at least 3 characters
    if (username.trim().length < 3) {
        return 'Username must be at least 3 characters long.';
    }
    // Optional: email format validation if it looks like an email
    if (username.includes('@')) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(username)) {
            return 'Please enter a valid email address.';
        }
    }
    return ''; // No error
}

function validatePassword(password) {
    // Simple validation: password must be at least 6 characters
    if (password.length < 6) {
        return 'Password must be at least 6 characters long.';
    }
    return ''; // No error
}

// Display error message
function showError(element, message) {
    element.textContent = message;
}

// Clear error message
function clearError(element) {
    element.textContent = '';
}

// Display status message
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = 'status-message ' + type;
}

// Clear status message
function clearStatus() {
    statusMessage.textContent = '';
    statusMessage.className = 'status-message';
}

// Handle form submission
loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission
    
    // Clear previous errors and status
    clearError(usernameError);
    clearError(passwordError);
    clearStatus();
    
    // Get input values
    const username = usernameInput.value;
    const password = passwordInput.value;
    const rememberMe = rememberMeCheckbox.checked;
    
    // Validate inputs
    const usernameValidationError = validateUsername(username);
    const passwordValidationError = validatePassword(password);
    
    let hasError = false;
    
    if (usernameValidationError) {
        showError(usernameError, usernameValidationError);
        hasError = true;
    }
    
    if (passwordValidationError) {
        showError(passwordError, passwordValidationError);
        hasError = true;
    }
    
    if (hasError) {
        return; // Stop if there are validation errors
    }
    
    // Simulate login process (replace with actual API call in a real application)
    // For demo purposes, we'll simulate a successful login after a short delay
    showStatus('Logging in...', 'success');
    
    setTimeout(() => {
        // In a real app, you would send a request to a server here
        // For this example, we'll assume login is successful
        showStatus('Login successful! Redirecting...', 'success');
        
        // Optionally, save to localStorage if "Remember me" is checked
        if (rememberMe) {
            localStorage.setItem('rememberedUsername', username);
        } else {
            localStorage.removeItem('rememberedUsername');
        }
        
        // Simulate redirect after 2 seconds
        setTimeout(() => {
            alert('Redirecting to dashboard... (This is a demo)');
            // In a real app: window.location.href = '/dashboard';
        }, 2000);
    }, 1000);
});

// Load remembered username if exists
window.addEventListener('DOMContentLoaded', () => {
    const rememberedUsername = localStorage.getItem('rememberedUsername');
    if (rememberedUsername) {
        usernameInput.value = rememberedUsername;
        rememberMeCheckbox.checked = true;
    }
});

// Add event listeners for real-time validation (optional)
usernameInput.addEventListener('blur', () => {
    const error = validateUsername(usernameInput.value);
    if (error) {
        showError(usernameError, error);
    } else {
        clearError(usernameError);
    }
});

passwordInput.addEventListener('blur', () => {
    const error = validatePassword(passwordInput.value);
    if (error) {
        showError(passwordError, error);
    } else {
        clearError(passwordError);
    }
});

// Clear errors on input focus
usernameInput.addEventListener('focus', () => {
    clearError(usernameError);
});

passwordInput.addEventListener('focus', () => {
    clearError(passwordError);
});

// Placeholder functionality for links (in a real app, these would navigate)
forgotPasswordLink.addEventListener('click', (event) => {
    event.preventDefault();
    alert('Forgot password feature would open here. (This is a demo)');
});

signupLink.addEventListener('click', (event) => {
    event.preventDefault();
    alert('Sign up page would open here. (This is a demo)');
});