# College Event Management Platform

A full-stack event management system for colleges with role-based access control, event registration, and analytics.

## 🚀 Features

### Authentication & Authorization
- ✅ User Registration & Login
- ✅ Role-based Access (Admin & Student)
- ✅ JWT Token Authentication
- ✅ Protected Routes

### Event Management (Admin)
- ✅ Create Events (Title, Date, Venue, Description, Seats)
- ✅ Edit Events
- ✅ Delete Events
- ✅ View All Events

### Registration System
- ✅ Student Registration for Events
- ✅ Seat Availability Check
- ✅ Auto-Confirmation
- ✅ Cancel Registration

### Dashboard
- ✅ Total Events Count
- ✅ Total Participations
- ✅ Upcoming Events List
- ✅ Role-specific Views

### Reports & Analytics (Admin)
- ✅ Event Analytics (Occupancy Rate, Registrations)
- ✅ Download Participant List (JSON format)
- ✅ Real-time Statistics

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React.js** - UI library
- **Axios** - HTTP client
- **CSS3** - Styling

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Jenkins** - CI/CD pipeline

## 📁 Project Structure

```
event_management/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Event.js              # Event schema
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   └── eventController.js    # Event logic
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   └── eventRoutes.js        # Event endpoints
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT verification
│   ├── server.js                 # Entry point
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   └── CreateEvent.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── api.js                # API calls
│   │   └── index.js
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
├── Jenkinsfile
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB
- Docker & Docker Compose (optional)

### Installation

#### Option 1: Manual Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd event_management
```

2. **Setup Backend**
```bash
cd backend
npm install
```

Create `.env` file:
```env
MONGO_URI=mongodb://localhost:27017/event_management
JWT_SECRET=your-secret-key
PORT=5000
```

Start backend:
```bash
npm start
```

3. **Setup Frontend**
```bash
cd frontend
npm install
```

Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm start
```

#### Option 2: Docker Setup

```bash
docker-compose up --build
```

This will start:
- MongoDB on port 27017
- Backend on port 5000
- Frontend on port 3000

## 📡 API Endpoints

### Authentication
```
POST /api/auth/register    - Register user
POST /api/auth/login       - Login user
```

### Events
```
GET    /api/events                    - Get all events
GET    /api/events/:id                - Get single event
POST   /api/events/create             - Create event (Admin)
PUT    /api/events/:id                - Update event (Admin)
DELETE /api/events/:id                - Delete event (Admin)
POST   /api/events/:id/register       - Register for event
POST   /api/events/:id/cancel         - Cancel registration
GET    /api/events/dashboard          - Get dashboard stats
GET    /api/events/analytics          - Get analytics (Admin)
GET    /api/events/:id/participants   - Download participants (Admin)
```

## 👥 User Roles

### Admin
- Create, edit, delete events
- View all registrations
- Access analytics
- Download participant lists

### Student
- View all events
- Register for events
- Cancel registrations
- View personal dashboard

## 🔐 Authentication Flow

1. User registers/logs in
2. Server generates JWT token
3. Token stored in localStorage
4. Token sent with each API request
5. Middleware verifies token
6. Role-based access control applied

## 📊 Dashboard Features

### Student Dashboard
- Total events available
- Personal participations count
- Upcoming events list
- Register/Cancel buttons

### Admin Dashboard
- Total events created
- Total participations across all events
- Upcoming events
- Event analytics table
- Create/Edit/Delete controls

## 🐳 Docker Deployment

### Build and Run
```bash
docker-compose up --build
```

### Stop Services
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs -f
```

## 🔄 CI/CD Pipeline (Jenkins)

The Jenkinsfile includes:
1. **Checkout** - Pull code from repository
2. **Install Dependencies** - Backend & Frontend
3. **Run Tests** - Automated testing
4. **Build Docker Images** - Create containers
5. **Push to Registry** - Upload images
6. **Deploy** - Start services

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📝 Environment Variables

### Backend (.env)
```env
MONGO_URI=mongodb://localhost:27017/event_management
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🔧 Configuration

### MongoDB Connection
Edit `backend/config/db.js` to change database settings.

### JWT Secret
Change `JWT_SECRET` in production for security.

### Port Configuration
Modify ports in `docker-compose.yml` if needed.

## 📈 Future Enhancements

- [ ] Email notifications for registrations
- [ ] QR code for event check-in
- [ ] Payment integration
- [ ] Event categories/tags
- [ ] Search and filter events
- [ ] User profile management
- [ ] Event feedback system
- [ ] Export reports to PDF/Excel

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Your Name - [Your Email]

## 🙏 Acknowledgments

- MongoDB Documentation
- React Documentation
- Express.js Documentation
- Docker Documentation