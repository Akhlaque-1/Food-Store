// js/menu.js
import { db } from "./firebase.js";
import { collection, getDocs } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const menuList = document.getElementById("menu-list");

async function loadMenu() {
  const snapshot = await getDocs(collection(db, "foods"));

  const categories = {};

  // Group by category
  snapshot.forEach(doc => {
    const food = doc.data();
    if (!categories[food.category]) {
      categories[food.category] = [];
    }
    categories[food.category].push(food);
  });

  // Render menu
  for (const category in categories) {
    menuList.innerHTML += `
      <div>
        <h3 class="text-2xl font-bold text-orange-500 mb-4">
          ${category}
        </h3>

        <div class="space-y-3">
          ${categories[category].map(item => `
            <div class="flex justify-between border-b border-dashed pb-2">
              <span class="font-medium">${item.name}</span>
              <span class="font-semibold">Rs ${item.price}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }
}

loadMenu();
