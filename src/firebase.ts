// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDCneuFbia2tZS8awyigvELbML2wFG8JyA",
  authDomain: "atlas-system-fff88.firebaseapp.com",
  projectId: "atlas-system-fff88",
  storageBucket: "atlas-system-fff88.firebasestorage.app",
  messagingSenderId: "853202982244",
  appId: "1:853202982244:web:d7ea62c7171eb227049671",
  measurementId: "G-1BRX0YRGTC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export default app;
