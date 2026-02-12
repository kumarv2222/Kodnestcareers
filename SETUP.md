# KodNestCareers - Setup & Deployment Guide

## 🎯 Project Overview

KodNestCareers is a fully scaffolded MVP for a Job Notification Tracker Platform with:
- ✅ React + TypeScript + Vite frontend
- ✅ Spring Boot + Java 17 backend
- ✅ PostgreSQL database configuration
- ✅ JWT authentication
- ✅ Docker containerization
- ✅ Git version control

## 📁 Project Structure

```
kodnestcareers/
├── frontend/              # React application
│   ├── src/
│   │   ├── pages/        # All page components
│   │   ├── layouts/      # Layout components
│   │   ├── routes/       # Routing configuration
│   │   ├── services/     # API services
│   │   ├── store/        # State management (Zustand)
│   │   ├── types/        # TypeScript types
│   │   ├── constants/    # App constants
│   │   └── ...
│   ├── Dockerfile
│   └── package.json
│
├── backend/              # Spring Boot application
│   ├── src/main/java/com/kodnestcareers/
│   │   ├── auth/        # Authentication module
│   │   ├── user/        # User management
│   │   ├── jobs/        # Job modules (tracking, matching, etc.)
│   │   ├── resume/      # Resume management
│   │   ├── readiness/   # Career readiness
│   │   ├── config/      # Configuration classes
│   │   ├── common/      # Common utilities
│   │   └── ...
│   ├── Dockerfile
│   └── pom.xml
│
├── docker-compose.yml    # Container orchestration
├── README.md
└── .gitignore

```

## 🚀 Quick Start

### Prerequisites

Ensure you have the following installed:
- **Node.js** 18+ and npm
- **Java** 17+
- **Maven** 3.8+
- **Docker** and Docker Compose (optional)
- **PostgreSQL** (or use Docker)

### 1. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will be available at: **http://localhost:5173**

### 2. Backend Setup

#### Option A: With Local PostgreSQL

1. Install and start PostgreSQL
2. Create database:
```sql
CREATE DATABASE kodnestcareers;
```

3. Update `backend/.env` with your database credentials

4. Run the backend:
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend will be available at: **http://localhost:8080/api**

#### Option B: With Docker Compose (Recommended)

```bash
# From project root
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- Backend on port 8080
- pgAdmin on port 5050

### 3. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080/api
- **Health Check**: http://localhost:8080/api/health
- **pgAdmin**: http://localhost:5050 (admin@kodnestcareers.com / admin)

## 🔧 Development

### Frontend Development

```bash
cd frontend

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Backend Development

```bash
cd backend

# Clean and build
mvn clean install

# Run application
mvn spring-boot:run

# Run tests
mvn test

# Skip tests during build
mvn clean install -DskipTests
```

## 🐳 Docker Deployment

### Build and Run All Services

```bash
# Build and start all containers
docker-compose up --build -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

### Individual Service Management

```bash
# Build frontend only
cd frontend
docker build -t kodnestcareers-frontend .

# Build backend only
cd backend
docker build -t kodnestcareers-backend .
```

## 🔐 Environment Variables

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

### Backend (.env)
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=kodnestcareers
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=your-256-bit-secret-key-change-this-in-production
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Health Check
- `GET /api/health` - Service health status

## 🏗️ Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Zustand
- **HTTP Client**: Axios with interceptors
- **Authentication**: JWT token storage

### Backend Architecture
- **Framework**: Spring Boot 3.2.2
- **Language**: Java 17
- **Build Tool**: Maven
- **Database**: PostgreSQL with JPA/Hibernate
- **Security**: Spring Security + JWT
- **Architecture**: Modular monolith with layered structure

### Module Structure (Backend)
Each module follows a consistent pattern:
```
module/
├── controller/    # REST endpoints
├── service/       # Business logic
├── repository/    # Data access
├── entity/        # JPA entities
└── dto/          # Data transfer objects
```

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm test
```

### Backend Tests
```bash
cd backend
mvn test
```

## 📦 Build for Production

### Frontend
```bash
cd frontend
npm run build
# Output: frontend/dist/
```

### Backend
```bash
cd backend
mvn clean package
# Output: backend/target/*.jar
```

## 🔄 Git Workflow

The project is already initialized with Git. Current commits:
1. ✅ Initialize project structure
2. ✅ Add frontend dependencies and build configuration

### To push to remote:

```bash
# Add remote repository
git remote add origin <your-repo-url>

# Push to main branch
git branch -M main
git push -u origin main
```

## 🛠️ Troubleshooting

### Frontend Issues

**Port 5173 already in use:**
```bash
# Change port in vite.config.ts
server: {
  port: 3000
}
```

**Build errors:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Backend Issues

**Database connection failed:**
- Verify PostgreSQL is running
- Check credentials in `.env`
- Ensure database exists

**Port 8080 already in use:**
```yaml
# Change in application.yml
server:
  port: 8081
```

**Maven build fails:**
```bash
mvn clean install -U
```

## 📚 Next Steps

### Immediate Tasks
1. ✅ Project structure created
2. ✅ Authentication system scaffolded
3. ✅ Docker configuration ready
4. ⏳ Implement job tracking logic
5. ⏳ Add resume upload functionality
6. ⏳ Build notification system
7. ⏳ Create admin dashboard

### Future Enhancements
- Email notifications
- Job scraping scheduler
- Advanced matching algorithms
- Analytics dashboard
- Mobile responsive design
- API documentation (Swagger)
- CI/CD pipeline
- Unit and integration tests

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Commit with meaningful messages
5. Push and create pull request

## 📄 License

MIT License - See LICENSE file for details

## 👥 Team

KodNest Development Team

---

**Status**: ✅ MVP Foundation Complete
**Last Updated**: 2026-02-12
