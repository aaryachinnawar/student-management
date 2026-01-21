import { useState, useEffect } from 'react';
import StudentForm from './StudentForm';
import StudentList from './StudentList';
import { studentAPI } from '../services/api';
import './StudentManagement.css';

export default function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await studentAPI.getAllStudents();
      setStudents(data);
    } catch (err) {
      setError('Failed to load students');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleAddStudent = async (studentData) => {
    try {
      await studentAPI.createStudent(studentData);
      await loadStudents();
    } catch (err) {
      throw err;
    }
  };

  const handleDeleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentAPI.deleteStudent(id);
        await loadStudents();
      } catch (err) {
        setError('Failed to delete student');
        console.error(err);
      }
    }
  };

  return (
    <div className="management-container">
      <div className="header">
        <h1>Student Management System</h1>
      </div>

      {error && <div className="global-error">{error}</div>}

      <div className="content-wrapper">
        <StudentForm onSubmit={handleAddStudent} />
        <StudentList 
          students={students} 
          onDelete={handleDeleteStudent}
          loading={loading}
        />
      </div>
    </div>
  );
}
