// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: "AIzaSyDngCEBeL6dvpQ22ARApdb0OsAT9OZy-Pg",
    authDomain: "typing-app-4f42b.firebaseapp.com",
    projectId: "typing-app-4f42b",
    storageBucket: "typing-app-4f42b.firebasestorage.app",
    messagingSenderId: "643258247480",
    appId: "1:643258247480:web:e4275a14f6b2a3d2be79cd",
    measurementId: "G-TY5130G15W"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore()
