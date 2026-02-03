import { useEffect, useState } from "react";
import { auth, provider } from "./firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  
  const login = async () => {
    try {
      if (!email || !password) {
        setError("Email aur Password required hai");
        return;
      }
      await signInWithEmailAndPassword(auth, email, password);
      setError("");
    } catch (error) {
      setError("Invalid Email or Password");
    }
  };

  
  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setError("");
    } catch (error) {
      setError("User already exist ya weak password");
    }
  };

    const googleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      setError("");
    } catch (error) {
      setError("Google login failed");
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  
  if (!user) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black">
        <div className="bg-slate-900 p-6 rounded-xl w-[320px]">

          <h2 className="text-white text-center text-xl mb-4">
            Login / Signup
          </h2>

          <input
            className="w-full mb-3 p-2 bg-slate-800 text-white"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full mb-3 p-2 bg-slate-800 text-white"
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p className="text-red-500 text-xs text-center mb-3">
              {error}
            </p>
          )}

          <button
            onClick={login}
            className="w-full bg-green-600 py-2 rounded mb-2"
          >
            Login
          </button>

          <button
            onClick={signup}
            className="w-full bg-blue-600 py-2 rounded mb-3"
          >
            Signup
          </button>

          <button
            onClick={googleLogin}
            className="w-full bg-white text-black py-2 rounded flex justify-center gap-2"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-5"
            />
            Login with Google
          </button>

        </div>
      </div>
    );
  }

    return (
    <div className="bg-black min-h-screen text-white">
      <Navbar setPage={setPage} logout={logout} />
      {page === "home" && <Home />}
      {page === "add" && <AddStudent user={user} />}
      {page === "list" && <StudentList user={user} />}
    </div>
  );
}

export default App;
