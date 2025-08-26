document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    const loginForm = document.getElementById('login-form');
    const showLoginLink = document.getElementById('show-login');
    const showSignupLink = document.getElementById('show-signup');

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        signupForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
    });

    showSignupLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
    });

    // Basic form submission handling (for demonstration)
    document.getElementById('signupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Signup form submitted! (No backend functionality)');
        // In a real application, you would send this data to a server.
    });

    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Login form submitted! (No backend functionality)');
        // In a real application, you would send this data to a server.
    });
});