
// NÚMERO DE WHATSAPP DE ATHENAS
// Reemplazar las X por el número comercial.
// Ejemplo: 5491112345678

const WHATSAPP_NUMBER = "+5491133519517";

// LOS 12 PERFUMES

const products = [
    {id:1, name:"Xerjoff Erba Pura", brand:"Xerjoff", img:"imagenes/perfume-01.jpg"},
    {id:2, name:"Aqua Edition", brand:"Perfume Aqua", img:"imagenes/perfume-02.jpg"},
    {id:3, name:"La Bomba", brand:"Eau de Parfum", img:"imagenes/perfume-03.jpg"},
    {id:4, name:"Xerjoff Alexandria II Anniversary", brand:"Xerjoff", img:"imagenes/perfume-04.jpg"},
    {id:5, name:"Vulcan Feu", brand:"French Avenue", img:"imagenes/perfume-05.jpg"},
    {id:6, name:"Dumont", brand:"Dumont", img:"imagenes/perfume-06.jpg"},
    {id:7, name:"Club de Nuit Iconic", brand:"Armaf", img:"imagenes/perfume-07.jpg"},
    {id:8, name:"Yara", brand:"Lattafa", img:"imagenes/perfume-08.jpg"},
    {id:9, name:"Art of Universe", brand:"Art of Universe", img:"imagenes/perfume-09.jpg"},
    {id:10, name:"Le Beau Paradise Garden", brand:"Jean Paul Gaultier", img:"imagenes/perfume-10.jpg"},
    {id:11, name:"Le Male Elixir", brand:"Jean Paul Gaultier", img:"imagenes/perfume-11.jpg"},
    {id:12, name:"Le Male Le Parfum", brand:"Jean Paul Gaultier", img:"imagenes/perfume-12.jpg"}
];

// CARRITO

let cart = JSON.parse(localStorage.getItem("athenas-cart") || "[]");

function renderProducts() {
    document.getElementById("products").innerHTML =
    products.map(p => `
        <article class="product">

            <div class="photo">
                <img src="${p.img}" alt="${p.name}">
            </div>

            <div class="info">
                <h3>${p.name}</h3>
                <p>${p.brand}</p>

                <div class="row">
                    <span class="price">Consultar precio</span>

                    <button class="add" onclick="add(${p.id})">
                        AGREGAR +
                    </button>
                </div>
            </div>

        </article>
    `).join("");
}

function save() {
    localStorage.setItem("athenas-cart", JSON.stringify(cart));
    renderCart();
}

function add(id) {
    let p = cart.find(x => x.id === id);

    if (p) {
        p.qty++;
    } else {
        cart.push({id, qty:1});
    }

    save();
    openCart();
}

function change(id, n) {
    let p = cart.find(x => x.id === id);

    if (!p) return;

    p.qty += n;

    if (p.qty < 1) {
        cart = cart.filter(x => x.id !== id);
    }

    save();
}

function removeItem(id) {
    cart = cart.filter(x => x.id !== id);
    save();
}

function renderCart() {

    document.getElementById("count").textContent =
        cart.reduce((s,x) => s + x.qty, 0);

    let el = document.getElementById("items");

    if (!cart.length) {

        el.innerHTML = `
            <p class="empty">
                Tu carrito está vacío.<br>
                ¡Elegí tu próximo perfume!
            </p>
        `;

    } else {

        el.innerHTML = cart.map(x => {

            let p = products.find(y => y.id === x.id);

            return `
                <div class="item">

                    <img src="${p.img}" alt="">

                    <div>
                        <h4>${p.name}</h4>
                        <small>Precio a consultar</small>

                        <div class="qty">
                            <button onclick="change(${p.id},-1)">−</button>
                            <span>${x.qty}</span>
                            <button onclick="change(${p.id},1)">+</button>
                        </div>
                    </div>

                    <button class="remove"
                        onclick="removeItem(${p.id})">
                        Quitar
                    </button>

                </div>
            `;

        }).join("");
    }

    document.getElementById("total").textContent =
        cart.length ? "A confirmar" : "$0";
}

// ABRIR Y CERRAR CARRITO

function openCart() {
    document.getElementById("drawer").classList.add("open");
    document.getElementById("shade").classList.add("show");
}

function closeCart() {
    document.getElementById("drawer").classList.remove("open");
    document.getElementById("shade").classList.remove("show");
}

// FINALIZAR COMPRA POR WHATSAPP

function checkout() {

    if (!cart.length) {
        alert("Tu carrito está vacío.");
        return;
    }

    if (WHATSAPP_NUMBER.includes("X")) {
        alert("Primero tenés que colocar el WhatsApp de Athenas en el código.");
        return;
    }

    let lines = cart.map(x => {
        let p = products.find(y => y.id === x.id);
        return `• ${p.name} x${x.qty} — precio a confirmar`;
    });

    let msg = `¡Hola Athenas! Quiero consultar por este pedido:

${lines.join("\n")}

¿Me confirman precios y disponibilidad?`;

    window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
        "_blank"
    );
}

// INICIAR PÁGINA

document.getElementById("year").textContent =
    new Date().getFullYear();

renderProducts();
renderCart();