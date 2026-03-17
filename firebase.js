import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAvN_dDlBgxxJBwL30GZQgYDQdSvtcU6Tc",
  authDomain: "community-site-c7de2.firebaseapp.com",
  projectId: "community-site-c7de2",
  storageBucket: "community-site-c7de2.firebasestorage.app",
  messagingSenderId: "688996482373",
  appId: "1:688996482373:web:d44d9689688e22c233122c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);