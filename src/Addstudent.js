
import React, { useState } from "react";
function Addstudent({ addStudent }) {
    const [student, setStudent] = useState({
        name: "",
        rollNumber: "",
        department: "",
        email: "",
        phone: ""
    });

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (
            !student.name ||
            !student.rollNumber ||
            !student.department ||
            !student.email ||
            !student.phone
        ) {
            alert("Please fill all fields");
            return;
        }
        addStudent(student);
        alert("Student added successfully!");
        setStudent({
            name: "",
            rollNumber: "",
            department: "",
            email: "",
            phone: ""
        });
    };
    return (
        <div className="add-student">
            <h2>Add Student</h2>
            <p>Enter the student details below.</p>
            <form onSubmit={handleSubmit}>
                <label>Student Name</label>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter student name"
                    value={student.name}
                    onChange={handleChange} />
                <label>Roll Number</label>
                <input
                    type="text"
                    name="rollNumber"
                    placeholder="Enter roll number"
                    value={student.rollNumber}
                    onChange={handleChange}/>
                <label>Department</label>
                <input
                    type="text"
                    name="department"
                    placeholder="Enter department"
                    value={student.department}
                    onChange={handleChange} />
                <label>Email Address</label>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter email address"
                    value={student.email}
                    onChange={handleChange} />
                <label>Phone Number</label>
                <input
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    value={student.phone}
                    onChange={handleChange}
                />
                <button type="submit">
                    Add Student
                </button>
            </form>
        </div>
    );
}
export default Addstudent;
