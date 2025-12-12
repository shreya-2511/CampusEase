import React, { useState } from 'react';
import '../assets/servicesStyle/Clubs.css';

const clubs = [
  {
    name: "English Literary & Debating Club",
    image: "https://img.icons8.com/color/96/000000/microphone.png",
    description: "Conducts events on speaking (Poetry Slam, JAM, Shipwreck, etc.), debate, word games, and writing.",
    details: {
      fullDescription: "The English Literary & Debating Club is one of the most active clubs on campus. We organize weekly poetry slams, debate competitions, and creative writing workshops. Our signature events include JAM (Just A Minute), Shipwreck debates, and the annual Literary Festival.",
      activities: ["Poetry Slam", "Debate Competitions", "JAM Sessions", "Creative Writing Workshops", "Shipwreck Debates", "Literary Festival"],
      meetingTime: "Every Friday, 5:00 PM - 7:00 PM",
      venue: "Seminar Hall, Main Building"
    },
    members: [
      { name: "Rahul Sharma", role: "President", email: "rahul@campusease.com" },
      { name: "Priya Patel", role: "Vice President", email: "priya@campusease.com" },
      { name: "Amit Kumar", role: "Coordinator", email: "amit@campusease.com" },
      { name: "Sneha Singh", role: "Treasurer", email: "sneha@campusease.com" },
      { name: "50+ Active Members", role: "Members", email: "" }
    ],
    achievements: [
      { year: "2024", title: "National Debate Championship - 1st Place", description: "Won the inter-IIT debate competition" },
      { year: "2024", title: "Poetry Slam Winner", description: "Campus-wide poetry competition" },
      { year: "2023", title: "Best Literary Club Award", description: "Recognized by the student council" }
    ]
  },
  {
    name: "Legends in The Making (LITM)",
    image: "https://img.icons8.com/color/96/000000/dancing.png",
    description: "Stage dance club performing styles like Hip Hop, Waacking, etc., and organizing events like Kryptoes and Footloose.",
    details: {
      fullDescription: "LITM is the premier dance club specializing in contemporary dance forms. We focus on Hip Hop, Waacking, Popping, and Locking. Regular practice sessions, choreography workshops, and performances at major campus events.",
      activities: ["Hip Hop Classes", "Waacking Workshops", "Battle Practice", "Kryptoes Event", "Footloose Competition", "Flash Mobs"],
      meetingTime: "Monday to Friday, 6:00 PM - 8:00 PM",
      venue: "Dance Studio, Sports Complex"
    },
        members: [
      { name: "Kavya Reddy", role: "Coordinator", email: "kavya@campusease.com" },
      { name: "Rohan Desai", role: "Co-Coordinator", email: "rohan@campusease.com" },
      { name: "35+ Book Lovers", role: "Members", email: "" }
    ],
    achievements: [
      { year: "2024", title: "200+ Books Read", description: "Collective reading achievement" },
      { year: "2024", title: "Best Book Club", description: "Campus excellence award" },
      { year: "2023", title: "Author Meet Success", description: "Hosted renowned authors" }
    ]
  },
  {
    name: "Book Club",
    image: "https://img.icons8.com/color/96/000000/books.png",
    description: "Dive into classics and contemporary gems. Celebrate the joy of reading and discussions.",
    details: {
      fullDescription: "A community of book lovers exploring literature from classics to contemporary bestsellers. Monthly book selections, reading challenges, author meet-ups, and engaging discussions on diverse genres.",
      activities: ["Monthly Book Readings", "Author Interactions", "Book Reviews", "Reading Challenges", "Library Sessions", "Book Exchange Program"],
      meetingTime: "Every Saturday, 4:00 PM - 6:00 PM",
      venue: "Central Library Discussion Room"
    },
    members: [
      { name: "Kavya Reddy", role: "Coordinator", email: "kavya@campusease.com" },
      { name: "Rohan Desai", role: "Co-Coordinator", email: "rohan@campusease.com" },
      { name: "35+ Book Lovers", role: "Members", email: "" }
    ],
    achievements: [
      { year: "2024", title: "200+ Books Read", description: "Collective reading achievement" },
      { year: "2024", title: "Best Book Club", description: "Campus excellence award" },
      { year: "2023", title: "Author Meet Success", description: "Hosted renowned authors" }
    ]
  },
  {
    name: "Book Club",
    image: "https://img.icons8.com/color/96/000000/books.png",
    description: "Dive into classics and contemporary gems. Celebrate the joy of reading and discussions.",
    links: {
      details: "#",
      members: "#",
      achievements: "#"
    }
  },
  {
    name: "Music Club (Manthan)",
    image: "https://img.icons8.com/color/96/000000/musical-notes.png",
    description: "From classical to rock. Hosts Alive, Aaroh, January Jam, workshops, and more.",
    links: {
      details: "#",
      members: "#",
      achievements: "#"
    }
  },
  {
    name: "Fine Arts Club",
    image: "https://img.icons8.com/color/96/000000/paint-palette.png",
    description: "Art workshops, nationwide competitions, face painting, and a campus art gallery.",
    links: {
      details: "#",
      members: "#",
      achievements: "#"
    }
  },
  {
    name: "FotoFreaks (Photography)",
    image: "https://img.icons8.com/color/96/000000/camera.png",
    description: "Workshops, photowalks, and creative poster/design sessions.",
    links: {
      details: "#",
      members: "#",
      achievements: "#"
    }
  },
  {
    name: "Quiz Club",
    image: "https://img.icons8.com/color/96/000000/question-mark.png",
    description: "Hosts Nirvana quiz fest, department quizzes, and campus quiz events.",
    links: {
      details: "#",
      members: "#",
      achievements: "#"
    }
  },
  {
    name: "Hindi Literature Club",
    image: "https://img.icons8.com/color/96/000000/hindi.png",
    description: "Celebrates Hindi, Urdu, regional literature—shayari, poems, and stories.",
    links: {
      details: "#",
      members: "#",
      achievements: "#"
    }
  },
  {
    name: "We The Crew (Street Dance)",
    image: "https://img.icons8.com/color/96/000000/street-dance.png",
    description: "Focus on hip hop, popping, locking. Group battles, workshops.",
    links: {
      details: "#",
      members: "#",
      achievements: "#"
    }
  },
  {
    name: "Mic.Drop (Public Speaking)",
    image: "https://img.icons8.com/color/96/000000/public-speaking.png",
    description: "Toastmasters-Inspired: structured speeches, debates, leadership practice.",
    links: {
      details: "#",
      members: "#",
      achievements: "#"
    }
  },
  {
    name: "Dramatics Club",
    image: "https://img.icons8.com/color/96/000000/theatre-mask.png",
    description: "Stage plays, street/nukkad nataks, monoacts, mime, improvisation.",
    links: {
      details: "#",
      members: "#",
      achievements: "#"
    }
  },
  {
    name: "Lights Camera ISM (Film)",
    image: "https://img.icons8.com/color/96/000000/video.png",
    description: "Reels, skits, and filmmaking. Content creation for campus life.",
    links: {
      details: "#",
      members: "#",
      achievements: "#"
    }
  },
  {
    name: "Live Talks ISM (LTI)",
    image: "https://img.icons8.com/color/96/000000/podcast--v1.png",
    description: "Interviews, podcasts and events like PodFest, Box of Memories.",
    links: {
      details: "#",
      members: "#",
      achievements: "#"
    }
  },
];
const ClubsAndActivities = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ type: '', club: null });

  const openModal = (type, club) => {
    setModalContent({ type, club });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalContent({ type: '', club: null });
  };

  const renderModalContent = () => {
    const { type, club } = modalContent;
    if (!club) return null;

    switch (type) {
      case 'details':
        return (
          <div className="modal-content-body">
            <h2>{club.name}</h2>
            <img src={club.image} alt={club.name} style={{ width: '100px', marginBottom: '20px' }} />
            <h3>About</h3>
            <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '20px' }}>
              {club.details?.fullDescription || club.description}
            </p>
            {club.details?.activities && (
              <>
                <h3>Activities</h3>
                <ul style={{ fontSize: '15px', lineHeight: '1.8', marginBottom: '20px' }}>
                  {club.details.activities.map((activity, idx) => (
                    <li key={idx}>{activity}</li>
                  ))}
                </ul>
              </>
            )}
            {club.details?.meetingTime && (
              <div style={{ marginBottom: '15px' }}>
                <h3>Meeting Schedule</h3>
                <p style={{ fontSize: '15px' }}>{club.details.meetingTime}</p>
              </div>
            )}
            {club.details?.venue && (
              <div>
                <h3>Venue</h3>
                <p style={{ fontSize: '15px' }}>{club.details.venue}</p>
              </div>
            )}
          </div>
        );

      case 'members':
        return (
          <div className="modal-content-body">
            <h2>{club.name} - Members</h2>
            <div style={{ marginTop: '30px' }}>
              {club.members?.map((member, idx) => (
                <div key={idx} style={{
                  padding: '15px',
                  marginBottom: '10px',
                  background: '#f5f5f5',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <h3 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>{member.name}</h3>
                    <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>{member.role}</p>
                  </div>
                  {member.email && (
                    <a href={`mailto:${member.email}`} style={{
                      padding: '8px 16px',
                      background: '#2196F3',
                      color: 'white',
                      borderRadius: '5px',
                      textDecoration: 'none',
                      fontSize: '14px'
                    }}>Contact</a>
                  )}
                </div>
              )) || <p>Member information coming soon!</p>}
            </div>
          </div>
        );

      case 'achievements':
        return (
          <div className="modal-content-body">
            <h2>{club.name} - Achievements</h2>
            <div style={{ marginTop: '30px' }}>
              {club.achievements?.map((achievement, idx) => (
                <div key={idx} style={{
                  padding: '20px',
                  marginBottom: '15px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  borderRadius: '10px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                }}>
                  <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>
                    {achievement.year}
                  </div>
                  <h3 style={{ margin: '0 0 10px 0', fontSize: '20px' ,color: 'white'}}>{achievement.title}</h3>
                  <p style={{ margin: 0, fontSize: '15px', opacity: 0.9 }}>{achievement.description}</p>
                </div>
              )) || <p>Achievement information coming soon!</p>}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <div className="clubs-header">
        <h1>Campus Clubs & Activities</h1>
        <p>Discover, join, and participate in IIT (ISM) Dhanbad's vibrant club and activities scene!</p>
        <a href="https://www.iitism.ac.in/student-activities" target="_blank" rel="noopener noreferrer" className="clubs-link">
          Full Official List
        </a>
      </div>
      <div className="clubs-grid">
        {clubs.map((club, i) => (
          <div key={i} className="club-card">
            <img className="club-img" src={club.image} alt={club.name} />
            <div className="club-content">
              <h2>{club.name}</h2>
              <p>{club.description}</p>
              <div className="club-btn-row">
                <button onClick={() => openModal('details', club)} className="club-btn">Details</button>
                <button onClick={() => openModal('members', club)} className="club-btn">Members</button>
                <button onClick={() => openModal('achievements', club)} className="club-btn">Achievements</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Full Screen Modal */}
      {modalOpen && (
        <div className="club-modal-overlay" onClick={closeModal}>
          <div className="club-modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="club-modal-close" onClick={closeModal}>×</button>
            <div className="club-modal-scroll">
              {renderModalContent()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClubsAndActivities;
