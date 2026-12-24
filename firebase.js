import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDyrvAZP_tz48IIW3zOvK-TMHfuhBV7NWs",
  authDomain: "belacstudy-int.firebaseapp.com",
  projectId: "belacstudy-int",
  storageBucket: "belacstudy-int.firebasestorage.app",
  messagingSenderId: "735214905014",
  appId: "1:735214905014:web:824c01ce50bdba5b532817"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
