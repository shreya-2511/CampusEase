// import React, { useState } from 'react';
// import Navbar from '../components/Navbar';
// import Footer from '../components/Footer';
// import '../assets/styles/Resources.css';

// const ResourcesPage = () => {
//   const [activeTab, setActiveTab] = useState('library');
//   const [selectedSemester, setSelectedSemester] = useState(null);
//   const [selectedSubject, setSelectedSubject] = useState(null);
//   const [showSubjectModal, setShowSubjectModal] = useState(false);
//   const [showUnitsModal, setShowUnitsModal] = useState(false);
//   const [resourceType, setResourceType] = useState('');

//   // Semester data
//   const semesters = [
//     { id: 1, name: 'Semester 1', resources: 45 },
//     { id: 2, name: 'Semester 2', resources: 52 },
//     { id: 3, name: 'Semester 3', resources: 48 },
//     { id: 4, name: 'Semester 4', resources: 55 },
//     { id: 5, name: 'Semester 5', resources: 50 },
//     { id: 6, name: 'Semester 6', resources: 42 }
//   ];

//   // Subjects per semester
//   const subjects = {
//     4: [
//       { code: 'DCN', name: 'Data Communication Networks' },
//       { code: 'DAA', name: 'Design and Analysis of Algorithms' },
//       { code: 'Python', name: 'Python Programming' },
//       { code: 'DBMS', name: 'Database Management Systems' },
//       { code: 'SE', name: 'Software Engineering' }
//     ]
//   };

//   // Units per subject
//   const units = {
//     'DCN': [
//       { id: 1, name: 'Unit 1', title: 'Introduction to Networks' },
//       { id: 2, name: 'Unit 2', title: 'OSI Model' },
//       { id: 3, name: 'Unit 3', title: 'Network Protocols' },
//       { id: 4, name: 'Unit 4', title: 'TCP/IP' },
//       { id: 5, name: 'Unit 5', title: 'Network Security' }
//     ],
//     'DAA': [
//       { id: 1, name: 'Unit 1', title: 'Algorithm Basics' },
//       { id: 2, name: 'Unit 2', title: 'Sorting Algorithms' },
//       { id: 3, name: 'Unit 3', title: 'Divide and Conquer' },
//       { id: 4, name: 'Unit 4', title: 'Dynamic Programming' },
//       { id: 5, name: 'Unit 5', title: 'Graph Algorithms' }
//     ],
//     'Python': [
//       { id: 1, name: 'Unit 1', title: 'Python Basics' },
//       { id: 2, name: 'Unit 2', title: 'Data Structures' },
//       { id: 3, name: 'Unit 3', title: 'OOP in Python' },
//       { id: 4, name: 'Unit 4', title: 'File Handling' },
//       { id: 5, name: 'Unit 5', title: 'Libraries & Frameworks' }
//     ]
//   };

//   const resourceCategories = [
//     { id: 'ebooks', icon: '📚', title: 'E-Books', subtitle: 'Tap to select subject' },
//     { id: 'videos', icon: '🎥', title: 'Video Lectures', subtitle: 'Tap to select subject' },
//     { id: 'papers', icon: '📝', title: 'Previous Year Papers', subtitle: 'Tap to select subject' }
//   ];

//   const handleResourceClick = (type, semesterId) => {
//     setResourceType(type);
//     setSelectedSemester(semesterId);
//     setShowSubjectModal(true);
//   };

//   const handleSubjectSelect = (subject) => {
//     setSelectedSubject(subject);
//     setShowSubjectModal(false);
//     setShowUnitsModal(true);
//   };

//   const handleCloseModals = () => {
//     setShowSubjectModal(false);
//     setShowUnitsModal(false);
//     setSelectedSubject(null);
//   };

//   const getResourceTitle = () => {
//     if (resourceType === 'ebooks') return 'E-Books';
//     if (resourceType === 'videos') return 'Video Lectures';
//     if (resourceType === 'papers') return 'Previous Year Papers';
//     return 'Resources';
//   };

//   return (
//     <div className="resources-page">
//       <Navbar />
      
//       <div className="resources-container">
//         <div className="resources-header">
//           <h1>📚 Campus Resources</h1>
//           <p>Access academic, library, and software resources</p>
//         </div>

//         {/* Tabs */}
//         <div className="resource-tabs">
//           <button
//             className={`tab-btn ${activeTab === 'library' ? 'active' : ''}`}
//             onClick={() => setActiveTab('library')}
//           >
//             Library Resources
//           </button>
//           <button
//             className={`tab-btn ${activeTab === 'software' ? 'active' : ''}`}
//             onClick={() => setActiveTab('software')}
//           >
//             Software
//           </button>
//         </div>

//         {/* Library Resources Content */}
//         {activeTab === 'library' && (
//           <div className="semesters-section">
//             <div className="semesters-grid">
//               {semesters.map(semester => (
//                 <div key={semester.id} className="semester-card">
//                   <h3>{semester.name}</h3>
//                   <p>View all resources</p>
                  
//                   <div className="semester-resources">
//                     {resourceCategories.map(category => (
//                       <button
//                         key={category.id}
//                         className="resource-type-card"
//                         onClick={() => handleResourceClick(category.id, semester.id)}
//                       >
//                         <span className="resource-icon">{category.icon}</span>
//                         <div className="resource-info">
//                           <h4>{category.title}</h4>
//                           <p>{category.subtitle}</p>
//                         </div>
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Software Content */}
//         {activeTab === 'software' && (
//           <div className="software-section">
//             <div className="software-grid">
//               <div className="software-card">
//                 <span className="software-icon">💻</span>
//                 <h3>Development Tools</h3>
//                 <p>IDEs, compilers, and development environments</p>
//                 <button className="btn-download">Download</button>
//               </div>
//               <div className="software-card">
//                 <span className="software-icon">🎨</span>
//                 <h3>Design Software</h3>
//                 <p>Graphic design and multimedia tools</p>
//                 <button className="btn-download">Download</button>
//               </div>
//               <div className="software-card">
//                 <span className="software-icon">📊</span>
//                 <h3>Productivity Suite</h3>
//                 <p>Office applications and productivity tools</p>
//                 <button className="btn-download">Download</button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Subject Selection Modal */}
//       {showSubjectModal && (
//         <div className="modal-overlay" onClick={handleCloseModals}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <button className="modal-close" onClick={handleCloseModals}>×</button>
//             <h2 className="modal-title">{getResourceTitle()} - Choose Subject</h2>
            
//             <div className="subjects-list">
//               {subjects[selectedSemester]?.map(subject => (
//                 <button
//                   key={subject.code}
//                   className="subject-item"
//                   onClick={() => handleSubjectSelect(subject)}
//                 >
//                   {subject.code}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Units Modal */}
//       {showUnitsModal && selectedSubject && (
//         <div className="modal-overlay" onClick={handleCloseModals}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <button className="modal-close" onClick={handleCloseModals}>×</button>
//             <h2 className="modal-title">{selectedSubject.code} - {getResourceTitle()} Units</h2>
            
//             <div className="units-list">
//               {units[selectedSubject.code]?.map(unit => (
//                 <button key={unit.id} className="unit-item">
//                   <span className="unit-name">{unit.name}</span>
//                   <span className="unit-title">{unit.title}</span>
//                 </button>
//               ))}
//             </div>

//             <button className="btn-back" onClick={() => {
//               setShowUnitsModal(false);
//               setShowSubjectModal(true);
//             }}>
//               ← Back to Subjects
//             </button>
//           </div>
//         </div>
//       )}

//       <Footer />
//     </div>
//   );
// };

// export default ResourcesPage;

import React, { useState } from 'react';
import '../assets/styles/Resources.css';

const ResourcesPage = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const resources = [
        {
            id: 1,
            category: 'academic',
            title: 'Study Guides & Notes',
            description: 'Access comprehensive study materials and course notes',
            items: 125,
            icon: '📖'
        },
        {
            id: 2,
            category: 'library',
            title: 'Digital Library',
            description: 'Browse thousands of e-books, journals, and research papers',
            items: 5000,
            icon: '📚'
        },
        {
            id: 3,
            category: 'academic',
            title: 'Research Databases',
            description: 'Access scholarly databases and academic journals',
            items: 50,
            icon: '🔬'
        },
        {
            id: 5,
            category: 'library',
            title: 'Video Lectures',
            description: 'Watch recorded lectures and educational videos',
            items: 300,
            icon: '🎥'
        },
        {
            id: 6,
            category: 'tools',
            title: 'Writing Center',
            description: 'Get help with essays, papers, and writing assignments',
            items: 20,
            icon: '✍️'
        },
        {
            id: 7,
            category: 'tools',
            title: 'Software & Tools',
            description: 'Download educational software and productivity tools',
            items: 45,
            icon: '💻'
        },
        {
            id: 8,
            category: 'academic',
            title: 'Past Exam Papers',
            description: 'Practice with previous years\' examination papers',
            items: 200,
            icon: '📝'
        }
    ];

    const categories = [
        { id: 'all', label: 'All Resources' },
        { id: 'academic', label: 'Academic' },
        { id: 'library', label: 'Library' },
        { id: 'tools', label: 'Tools' }
    ];

    const filteredResources = activeCategory === 'all'
        ? resources
        : resources.filter(r => r.category === activeCategory);

    return (
        <div className="resources-page">
      
            <div className="resources-container">
                <div className="resources-header">
                    <h1>📚 Resources</h1>
                    <p>Access study materials, library resources, and academic support</p>
                </div>

                {/* Category Filters */}
                <div className="category-filters">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Resources Grid */}
                <div className="resources-grid">
                    {filteredResources.map(resource => (
                        <div key={resource.id} className="resource-card">
                            <div className="resource-icon">{resource.icon}</div>
                            <h3 className="resource-title">{resource.title}</h3>
                            <p className="resource-description">{resource.description}</p>
                            <div className="resource-footer">
                                <span className="resource-count">{resource.items} items</span>
                                <button className="btn-access">Access →</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ResourcesPage;

