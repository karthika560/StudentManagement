
import React, { useState } from "react";
import "./App.css";
import Dashboard from "./Dashboard";
import AddStudent from "./Addstudent";
import StudentList from "./StudentList"
function App() {
    const [students, setStudents] = useState([]);
    const [activePage, setActivePage] = useState("Dashboard");
  const addStudent = (newStudent) => {
     const studentWithId = {
            ...newStudent,
            id: Date.now()
        };
        setStudents([...students, studentWithId]);
    };
    const deleteStudent = (id) => {
        setStudents(
            students.filter((student) => student.id !== id)
        );
    };
    return (
        <div className="app">
            <header className="header">
                <h2>Student Management System</h2>
            </header>
            <div className="main-container">
       <aside className="sidebar">
<h3>Menu</h3>
 <ul>
      <li  onClick={() => setActivePage("Dashboard")}
         className={activePage === "Dashboard" ? "active" : ""} >
 🏠 Dashboard
          </li>

      <li
                  onClick={() => setActivePage("Add Student")}
           className={activePage === "Add Student" ? "active" : ""} >
             ➕ Add Student</li>
<li  onClick={() => setActivePage("Student List")}
           className={activePage === "Student List" ? "active" : ""}  >
             👨‍🎓 Student List</li>
 </ul>
                </aside>
  <main className="content">
                    {activePage === "Dashboard" && (
                        <Dashboard students={students} />
                    )}
                    {activePage === "Add Student" && (
                        <AddStudent addStudent={addStudent} />
                    )}
                    {activePage === "Student List" && (
                        <StudentList
                            students={students}
                            deleteStudent={deleteStudent} />
                    )}
                </main>
            </div>
        </div>
    );
}
export default App;
