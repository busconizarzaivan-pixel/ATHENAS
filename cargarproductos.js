import { db } from "./firebase-config.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";
import { tarjetaProducto, agregarAlCarrito, avisar, etiquetaCategoria, esc } from "./tienda.js";

const grillaProductos = document.getElementById("boxproductos");
const barraFiltros = document.getElementById("filters");
const limiteMaximo = Number(grillaProductos?.dataset.limite) || Infinity;

let listadoProductos = [];
let categoriaActiva = "todos";

const obtenerCategoria = (prod) => String(prod.categoria ?? "").trim().toLowerCase();

function renderizarCatalogo() {
  if (!grillaProductos) return;

  let filtrados = categoriaActiva === "todos" 
    ? listadoProductos 
    : listadoProductos.filter((p) => obtenerCategoria(p) === categoriaActiva);
  
  filtrados = filtrados.slice(0, limiteMaximo);

  grillaProductos.innerHTML = filtrados.length
    ? filtrados.map(tarjetaProducto).join("")
    : `<p class="empty">No hay fragancias para mostrar en esta sección.</p>`;
}

function renderizarFiltros() {
  if (!barraFiltros) return;

  const categoriasDisponibles = [...new Set(listadoProductos.map(obtenerCategoria).filter(Boolean))];
  
  if (categoriasDisponibles.length < 2) {
    barraFiltros.hidden = true;
    return;
  }

  barraFiltros.innerHTML =
    `<button class="filter-chip is-active" data-cat="todos">Todos</button>` +
    categoriasDisponibles
      .map((cat) => `<button class="filter-chip" data-cat="${esc(cat)}">${esc(etiquetaCategoria(cat))}</button>`)
      .join("");
  
  barraFiltros.hidden = false;
}

async function cargarDatos() {
  if (!grillaProductos) return;
  grillaProductos.innerHTML = `<p class="empty">Cargando productos de tu base de datos...</p>`;
  
  try {
    const snapshot = await getDocs(collection(db, "productos"));
    listadoProductos = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
    
    renderizarFiltros();
    renderizarCatalogo();
  } catch (error) {
    console.error("Error al conectar con Firebase:", error);
    listadoProductos = [];
    renderizarFiltros();
    grillaProductos.innerHTML = `<p class="empty">No se pudieron cargar los productos desde la base de datos.</p>`;
  }
}

if (barraFiltros) {
  barraFiltros.addEventListener("click", (evento) => {
    const botonChip = evento.target.closest(".filter-chip");
    if (!botonChip) return;
    
    barraFiltros.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.remove("is-active"));
    botonChip.classList.add("is-active");
    
    categoriaActiva = botonChip.dataset.cat;
    renderizarCatalogo();
  });
}

if (grillaProductos) {
  grillaProductos.addEventListener("click", (evento) => {
    const botonAgregar = evento.target.closest("[data-add]");
    if (!botonAgregar) return;

    const productoEncontrado = listadoProductos.find((p) => p.id === botonAgregar.dataset.add);
    if (!productoEncontrado) return;

    const resultadoCompra = agregarAlCarrito(productoEncontrado, 1);
    
    if (resultadoCompra.ok) {
      avisar(`${productoEncontrado.nombre} agregado al carrito 🛍️`);
    } else {
      avisar("Ya tenés todo el stock disponible en tu carrito");
    }
  });
}

cargarDatos();
