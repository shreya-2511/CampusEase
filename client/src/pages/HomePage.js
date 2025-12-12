import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/styles/HomePage.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const HomePage = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div className="homepage">
      {/* Navbar */}
        <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to CampusEase</h1>
          <p className="hero-subtitle">
            Your complete campus management app for a seamless college experience
          </p>
          {!user || !user.email ? (
            <div className="hero-buttons">
              <Link to="/register" className="btn-primary">Get Started</Link>
              <Link to="/login" className="btn-secondary">Learn More</Link>
            </div>
          ) : null}
        </div>

      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">Discover What CampusEase Offers</h2>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Class Schedule</h3>
            <p>View and manage your class schedule, receive reminders for upcoming classes.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Course Management</h3>
            <p>Register for courses, access course materials, and track your academic progress.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🗺️</div>
            <h3>Campus Map</h3>
            <p>Navigate campus with interactive maps showing buildings, classrooms, and facilities.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔔</div>
            <h3>Notifications</h3>
            <p>Stay updated with important announcements, deadlines, and campus alerts.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📰</div>
            <h3>Campus News</h3>
            <p>Get the latest news, events, and happenings around your campus community.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Student Community</h3>
            <p>Connect with classmates, join groups, and participate in campus discussions.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Download CampusEase for your device and enhance your campus experience today.</p>
          <div className="cta-buttons">
            <button className="btn-download">Download for Android</button>
            <button className="btn-download-secondary">Learn How It Works</button>
          </div>
        </div>
      </section>

      {/* Footer */}
    <Footer />
    </div>
  );
};

export default HomePage;
