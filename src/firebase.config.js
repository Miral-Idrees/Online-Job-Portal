// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import{ getAuth } from "firebase/auth"
const firebaseConfig = {
  apiKey: "AIzaSyCTBWoetiQBcfKiKkI3-QKSbRbiGEgL7To",
  authDomain: "online-job-portal-a941f.firebaseapp.com",
  projectId: "online-job-portal-a941f",
  storageBucket: "online-job-portal-a941f.firebasestorage.app",
  messagingSenderId: "713778576844",
  appId: "1:713778576844:web:f7f27d8d471f4230437169"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app); 
export default app;