// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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
