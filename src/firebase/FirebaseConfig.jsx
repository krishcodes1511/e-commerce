import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";



const firebaseConfig = {
  apiKey: "AIzaSyDZrDD5y2cnW9HBthCcfFjzrTcV6BPeVp0",
  authDomain: "myecommerce-c9cff.firebaseapp.com",
  projectId: "myecommerce-c9cff",
  storageBucket: "myecommerce-c9cff.firebasestorage.app",
  messagingSenderId: "341708622523",
  appId: "1:341708622523:web:11cdba23dbf140b775b79e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const fireDB = getFirestore(app);
const auth = getAuth(app);

export {fireDB, auth}
