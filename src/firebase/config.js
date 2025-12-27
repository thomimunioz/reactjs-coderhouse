// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCRN8uyaeTplIevjc7CJdlaIIOZctIfcEM",
    authDomain: "vinilos-indigo-b954f.firebaseapp.com",
    projectId: "vinilos-indigo-b954f",
    storageBucket: "vinilos-indigo-b954f.firebasestorage.app",
    messagingSenderId: "408676521820",
    appId: "1:408676521820:web:afbabeb8975f3777b31399"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);