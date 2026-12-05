// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-analytics.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAcf-RtlgKzos__5zeaLV4Y2qryfEH-rDE",
  authDomain: "athenas-4d9e8.firebaseapp.com",
  projectId: "athenas-4d9e8",
  storageBucket: "athenas-4d9e8.firebasestorage.app",
  messagingSenderId: "771928790603",
  appId: "1:771928790603:web:fc2dee05dbf324c8c01fce",
  measurementId: "G-78F626NDDZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Exportar la base de datos Firestore para el catálogo
export const db = getFirestore(app);
