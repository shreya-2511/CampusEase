import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../assets/styles/Dashboard.css';

const FacultyDashboard = () => {
  const [stats, setStats] = useState(null);
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const [statsRes, coursesRes, studentsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/faculty/stats', config),
        axios.get('http://localhost:5000/api/faculty/courses', config),
        axios.get('http://localhost:5000/api/faculty/students', config)
      ]);

      setStats(statsRes.data.data);
      setCourses(coursesRes.data.data);
      setStudents(studentsRes.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="dashboard-container" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h1>Faculty Dashboard</h1>

        {/* Statistics Cards */}
        {stats && (
          <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div className="stat-card" style={{ background: '#2196F3', color: 'white', padding: '20px', borderRadius: '8px' }}>
              <h3>Assigned Courses</h3>
              <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.assignedCourses}</p>
            </div>
            
            <div className="stat-card" style={{ background: '#4CAF50', color: 'white', padding: '20px', borderRadius: '8px' }}>
              <h3>Total Students</h3>
              <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.totalStudents}</p>
            </div>

            <div className="stat-card" style={{ background: '#FF9800', color: 'white', padding: '20px', borderRadius: '8px' }}>
              <h3>Announcements</h3>
              <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.totalAnnouncements}</p>
            </div>

            <div className="stat-card" style={{ background: '#9C27B0', color: 'white', padding: '20px', borderRadius: '8px' }}>
              <h3>Department</h3>
              <p style={{ fontSize: '20px', fontWeight: 'bold' }}>{stats.department || 'N/A'}</p>
              <small>{stats.designation}</small>
            </div>
          </div>
        )}

        {/* Assigned Courses */}
        <div className="courses-section" style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
          <h2>My Courses</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px', marginTop: '15px' }}>
            {courses.map(course => (
              <div key={course._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
                <h3 style={{ color: '#1976d2', marginBottom: '10px' }}>{course.code}</h3>
                <p><strong>{course.name}</strong></p>
                <p style={{ fontSize: '14px', color: '#666' }}>{course.description}</p>
                <div style={{ marginTop: '10px' }}>
                  <span style={{ background: '#e3f2fd', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
                    {course.credits} Credits
                  </span>
                </div>
              </div>
            ))}
          </div>
          {courses.length === 0 && (
            <p style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>No courses assigned yet.</p>
          )}
        </div>

        {/* Students List */}
        <div className="students-section" style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h2>Enrolled Students</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
            <thead>
              <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>ID Number</th>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Name</th>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Email</th>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Semester</th>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Department</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student._id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '12px' }}>{student.idNumber}</td>
                  <td style={{ padding: '12px' }}>{student.firstName} {student.lastName}</td>
                  <td style={{ padding: '12px' }}>{student.email}</td>
                  <td style={{ padding: '12px' }}>{student.studentInfo?.semester || 'N/A'}</td>
                  <td style={{ padding: '12px' }}>{student.studentInfo?.department || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {students.length === 0 && (
            <p style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>No students enrolled yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
