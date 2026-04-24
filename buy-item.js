document.addEventListener('DOMContentLoaded', function () {
    // Display current date in the format MMM DD, YYYY
    const dateElement = document.getElementById('date');
    const currentDate = new Date();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    dateElement.textContent = `${months[currentDate.getMonth()]} ${currentDate.getDate()}, ${currentDate.getFullYear()}`;

    // Logout functionality
    document.getElementById('logout').addEventListener('click', function () {
        localStorage.clear();
        sessionStorage.clear();
        window.location.href = 'login.html';
    });

    // Retrieve items from localStorage
    const items = JSON.parse(localStorage.getItem('items')) || [];

    // Display items in the cart
    const cartItemsElement = document.getElementById('cartItems');
    let totalCost = 0;

    items.forEach(item => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width:50px;height:50px;">
            <p>Item: ${item.name}</p>
            <p>Cost: $${item.cost.toFixed(2)}</p>
            <p>Days to deliver: ${item.deliveryDays}</p>
        `;
        cartItemsElement.appendChild(listItem);
        totalCost += item.cost;
    });

    // Display total cost
    const totalCostElement = document.getElementById('totalCost');
    totalCostElement.textContent = `Total Cost: $${totalCost.toFixed(2)}`;
});
