import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyA9FXzL_vcoLxN5D-Irja8armLUPWyNaM0",
    authDomain: "food-store-8bb81.firebaseapp.com",
    projectId: "food-store-8bb81",
    storageBucket: "food-store-8bb81.firebasestorage.app",
    messagingSenderId: "557111071110",
    appId: "1:557111071110:web:77ba10dd52967ca7fa5c07"
  };

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
