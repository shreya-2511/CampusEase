import React from 'react';

const Career = () => (
  <div
    className="career-info"
    style={{
      maxWidth: 600,
      margin: '48px auto',
      padding: '32px 28px',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e3e9f7 100%)',
      borderRadius: 18,
      boxShadow: '0 4px 24px #dbeafe',
      textAlign: 'center',
      border: '1.5px solid #e0e7ef',
      fontFamily: 'Segoe UI, Arial, sans-serif',
    }}
  >
    <h2 style={{ color: '#1e293b', fontWeight: 700, marginBottom: 18 }}>
      Career & Placement Opportunities
    </h2>
    <p style={{ fontSize: 17, color: '#334155', marginBottom: 18 }}>
      At present, all campus placement and career opportunities are managed through the Superset platform. You can explore, apply, and track your applications for internships and full-time roles directly on Superset using the link below.
    </p>
    <a
      href="https://app.joinsuperset.com"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        color: '#1976d2',
        fontWeight: 600,
        fontSize: 18,
        textDecoration: 'none',
        padding: '10px 24px',
        background: '#e0e7ff',
        borderRadius: 8,
        display: 'inline-block',
        marginBottom: 18,
        boxShadow: '0 2px 8px #e0e7ff',
        transition: 'background 0.2s',
      }}
      onMouseOver={e => (e.target.style.background = '#c7d2fe')}
      onMouseOut={e => (e.target.style.background = '#e0e7ff')}
    >
      Visit Superset Portal
    </a>
    <p style={{ fontSize: 16, color: '#475569', marginTop: 24, marginBottom: 10 }}>
      Superset is your one-stop solution for:
    </p>
    <ul style={{
      textAlign: 'left',
      maxWidth: 420,
      margin: '0 auto 18px',
      color: '#334155',
      fontSize: 15,
      lineHeight: 1.7,
    }}>
      <li>Viewing all current and upcoming placement drives</li>
      <li>Registering for campus recruitment and internship opportunities</li>
      <li>Tracking your application status and interview schedules</li>
      <li>Receiving official placement notifications and updates</li>
    </ul>
    <hr></hr>
    <p style={{ fontSize: 16, color: '#475569', marginTop: 18 }}>
      We are working to bring direct career services, personalized guidance, and exclusive campus opportunities to this portal soon. Stay tuned for exciting updates and new features designed to support your career journey!
    </p>
  </div>
);

export default Career;
