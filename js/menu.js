import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const menuList = document.getElementById("menu-list");

// Add to Cart
window.addToCart = (id, name, price) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const index = cart.findIndex(item => item.id === id);
  if (index >= 0) cart[index].qty++;
  else cart.push({ id, name, price, qty: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} added to cart`);
};

// Load menu from Firestore
async function loadMenu() {
  try {
    const snapshot = await getDocs(collection(db, "foods"));
    if (snapshot.empty) {
      menuList.innerHTML = "<p style='text-align:center;'>No menu items found!</p>";
      console.warn("No documents found in foods collection.");
      return;
    }

    // Group foods by category
    const categories = {};
    snapshot.forEach(doc => {
      const food = doc.data();
      if (!categories[food.category]) categories[food.category] = [];
      categories[food.category].push(food);
    });

    menuList.innerHTML = '';

    // Render each category
    for (const category in categories) {
      const categoryDiv = document.createElement('div');

      // Category title
      const catTitle = document.createElement('h3');
      catTitle.classList.add('category-title');
      catTitle.innerText = category;
      categoryDiv.appendChild(catTitle);

      // Grid container
      const grid = document.createElement('div');
      grid.classList.add('menu-grid');

      categories[category].forEach(item => {
        const card = document.createElement('div');
        card.classList.add('menu-card');
        card.innerHTML = `
          <img src="${item.image || 'https://via.placeholder.com/250'}" alt="${item.name}">
          <div class="content">
            <div class="text">
              <h4>${item.name}</h4>
              <p>${item.description || ''}</p>
            </div>
            <div>
              <div class="price">Rs ${item.price}</div>
              <button onclick="addToCart('${item.id}', '${item.name}', ${item.price})">
                Add to Cart
              </button>
            </div>
          </div>
        `;
        grid.appendChild(card);
      });

      categoryDiv.appendChild(grid);
      menuList.appendChild(categoryDiv);
    }

  } catch (error) {
    console.error("Error loading menu:", error);
    menuList.innerHTML = "<p style='text-align:center; color:red;'>Failed to load menu. Check console.</p>";
  }
}

loadMenu();
