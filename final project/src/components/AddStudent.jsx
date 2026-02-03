import { useState } from "react";
import { db } from "../firebase";
import { ref, push } from "firebase/database";

const AddStudent = ({ user }) => {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [cls, setCls] = useState("");

  const saveStudent = async () => {
    if (!name || !roll || !cls) return alert("All fields required");

    await push(ref(db, `students/${user.uid}`), {
      name,
      roll,
      class: cls,
    });

    alert("Student Added");
    setName(""); setRoll(""); setCls("");
  };

  return (
    <div className="flex justify-center mt-20">
      <div className="bg-slate-900 p-8 rounded w-350px">
        <input className="w-full mb-3 p-2 bg-slate-800"
          placeholder="Name" value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input className="w-full mb-3 p-2 bg-slate-800"
          placeholder="Roll" value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />
        <input className="w-full mb-4 p-2 bg-slate-800"
          placeholder="Class" value={cls}
          onChange={(e) => setCls(e.target.value)}
        />

        <button
          onClick={saveStudent}
          className="w-full bg-pink-600 py-2 rounded"
        >
          Save Student
        </button>
      </div>
    </div>
  );
};

export default AddStudent;