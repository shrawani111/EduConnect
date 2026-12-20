# EduConnect – Student Management System

## Project Overview

EduConnect is a MERN-stack Student Management System designed to help educational institutions manage student information, courses, attendance records and academic performance through a centralized dashboard.

The application provides an interactive React frontend, a Node.js and Express backend, and MongoDB for persistent data storage.

## Features

### 1. Dashboard
- Overview of student records.
- Course statistics.
- Attendance statistics.
- Academic performance statistics.
- Navigation to all application modules.

### 2. Student Management
- Add new students.
- View student details.
- Update student information.
- Delete student records.
- Search student records.

### 3. Course Management
- Add new courses.
- View available courses.
- Edit course information.
- Delete courses.
- Search courses.

### 4. Attendance Management
- Record student attendance.
- View attendance records.
- Update attendance information.
- Delete attendance records.
- Attendance statuses: Present, Absent and Late.

### 5. Academic Performance
- Add student marks for different subjects.
- Calculate percentages automatically.
- Generate grades automatically.
- View academic performance records.
- Update and delete performance records.
- Validate marks to prevent obtained marks from exceeding total marks.

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Code0 VS Code extension

## Project Structure

```text
EduConnect/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   │   ├── studentController.js
│   │   ├── courseController.js
│   │   ├── AttendanceController.js
│   │   └── performanceController.js
│   │
│   ├── models/
│   │   ├── Student.js
│   │   ├── Course.js
│   │   ├── Attendance.js
│   │   └── Performance.js
│   │
│   ├── routes/
│   │   ├── studentRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── attendanceRoutes.js
│   │   └── performanceRoutes.js
│   │
│   ├── middleware/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│   └── dashboard.png
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB installation
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/shrawani111/EduConnect.git
cd EduConnect
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Never upload your actual credentials to GitHub.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL provided by Vite, usually:

`http://localhost:5173`

## API Endpoints

The backend provides the following REST API endpoints.

### Students

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Courses

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/courses` | Get all courses |
| POST | `/api/courses` | Add a course |
| PUT | `/api/courses/:id` | Update a course |
| DELETE | `/api/courses/:id` | Delete a course |

### Attendance

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/attendance` | Get attendance records |
| POST | `/api/attendance` | Add attendance |
| PUT | `/api/attendance/:id` | Update attendance |
| DELETE | `/api/attendance/:id` | Delete attendance |

### Academic Performance

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/performance` | Get performance records |
| POST | `/api/performance` | Add performance |
| PUT | `/api/performance/:id` | Update performance |
| DELETE | `/api/performance/:id` | Delete performance |

## Screenshots

### Dashboard

![EduConnect Dashboard](screenshots/dashboard.png)

## Testing and Verification

The following application workflows were manually tested:

- Student creation, viewing, updating and deletion.
- Course creation, viewing, updating and deletion.
- Attendance creation, viewing, updating and deletion.
- Academic performance creation, viewing, updating and deletion.
- MongoDB data persistence.
- Automatic percentage and grade calculation.
- Validation for obtained marks exceeding total marks.
- Dashboard statistics and navigation.
- Frontend and backend integration.

## Code0 Usage and Evaluation

The Code0 VS Code extension was installed and opened during project development.

The following activities were attempted:

1. Installed and explored the Code0 VS Code extension.
2. Opened the Code0 interface and explored its available settings.
3. Attempted to use its AI assistance feature.
4. Encountered an OpenRouter connection requirement, which prevented AI assistance from being completed.
5. Independently implemented, tested and verified application functionality.

**Limitation:** Code0 AI assistance was not successfully connected, so no AI-generated Code0 suggestions or reviews are claimed as part of this project.

## Limitations

- Admin authentication and role-based authorization are not implemented.
- The application is currently intended as an administrative management interface.
- A deployed production version is not included.

## Future Enhancements

- Admin login and authentication.
- Role-based access for administrators, teachers and students.
- Attendance reports and analytics.
- Academic performance charts.
- Export reports to PDF and Excel.
- Deployment to a cloud hosting platform.

## Author

Developed as a MERN Stack Software Development Internship Assignment.

**GitHub Repository:**  
https://github.com/shrawani111/EduConnect
