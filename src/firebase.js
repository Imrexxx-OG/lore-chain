import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDOo-WRS6iVLWFyynUBT-DA8Z0dWnwBDL4",
  authDomain: "lorechain-1e707.firebaseapp.com",
  projectId: "lorechain-1e707",
  storageBucket: "lorechain-1e707.firebasestorage.app",
  messagingSenderId: "970404727011",
  appId: "1:970404727011:web:2214efa47cd9f45a7f5dd6",
  measurementId: "G-H5BS35VQXM"

};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);