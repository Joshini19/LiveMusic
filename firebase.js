// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyABJBDMqQC9FIq59Z_urG1A3QxUv_hdADU",
  authDomain: "livemusic-a3db4.firebaseapp.com",
  projectId: "livemusic-a3db4",
  storageBucket: "livemusic-a3db4.firebasestorage.app",
  messagingSenderId: "48428994977",
  appId: "1:48428994977:web:9b831da95c967a8ec27be0",
  measurementId: "G-6VT8MH997Q"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export let __AUTH = getAuth(firebaseApp);
export let __DB = getFirestore(firebaseApp);

