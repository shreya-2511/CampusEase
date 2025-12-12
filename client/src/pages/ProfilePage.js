import React, { useContext, useState } from 'react';
import { AuthContext } from '../components/AuthContext';
import '../assets/styles/Profile.css';

const ProfilePage = () => {
  const { user } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    idNumber: user?.idNumber || '',
    phone: user?.phone || '',
    department: user?.department || '',
    year: user?.year || ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: API call to update profile
    console.log('Profile updated:', formData);
    setIsEditing(false);
  };

  // Show loading if user is not loaded yet
  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-container">
          <div className="profile-header">
            <h1>Loading...</h1>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <h1>👤 My Profile</h1>
          <p>Manage your personal information</p>
        </div>

        <div className="profile-content">
          {/* Profile Card */}
          <div className="profile-card">
            <div className="profile-photo-section">
              <div className="profile-photo-large">
                {user.profilePhoto ? (
                  <img src={user.profilePhoto} alt="Profile" />
                ) : (
                  <span className="photo-placeholder">
                    {user.firstName?.charAt(0) || 'U'}{user.lastName?.charAt(0) || ''}
                  </span>
                )}
              </div>
              <button className="btn-change-photo">Change Photo</button>
            </div>

            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>

                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="form-group">
                <label>ID Number</label>
                <input
                  type="text"
                  name="idNumber"
                  value={formData.idNumber}
                  disabled
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="e.g., Computer Science"
                  />
                </div>

                <div className="form-group">
                  <label>Year</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    disabled={!isEditing}
                  >
                    <option value="">Select Year</option>
                    <option value="1">First Year</option>
                    <option value="2">Second Year</option>
                    <option value="3">Third Year</option>
                    <option value="4">Fourth Year</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                {isEditing ? (
                  <>
                    <button type="submit" className="btn-save">Save Changes</button>
                    <button type="button" className="btn-cancel" onClick={() => setIsEditing(false)}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <button type="button" className="btn-edit" onClick={() => setIsEditing(true)}>
                    Edit Profile
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Additional Info */}
          <div className="info-cards">
            <div className="info-card">
              <h3>📚 Enrolled Courses</h3>
              <p className="info-value">5</p>
            </div>
            <div className="info-card">
              <h3>🎉 Events Registered</h3>
              <p className="info-value">3</p>
            </div>
            <div className="info-card">
              <h3>⭐ Achievements</h3>
              <p className="info-value">12</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
