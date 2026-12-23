<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCqPqhpCNmvfjv28OaxmKK7MxPKdOX3Hys",
    authDomain: "belacstudy-int.firebaseapp.com",
    projectId: "belacstudy-int",
    storageBucket: "belacstudy-int.firebasestorage.app",
    messagingSenderId: "735214905014",
    appId: "1:735214905014:web:824c01ce50bdba5b532817"
  };

  // Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
