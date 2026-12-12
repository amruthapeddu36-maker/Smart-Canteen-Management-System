
const foodItems = [
  {
    id: 1, name: "Idli Sambar", category: "Breakfast", price: 40,
    description: "Soft idlis served with hot sambar and chutney.",
    image: "https://img.magnific.com/premium-photo/idly-sambar-idli-with-sambhar-green-red-chutney-popular-south-indian-breakfast_999766-2521.jpg?w=1380"
  },
  {
    id: 2, name: "Masala Dosa", category: "Breakfast", price: 65,
    description: "Crispy dosa filled with spiced potato masala.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600"
  },
  {
    id: 3, name: "Poha", category: "Breakfast", price: 35,
    description: "Light flattened rice with peanuts and herbs.",
    image: "https://cdn.beyondthebayoublog.com/wp-content/uploads/2025/07/Light-Poha-Recipe-1200x904.png"
  },
  {
    id: 4, name: "Puri Bhaji", category: "Breakfast", price: 55,
    description: "Golden fluffy puris with potato curry.",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600"
  },
  {
    id: 5, name: "Veg Fried Rice", category: "Meals", price: 90,
    description: "Wok-tossed rice with fresh vegetables.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600"
  },
  {
    id: 6, name: "Paneer Biryani", category: "Meals", price: 120,
    description: "Aromatic rice cooked with paneer and spices.",
    image: "https://lemonberri.com/wp-content/uploads/2025/12/paneer-biryani-a-flavorful-and-hearty-vegetarian-2025-12-20-163104.webp"
  },
  {
    id: 7, name: "Veg Meals", category: "Meals", price: 100,
    description: "A wholesome plate of rice, curry and sides.",
    image: "https://assets.thehansindia.com/h-upload/2026/12/08/1732859-thali.jpg"
  },
  {
    id: 8, name: "Curd Rice", category: "Meals", price: 55,
    description: "Cooling curd rice with a traditional tempering.",
    image: "https://i.pinimg.com/736x/58/20/74/5820740a719a3ee2681d0b87f9613b22.jpg"
  },
  {
    id: 9, name: "Veg Sandwich", category: "Snacks", price: 50,
    description: "Toasted sandwich with crunchy vegetables.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
  },
  {
    id: 10, name: "French Fries", category: "Snacks", price: 60,
    description: "Crispy golden fries with a seasoning touch.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
  },
  {
    id: 11, name: "Veg Burger", category: "Snacks", price: 80,
    description: "A veggie patty layered with fresh toppings.",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600"
  },
  {
    id: 12, name: "Samosa", category: "Snacks", price: 20,
    description: "Crispy pastry filled with spiced potatoes.",
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=600"
  },
  {
    id: 13, name: "Veg Momos", category: "Snacks", price: 70,
    description: "Steamed dumplings with a spicy dipping sauce.",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600"
  },
  {
    id: 14, name: "Pasta", category: "Snacks", price: 85,
    description: "Creamy pasta tossed with herbs and vegetables.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
  },
  {
    id: 15, name: "Fresh Lime Soda", category: "Drinks", price: 35,
    description: "Refreshing lime drink served chilled.",
    image: "https://thumbs.dreamstime.com/b/bright-inviting-close-up-cold-sparkling-lime-soda-served-fresh-wedges-drink-placed-sunny-terrace-exuding-381325655.jpg"
  },
  {
    id: 16, name: "Mango Smoothie", category: "Drinks", price: 65,
    description: "A creamy and refreshing mango drink.",
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600"
  },
  {
    id: 17, name: "Cold Coffee", category: "Drinks", price: 60,
    description: "Chilled coffee blended until smooth.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
  },
  {
    id: 18, name: "Chocolate Brownie", category: "Desserts", price: 55,
    description: "Rich chocolate brownie for a sweet break.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
  },
  {
    id: 19, name: "Gulab Jamun", category: "Desserts", price: 35,
    description: "Soft milk dumplings soaked in sweet syrup.",
    image: "https://as2.ftcdn.net/v2/jpg/08/94/76/25/1000_F_894762571_KXz2mTpbcjHRGMg48iiU4CnI9v7La4EN.jpg"
  },
  {
    id: 20, name: "Ice Cream", category: "Desserts", price: 45,
    description: "A cool and creamy dessert to finish your meal.",
    image: "https://cdn.loveandlemons.com/wp-content/uploads/2025/05/chocolate-ice-cream.jpg"
  }
];

let cart = [];
let activeCategory = "All";
let toastTimer;

const menuGrid = document.getElementById("menuGrid");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const searchInput = document.getElementById("searchInput");
const subtotalElement = document.getElementById("subtotal");
const serviceChargeElement = document.getElementById("serviceCharge");
const grandTotalElement = document.getElementById("grandTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const toast = document.getElementById("toast");
const checkoutDialog = document.getElementById("checkoutDialog");

function displayMenu(items) {
  if (!menuGrid) return;

  if (items.length === 0) {
    menuGrid.innerHTML = '<p class="no-results">No food items found. Try another search.</p>';
    return;
  }

  menuGrid.innerHTML = items.map(food => `
    <article class="food-card">
      <img
        src="${food.image}"
        alt="${food.name}"
        loading="lazy"
        onerror="this.onerror=null;this.src='https://placehold.co/600x400/e8efe8/244b38?text=Sprout+Food';"
      >
      <div class="food-info">
        <span class="food-category">${food.category}</span>
        <h3>${food.name}</h3>
        <p>${food.description}</p>
        <div class="food-bottom">
          <span class="food-price">₹${food.price}</span>
          <button class="add-btn" onclick="addToCart(${food.id})">+ Add</button>
        </div>
      </div>
    </article>
  `).join("");
}

function filterMenu() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filteredItems = foodItems.filter(food => {
    const matchesCategory =
      activeCategory === "All" || food.category === activeCategory;

    const matchesSearch =
      food.name.toLowerCase().includes(searchTerm) ||
      food.category.toLowerCase().includes(searchTerm) ||
      food.description.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  displayMenu(filteredItems);
}

function addToCart(id) {
  const food = foodItems.find(item => item.id === id);
  if (!food) return;

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...food, quantity: 1 });
  }

  updateCart();
  showToast(`${food.name} added to your cart!`);
}

function changeQuantity(id, change) {
  const item = cart.find(food => food.id === id);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(food => food.id !== id);
  }

  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
  showToast("Item removed from cart.");
}

function updateCart() {
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const serviceCharge = subtotal > 0 ? 5 : 0;
  const grandTotal = subtotal + serviceCharge;

  cartCount.textContent = totalQuantity;
  subtotalElement.textContent = `₹${subtotal}`;
  serviceChargeElement.textContent = `₹${serviceCharge}`;
  grandTotalElement.textContent = `₹${grandTotal}`;
  checkoutBtn.disabled = cart.length === 0;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add something tasty!</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-row">
      <img src="${item.image}" alt="${item.name}"
        onerror="this.onerror=null;this.src='https://placehold.co/100x100/e8efe8/244b38?text=Food';">
      <div>
        <h4>${item.name}</h4>
        <small>₹${item.price} each</small>
        <div class="quantity-controls">
          <button aria-label="Decrease ${item.name}" onclick="changeQuantity(${item.id}, -1)">−</button>
          <strong>${item.quantity}</strong>
          <button aria-label="Increase ${item.name}" onclick="changeQuantity(${item.id}, 1)">+</button>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
      <span class="cart-price">₹${item.price * item.quantity}</span>
    </div>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function checkout() {
  if (cart.length === 0) {
    showToast("Please add food items before checkout.");
    return;
  }

  const orderTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  ) + 5;

  document.getElementById("orderMessage").textContent =
    `Your order total is ₹${orderTotal}. Thank you for choosing Sprout!`;

  checkoutDialog.showModal();

  cart = [];
  updateCart();
}

document.getElementById("categoryFilters").addEventListener("click", event => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
  activeCategory = button.dataset.category;
  filterMenu();
});

searchInput.addEventListener("input", filterMenu);
checkoutBtn.addEventListener("click", checkout);

document.getElementById("closeDialog").addEventListener("click", () => {
  checkoutDialog.close();
});

document.getElementById("doneBtn").addEventListener("click", () => {
  checkoutDialog.close();
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

// Display all 20 food items as soon as the page loads.
displayMenu(foodItems);
updateCart();


