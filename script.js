// -------------------------------
// CART STATE (persisted in localStorage)
// -------------------------------
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch (e) {
  cart = [];
}
let subtotal = 0;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// -------------------------------
// PRICE TABLES
// -------------------------------
const priceTable = {
  "iPhone 13": { "128": 11999, "256": 12999, "512": 13999 },
  "iPhone 13 (Refurbished)": { "128": 9999, "256": 10999, "512": 11999 },

  "iPhone 13 Pro": { "128": 13999, "256": 14999, "512": 15999 },
  "iPhone 13 Pro Max": { "128": 14999, "256": 15999, "512": 16999 },

  "iPhone 14": { "128": 15999, "256": 16999, "512": 17999 },
  "iPhone 14 Pro": { "128": 17999, "256": 18999, "512": 19999 },
  "iPhone 14 Pro (Refurbished)": { "128": 14999, "256": 15999, "512": 16999 },
  "iPhone 14 Pro Max": { "128": 18999, "256": 19999, "512": 20999 },

  "iPhone 15": { "128": 16999, "256": 17999, "512": 18999 },
  "iPhone 15 (Refurbished)": { "128": 13999, "256": 14999, "512": 15999 },
  "iPhone 15 Pro": { "128": 18999, "256": 19999, "512": 20999 },
  "iPhone 15 Pro (Refurbished)": { "128": 15999, "256": 16999, "512": 17999 },
  "iPhone 15 Pro Max": { "128": 19999, "256": 20999, "512": 21999 },

  "iPhone 16": { "128": 17999, "256": 18999, "512": 19999 },
  "iPhone 16 Pro": { "128": 19999, "256": 20999, "512": 21999 },
  "iPhone 16 Pro Max": { "128": 20999, "256": 21999, "512": 22999 },

  "iPhone 17": { "128": 18999, "256": 19999, "512": 20999 },
  "iPhone 17 Pro": { "128": 20999, "256": 21999, "512": 22999 },
  "iPhone 17 Pro Max": { "128": 21999, "256": 22999, "512": 23999 },

  // MacBooks
  "MacBook Air 13 M2": { "256": 18000, "512": 20000, "1024": 22000, "2048": 24000 },
  "MacBook Pro 14 M3": { "512": 36000, "1024": 40000, "2048": 44000 },
  "MacBook Air 15 M2": { "256": 22000, "512": 24000, "1024": 26000 },
  "MacBook Pro 16 M3": { "512": 45000, "1024": 50000, "2048": 55000, "4096": 60000 },
  "MacBook Pro 13 M2": { "256": 25000, "512": 27000, "1024": 30000 }
};

// -------------------------------
// UPDATE PRICE DISPLAY
// -------------------------------
function updateDisplayedPrice(productName, storage, priceElementId) {
  const table = priceTable[productName];
  const el = document.getElementById(priceElementId);
  if (!table || !el) return;
  const price = table[storage];
  if (price !== undefined) {
    el.innerText = "Price: R" + price.toLocaleString();
  }
}

// -------------------------------
// TOGGLE CART DROPDOWN
// -------------------------------
function toggleCart() {
  const dropdown = document.getElementById("cart-dropdown");
  if (dropdown) {
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    renderCart();
  }
}

// -------------------------------
// TOGGLE ACCOUNT DROPDOWN
// -------------------------------
function toggleAccountMenu() {
  const dropdown = document.getElementById("account-dropdown");
  if (dropdown) {
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
  }
}

// -------------------------------
// CLOSE DROPDOWNS ON OUTSIDE CLICK
// -------------------------------
document.addEventListener("click", function (event) {
  const cartIcon = document.querySelector(".cart-icon");
  const accountIcon = document.querySelector(".account-icon");
  const cartDropdown = document.getElementById("cart-dropdown");
  const accountDropdown = document.getElementById("account-dropdown");

  if (cartDropdown && cartIcon && !cartIcon.contains(event.target)) cartDropdown.style.display = "none";
  if (accountDropdown && accountIcon && !accountIcon.contains(event.target)) accountDropdown.style.display = "none";
});

// -------------------------------
// UPDATE CART COUNTER
// -------------------------------
function updateCartCount() {
  const countEl = document.getElementById("cart-count");
  if (!countEl) return;
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  countEl.textContent = totalQty;
}

// -------------------------------
// RENDER CART DROPDOWN
// -------------------------------
function renderCart() {
  const container = document.getElementById("cart-items");
  const subtotalEl = document.getElementById("subtotal");
  const deliveryTextEl = document.getElementById("delivery-text");
  const totalEl = document.getElementById("total");
  if (!container || !subtotalEl || !deliveryTextEl || !totalEl) return;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty</p>";
    subtotal = 0;
    subtotalEl.innerText = "R0";
    deliveryTextEl.innerText = "Delivery: R0";
    totalEl.innerText = "R0";
    showDeliveryOptions(false);
    return;
  }

  let html = "<ul style='list-style:none; padding:0; margin:0;'>";
  subtotal = 0;
  cart.forEach((item, index) => {
    subtotal += item.price * item.qty;
    html += `<li>
      ${escapeHtml(item.name)} ${item.storage ? "(" + Number(item.storage) + "GB)" : ""} ${item.color && item.color !== "Default" ? escapeHtml(item.color) : ""} 
      x${item.qty} - R${(item.price * item.qty).toLocaleString()}
      <button onclick="removeItem(${index})" style="background:red;color:#fff;border:none;padding:2px 6px;border-radius:4px;cursor:pointer;">x</button>
    </li>`;
  });
  html += "</ul>";

  container.innerHTML = html;
  subtotalEl.innerText = "R" + subtotal.toLocaleString();
  updateTotal();
}

// -------------------------------
// REMOVE ITEM
// -------------------------------
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  renderCart();
}

// -------------------------------
// SHOW/HIDE DELIVERY OPTIONS
// -------------------------------
function showDeliveryOptions(show) {
  const options = document.getElementById("delivery-options");
  if (!options) return;
  options.style.display = show ? "block" : "none";
  if (!show) {
    const checked = document.querySelector("input[name='delivery']:checked");
    if (checked) checked.checked = false;
  }
}

// -------------------------------
// UPDATE TOTAL WITH DELIVERY
// -------------------------------
function updateTotal() {
  const deliveryTextEl = document.getElementById("delivery-text");
  const totalEl = document.getElementById("total");
  if (!deliveryTextEl || !totalEl) return;

  let deliveryCost = 0;

  if (subtotal >= 20000) {
    showDeliveryOptions(false);
    deliveryTextEl.innerText = "Delivery: FREE";
  } else {
    showDeliveryOptions(true);
    const delivery = document.querySelector("input[name='delivery']:checked");
    deliveryCost = delivery ? parseInt(delivery.value) : 0;
    deliveryTextEl.innerText = "Delivery: R" + (isNaN(deliveryCost) ? 0 : deliveryCost);
  }

  totalEl.innerText = "R" + (subtotal + (isNaN(deliveryCost) ? 0 : deliveryCost)).toLocaleString();
}

// -------------------------------
// DOMContentLoaded
// -------------------------------
document.addEventListener("DOMContentLoaded", () => {
  // Add to cart (limit to product grid to avoid catching non-product buttons)
  const buttons = document.querySelectorAll(".products .product-card button");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const productCard = btn.closest(".product-card");
      if (!productCard) return;

      const name = productCard.querySelector("h2")?.innerText || "";
      const storage = productCard.querySelector("select")?.value || "128";

      // Color support (optional; falls back to Default)
      let color = "Default";
      const selectedColor = productCard.querySelector(".colors input[type='radio']:checked");
      if (selectedColor) {
        color = selectedColor.value || selectedColor.nextElementSibling?.innerText || "Default";
      }

      // Resolve price: prefer priceTable, else parse visible <p>
      let price = 0;
      if (priceTable[name] && priceTable[name][storage] !== undefined) {
        price = priceTable[name][storage];
      } else {
        const priceText = productCard.querySelector("p")?.innerText || "";
        price = parseInt(priceText.replace(/[^0-9]/g, "")) || 0;
      }

      if (!name || !price) return; // guard bad markup

      const existing = cart.find(item => item.name === name && item.storage === storage && item.color === color);
      if (existing) existing.qty += 1;
      else cart.push({ name, price, storage, color, qty: 1 });

      saveCart();
      updateCartCount();
      renderCart();

      // Button feedback
      const originalText = btn.innerText;
      btn.innerText = "Added!";
      btn.disabled = true;
      setTimeout(() => {
        btn.innerText = originalText;
        btn.disabled = false;
      }, 1500);
    });
  });

  // Delivery option changes
  const deliveryOptions = document.querySelectorAll("input[name='delivery']");
  deliveryOptions.forEach(option => option.addEventListener("change", updateTotal));

  // Initial hydrate
  renderCart();
  updateCartCount();
});

// -------------------------------
// DEMO ORDER (no payment details are collected)
// -------------------------------
function placeOrder(event) {
  event.preventDefault();
  if (cart.length === 0) {
    alert("Your cart is empty. Please add a product first.");
    return;
  }
  const needsDelivery = subtotal < 20000;
  if (needsDelivery && !document.querySelector("input[name='delivery']:checked")) {
    alert("Please choose a delivery option.");
    return;
  }
  alert("Thank you! This is a demo store, so no payment was taken and no order was placed.");
  event.target.reset();
  cart = [];
  saveCart();
  if (typeof updateCartCount === "function") updateCartCount();
  renderCart();
}
