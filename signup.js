document.getElementById('signupForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const newUsername = document.getElementById('newUsername').value;
    const email = document.getElementById('email').value;
    const mobile = document.getElementById('mobile').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorElement = document.getElementById('signupError');

    // Validate username length
    if (newUsername.length < 6 || newUsername.length > 10) {
        errorElement.textContent = 'Username must be between 6 and 10 characters.';
        return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorElement.textContent = 'Please enter a valid email address.';
        return;
    }

    // Validate mobile number
    const mobileRegex = /^\d{10}$/;
    if (!mobileRegex.test(mobile)) {
        errorElement.textContent = 'Mobile number must be exactly 10 digits.';
        return;
    }

    // Validate password format
    const passwordRegex = /^(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[@#$%^&+=]).{6,}$/;
    if (!passwordRegex.test(newPassword)) {
        errorElement.textContent = 'Password must contain at least one digit, one character, and one special character.';
        return;
    }

    // Validate confirm password
    if (newPassword !== confirmPassword) {
        errorElement.textContent = 'Passwords do not match.';
        return;
    }

    // Store user data (in a real application, this would be sent to a server)
    const newUser = {
        username: newUsername,
        password: newPassword
    };

    localStorage.setItem('registeredUser', JSON.stringify(newUser));
    alert('Registration successful!');
    window.location.href = 'main.html'; // Redirect to the main page
});
