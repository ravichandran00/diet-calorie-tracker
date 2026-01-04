
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-1qCVRWdVmq-t9EGHqrzNrjN4wYBZcFI",
  authDomain: "diet-d00a6.firebaseapp.com",
  projectId: "diet-d00a6",
  storageBucket: "diet-d00a6.firebasestorage.app",
  messagingSenderId: "184953107906",
  appId: "1:184953107906:web:25d74e7044392597e9525b",
  measurementId: "G-DG5MN3SPNW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// 🔹 Initialize Firestore
const db = getFirestore(app);

// 🔹 EXPORT db (THIS IS IMPORTANT)
export { db };