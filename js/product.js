// js/product.js
import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const productContainer = document.getElementById("product-detail");
const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

async function loadProduct() {
  const docRef = doc(db, "foods", id);
  const docSnap = await getDoc(docRef);
  if(docSnap.exists()){
    const food = docSnap.data();
    productContainer.innerHTML = `
      <img src="${food.image}" class="w-full h-64 object-cover mb-4">
      <h2 class="text-2xl font-bold">${food.name}</h2>
      <p class="text-gray-700 mt-2">${food.description}</p>
      <p class="text-xl mt-2 font-semibold">Rs ${food.price}</p>
      <button onclick="addToCart('${id}', '${food.name}', ${food.price})" class="mt-4 px-4 py-2 bg-green-500 text-white rounded">Add to Cart</button>
    `;
  }
}
loadProduct();

// Simple localStorage cart function
window.addToCart = (id, name, price) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const index = cart.findIndex(item => item.id === id);
  if(index >= 0) cart[index].qty++;
  else cart.push({id, name, price, qty: 1});
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} added to cart`);
};
