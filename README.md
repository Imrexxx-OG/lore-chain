// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDOo-WRS6iVLWFyynUBT-DA8Z0dWnwBDL4",
  authDomain: "lorechain-1e707.firebaseapp.com",
  projectId: "lorechain-1e707",
  storageBucket: "lorechain-1e707.firebasestorage.app",
  messagingSenderId: "970404727011",
  appId: "1:970404727011:web:2214efa47cd9f45a7f5dd6",
  measurementId: "G-H5BS35VQXM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);