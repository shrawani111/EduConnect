# EduConnect – Student Management System

EduConnect is a MERN-stack based Student Management System designed to help administrators manage student records through a simple and modern dashboard.

## Project Overview

EduConnect provides a centralized platform for managing student information. Administrators can add, view, update, delete, and search student records.

## Features

- Modern admin dashboard
- Student management (CRUD operations)
- Add new student records
- View all registered students
- Edit student information
- Delete student records
- Search students by name, roll number, or course
- Dashboard statistics
- MongoDB database integration
- REST API integration
- Form validation and basic error handling

## Technologies Used

**Frontend**
- React.js
- Tailwind CSS
- Vite
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

**Development Tools**
- Visual Studio Code
- Git and GitHub
- CodeZero (Code0) extension
- Command Prompt
- curl for API testing

## Project Architecture

```text
EduConnect/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   │   └── studentController.js
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/shrawani111/EduConnect.git
cd EduConnect
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string.

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api/students`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Add a student |
| GET | `/` | Get all students |
| GET | `/:id` | Get student by ID |
| PUT | `/:id` | Update student |
| DELETE | `/:id` | Delete student |

## Testing

The following operations were tested successfully:

- POST API – Student creation
- GET API – Retrieve student records
- PUT API – Update student details
- DELETE API – Delete student records
- Frontend integration with backend APIs
- Student search functionality
- Add, Edit and Delete operations through the dashboard

API testing was performed using Windows Command Prompt and curl.

## Code0 Usage and Verification

The CodeZero extension was installed and opened during project development.

Activities attempted:
1. Installed and opened the CodeZero VS Code extension.
2. Explored its interface and settings.
3. Attempted to connect its OpenRouter integration for AI-assisted code review.

The OpenRouter connection was not completed, so AI-assisted Code0 review was not performed.

Independent verification:
- Verified backend CRUD operations using curl.
- Verified student creation, editing and deletion through the React frontend.
- Verified MongoDB data persistence.

## Current Limitations

- Admin authentication is not implemented.
- Course, attendance and academic performance modules are not yet functional.
- Dashboard statistics are based on the available student records.

## Future Enhancements

- Admin authentication and authorization
- Course management
- Attendance tracking
- Academic performance management
- Student profile management
- Dashboard analytics and reports

## Author

Developed as a MERN Stack Software Developer Internship Assignment.

**Project:** EduConnect – Student Management System

**GitHub:** https://github.com/shrawani111/EduConnect