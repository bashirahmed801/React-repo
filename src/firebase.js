// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
  apiKey: "AIzaSyDN1ARIFWrozli7--fgvk1Yamb3lgdKGHY",
  authDomain: "dashboard-project-13.firebaseapp.com",
  projectId: "dashboard-project-13",
  storageBucket: "dashboard-project-13.firebasestorage.app",
  messagingSenderId: "423199314120",
  appId: "1:423199314120:web:e14e51eb311800d85e95fd",
  measurementId: "G-BFTMLFCH8H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export {auth,db};