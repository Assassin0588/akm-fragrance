// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyC5QN5YMXMT2sMPbqbESnD5ClNmR8wwCKU",
    authDomain: "akm-fragrance.firebaseapp.com",
    projectId: "akm-fragrance",
    storageBucket: "akm-fragrance.firebasestorage.app",
    messagingSenderId: "309187908783",
    appId: "1:309187908783:web:166c8acb5d7b81b7fab05a",
    measurementId: "G-08WE2P3KMN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const firestore = getFirestore(app);
export { analytics, firestore, auth }