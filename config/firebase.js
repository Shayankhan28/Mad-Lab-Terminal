import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAp9ZjjKfZPPuJc4WyJnh-abkQbstiWxzo",
  authDomain: "labprojectmad.firebaseapp.com",
  databaseURL: "https://labprojectmad-default-rtdb.firebaseio.com",
  projectId: "labprojectmad",
  storageBucket: "labprojectmad.firebasestorage.app",
  messagingSenderId: "210207146900",
  appId: "1:210207146900:web:233d6cf2a64337765cc581",
  measurementId: "G-QDLX55DXFF",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
