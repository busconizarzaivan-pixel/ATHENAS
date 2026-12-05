🌿 ATHENAS · Perfumería de Autor & Fragancias Finas

Tienda Web 100% Online
Una experiencia sensorial digital diseñada con elegancia, minimalismo y conexión directa a base de datos en tiempo real.

✨ Sobre el Proyecto
ATHENAS es un emprendimiento de perfumería de autor enfocado en la comercialización 100% online y a través de redes sociales. Este repositorio contiene el desarrollo completo de su plataforma de e-commerce multipágina, caracterizada por una identidad visual sobria y sofisticada basada en tonos blanco puro, blanco cálido, arena, marrón clarito y acentos en negro profundo.
El proyecto prescinde de locales físicos o showrooms, optimizando la experiencia del usuario hacia una navegación ágil, un sistema de carrito interactivo y una comunicación directa y digital.

🎨 Identidad Visual & Paleta de Colores
La interfaz web fue diseñada siguiendo un riguroso sistema de diseño minimalista:
Blanco Puro (#FFFFFF): Espacios de aire y legibilidad.
Blanco Cálido (#FAF7F2): Fondos de tarjetas y contenedores de productos.
Arena & Marron Clarito (#E8DDD2 / #C8AD93): Acentos, bordes sutiles y elementos de interacción.
Negro Profundo (#141414): Tipografías principales y títulos con jerarquía editorial (Cormorant Garamond).

📂 Estructura del Sitio Multipágina
index.html — Página de Inicio: Presentación de la marca, categorías olfativas destacadas y llamados a la acción principales.
productos.html — Catálogo Completo: Visualización dinámica de fragancias sincronizadas en tiempo real con la base de datos.
detalle.html — Ficha de Producto: Vista detallada de notas olfativas (salida, corazón y fondo), precio y disponibilidad de stock.
carrito.html — Bolsa de Compras: Gestión de unidades seleccionadas, subtotal, total y pasarela hacia la confirmación.
contacto.html — Canales Digitales: Enfoque exclusivo en redes sociales (Instagram, TikTok, Facebook) y asistencia directa por WhatsApp.

⚙️ Tecnologías y Arquitectura
Frontend: HTML5 semántico, CSS3 moderno y JavaScript (ES6+ Modules) para la manipulación asincrónica del DOM.
Base de Datos: Firebase Firestore para la carga, lectura y sincronización en tiempo real del catálogo de perfumes.
Despliegue: Alojado y optimizado en Vercel con integración continua.

🚀 Conexión con Firebase Firestore
El proyecto se conecta a la base de datos mediante módulos oficiales de Google (CDN del navegador) configurados en firebase-config.js:
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "athenas-4d9e8.firebaseapp.com",
  projectId: "athenas-4d9e8",
  storageBucket: "athenas-4d9e8.firebasestorage.app",
  messagingSenderId: "771928790603",
  appId: "1:771928790603:web:fc2dee05dbf324c8c01fce"
};
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);


💡 Autoría y Proyecto Académico
Desarrollado como proyecto integral de tienda web y diseño de experiencia de usuario (UX/UI) para la comercialización digital de fragancias de autor.
