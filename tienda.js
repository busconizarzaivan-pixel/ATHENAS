// Funciones de utilidad y lógica compartida para ATHENAS

export const fmt = (precio) => {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(precio);
};

export const esc = (str) => {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

export const imgTag = (url, alt, className = "") => {
  if (url && url.trim() !== "") {
    return `<img src="${esc(url)}" alt="${esc(alt)}" class="${className}">`;
  }
  return `
    <div class="placeholder-box" style="width:100%; height:100%; background:var(--bg-secondary); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:16px; text-align:center; color:var(--text-muted); font-size:0.8rem; border:1px dashed var(--border-color);">
      <strong>[Foto de ${esc(alt)}]</strong>
      <span>Agregá la imagen en Firebase</span>
    </div>`;
};

export const etiquetaCategoria = (cat) => {
  const map = {
    "femenino": "Fragancia Femenina",
    "masculino": "Fragancia Masculina",
    "unisex": "Fragancia Unisex",
    "home": "Home & Textiles"
  };
  const key = String(cat || "").trim().toLowerCase();
  return map[key] || esc(cat);
};

export const stockDe = (p) => (p.stock == null ? 10 : Number(p.stock));

export const textoStock = (p) => {
  const stock = stockDe(p);
  if (stock <= 0) return "Sin stock disponible";
  if (stock <= 3) return `¡Últimas ${stock} unidades!`;
  return "En stock";
};

// Manejo del Carrito en LocalStorage
const CARR_KEY = "athenas_carrito";

export const getCarrito = () => {
  try {
    return JSON.parse(localStorage.getItem(CARR_KEY)) || [];
  } catch (e) {
    return [];
  }
};

export const guardarCarrito = (carrito) => {
  localStorage.setItem(CARR_KEY, JSON.stringify(carrito));
  actualizarContadorGlobal();
};

export const totalPrecio = (carrito) => {
  return carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
};

export const agregarAlCarrito = (producto, cantidad = 1) => {
  const carrito = getCarrito();
  const index = carrito.findIndex(i => i.id === producto.id);
  const stockDisponible = stockDe(producto);

  let cantidadActualEnCarrito = index > -1 ? carrito[index].cantidad : 0;
  if (cantidadActualEnCarrito + cantidad > stockDisponible) {
    return { ok: false, disponible: stockDisponible - cantidadActualEnCarrito };
  }

  if (index > -1) {
    carrito[index].cantidad += cantidad;
  } else {
    carrito.push({ ...producto, cantidad });
  }

  guardarCarrito(carrito);
  return { ok: true };
};

// Toast de aviso
export function avisar(texto) {
  let toast = document.getElementById("toast-aviso");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast-aviso";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = texto;
  toast.classList.add("is-visible");
  setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3000);
}

// Contador en navbar
export function actualizarContadorGlobal() {
  const carrito = getCarrito();
  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const contadorEl = document.getElementById("contadorcarrito");
  if (!contadorEl) return;

  if (totalItems > 0) {
    contadorEl.textContent = totalItems;
    contadorEl.removeAttribute("hidden");
  } else {
    contadorEl.setAttribute("hidden", "true");
  }
}

// Renderizado de Tarjeta de Producto
export const tarjetaProducto = (p) => {
  const stock = stockDe(p);
  const sinStock = stock <= 0;
  const catEtiqueta = etiquetaCategoria(p.categoria);

  return `
    <article class="product">
      <div class="product__media">
        ${catEtiqueta ? `<span class="product__tag">${esc(catEtiqueta)}</span>` : ""}
        <a href="detalle.html?id=${esc(p.id)}">${imgTag(p.imagen, p.nombre)}</a>
      </div>
      <div class="product__body">
        <h3 class="product__name"><a href="detalle.html?id=${esc(p.id)}">${esc(p.nombre)}</a></h3>
        <p class="product__desc">${esc(p.notas || p.descripcion || "")}</p>
        <p class="product__price">
          ${fmt(p.precio)}
          <small class="${sinStock ? "is-out" : ""}">${textoStock(p)}</small>
        </p>
        <div class="product__actions">
          <a class="btn btn--ghost" href="detalle.html?id=${esc(p.id)}">Ver detalle</a>
          <button class="btn btn--primary" data-add="${esc(p.id)}" ${sinStock ? "disabled" : ""}>
            ${sinStock ? "Sin stock" : "Agregar"}
          </button>
        </div>
      </div>
    </article>
  `;
};

// Actualizar contador al cargar cualquier página
document.addEventListener("DOMContentLoaded", () => {
  actualizarContadorGlobal();
});
