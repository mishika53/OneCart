import {getAuth, GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "loginonecart-871ab.firebaseapp.com",
  projectId: "loginonecart-871ab",
  storageBucket: "loginonecart-871ab.firebasestorage.app",
  messagingSenderId: "548381379611",
  appId: "1:548381379611:web:4f7247583193c80c937cbe"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const provider= new GoogleAuthProvider()

export{auth,provider}