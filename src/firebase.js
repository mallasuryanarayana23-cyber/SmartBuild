import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCbu9SNzPsyimsxk04nX1cA6fC8tVxogL4",
  authDomain: "smart-build-ai-7a1b4.firebaseapp.com",
  projectId: "smart-build-ai-7a1b4",
  storageBucket: "smart-build-ai-7a1b4.firebasestorage.app",
  messagingSenderId: "813496428696",
  appId: "1:813496428696:web:104481c54838ef5ef788ed"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
