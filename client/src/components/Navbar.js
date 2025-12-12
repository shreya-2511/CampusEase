import React, { useState, useEffect, useRef, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import '../assets/styles/Navbar.css';

const Navbar = () => {
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New assignment posted in Math 101', time: '2 hours ago', unread: true },
    { id: 2, message: 'Campus event reminder: Career Fair', time: '5 hours ago', unread: true },
    { id: 3, message: 'Grade posted for Computer Science', time: '1 day ago', unread: false }
  ]);
  
  const notificationRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const unreadCount = notifications.filter(n => n.unread).length;

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, unread: false } : n
    ));
  };

  return (
    <nav className="dashboard-navbar">
      <div className="navbar-container">
        {/* Logo - Always goes to Home */}
        <Link to="/" className="navbar-logo">
          <span className="logo-text">CampusEase</span>
        </Link>

        {/* Hamburger Menu - Mobile */}
        <button 
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Nav Links */}
        <div className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          <Link 
            to={user?.role === 'faculty' ? "/faculty/dashboard" : user ? "/dashboard" : "/"} 
            className="nav-link" 
            onClick={() => setMenuOpen(false)}
          >
            Dashboard
          </Link>
          {/* <Link to="/events" className="nav-link" onClick={() => setMenuOpen(false)}>Events</Link> */}
          <Link to="/schedule" className="nav-link" onClick={() => setMenuOpen(false)}>Schedule</Link>
          <Link to="/courses" className="nav-link" onClick={() => setMenuOpen(false)}>Courses</Link>
          <Link to="/services" className="nav-link" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link to="/resources" className="nav-link" onClick={() => setMenuOpen(false)}>Resources</Link>
          <Link to="/events" className="nav-link" onClick={() => setMenuOpen(false)}>Events</Link>
        </div>

        {/* Right Side - Conditional Rendering */}
        <div className="navbar-actions">
          {user ? (
            // Logged in: Show Notifications & Profile
            <>
              {/* Notifications */}
              <div className="notification-wrapper" ref={notificationRef}>
                <button 
                  className="icon-button"
                  onClick={() => setNotificationOpen(!notificationOpen)}
                  aria-label="Notifications"
                >
                  <span className="bell-icon">🔔</span>
                  {unreadCount > 0 && (
                    <span className="notification-badge">{unreadCount}</span>
                  )}
                </button>

                {notificationOpen && (
                  <div className="dropdown-menu notification-dropdown">
                    <div className="dropdown-header">
                      <h3>Notifications</h3>
                      <span className="notification-count">{unreadCount} new</span>
                    </div>
                    
                    <div className="notification-list">
                      {notifications.map(notification => (
                        <div 
                          key={notification.id} 
                          className={`notification-item ${notification.unread ? 'unread' : ''}`}
                          onClick={() => markAsRead(notification.id)}
                        >
                          <div className="notification-content">
                            <p className="notification-message">{notification.message}</p>
                            <span className="notification-time">{notification.time}</span>
                          </div>
                          {notification.unread && <span className="unread-dot"></span>}
                        </div>
                      ))}
                    </div>

                    <div className="dropdown-footer">
                      <Link to="/notifications" className="view-all-link">
                        View All Notifications
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* User Profile */}
              <div className="profile-wrapper" ref={profileRef}>
                <button 
                  className="profile-button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  aria-label="User menu"
                >
                  <div className="profile-avatar">
                    {user?.profilePhoto ? (
                      <img src={user.profilePhoto} alt="Profile" />
                    ) : (
                      <span className="avatar-placeholder">
                        {user?.firstName?.charAt(0) || 'U'}
                      </span>
                    )}
                  </div>
                </button>

                {profileOpen && (
                  <div className="dropdown-menu profile-dropdown">
                    <div className="profile-info">
                      <div className="profile-avatar-large">
                        {user?.profilePhoto ? (
                          <img src={user.profilePhoto} alt="Profile" />
                        ) : (
                          <span className="avatar-placeholder">
                            {user?.firstName?.charAt(0) || 'U'}
                          </span>
                        )}
                      </div>
                      <div className="profile-details">
                        <p className="profile-name">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="profile-email">{user?.email}</p>
                      </div>
                    </div>

                    <div className="dropdown-divider"></div>

                    <Link to="/profile" className="dropdown-item" onClick={() => setProfileOpen(false)}>
                      <span className="item-icon">👤</span>
                      My Profile
                    </Link>
                    <Link to="/settings" className="dropdown-item" onClick={() => setProfileOpen(false)}>
                      <span className="item-icon">⚙️</span>
                      Settings
                    </Link>
                    <Link to="/help" className="dropdown-item" onClick={() => setProfileOpen(false)}>
                      <span className="item-icon">❓</span>
                      Help Center
                    </Link>

                    <div className="dropdown-divider"></div>

                    <button onClick={handleLogout} className="dropdown-item logout-item">
                      <span className="item-icon">🚪</span>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            // Not logged in: Show Login/Signup buttons - Desktop
            <div className="nav-buttons-desktop">
              <Link to="/login" className="btn-login">Login</Link>
              <Link to="/register" className="btn-signup">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


