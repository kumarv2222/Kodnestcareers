# KodNestCareers - Job Notification Tracker Platform

## Overview
KodNestCareers is an intelligent job notification tracker platform that helps users stay updated with relevant job opportunities through smart matching and automated notifications.

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Axios for API calls

### Backend
- Java 17
- Spring Boot 3.x
- Maven
- PostgreSQL
- JWT Authentication
- REST APIs

### DevOps
- Docker & Docker Compose
- PostgreSQL Database
- pgAdmin (optional)

## Project Structure

```
kodnestcareers/
├── frontend/          # React + TypeScript + Vite
├── backend/           # Spring Boot + Java
├── docker-compose.yml # Container orchestration
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- Java 17+
- Maven 3.8+
- Docker & Docker Compose
- PostgreSQL (or use Docker)

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on: `http://localhost:5173`

### Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend will run on: `http://localhost:8080`

### Docker Setup

Run the entire stack with Docker:

```bash
docker-compose up -d
```

This will start:
- Backend service on port 8080
- PostgreSQL on port 5432
- pgAdmin on port 5050 (optional)

## Environment Variables

### Backend (.env)
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=kodnestcareers
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=your-secret-key
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:8080/api
```

## API Documentation

Once running, access:
- API Base: `http://localhost:8080/api`
- Health Check: `http://localhost:8080/api/health`

## Features (MVP)

- ✅ User Authentication (JWT)
- ✅ Job Tracking
- ✅ Resume Management
- ✅ Readiness Assessment
- ✅ Notification System
- ✅ Dashboard Analytics

## Development

### Frontend Development
```bash
cd frontend
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
```

### Backend Development
```bash
cd backend
mvn clean install           # Build
mvn spring-boot:run         # Run
mvn test                    # Run tests
```

## License
MIT

## Contributors
KodNest Team
