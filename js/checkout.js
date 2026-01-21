// js/checkout.js
import { db } from "./firebase.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.checkout = async () => {
  const name = document.getElementById("name").value;
  const address = document.getElementById("address").value;
  const phone = document.getElementById("phone").value;
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if(cart.length === 0) { alert("Cart is empty"); return; }

  await addDoc(collection(db, "orders"), { name, address, phone, items: cart, date: new Date() });
  alert("Order placed successfully!");
  localStorage.removeItem("cart");
  window.location.href = "index.html";
}
