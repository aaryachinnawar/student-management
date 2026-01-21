import './StudentList.css';

export default function StudentList({ students, onDelete, loading }) {
  if (loading) {
    return <div className="loading">Loading students...</div>;
  }

  if (students.length === 0) {
    return (
      <div className="no-students">
        <p>No students found. Add a student to get started!</p>
      </div>
    );
  }

  return (
    <div className="student-list-container">
      <h2>Students List</h2>
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.firstName} {student.lastName}</td>
                <td>{student.email}</td>
                <td>{student.age || '-'}</td>
                <td>{student.course || '-'}</td>
                <td>
                  <button 
                    className="delete-btn"
                    onClick={() => onDelete(student.id)}
                    title="Delete student"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
