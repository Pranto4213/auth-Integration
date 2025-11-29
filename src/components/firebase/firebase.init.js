// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDNmBdIOVL5oqUbCgfbBt-H6y69nRwUMgo",
  authDomain: "auth-integretion-c7548.firebaseapp.com",
  projectId: "auth-integretion-c7548",
  storageBucket: "auth-integretion-c7548.firebasestorage.app",
  messagingSenderId: "174858110764",
  appId: "1:174858110764:web:f9adcd1d30edbeebbace89"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);