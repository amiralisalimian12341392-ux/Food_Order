const buttons = document.querySelectorAll(".add-to-cart");

buttons.forEach(function(button) {
    button.onclick = function() {

        const card = button.parentElement;

        const foodName = card.querySelector("h3").textContent;
        const foodPrice = card.querySelector(".price").textContent;
        const food = {
            name: foodName,
            price: foodPrice,
            quantity: 1
        };

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const existingFood = cart.find(function(item) {
    return item.name === food.name;
});

if (existingFood) {
    existingFood.quantity += 1;
} else {
    cart.push(food);
}

localStorage.setItem("cart", JSON.stringify(cart));

        console.log(food);
    };
});