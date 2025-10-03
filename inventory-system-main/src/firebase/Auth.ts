import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "./firebaseConfig";

export const loginUserWithEmailPass = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};
export const logOut = () => {
  return signOut(auth);
};
