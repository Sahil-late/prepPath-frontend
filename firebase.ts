// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDrjKX8gw-YJ_oJSLUyZtt_gmvqVlOdPi0",
  authDomain: "preppath-b39bc.firebaseapp.com",
  projectId: "preppath-b39bc",
  storageBucket: "preppath-b39bc.firebasestorage.app",
  messagingSenderId: "991569923910",
  appId: "1:991569923910:web:913e13fc9d93a4542e5f47",
  measurementId: "G-0RVKHTK7DJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default getAuth(app)

