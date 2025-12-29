import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCjv96zHb_k5fs6nJvZuooB44-jjizU074",
  authDomain: "login-b93a0.firebaseapp.com",
  databaseURL: "https://login-b93a0-default-rtdb.firebaseio.com",
  projectId: "login-b93a0",
  storageBucket: "login-b93a0.firebasestorage.app",
  messagingSenderId: "241692370369",
  appId: "1:241692370369:web:3d530b0c16146b700c7b40",
  measurementId: "G-RL6YY47ZZ5",
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };
