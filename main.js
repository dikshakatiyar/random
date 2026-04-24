// Display current date in the format MMM DD, YYYY
const dateElement = document.getElementById('date');
const currentDate = new Date();
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
dateElement.textContent = `${months[currentDate.getMonth()]} ${currentDate.getDate()}, ${currentDate.getFullYear()}`;

// Display welcome message
const loggedInUser = localStorage.getItem('loggedInUser');
const welcomeMessage = document.getElementById('welcomeMessage');
welcomeMessage.textContent = `Dear, ${loggedInUser}! Welcome to Mega Cart...`;

// Logout functionality
document.getElementById('logout').addEventListener('click', function() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = 'login.html';
});

// Item click functionality
const categories = document.getElementById('categories');
categories.addEventListener('click', function(event) {
    const target = event.target;
    if (target.tagName === 'IMG') {
        const itemName = target.getAttribute('data-name');
        const itemCost = parseFloat(target.getAttribute('data-cost'));
        const deliveryDays = parseInt(target.getAttribute('data-delivery'));

        alert(`You have selected ${itemName}.`);

        const item = {
            name: itemName,
            cost: itemCost,
            deliveryDays: deliveryDays,
            image: target.src
        };

        let items = JSON.parse(localStorage.getItem('items')) || [];
        items.push(item);
        localStorage.setItem('items', JSON.stringify(items));
    }
});

// Navigate to buy-item.html
document.getElementById('viewCart').addEventListener('click', function() {
    window.location.href = 'buy-item.html';
});
