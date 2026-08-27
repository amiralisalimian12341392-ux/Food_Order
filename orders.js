const orders = JSON.parse(localStorage.getItem("orders")) || [];

const ordersContainer = document.querySelector("#orders-container");

orders.forEach(function(order, orderIndex) {

    let orderTotal = 0;
    let orderHTML = `
        <div class="order-card">
            <h3>سفارش شماره ${orderIndex + 1}</h3>
    `;

    order.forEach(function(food) {

        orderHTML += `
            <div class="order-food">
                <p><strong>غذا:</strong> ${food.name}</p>
                <p><strong>تعداد:</strong> ${food.quantity}</p>
                <p><strong>قیمت:</strong> ${food.price}</p>
            </div>
        `;

const priceNumber = Number(
    food.price
        .replace("تومان", "")
        .replace(/,/g, "")
        .replace(/[۰-۹]/g, function(digit) {
            return "۰۱۲۳۴۵۶۷۸۹".indexOf(digit);
        })
);

orderTotal += priceNumber * food.quantity;

    });

    orderHTML += `
     <p><strong>مبلغ کل سفارش:</strong> ${orderTotal.toLocaleString("fa-IR")} تومان</p>
        </div>
    `;

    ordersContainer.innerHTML += orderHTML;

});

console.log("orders.js وصل شد");