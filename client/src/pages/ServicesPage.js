import React from 'react';
import '../assets/styles/Services.css';

const ServicesPage = () => {
  const services = [
    {
      id: 1,
      icon: '💳',
      title: 'Student ID Card',
      description: 'Manage your student ID card, check balance, and add funds online.',
      link: '/id-card'
    },
    {
      id: 2,
      icon: '🗺️',
      title: 'Campus Map',
      description: 'Navigate campus with interactive maps showing buildings, classrooms, and facilities.',
      link: '/map'
    },
    {
      id: 3,
      icon: '🧩',
      title: 'Club & Activities',
      description: 'Explore student clubs, join campus activities, and participate in events.',
      link: '/clubs-activities'
    },
    {
      id: 4,
      icon: '🧐',
      title: 'Complaints',
      description: 'View and submit complaints regarding campus services and facilities.',
      link: '/complaints'
    },
    {
      id: 5,
      icon: '🏥',
      title: 'Health Services',
      description: 'Book appointments, access health records, and get campus health information.',
      link: '/health'
    },
    {
      id: 6,
      icon: '💼',
      title: 'Career Services',
      description: 'Job placement, and internship opportunities updates',
      link: '/career'
    },
    {
      id: 7,
      icon: '💰',
      title: 'Financial Aid',
      description: 'Check aid status, apply for scholarships, and manage tuition payments.',
      link: '/financial-aid'
    },
    {
      id: 8,
      icon: '🔑',
      title: 'Lost and Found',
      description: 'Report lost items, browse found items, and get help with lost property.',
      link: '/lost-found'
    },
    {
      id: 9,
      icon: '📝',
      title: 'Sell/Rent',
      description: 'Post listings for items to sell or rent to other students.',
      link: '/sell'
    },
    {
      id: 10,
      icon: '💬',
      title: 'Community Chat',
      description: 'Join discussions, ask questions, and connect with fellow students.',
      link: '/community-chat'
    },
    {
      id: 11,
      icon: '💻',
      title: 'Support',
      description: 'Get technical support, software downloads, and campus Wi-Fi assistance.',
      link: '/it-support'
    },  
    {
      id: 12,
      icon: '🚌',
      title: 'Transportation',
      description: 'View shuttle schedules, parking information, and campus transit options.',
      link: '/transport'
    },
  ];

  return (
    <div className="services-page">
      <div className="services-container">
        <div className="services-header">
          <h1>🎯 Campus Services</h1>
          <p>Access all the services and resources you need for campus life</p>
        </div>

        <div className="services-grid">
          {services.map(service => (
            <a key={service.id} href={service.link} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <span className="service-arrow">→</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
