import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyAYv1QY9gfb4H-CBgZcXik6ctRS-dfC9dY",
  authDomain: "inventory-system-51c0b.firebaseapp.com",
  projectId: "inventory-system-51c0b",
  storageBucket: "inventory-system-51c0b.firebasestorage.app",
  messagingSenderId: "535145085339",
  appId: "1:535145085339:web:2f3e54174da65f0ec0c93e",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// const firebaseConfig = {
//   apiKey: "AIzaSyBvfGRrfrJUmARKFuffeJh0wQIbeXWjpPE",
//   authDomain: "inventory-bccd9.firebaseapp.com",
//   projectId: "inventory-bccd9",
//   storageBucket: "inventory-bccd9.firebasestorage.app",
//   messagingSenderId: "437752898746",
//   appId: "1:437752898746:web:1d4a9fbe29dbe02f4d8e83",
//   measurementId: "G-STKZEDE4R7",
// };
