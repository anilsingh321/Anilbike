
// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA3guJ3CauUXjgPXg0ya8K8y3w7zvrH6RQ",
  authDomain: "studio-4344438669-913b0.firebaseapp.com",
  databaseURL: "https://studio-4344438669-913b0-default-rtdb.firebaseio.com",
  projectId: "studio-4344438669-913b0",
  storageBucket: "studio-4344438669-913b0.appspot.com",
  messagingSenderId: "583841948363",
  appId: "1:583841948363:web:9d62209ea137657b78714e",
  measurementId: "G-0SRQKP77T9"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getDatabase(app);
const storage = getStorage(app);

export { app, auth, db, storage };

    
