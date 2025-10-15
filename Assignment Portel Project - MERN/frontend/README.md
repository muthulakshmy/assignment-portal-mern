#  Assignment Portal – Frontend (React + MUI)

This is the **frontend** of the Assignment Portal web application built using **React**, **Material UI**, and **Axios**.  
It provides two user roles:
-  **Teachers** can create, publish, complete, and view assignments.
-  **Students** can view and submit assignments.

---

##  Features

###  Teacher
- Create new assignments with title, description, and due date.
- Publish or complete assignments.
- View student submissions.
- Filter assignments by status (Draft, Published, Completed).

###  Student
- View published assignments.
- Submit answers before due date.
- View submission status.

### Common Features
- Login with role-based dashboard.
- Protected routes using JWT and React Router.
- Logout and session persistence with localStorage.
- Centralized API handling with Axios interceptor.
- Elegant UI with Material UI (MUI v5).
- Input validation using custom `Validator` utility.

---

##  Tech Stack

| Area | Tech Used |
|------|------------|
| Framework | React 18 |
| Routing | React Router v6 |
| UI Library | Material UI (MUI) |
| API Client | Axios |
| Authentication | JWT stored in localStorage |
| State Management | React Context API |
| Styling | Tailwind CSS + MUI |

---



##  Setup Instructions

### 1️. Clone the Repository

git clone 

### 1️. Install Dependencies

cd frontend
npm install

2️. Configure Backend URL

Edit the file src/api/api.js:

const API_URL = "http://localhost:4000/api";


Change the base URL if your backend runs on another port or domain.

3️. Run the App
npm start


This will start the app on:
 http://localhost:3000



 Authentication Flow

User logs in via /auth/login endpoint.

The backend returns a JWT token, role, and name.

These are stored in localStorage:

token

role

name

Protected routes use PrivateRoute to verify role access.



 Key Components

File	Purpose
api/api.js	Axios instance with Bearer token interceptor
auth-context.jsx	Manages user session and auth context
private-route.jsx	Restricts routes based on login + role
validator.js	Email & password validation using regex
teacher-dashboard.jsx	Lists, filters, and manages assignments
student-dashboard.jsx	Allows assignment submissions
submissions.jsx	Displays student submissions for teachers


 Example Accounts
Role	Email	Password
Teacher	teacher1@example.com	Portal@123
Student	student2@example.com	Portal@123



##  Folder Structure

frontend/
├── src/
│ ├── api/
│ │ └── api.js # Axios setup with interceptor
│ ├── components/
│ │ └── logout-button.jsx # Logout button component
│ ├── context/
│ │ └── auth-context.jsx # Auth state and provider
│ ├── pages/
│ │ ├── login.jsx
│ │ ├── teacher-dashboard.jsx
│ │ ├── student-dashboard.jsx
│ │ ├── create-assignment.jsx
│ │ └── submissions.jsx
│ ├── routes/
│ │ └── private-route.jsx # Role-based route protection
│ ├── utils/
│ │ └── validator.js # Email and password validation
│ ├── App.jsx
│ └── index.js
└── package.json