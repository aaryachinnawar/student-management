# Student Management System

A full-stack application for managing student information with a Spring Boot backend and React frontend.

## Project Structure

```
StudentManagementApplicationSystem/
├── backend/              # Spring Boot REST API
│   ├── src/
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
├── frontend/             # React.js Web Application
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── README.md
```

## Prerequisites

- **Java 21+** (for backend)
- **Node.js 16+** and **npm** (for frontend)
- **MySQL 8.0+** (running on localhost:3306)

## Database Setup

Make sure MySQL is running and create the database:

```sql
CREATE DATABASE IF NOT EXISTS student_management;
```

The application will automatically create the `students` table on first run.

## Backend Setup

### 1. Navigate to backend directory
```bash
cd backend
```

### 2. Build the project
```bash
mvn clean install
```

### 3. Run the application
```bash
java -jar target/StudentManagementApplicationSystem-0.0.1-SNAPSHOT.jar
```

The backend will start on **http://localhost:8080**

### Backend Configuration

Edit `src/main/resources/application.properties` to change database credentials:

```properties
spring.datasource.username=root
spring.datasource.password=Aarya@123
spring.datasource.url=jdbc:mysql://localhost:3306/student_management?createDatabaseIfNotExist=true
```

## Frontend Setup

### 1. Navigate to frontend directory
```bash
cd frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

The frontend will start on **http://localhost:3000**

### 4. Build for production
```bash
npm run build
```

## API Endpoints

### Base URL: `http://localhost:8080/api/students`

- **GET** `/api/students` - Get all students
- **POST** `/api/students` - Create a new student
- **GET** `/api/students/{id}` - Get student by ID
- **PUT** `/api/students/{id}` - Update student
- **DELETE** `/api/students/{id}` - Delete student

### Request Body Example (POST/PUT):
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "age": 20,
  "course": "Computer Science"
}
```

## Running Both Applications

### Terminal 1 - Backend:
```bash
cd backend
java -jar target/StudentManagementApplicationSystem-0.0.1-SNAPSHOT.jar
```

### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

Then open your browser and go to **http://localhost:3000**

## Features

✅ Create student records
✅ View all students in a table
✅ Delete student records
✅ Responsive UI with React
✅ RESTful API with Spring Boot
✅ MySQL database integration
✅ CORS enabled for cross-origin requests

## Technologies

### Backend
- Spring Boot 4.0.1
- Spring Data JPA
- Hibernate
- MySQL Connector/J
- Maven

### Frontend
- React 18
- Vite 4
- CSS3

## Troubleshooting

### Port 8080 already in use
```bash
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

### Port 3000 already in use
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### CORS errors
The backend has CORS enabled for all origins. If issues persist, check the WebConfig.java file.

### MySQL connection failed
Ensure MySQL is running and the credentials in `application.properties` are correct.

## Project Statistics

- **Backend**: 6 Java classes + Configuration
- **Frontend**: 4 React components + 1 API service
- **Database**: 1 MySQL table (students)

## License

This project is open source and available for educational purposes.
