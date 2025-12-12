import React, { useState } from 'react';
import '../assets/styles/Schedule.css';

const SchedulePage = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('IT Department');
  const [selectedSemester, setSelectedSemester] = useState('Semester 5');

  const timeSlots = [
    '09:10 AM to 10:10 AM',
    '10:10 AM to 11:10 AM',
    '11:10 AM to 12:10 PM (Break)',
    '12:10 PM to 01:10 PM',
    '01:10 PM to 02:10 PM',
    '02:10 PM to 03:10 PM',
    '03:10 PM to 04:10 PM'
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Sample schedule data
  const scheduleData = {
    'IT Department': {
      'Monday': {
        '09:10 AM to 10:10 AM': { code: 'IT265', location: '(CUR) - 125' },
        '10:10 AM to 11:10 AM': { code: 'IT263', location: '(RVP) - 125' },
        '12:10 PM to 01:10 PM': { code: 'IT261', location: '(ARP) - 125' }
      },
      'Tuesday': {
        '09:10 AM to 10:10 AM': [
          { code: 'A: MA262', location: '(HSI) - 109', duration: '2 hour Session' },
          { code: 'B: IT261', location: '(SYS/ARP) - 105', duration: '2 hour Session' },
          { code: 'C: MA262', location: '(HSI) - 110', duration: '2 hour Session' }
        ],
        '10:10 AM to 11:10 AM': { code: 'D: IT265', location: '(JFM) - 108', duration: '2 hour Session' },
        '12:10 PM to 01:10 PM': { code: 'IT265', location: '(CUR) - 125' }
      },
      'Wednesday': {
        '09:10 AM to 10:10 AM': { code: 'IT265', location: '(CUR) - 125' },
        '10:10 AM to 11:10 AM': { code: 'IT261', location: '(ARP) - 125' },
        '12:10 PM to 01:10 PM': { code: 'IT264', location: '(DIP PATEL) - 229', duration: '2 hour Session' }
      },
      'Thursday': {
        '09:10 AM to 10:10 AM': { code: 'IT263', location: '(RVP) - 125' },
        '10:10 AM to 11:10 AM': { code: 'MA262', location: '(VPN) - 125' },
        '12:10 PM to 01:10 PM': [
          { code: 'A: IT263', location: '(PC) - 108', duration: '2 hour Session' },
          { code: 'B: MA262', location: '(HSI) - 109', duration: '2 hour Session' },
          { code: 'C: IT265', location: '' }
        ]
      },
      'Friday': {
        '09:10 AM to 10:10 AM': { code: 'IT265', location: '(CUR) - 125' },
        '10:10 AM to 11:10 AM': { code: 'MA262', location: '(VPN) - 125' },
        '12:10 PM to 01:10 PM': { code: 'HS111.03 A', location: '(CD) - 125' }
      },
      'Saturday': {}
    }
  };

    const departments = ['IT Department', 'CS Department', 'ECE Department', 'Mechanical Department'];
    const semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8'];

  const getCellContent = (day, time) => {
    const cell = scheduleData[selectedDepartment]?.[day]?.[time];
    if (!cell) return null;

    if (Array.isArray(cell)) {
      return (
        <div className="multi-session">
          {cell.map((session, idx) => (
            <div key={idx} className="session-item">
              <span className="course-code">{session.code}</span>
              <span className="course-location">{session.location}</span>
              {session.duration && <span className="session-duration">{session.duration}</span>}
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="single-session">
        <span className="course-code">{cell.code}</span>
        <span className="course-location">{cell.location}</span>
        {cell.duration && <span className="session-duration">{cell.duration}</span>}
      </div>
    );
  };

  return (
    <div className="schedule-page">
      <div className="schedule-container">
        <div className="schedule-header">
          <h1>📅 Class Schedule</h1>
          <p>Weekly timetable view for academic departments</p>
        </div>

        <div className="selectors-row">
            {/* Department Selector */}
            <div className="department-selector">
            <label htmlFor="department">Select Department:</label>
            <select 
                id="department"
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="department-dropdown"
            >
                {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
                ))}
            </select>
                </div>
                
            {/* Semester Selector */}
            <div className="semester-selector">
            <label htmlFor="semester">Select Semester:</label>
            <select 
                id="semester"
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="semester-dropdown"
            >
                {semesters.map(sem => (
                <option key={sem} value={sem}>{sem}</option>
                ))}
            </select>
            </div>
        </div>

        {/* Timetable */}
        <div className="timetable-wrapper">
          <table className="timetable">
            <thead>
              <tr>
                <th className="time-column">Time</th>
                {days.map(day => (
                  <th key={day} className="day-column">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map((time, index) => (
                <tr key={index} className={time.includes('Break') ? 'break-row' : ''}>
                  <td className="time-cell">
                    {time.includes('Break') ? (
                      <>
                        <div>{time.split('(')[0]}</div>
                        <span className="break-label">(Break)</span>
                      </>
                    ) : (
                      time
                    )}
                  </td>
                  {days.map(day => (
                    <td key={day} className="schedule-cell">
                      {getCellContent(day, time)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SchedulePage;
