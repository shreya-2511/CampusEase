import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './components/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ProfilePhotoPage from './components/ProfilePhotoPage';

import StudentDashboard from './pages/StudentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import SchedulePage from './pages/SchedulePage';
import CoursesPage from './pages/CoursesPage';
import ServicesPage from './pages/ServicesPage';
import ResourcesPage from './pages/ResourcesPage';
import EventsPage from './pages/EventsPage';
import ProfilePage from './pages/ProfilePage';

// Services
import Sell from './pages/Sell';
import Career from './pages/Career';
import ClubsAndActivities from './pages/Clubs';
import LostFound from './pages/LostFound';
import Complaints from './pages/Complaints';

// Wrapper component for protected routes with Navbar and Footer
const ProtectedLayout = ({ children }) => (
  <>
    <Navbar />
    {children}
    <Footer />
  </>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile-photo" element={<ProfilePhotoPage />} />

          {/* Protected Routes with Layout */}
          <Route
            path="/dashboard"
            element={<ProtectedRoute><ProtectedLayout><StudentDashboard /></ProtectedLayout></ProtectedRoute>}
          />
          <Route
            path="/faculty/dashboard"
            element={<ProtectedRoute>
              <ProtectedLayout>
                <FacultyDashboard />
              </ProtectedLayout>
            </ProtectedRoute>}
          />

          <Route
            path="/schedule"
            element={<ProtectedRoute>
              <ProtectedLayout>
                <SchedulePage />
              </ProtectedLayout>
            </ProtectedRoute>}
          />
          <Route
            path="/courses"
            element={<ProtectedRoute>
              <ProtectedLayout>
                <CoursesPage />
              </ProtectedLayout>
            </ProtectedRoute>}
          />
          <Route
            path="/services"
            element={<ProtectedRoute>
              <ProtectedLayout>
                <ServicesPage />
              </ProtectedLayout>
            </ProtectedRoute>}
          />
          <Route
            path="/resources"
            element={<ProtectedRoute>
              <ProtectedLayout>
                <ResourcesPage />
              </ProtectedLayout>
            </ProtectedRoute>}
          />
          <Route
            path="/events"
            element={<ProtectedRoute>
              <ProtectedLayout>
                <EventsPage />
              </ProtectedLayout>
            </ProtectedRoute>}
          />
          <Route
            path="/profile"
            element={<ProtectedRoute>
              <ProtectedLayout>
                <ProfilePage />
              </ProtectedLayout>
            </ProtectedRoute>}
          />

          {/* Services Routes */}
          <Route
            path="/sell"
            element={<ProtectedRoute><ProtectedLayout><Sell /></ProtectedLayout></ProtectedRoute>}
          />
          <Route
            path="/career"
            element={<ProtectedRoute><ProtectedLayout><Career /></ProtectedLayout></ProtectedRoute>}
          />
          <Route
            path="/clubs-activities"
            element={<ProtectedRoute><ProtectedLayout><ClubsAndActivities /></ProtectedLayout></ProtectedRoute>}
          />
          <Route
            path="/lost-found"
            element={<ProtectedRoute><ProtectedLayout><LostFound /></ProtectedLayout></ProtectedRoute>}
          />
          <Route
            path="/complaints"
            element={<ProtectedRoute><ProtectedLayout><Complaints /></ProtectedLayout></ProtectedRoute>}
          />

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
