# 🎓 CampusEase

Full-stack MERN campus management system for students and faculty.

## Tech Stack

### Backend
- **MongoDB Atlas** - Cloud database with Mongoose ODM
- **Express.js** - RESTful API server
- **Node.js** - JavaScript runtime environment
- **JWT** - Secure authentication
- **Bcrypt.js** - Password hashing

### Frontend
- **React.js 18** - Component-based UI
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Custom styling with responsive design
- **Context API** - State management

## 📋 Prerequisites

- Node.js (v14+)
- MongoDB Atlas account
- npm or yarn

## ⚙️ Installation

```bash
# Clone and install
git clone <repository-url>
cd campusease

# Server setup
cd server
npm install

# Create config/config.env file
touch config/config.env
```

Add the following environment variables to `config/config.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=30d
NODE_ENV=development
```

```bash
# Client setup
cd ../client
npm install
```

## Run Application

### Start Backend Server
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend
```bash
cd client
npm start
# Client runs on http://localhost:3000
```

### Run Both Concurrently (from root)
```bash
npm run dev
```

## ✨ Features

### 🔐 Authentication
- JWT-based authentication with bcrypt hashing
- Role-based access (Student/Faculty)
- Protected routes with middleware
- User profiles with photo upload

### 👨‍🎓 Student
- **Dashboard** - Enrolled courses and events overview
- **Courses** - Browse and enroll/unenroll with automatic tracking
- **Events** - Register for campus events 
- **Schedule** - View class timetables by department/semester
- **Services**
  - Marketplace for buying/selling items
  - Lost & Found reporting system
  - Interactive clubs directory with modals
  - Complaints and feedback system

### 👨‍🏫 Faculty
- **Dashboard** - View assigned courses and student statistics
- **Events** - Create, update, and delete campus events
- **Students** - Manage enrolled students in courses


## 📁 Project Structure

```
campusease/
├── client/                    # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── assets/           # CSS, images, icons
│       │   ├── styles/       # Page-specific styles
│       │   └── servicesStyle/# Service page styles
│       ├── components/       # Reusable components
│       │   ├── auth/         # Login, Register, ProfilePhoto
│       │   ├── common/       # Navbar, Footer, Modal, Sidebar
│       │   ├── courses/      # Course components
│       │   ├── dashboard/    # Dashboard widgets
│       │   ├── notifications/# Notification panel
│       │   └── schedule/     # Calendar components
│       ├── context/          # React Context
│       │   ├── AuthContext.js
│       │   └── ThemeContext.js
│       ├── hooks/            # Custom React hooks
│       ├── pages/            # Page components
│       │   ├── StudentDashboard.js
│       │   ├── FacultyDashboard.js
│       │   ├── CoursesPage.js
│       │   ├── EventsPage.js
│       │   ├── SchedulePage.js
│       │   ├── ServicesPage.js
│       │   ├── ResourcesPage.js
│       │   ├── ProfilePage.js
│       │   ├── Clubs.js
│       │   ├── Sell.js
│       │   └── LostFound.js
│       ├── services/         # API service layer
│       │   ├── api.js        # Centralized API exports
│       │   ├── authService.js
│       │   ├── courseService.js
│       │   └── eventService.js
│       ├── utils/            # Helper functions
│       ├── App.js            # Main app with routing
│       └── index.js          # Entry point
│
└── server/                   # Express backend
    ├── config/
    │   ├── config.env        # Environment variables
    │   └── db.js             # MongoDB connection
    ├── controllers/          # Request handlers
    │   ├── authController.js
    │   ├── courseController.js
    │   ├── eventController.js
    │   ├── userController.js
    │   ├── scheduleController.js
    │   ├── announcementController.js
    │   ├── lostFoundController.js
    │   └── sellController.js
    ├── middleware/
    │   ├── authMiddleware.js    # JWT verification
    │   ├── roleMiddleware.js    # Role-based access
    │   └── errorMiddleware.js   # Error handling
    ├── models/               # Mongoose schemas
    │   ├── User.js           # Users with role-specific fields
    │   ├── Course.js         # Courses with enrollments
    │   ├── Event.js          # Events with registrations
    │   ├── Schedule.js       # Class schedules
    │   ├── Announcement.js   # Campus announcements
    │   ├── Notification.js   # User notifications
    │   ├── LostFound.js      # Lost & found items
    │   └── itemListing.js    # Marketplace items
    ├── routes/               # API routes
    │   ├── authRoutes.js
    │   ├── courseRoutes.js
    │   ├── eventRoutes.js
    │   ├── userRoutes.js
    │   ├── scheduleRoutes.js
    │   ├── announcementRoutes.js
    │   ├── lostFoundRoutes.js
    │   └── sell.js
    ├── utils/
    │   ├── emailService.js   # Email utilities
    │   └── generateToken.js  # JWT generation
    ├── createRoleUsers.js    # Test user creation script
    ├── resetPassword.js      # Password reset utility
    └── server.js             # Server entry point
```

## API Endpoints

| Endpoint | Methods | Description |
|----------|---------|-------------|
| `/api/auth` | POST | Register, Login |
| `/api/users/profile` | GET, PUT | User profile management |
| `/api/courses` | GET | Browse courses |
| `/api/courses/:id/enroll` | POST, DELETE | Enroll/unenroll |
| `/api/events` | GET, POST, PUT, DELETE | Event management |
| `/api/events/:id/register` | POST | Event registration |
| `/api/faculty/stats` | GET | Faculty dashboard data |
| `/api/faculty/courses` | GET | Assigned courses |
| `/api/faculty/students` | GET | Enrolled students |
| `/api/sell` | GET, POST | Marketplace items |
| `/api/lostfound` | GET, POST | Lost & found items |

## 🔑 Key Implementation

- **Bidirectional Enrollment**: MongoDB `$addToSet`/`$pull` for course/event tracking in both directions
- **JWT Authentication**: Secure token-based auth with bcrypt hashing
- **Role Middleware**: Route protection based on student/faculty roles
- **Responsive Design**: Mobile-first CSS with smooth animations and modals

## 📄 License

MIT License

---

**CampusEase** • IIT (ISM) Dhanbad