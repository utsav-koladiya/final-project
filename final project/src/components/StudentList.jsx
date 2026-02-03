import { useEffect, useState } from "react";
import { db } from "../firebase";
import { ref, onValue, remove } from "firebase/database";

const StudentList = ({ user }) => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const dbRef = ref(db, `students/${user.uid}`);
    onValue(dbRef, (snapshot) => {
      const data = snapshot.val() || {};
      setStudents(Object.entries(data));
    });
  }, []);

  const del = (id) => {
    remove(ref(db, `students/${user.uid}/${id}`));
  };

  return (
    <div className="p-10">
      <h2 className="text-xl text-pink-500 mb-4">
        Student List
      </h2>

      {students.map(([id, s]) => (
        <div
          key={id}
          className="bg-slate-900 p-4 mb-3 flex justify-between rounded"
        >
          <div>
            <p>Name: {s.name}</p>
            <p>Roll: {s.roll}</p>
            <p>Class: {s.class}</p>
          </div>
          <button
            onClick={() => del(id)}
            className="bg-red-600 px-3 rounded"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default StudentList;
