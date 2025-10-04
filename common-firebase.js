
  // Use the Firebase modular SDK via CDN
  import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
  import { getFirestore, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

  // <-- REPLACE with your config from Firebase console
  const firebaseConfig = {
   apiKey: "AIzaSyC_leM0fyaq0CX2XJoFblsk2i1RkwiuGyo",
    authDomain: "bloodbank-bfcc3.firebaseapp.com",
    projectId: "bloodbank-bfcc3",
    storageBucket: "bloodbank-bfcc3.firebasestorage.app",
    messagingSenderId: "430057216241",
    appId: "1:430057216241:web:69107c4e6dbd96ef45f150",
    measurementId: "G-BVBSMZG2E6"
  };

  export const app = initializeApp(firebaseConfig);
  export const auth = getAuth(app);
  export const db = getFirestore(app);
  export const timestamp = serverTimestamp;

