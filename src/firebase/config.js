import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBIRX03CY-AUeplSJS_eXkzSrPyi9IJHWk",
  authDomain: "https://firebaseapp.com",
  projectId: "tienda-react-2026",
  storageBucket: "tienda-react-2026.firebasestorage.app",
  messagingSenderId: "477162955878",
  appId: "1:477162955878:web:c6cd269c0fa74cdcc1f9a7",
  measurementId: "G-YQHYECR14W"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
