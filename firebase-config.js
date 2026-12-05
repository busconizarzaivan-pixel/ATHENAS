import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

// Configuración web de Firebase para ATHENAS Perfumes
const firebaseConfig = {
  apiKey: "AIzaSyAcf-RtlgKzos__5zeaLV4Y2qryfEH-rDE",
  authDomain: "athenas-4d9e8.firebaseapp.com",
  projectId: "athenas-4d9e8",
  storageBucket: "athenas-4d9e8.firebasestorage.app",
  messagingSenderId: "771928790603",
  appId: "1:771928790603:web:fc2dee05dbf324c8c01fce",
  measurementId: "G-78F626NDDZ"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar la base de datos para que los demás scripts puedan usarla
export const db = getFirestore(app);
