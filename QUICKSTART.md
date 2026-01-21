# QUICK START GUIDE

## Project Successfully Restructured! ✅

Your Student Management Application has been reorganized with:
- **Backend Folder**: All Spring Boot files
- **Frontend Folder**: React application with Vite

---

## Quick Start (Windows PowerShell)

### Terminal 1 - Start Backend (Port 8080)
```powershell
cd d:\sts-5.0.1.RELEASE\springs\StudentManagementApplication\StudentManagementApplicationSystem\backend
java -jar target/StudentManagementApplicationSystem-0.0.1-SNAPSHOT.jar
```

### Terminal 2 - Start Frontend (Port 3000)
```powershell
cd d:\sts-5.0.1.RELEASE\springs\StudentManagementApplication\StudentManagementApplicationSystem\frontend
npm run dev
```

Then open: **http://localhost:3000**

---

## If Backend JAR Not Found:
```powershell
cd backend
mvn clean package -DskipTests
java -jar target/StudentManagementApplicationSystem-0.0.1-SNAPSHOT.jar
```

---

## Folder Structure

```
StudentManagementApplicationSystem/
│
├── backend/                          # Spring Boot REST API
│   ├── src/
│   │   ├── main/java/com/example/student/
│   │   │   ├── StudentManagementApplicationSystemApplication.java
│   │   │   ├── config/
│   │   │   ├── controller/
│   │   │   ├── model/
│   │   │   ├── repository/
│   │   │   ├── service/
│   │   │   └── exception/
│   │   └── main/resources/
│   │       └── application.properties
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
├── frontend/                         # React Web UI
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.jsx
│   │   │   ├── StudentList.jsx
│   │   │   ├── StudentManagement.jsx
│   │   │   └── *.css (styling)
│   │   ├── services/
│   │   │   └── api.js               # API calls to backend
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
│
└── README.md                         # Full documentation
```

---

## Key Files

### Backend - Main Application
- [backend/src/main/java/com/example/student/StudentManagementApplicationSystemApplication.java]

### Frontend - Main Component
- [frontend/src/components/StudentManagement.jsx]

### API Service
- [frontend/src/services/api.js] - Handles all HTTP requests to backend

### Database Configuration
- [backend/src/main/resources/application.properties]

---

## Features Implemented

✅ Add Students
✅ View All Students (Table View)
✅ Delete Students
✅ Real-time Data Sync
✅ Error Handling
✅ Responsive UI
✅ CORS Enabled
✅ Vite + React (Fast Build)

---

## Dependencies Installed

### Frontend (npm packages):
- React 18.2.0
- React DOM 18.2.0
- Vite 4.3.9
- @vitejs/plugin-react 4.0.0

### Backend (Maven - pom.xml):
- Spring Boot 4.0.1
- Spring Data JPA
- MySQL Connector/J
- Lombok
- Hibernate

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 8080 in use | `taskkill /PID <pid> /F` or change in application.properties |
| Port 3000 in use | `taskkill /PID <pid> /F` or change in vite.config.js |
| MySQL connection failed | Check MySQL running & credentials in application.properties |
| Frontend can't connect to backend | Ensure backend is running on 8080 & CORS is enabled |
| node_modules error | Delete node_modules, run `npm install` again |

---

## Next Steps (Optional Enhancements)

- Add Edit functionality
- Add Search/Filter
- Add Pagination
- Add User Authentication
- Add Validation Messages
- Deploy to cloud (AWS, Heroku, etc.)

---

**Happy Coding! 🚀**
