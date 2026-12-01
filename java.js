import { db } from "./firebase-config.js";
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp
} from "https://gstatic.com";

let products = [];
let cart = JSON.parse(localStorage.getItem("athenas_cart")) || [];
let history = JSON.parse(localStorage.getItem("athenas_history")) || [];

const productsGrid = document.getElementById("productsGrid");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const detailModal = document.getElementById("detailModal");
const successModal = document.getElementById("successModal");
const toast = document.getElementById("toast");

function formatPrice(price) {
  const num = Number(price);
  if (isNaN(num)) return "$ 0";
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(num);
}

function saveCart() {
  localStorage.setItem("athenas_cart", JSON.stringify(cart));
}

function saveHistory() {
  localStorage.setItem("athenas_history", JSON.stringify(history));
}

async function loadProducts() {
  const loading = document.getElementById("loading");
  if (loading) {
    loading.textContent = "Cargando perfumes...";
    loading.style.display = "block";
  }

  try {
    const snapshot = await getDocs(collection(db, "perfumes"));
    products = snapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id
    }));
  } catch (error) {
    console.error("Error cargando productos desde Firebase:", error);
    if (loading) {
      loading.textContent = "No se pudieron cargar los perfumes. Revisá la conexión o las reglas de Firebase.";
    }
    return;
  }

  if (products.length === 0) {
    if (loading) loading.textContent = "Todavía no hay perfumes disponibles.";
    return;
  }

  if (loading) loading.style.display = "none";
  renderProducts();
}

function renderProducts() {
  if (!productsGrid) return;
  productsGrid.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const imageHTML = product.image
      ? `<img src="${product.image}" alt="${product.name || "Perfume"}">`
      : `<div class="product-placeholder">✧</div>`;

    card.innerHTML = `
      <div class="product-image">${imageHTML}</div>
      <div class="product-info">
        <span class="product-category">${product.category || "Fragancia"}</span>
        <h3>${product.name || "Sin nombre"}</h3>
        <p class="product-price">${formatPrice(product.price)}</p>
        <div class="product-actions">
          <button class="detail-button">Ver detalle</button>
          <button class="add-button">Agregar</button>
        </div>
      </div>
    `;

    card.querySelector(".detail-button").addEventListener("click", () => {
      showDetail(product.id);
    });

    card.querySelector(".add-button").addEventListener("click", () => {
      addToCart(product.id);
    });

    productsGrid.appendChild(card);
  });
}

function showDetail(id) {
  const product = products.find(item => String(item.id) === String(id));
  if (!product || !detailModal) return;

  const imageHTML = product.image
    ? `<img src="${product.image}" alt="${product.name}">`
    : `<div class="product-placeholder">✧</div>`;

  document.getElementById("detailContent").innerHTML = `
    <p class="eyebrow">${product.category || "FRAGANCIA"}</p>
    <h2>${product.name}</h2>
    <div class="detail-image">${imageHTML}</div>
    <p class="detail-description">${product.description || "Descubrí esta fragancia de ATHENAS."}</p>
    <h3>${formatPrice(product.price)}</h3>
    <br>
    <button class="primary-button" id="detailAddButton">Agregar al carrito</button>
  `;

  detailModal.classList.add("active");

  document.getElementById("detailAddButton").addEventListener("click", () => {
    addToCart(product.id);
    detailModal.classList.remove("active");
  });
}

function addToCart(id) {
  const product = products.find(item => String(item.id) === String(id));
  if (!product) return;

  const existing = cart.find(item => String(item.id) === String(id));
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price) || 0,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  showToast("¡Perfume agregado al carrito!");
}

function changeQuantity(id, amount) {
  const item = cart.find(product => String(product.id) === String(id));
  if (!item) return;

  item.quantity += amount;
  if (item.quantity <= 0) {
    cart = cart.filter(product => String(product.id) !== String(id));
  }

  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => String(item.id) !== String(id));
  saveCart();
  renderCart();
  showToast("Producto eliminado.");
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartCount) cartCount.textContent = totalItems;
  if (cartTotal) cartTotal.textContent = formatPrice(total);

  if (!cartItems) return;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Tu carrito está vacío.</p>";
    return;
  }

  cartItems.innerHTML = "";
  cart.forEach(item => {
    const element = document.createElement("div");
    element.className = "cart-item";

    element.innerHTML = `
      <div>
        <h4>${item.name}</h4>
        <p>${formatPrice(item.price)} c/u</p>
        <div class="quantity-controls">
          <button class="minus">−</button>
          <span>${item.quantity}</span>
          <button class="plus">+</button>
        </div>
      </div>
      <div>
        <strong>${formatPrice(item.price * item.quantity)}</strong>
        <br><br>
        <button class="remove-button">Eliminar</button>
      </div>
    `;

    element.querySelector(".minus").addEventListener("click", () => changeQuantity(item.id, -1));
    element.querySelector(".plus").addEventListener("click", () => changeQuantity(item.id, 1));
    element.querySelector(".remove-button").addEventListener("click", () => removeFromCart(item.id));

    cartItems.appendChild(element);
  });
}

function renderHistory() {
  const container = document.getElementById("purchaseHistory");
  if (!container) return;

  if (history.length === 0) {
    container.textContent = "Todavía no realizaste compras.";
    return;
  }

  container.innerHTML = "";
  history.forEach(order => {
    const element = document.createElement("div");
    element.className = "history-item";
    element.innerHTML = `
      <div>
        <strong>Pedido #${order.id}</strong>
        <p>${order.date}</p>
        <p>${order.items}</p>
      </div>
      <strong>${formatPrice(order.total)}</strong>
    `;
    container.appendChild(element);
  });
}

async function finishPurchase() {
  if (cart.length === 0) {
    showToast("Tu carrito está vacío.");
    return;
  }

  const checkoutBtn = document.getElementById("checkoutButton");
  if (checkoutBtn) checkoutBtn.disabled = true;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = {
    id: Date.now(),
    date: new Date().toLocaleString("es-AR"),
    items: cart.map(item => `${item.name} x${item.quantity}`).join(", "),
    total,
    products: cart.map(item => ({ ...item }))
  };

  history.unshift(order);
  saveHistory();
  renderHistory();

  try {
    await addDoc(collection(db, "compras"), {
      ...order,
      createdAt: serverTimestamp()
    });
  } catch (error) {
    console.error("No se pudo guardar la compra en Firebase:", error);
    showToast("Compra guardada en este dispositivo.");
  } finally {
    if (checkoutBtn) checkoutBtn.disabled = false;
  }

  cart = [];
  saveCart();
  renderCart();
  closeCart();
  if (successModal) successModal.classList.add("active");
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function openCart() {
  if (cartDrawer) cartDrawer.classList.add("active");
  if (overlay) overlay.classList.add("active");
}

function closeCart() {
  if (cartDrawer) cartDrawer.classList.remove("active");
  if (overlay) overlay.classList.remove("active");
}

// EVENTOS (con validación para evitar errores si falta algún botón en el HTML)
document.getElementById("openCart")?.addEventListener("click", openCart);
document.getElementById("closeCart")?.addEventListener("click", closeCart);
document.getElementById("checkoutButton")?.addEventListener("click", finishPurchase);
document.getElementById("closeDetail")?.addEventListener("click", () => {
  detailModal?.classList.remove("active");
});
document.getElementById("closeSuccess")?.addEventListener("click", () => {
  successModal?.classList.remove("active");
});
overlay?.addEventListener("click", closeCart);

// INICIAR PÁGINA
renderCart();
renderHistory();
loadProducts();

