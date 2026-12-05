import { db } from "./firebase-config.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";
import { fmt, esc, imgTag, etiquetaCategoria, stockDe, textoStock, agregarAlCarrito, avisar } from "./tienda.js";

const contenedorDetalle = document.getElementById("detalle");
const idProducto = new URLSearchParams(window.location.search).get("id");

function mostrarMensaje(mensaje) {
  if (!contenedorDetalle) return;
  contenedorDetalle.innerHTML = `
    <div class="empty">
      <p>${esc(mensaje)}</p>
      <a class="btn btn--primary" href="productos.html">Volver a fragancias</a>
    </div>`;
}

function mostrarProducto(p) {
  if (!contenedorDetalle) return;
  const stockDisponible = stockDe(p);
  const estaAgotado = stockDisponible <= 0;
  const nombreCategoria = etiquetaCategoria(p.categoria);
  
  document.title = `${p.nombre} | ATHENAS Perfumería`;

  contenedorDetalle.innerHTML = `
    <div class="detail__media">${imgTag(p.imagen, p.nombre)}</div>
    <div class="detail__info">
      ${nombreCategoria ? `<span class="product__tag">${esc(nombreCategoria)}</span>` : ""}
      <h2 class="detail__name">${esc(p.nombre)}</h2>
      <p class="detail__desc">${esc(p.descripcion || p.notas || "Fragancia exclusiva de alta perdurabilidad.")}</p>
      <p class="detail__price">${fmt(p.precio)}</p>
      <p class="detail__stock ${estaAgotado ? "is-out" : ""}">${textoStock(p)}</p>
      
      ${estaAgotado ? "" : `
      <div class="qty" aria-label="Cantidad">
        <button type="button" class="qty__btn" id="btnrestar" aria-label="Quitar uno">−</button>
        <span class="qty__num" id="contador">1</span>
        <button type="button" class="qty__btn" id="btnsumar" aria-label="Agregar uno">+</button>
      </div>`}

      <div class="detail__actions">
        <button class="btn btn--primary" id="btnagregar" ${estaAgotado ? "disabled" : ""}>
          ${estaAgotado ? "Sin stock" : "Agregar al carrito"}
        </button>
        <a class="btn btn--ghost" href="carrito.html">Ver carrito</a>
      </div>
    </div>`;

  if (estaAgotado) return;

  let cantidadSeleccionada = 1;
  const contadorSpan = document.getElementById("contador");

  document.getElementById("btnrestar")?.addEventListener("click", () => {
    if (cantidadSeleccionada > 1) {
      cantidadSeleccionada--;
      if (contadorSpan) contadorSpan.textContent = cantidadSeleccionada;
    }
  });

  document.getElementById("btnsumar")?.addEventListener("click", () => {
    if (cantidadSeleccionada < stockDisponible) {
      cantidadSeleccionada++;
      if (contadorSpan) contadorSpan.textContent = cantidadSeleccionada;
    } else {
      avisar("Llegaste al stock máximo disponible");
    }
  });

  document.getElementById("btnagregar")?.addEventListener("click", () => {
    const resultado = agregarAlCarrito(p, cantidadSeleccionada);
    
    if (resultado.ok) {
      avisar(`${cantidadSeleccionada} × ${p.nombre} agregado al carrito 🛍️`);
      cantidadSeleccionada = 1;
      if (contadorSpan) contadorSpan.textContent = cantidadSeleccionada;
    } else if (resultado.disponible > 0) {
      avisar(`Solo podés sumar ${resultado.disponible} más (stock disponible)`);
    } else {
      avisar("Ya tenés todo el stock disponible en tu carrito");
    }
  });
}

async function cargarDetalle() {
  if (!idProducto) return mostrarMensaje("No elegiste ninguna fragancia.");

  try {
    const docRef = doc(db, "productos", idProducto);
    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {
      return mostrarMensaje("Esa fragancia no existe o ya no está disponible.");
    }

    mostrarProducto({ ...snapshot.data(), id: snapshot.id });
  } catch (error) {
    console.error("Error al cargar el producto:", error);
    // Respaldo de prueba por si Firebase no está conectado aún
    const ejemplos = {
      "1": { id: "1", nombre: "Athenas Aura", categoria: "femenino", notas: "Jazmín blanco, vainilla y sándalo.", descripcion: "Una fragancia cautivadora y luminosa.", precio: 28500, stock: 10, imagen: "" },
      "2": { id: "2", nombre: "Athenas Oud Imperial", categoria: "masculino", notas: "Madera de oud, cuero y ámbar.", descripcion: "Intenso, sofisticado y de gran carácter.", precio: 32000, stock: 5, imagen: "" },
      "3": { id: "3", nombre: "Athenas Santal Pure", categoria: "unisex", notas: "Sándalo australiano, iris y almizcle.", descripcion: "Elegancia sutil y envolvente para todo momento.", precio: 30000, stock: 8, imagen: "" },
      "4": { id: "4", nombre: "Athenas Home Vanilla", categoria: "home", notas: "Flores blancas y vainilla textil.", descripcion: "Aroma textil y ambiental de alta perdurabilidad.", precio: 14500, stock: 12, imagen: "" }
    };
    if (ejemplos[idProducto]) {
      mostrarProducto(ejemplos[idProducto]);
    } else {
      mostrarMensaje("No pudimos cargar la fragancia. Probá conectando Firebase.");
    }
  }
}

cargarDetalle();
