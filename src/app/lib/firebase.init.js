import { initializeApp } from "firebase/app";
// IMPORTANT: You must import GoogleAuthProvider if you use it later
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC6DD0YUT9NGEpaFLwtznz8CtDMU9ptJio",
  authDomain: "next-blog-198ee.firebaseapp.com",
  projectId: "next-blog-198ee",
  storageBucket: "next-blog-198ee.appspot.com",
  messagingSenderId: "105652348056",
  appId: "1:105652348056:web:3e8c9ff623ace0db649ced",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth instance: getAuth(app) returns the Auth object directly.
// Do not use destructuring { auth }
export const auth = getAuth(app);

// Google provider instance: Must be instantiated separately
export const googleProvider = new GoogleAuthProvider();
