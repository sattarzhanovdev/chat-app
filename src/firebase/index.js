import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD4gz1dK2VY1zNoO71boUDC80LdxOpG9qY",
  authDomain: "chatapp-68ad5.firebaseapp.com",
  databaseURL: "https://chatapp-68ad5-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "chatapp-68ad5",
  storageBucket: "chatapp-68ad5.firebasestorage.app",
  messagingSenderId: "572000041222",
  appId: "1:572000041222:web:45c86447bec08f4df18687"
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);