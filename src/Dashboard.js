import React from "react";
function Dashboard({ students }) {
    const departments = new Set(
        students.map((student) => student.department)
    ).size;
    const recentStudents = students.slice(-5).reverse();
    return (
        <div className="dashboard">
            <h2>Welcome to Dashboard</h2>
            <p>Manage your student information easily.</p>
            <div className="dashboard-cards">
                <div className="card">
                    <h3>Total Students</h3>
                    <h1>{students.length}</h1>
                </div>
                <div className="card">
                    <h3>Total Departments</h3>
                    <h1>{departments}</h1>
                </div>
            </div> 
            <div className="recent-section">
                <h3>Recently Added Students</h3>
                {recentStudents.length === 0 ? (
                    <p>No students added yet.</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Roll Number</th>
                                <th>Department</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentStudents.map((student, index) => (
                                <tr key={index}>
                                    <td>{student.name}</td>
                                    <td>{student.rollNumber}</td>
                                    <td>{student.department}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
export default Dashboard;
