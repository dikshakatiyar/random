document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorElement = document.getElementById('loginError');
    if (username === '' || password === '') {
        errorElement.textContent = 'Both fields are required.';
        return;
    }
    const storedUser = {
        username: 'user1',
        password: 'password123'
    };

    if (username === storedUser.username && password === storedUser.password) {
        localStorage.setItem('loggedInUser', username);
        window.location.href = 'main.html'; 
    } else {
        errorElement.textContent = 'Invalid username or password.';
    }
});
