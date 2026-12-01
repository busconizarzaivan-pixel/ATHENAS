// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCbCZ4J2utbznUSOHaKbuxxxMA4HiwnlXM",
  authDomain: "athenas-a89bb.firebaseapp.com",
  projectId: "athenas-a89bb",
  storageBucket: "athenas-a89bb.firebasestorage.app",
  messagingSenderId: "578298804374",
  appId: "1:578298804374:web:4239409cf75d5f3d2aeab7",
  measurementId: "G-DLMJXMT2RK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
