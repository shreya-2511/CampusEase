import React, { useState } from 'react';
import '../assets/styles/Courses.css';

const CoursesPage = () => {
  const [filter, setFilter] = useState('all');

  const courses = [
    {
      id: 1,
      code: 'MATH 101',
      name: 'Calculus I',
      instructor: 'Dr. Smith',
      credits: 3,
      enrolled: true,
      seats: '25/30',
      schedule: 'MWF 9:00 AM - 10:30 AM'
    },
    {
      id: 2,
      code: 'CS 201',
      name: 'Data Structures',
      instructor: 'Prof. Johnson',
      credits: 4,
      enrolled: true,
      seats: '28/30',
      schedule: 'TTh 11:00 AM - 12:30 PM'
    },
    {
      id: 3,
      code: 'PHYS 101',
      name: 'General Physics',
      instructor: 'Dr. Williams',
      credits: 3,
      enrolled: true,
      seats: '20/25',
      schedule: 'MWF 2:00 PM - 3:30 PM'
    },
    {
      id: 4,
      code: 'ENG 102',
      name: 'English Literature',
      instructor: 'Dr. Brown',
      credits: 3,
      enrolled: false,
      seats: '15/30',
      schedule: 'TTh 10:00 AM - 11:30 AM'
    },
    {
      id: 5,
      code: 'CHEM 101',
      name: 'General Chemistry',
      instructor: 'Prof. Davis',
      credits: 4,
      enrolled: false,
      seats: '18/25',
      schedule: 'MWF 1:00 PM - 2:30 PM'
    }
  ];

  const filteredCourses = filter === 'all' 
    ? courses 
    : courses.filter(c => filter === 'enrolled' ? c.enrolled : !c.enrolled);

  return (
    <div className="courses-page">
      <div className="courses-container">
        <div className="courses-header">
          <h1>📚 Course Management</h1>
          <p>Register for courses, access materials, and track your progress</p>
        </div>

        <div className="courses-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Courses
          </button>
          <button 
            className={`filter-btn ${filter === 'enrolled' ? 'active' : ''}`}
            onClick={() => setFilter('enrolled')}
          >
            My Courses
          </button>
          <button 
            className={`filter-btn ${filter === 'available' ? 'active' : ''}`}
            onClick={() => setFilter('available')}
          >
            Available
          </button>
        </div>

        <div className="courses-grid">
          {filteredCourses.map(course => (
            <div key={course.id} className="course-card">
              <div className="course-header">
                <span className="course-code">{course.code}</span>
                {course.enrolled && <span className="enrolled-badge">Enrolled</span>}
              </div>
              <h3 className="course-name">{course.name}</h3>
              <div className="course-info">
                <p>👨‍🏫 {course.instructor}</p>
                <p>📖 {course.credits} Credits</p>
                <p>👥 {course.seats} Students</p>
                <p>🕐 {course.schedule}</p>
              </div>
              <div className="course-actions">
                {course.enrolled ? (
                  <>
                    <button className="btn-primary">View Materials</button>
                    <button className="btn-secondary">Drop Course</button>
                  </>
                ) : (
                  <button className="btn-enroll">Enroll Now</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
