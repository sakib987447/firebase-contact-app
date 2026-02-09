// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  // Yahan aapke naye aur sahi Firebase keys hain.
  apiKey: "AIzaSyDOS9BxWBewW8cari7uZYSSV7R4WYOUFgE",
  authDomain: "my-contact-app-8c059.firebaseapp.com",
  projectId: "my-contact-app-8c059",
  storageBucket: "my-contact-app-8c059.firebasestorage.app",
  messagingSenderId: "63389031783",
  appId: "1:63389031783:web:20274a1fdf208636a9e3c2"
};

// Initialize Firebase
// 'app' aur 'db' ko export karna zaroori hai taki doosre files use kar saken.
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
