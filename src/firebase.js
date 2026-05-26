import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAGCF-NQW6IPstv4JelHESGsabqIPQfaCE",
  authDomain: "elearning-app-a7576.firebaseapp.com",
  databaseURL: "https://elearning-app-a7576-default-rtdb.firebaseio.com",
  projectId: "elearning-app-a7576",
  storageBucket: "elearning-app-a7576.firebasestorage.app",
  messagingSenderId: "250074463494",
  appId: "1:250074463494:web:873d2353e6a6d17b0a7287"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);