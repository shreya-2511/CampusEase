import React, { useState } from 'react';
import '../assets/servicesStyle/Clubs.css';

const Complaints = () => {
  const [form, setForm] = useState({ subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.subject.trim() || !form.message.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    // Here you would send the complaint to the backend (API call)
    setSubmitted(true);
  };

  return (
    <div>
      <div style={{ maxWidth: 520, margin: '40px auto', background: '#fff', borderRadius: 14, boxShadow: '0 2px 14px #e0e7ef', padding: '2.2rem 2rem 1.5rem 2rem' }}>
        <h2 style={{ color: '#14487b', fontWeight: 800, marginBottom: 10 }}>Submit a Complaint or Feedback</h2>
        <p style={{ color: '#444', fontSize: 15, marginBottom: 18 }}>
          If you have any issues, grievances, or suggestions regarding campus facilities, academics, or services, please let us know below. Your feedback helps us improve your experience.
        </p>
        {submitted ? (
          <div style={{ color: '#1976d2', fontWeight: 600, fontSize: 17, textAlign: 'center', margin: '30px 0' }}>
            Thank you for your feedback! We have received your complaint and will address it as soon as possible.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              style={{ padding: '0.7rem', borderRadius: 7, border: '1.2px solid #b6c6d6', fontSize: 15 }}
              maxLength={80}
              required
            />
            <textarea
              name="message"
              placeholder="Describe your issue or suggestion..."
              value={form.message}
              onChange={handleChange}
              style={{ padding: '0.7rem', borderRadius: 7, border: '1.2px solid #b6c6d6', fontSize: 15, minHeight: 110, resize: 'vertical' }}
              maxLength={800}
              required
            />
            {error && <div style={{ color: '#d32f2f', fontSize: 14 }}>{error}</div>}
            <button type="submit" style={{ background: '#1976d2', color: '#fff', border: 'none', borderRadius: 7, padding: '0.7rem 0', fontWeight: 700, fontSize: 16, cursor: 'pointer', marginTop: 6, boxShadow: '0 1px 7px #e0e7ef', transition: 'background .18s' }}>
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Complaints;
