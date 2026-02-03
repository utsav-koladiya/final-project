import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider,} from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB1ns322y72RyQgpQNp3znAgo79PRLLhDA",
  authDomain: "final-project-c767d.firebaseapp.com",
  databaseURL: "https://final-project-c767d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "final-project-c767d",
  storageBucket: "final-project-c767d.firebasestorage.app",
  messagingSenderId: "84731092133",
  appId: "1:84731092133:web:0e8bb30aac6e02a5c5414c",
  measurementId: "G-BMHFK76517"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getDatabase(app);
