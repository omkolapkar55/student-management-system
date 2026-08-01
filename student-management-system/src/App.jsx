import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [email, setEmail] = useState("");
  const [students, setStudents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addStudent = () => {
    if (name === "" || rollNumber === "" || email === "") {
      alert("Please enter all student details");
      return;
    }

    if (editIndex !== null) {
      const updatedStudents = [...students];

      updatedStudents[editIndex] = {
        name: name,
        rollNumber: rollNumber,
        email: email,
      };

      setStudents(updatedStudents);
      setEditIndex(null);
    } else {
      const newStudent = {
        name: name,
        rollNumber: rollNumber,
        email: email,
      };

      setStudents([...students, newStudent]);
    }

    setName("");
    setRollNumber("");
    setEmail("");
  };

  const editStudent = (index) => {
    setName(students[index].name);
    setRollNumber(students[index].rollNumber);
    setEmail(students[index].email);
    setEditIndex(index);
  };

  const deleteStudent = (indexToDelete) => {
    const updatedStudents = students.filter(
      (student, index) => index !== indexToDelete
    );

    setStudents(updatedStudents);
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <h2>{editIndex !== null ? "Edit Student" : "Add Student"}</h2>

      <input
        type="text"
        placeholder="Enter Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Roll Number"
        value={rollNumber}
        onChange={(e) => setRollNumber(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter Student Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={addStudent}>
        {editIndex !== null ? "Update Student" : "Add Student"}
      </button>

      <h2>View Students</h2>

      {students.map((student, index) => (
        <div className="student" key={index}>
          <p>
            <strong>Name:</strong> {student.name}
          </p>

          <p>
            <strong>Roll Number:</strong> {student.rollNumber}
          </p>

          <p>
            <strong>Email:</strong> {student.email}
          </p>

          <button onClick={() => editStudent(index)}>Edit</button>

          <button onClick={() => deleteStudent(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;