const cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.querySelector("#cart-container");

const totalPrice = document.querySelector("#total-price");

const orderButton = document.querySelector(".order-button");

orderButton.onclick = function() {
    console.log("salam khoobi ")
   
let orders = JSON.parse(localStorage.getItem("orders")) || [];

localStorage.removeItem("cart");

location.reload();

    orders.push(cart);

    localStorage.setItem("orders", JSON.stringify(orders));

    console.log("سفارش با موفقیت ذخیره شد!");

};

if (cart.length > 0) {

    cartContainer.innerHTML = "";

    let total = 0;

    cart.forEach(function(food, index) {

        cartContainer.innerHTML += `
            <div class="cart-item">
                <h3>${food.name}</h3>
                <p>تعداد: ${food.quantity}</p>
                <p>قیمت: ${food.price}</p>
                <button data-index="${index}">حذف از سبد</button>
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

        total += priceNumber * food.quantity;
    });

    totalPrice.textContent =
        `مبلغ نهایی: ${total.toLocaleString("fa-IR")} تومان`;

    const removeButtons = cartContainer.querySelectorAll("button");

    removeButtons.forEach(function(button) {

   button.onclick = function() {

    const index = Number(button.dataset.index);

    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();
};     

    });

} else {

    cartContainer.innerHTML = "";

    totalPrice.textContent = "";
}