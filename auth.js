import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const googleProvider = new GoogleAuthProvider();

// INSCRIPTION PAR EMAIL
export async function registerUser(name, email, password) {
  const result = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await updateProfile(result.user, {
    displayName: name
  });

  await setDoc(doc(db, "users", result.user.uid), {
    name,
    email,
    createdAt: serverTimestamp()
  });

  return result.user;
}

// CONNEXION PAR EMAIL
export async function loginUser(email, password) {
  const result = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  return result.user;
}

// CONNEXION AVEC GOOGLE
export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;

  await setDoc(doc(db, "users", user.uid), {
    name: user.displayName || "",
    email: user.email || "",
    updatedAt: serverTimestamp()
  }, { merge: true });

  return user;
}

// DÉCONNEXION
export async function logoutUser() {
  await signOut(auth);
}
