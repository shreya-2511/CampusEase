import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../components/AuthContext';
import { eventAPI } from '../services/api';
import '../assets/styles/Events.css';

const FILTERS = [
  { id: 'all', label: 'All Events' },
  { id: 'academic', label: 'Academic' },
  { id: 'sports', label: 'Sports' },
  { id: 'tech', label: 'Tech' },
  { id: 'social', label: 'Social' },
  { id: 'career', label: 'Career' }
];

const INITIAL_EVENT = {
  title: '',
  date: '',
  time: '',
  location: '',
  category: 'academic',
  description: '',
  image: ''
};

const EventCard = ({ event }) => (
  <div className="event-card">
    <div className="event-image-wrapper">
      <img src={event.image} alt={event.title} className="event-image" />
      <span className={`category-badge ${event.category}`}>{event.category}</span>
    </div>
    <div className="event-content">
      <h3 className="event-title">{event.title}</h3>
      <div className="event-details">
        <div className="event-detail-item"><span>📅</span><span>{new Date(event.date).toLocaleDateString()}</span></div>
        <div className="event-detail-item"><span>🕐</span><span>{event.time}</span></div>
        <div className="event-detail-item"><span>📍</span><span>{event.location}</span></div>
        <div className="event-detail-item"><span>👥</span><span>{event.attendees?.length || 0} registered</span></div>
      </div>
      <button className="btn-register">Register</button>
    </div>
  </div>
);

const EventModal = ({ show, user, onClose, onSubmit, formData, onChange, error, isCreating }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Event</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={onSubmit} className="event-form">
          <div className="form-group">
            <label htmlFor="title">Event Title *</label>
            <input type="text" id="title" name="title" value={formData.title} onChange={onChange} placeholder="Enter event title" required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Date *</label>
              <input type="date" id="date" name="date" value={formData.date} onChange={onChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="time">Time *</label>
              <input type="time" id="time" name="time" value={formData.time} onChange={onChange} required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input type="text" id="location" name="location" value={formData.location} onChange={onChange} placeholder="Enter event location" required />
          </div>
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select id="category" name="category" value={formData.category} onChange={onChange}>
              <option value="academic">Academic</option>
              <option value="sports">Sports</option>
              <option value="tech">Tech</option>
              <option value="social">Social</option>
              <option value="career">Career</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" value={formData.description} onChange={onChange} placeholder="Enter event description" rows="4" />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={isCreating}>{isCreating ? 'Creating...' : 'Create Event'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const EventsPage = () => {
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState(INITIAL_EVENT);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [createError, setCreateError] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => { fetchEvents(); }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      console.log('📥 Fetching events from API...');
      const response = await eventAPI.getAll();
      console.log('✅ API Response:', response);
      
      const eventsList = Array.isArray(response.data) ? response.data : response.data?.data || [];
      console.log('📋 Events list:', eventsList);
      
      setEvents(eventsList);
      setError('');
    } catch (err) {
      console.error('❌ Error fetching events:', err);
      setError('Failed to load events');
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = Array.isArray(events) 
    ? (filter === 'all' ? events : events.filter(e => e.category === filter))
    : [];

  const handleOrganizeClick = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (user.role !== 'faculty') {
      setCreateError('Only faculty members can organize events');
      return;
    }
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEvent(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setIsCreating(true);
    setCreateError('');

    try {
      if (!newEvent.title || !newEvent.date || !newEvent.time || !newEvent.location) {
        setCreateError('Please fill in all required fields');
        setIsCreating(false);
        return;
      }

      console.log('📤 Creating event with data:', newEvent);
      const response = await eventAPI.create(newEvent);
      console.log('✅ Event created:', response);
      
      setNewEvent(INITIAL_EVENT);
      setShowModal(false);
      await fetchEvents();
      alert('Event created successfully!');
    } catch (err) {
      console.error('❌ Error creating event:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to create event';
      setCreateError(errorMsg);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="events-page">
      <div className="events-container">
        <div className="events-header">
          <div className="header-content">
            <h1>Campus Events</h1>
            <p>Discover upcoming events and activities</p>
          </div>
        </div>

        <div className="events-controls">
          <div className="events-filters">
            {FILTERS.map(f => (
              <button key={f.id} className={`filter-btn ${filter === f.id ? 'active' : ''}`} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
          <button className="btn-organize" onClick={handleOrganizeClick} style={user?.role !== 'faculty' ? { opacity: 0.6, cursor: 'not-allowed' } : {}}>
            ➕ Organize Event {user?.role !== 'faculty' ? '(Faculty Only)' : ''}
          </button>
        </div>

        <div className="events-grid">
          {loading && <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem' }}><p>Loading events...</p></div>}
          {error && <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem', color: '#f44336' }}><p>{error}</p></div>}
          {!loading && !error && filteredEvents.length === 0 && <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem' }}><p>No events found</p></div>}
          {filteredEvents.map(event => <EventCard key={event._id || event.id} event={event} />)}
        </div>
      </div>

      <EventModal show={showModal} user={user} onClose={() => setShowModal(false)} onSubmit={handleCreateEvent} formData={newEvent} onChange={handleInputChange} error={createError} isCreating={isCreating} />
    </div>
  );
};

export default EventsPage;
