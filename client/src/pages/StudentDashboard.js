import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../components/AuthContext';
import { coursesAPI, eventAPI } from '../services/api';
import '../assets/styles/StudentDashboard.css';

const StudentDashboard = () => {
  const { user } = useContext(AuthContext);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [showAllEvents, setShowAllEvents] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch all courses and events
        const [coursesRes, eventsRes] = await Promise.all([
          coursesAPI.getAll(),
          eventAPI.getAll(),
        ]);

        // Filter enrolled courses
        const enrolled = coursesRes.filter((course) => {
          return course.enrolledStudents?.some(
            (student) => student._id?.toString() === user?._id || student === user?._id
          );
        });
        setEnrolledCourses(enrolled);

        // Filter registered events
        const registered = eventsRes.filter((event) => {
          return event.attendees?.includes(user?._id) ||
                 event.enrolledStudents?.some(
                   (student) => student.studentId?.toString() === user?._id ||
                              student._id?.toString() === user?._id
                 );
        });
        setRegisteredEvents(registered);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (user?._id) {
      fetchDashboardData();
    }
  }, [user?._id]);

  // Calculate performance metrics
  const calculateGPA = () => {
    if (enrolledCourses.length === 0) return 0;
    const totalGPA = enrolledCourses.reduce((sum, course) => {
      const grade = course.grade || 0;
      return sum + (grade * 4) / 100;
    }, 0);
    return (totalGPA / enrolledCourses.length).toFixed(2);
  };

  const calculateAttendance = () => {
    if (enrolledCourses.length === 0) return 0;
    const totalAttendance = enrolledCourses.reduce(
      (sum, course) => sum + (course.attendance || 0),
      0
    );
    return Math.round(totalAttendance / enrolledCourses.length);
  };

  const getTotalCredits = () => {
    return enrolledCourses.reduce((sum, course) => sum + (course.credits || 0), 0);
  };

  // Separate upcoming and past events
  const upcomingEvents = registeredEvents.filter(
    (event) => new Date(event.date) >= new Date()
  );
  const pastEvents = registeredEvents.filter(
    (event) => new Date(event.date) < new Date()
  );

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleString('default', { month: 'short' }).toUpperCase(),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
  };

  if (loading) {
    return (
      <div className="student-dashboard">
        <div className="dashboard-container">
          <div style={{ textAlign: 'center', padding: '3rem 0' }}>
            <p>Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  const coursesToDisplay = showAllCourses ? enrolledCourses : enrolledCourses.slice(0, 5);

  return (
    <div className="student-dashboard">
      <div className="dashboard-container">
        {/* Welcome Section */}
        <div className="welcome-section">
          <div className="welcome-content">
            <h1>👋 Welcome, {user?.firstName || 'Student'}!</h1>
            <p>Here's your academic performance and activity overview</p>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="performance-section">
          <h2 className="section-title">📊 Performance Metrics</h2>
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-icon">📈</div>
              <div className="metric-content">
                <div className="metric-label">Current GPA</div>
                <div className="metric-value">{calculateGPA()}</div>
                <p className="metric-subtitle">Out of 4.0</p>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon">📚</div>
              <div className="metric-content">
                <div className="metric-label">Courses Enrolled</div>
                <div className="metric-value">{enrolledCourses.length}</div>
                <p className="metric-subtitle">Active courses</p>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon">✅</div>
              <div className="metric-content">
                <div className="metric-label">Attendance</div>
                <div className="metric-value">{calculateAttendance()}%</div>
                <p className="metric-subtitle">Average attendance</p>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon">🎉</div>
              <div className="metric-content">
                <div className="metric-label">Events Registered</div>
                <div className="metric-value">{registeredEvents.length}</div>
                <p className="metric-subtitle">Total registrations</p>
              </div>
            </div>
          </div>
        </div>

        {error && <div className="error-banner"><p>{error}</p></div>}

        {/* Main Content Grid */}
        <div className="dashboard-content-grid">
          {/* Enrolled Courses Widget */}
          <div className="widget">
            <div className="widget-header">
              <h3>📖 Enrolled Courses</h3>
              {enrolledCourses.length > 5 && (
                <button
                  className="view-all-link"
                  onClick={() => setShowAllCourses(!showAllCourses)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    opacity: 0.9,
                  }}
                >
                  {showAllCourses ? 'Show Less' : 'View All'}
                </button>
              )}
            </div>
            <div className="widget-content">
              {enrolledCourses.length === 0 ? (
                <div className="empty-state">
                  <p>You are not enrolled in any courses yet.</p>
                  <Link to="/courses" className="view-more">
                    Explore Courses →
                  </Link>
                </div>
              ) : (
                <div className="courses-list">
                  {coursesToDisplay.map((course) => (
                    <div key={course._id} className="course-item">
                      <div className="course-header">
                        <h4 className="course-title">{course.name}</h4>
                        <span className="course-code">{course.code}</span>
                      </div>
                      <div className="course-details">
                        <div className="course-detail">
                          <span className="label">Instructor</span>
                          <span className="value">{course.instructor || 'N/A'}</span>
                        </div>
                        <div className="course-detail">
                          <span className="label">Credits</span>
                          <span className="value">{course.credits || 0}</span>
                        </div>
                        <div className="course-detail">
                          <span className="label">Grade</span>
                          <span className="value">{course.grade || 'N/A'}</span>
                        </div>
                      </div>
                      <Link to={`/courses/${course._id}`} className="course-link">
                        View Details →
                      </Link>
                    </div>
                  ))}
                  {showAllCourses && enrolledCourses.length > 5 && (
                    <p style={{ textAlign: 'center', color: '#7f8c8d', fontSize: '0.9rem' }}>
                      Showing all {enrolledCourses.length} courses
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Registered Events Widget */}
          <div className="widget">
            <div className="widget-header">
              <h3>🎪 Registered Events</h3>
              {registeredEvents.length > 5 && (
                <button
                  className="view-all-link"
                  onClick={() => setShowAllEvents(!showAllEvents)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    opacity: 0.9,
                  }}
                >
                  {showAllEvents ? 'Show Less' : 'View All'}
                </button>
              )}
            </div>
            <div className="widget-content">
              {registeredEvents.length === 0 ? (
                <div className="empty-state">
                  <p>You haven't registered for any events yet.</p>
                  <Link to="/events" className="view-more">
                    Explore Events →
                  </Link>
                </div>
              ) : (
                <div className="events-list">
                  {upcomingEvents.length > 0 && (
                    <div className="events-section">
                      <div className="events-subtitle">Upcoming Events</div>
                      {upcomingEvents
                        .slice(0, showAllEvents ? upcomingEvents.length : 3)
                        .map((event) => {
                          const dateInfo = formatDate(event.date);
                          return (
                            <div key={event._id} className="event-item">
                              <div className="event-date">
                                <div className="event-day">{dateInfo.day}</div>
                                <div className="event-month">{dateInfo.month}</div>
                              </div>
                              <div className="event-info">
                                <h4 className="event-title">{event.title}</h4>
                                <div className="event-category">
                                  <span className={`category-badge ${event.category?.toLowerCase()}`}>
                                    {event.category}
                                  </span>
                                </div>
                                <div className="event-location">
                                  📍 {event.location || 'TBA'}
                                </div>
                                <div className="event-time">
                                  🕐 {dateInfo.time}
                                </div>
                              </div>
                              <Link to={`/events/${event._id}`} className="event-link">
                                View →
                              </Link>
                            </div>
                          );
                        })}
                    </div>
                  )}

                  {pastEvents.length > 0 && (
                    <div className="events-section">
                      <div className="events-subtitle">Past Events</div>
                      {pastEvents
                        .slice(0, showAllEvents ? pastEvents.length : 2)
                        .map((event) => {
                          const dateInfo = formatDate(event.date);
                          return (
                            <div key={event._id} className="event-item past-event">
                              <div className="event-date">
                                <div className="event-day">{dateInfo.day}</div>
                                <div className="event-month">{dateInfo.month}</div>
                              </div>
                              <div className="event-info">
                                <h4 className="event-title">{event.title}</h4>
                                <div className="event-category">
                                  <span className={`category-badge ${event.category?.toLowerCase()}`}>
                                    {event.category}
                                  </span>
                                </div>
                                <div className="event-location">
                                  📍 {event.location || 'TBA'}
                                </div>
                              </div>
                              <Link to={`/events/${event._id}`} className="event-link">
                                View →
                              </Link>
                            </div>
                          );
                        })}
                    </div>
                  )}

                  {showAllEvents && registeredEvents.length > 0 && (
                    <div className="events-count">
                      Showing all {registeredEvents.length} events
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats Section */}
        <div className="quick-stats-section">
          <h2 className="section-title">⚡ Quick Stats</h2>
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-label">Total Credits</div>
              <p className="stat-value">{getTotalCredits()}</p>
            </div>
            <div className="stat-box">
              <div className="stat-label">Pending Assignments</div>
              <p className="stat-value">
                {enrolledCourses.reduce((sum, course) => sum + (course.assignments || 0), 0)}
              </p>
            </div>
            <div className="stat-box">
              <div className="stat-label">Upcoming Events</div>
              <p className="stat-value">{upcomingEvents.length}</p>
            </div>
            <div className="stat-box">
              <div className="stat-label">Events Attended</div>
              <p className="stat-value">{pastEvents.length}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons-section">
          <h2 className="section-title">🚀 Quick Actions</h2>
          <div className="action-buttons">
            <Link to="/courses" className="action-button">
              <div className="button-icon">📚</div>
              <div className="button-text">Enroll in Course</div>
            </Link>
            <Link to="/events" className="action-button">
              <div className="button-icon">🎪</div>
              <div className="button-text">Find Events</div>
            </Link>
            <Link to="/schedule" className="action-button">
              <div className="button-icon">📅</div>
              <div className="button-text">View Schedule</div>
            </Link>
            <Link to="/profile" className="action-button">
              <div className="button-icon">👤</div>
              <div className="button-text">View Profile</div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
