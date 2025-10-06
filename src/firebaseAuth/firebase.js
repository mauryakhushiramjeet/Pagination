// Import the functions you need from the SDKs you need
import { initializeApp} from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyCQ2wkuRe672Tmi3NSz0rTG-eB23rhKpkE",
  authDomain: "form-auth-8a3f2.firebaseapp.com",
  projectId: "form-auth-8a3f2",
  storageBucket: "form-auth-8a3f2.firebasestorage.app",
  messagingSenderId: "75095242306",
  appId: "1:75095242306:web:98cbdec77b048ecf2edfdb",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };
export default app;
