// js/cart.js
const cartContainer = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartContainer.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    cartContainer.innerHTML += `
      <div class="flex justify-between items-center border-b p-2">
        <span>${item.name} x${item.qty}</span>
        <span>Rs ${item.price * item.qty}</span>
        <button onclick="removeItem('${item.id}')" class="bg-red-500 text-white px-2 rounded">Remove</button>
      </div>
    `;
  });
  totalEl.innerText = total;
}

window.removeItem = (id) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

loadCart();
