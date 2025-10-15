#  Assignment Portal Backend

A secure and role-based backend API built with **Node.js**, **Express**, and **MongoDB** for managing assignments, users, and submissions between **teachers** and **students**.

---

## Features

- JWT Authentication (Login only)
- Role-based Access Control (Teacher / Student)
- Assignment Management (Create, Update, Publish, Complete, Delete)
- Student Submissions
- MongoDB + Mongoose Models
- Helmet + Rate Limiting + CORS protection
- Organized MVC structure

---

## Tech Stack

| Layer | Technology |
|-------|-------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB with Mongoose |
| Auth | JWT (JSON Web Token) |
| Security | Helmet, express-rate-limit, bcrypt |
| Validation | express-validator |

---



##  Setup Instructions

### 1️. Clone the Repository

git clone 

2️. Install Dependencies
npm install

3️. Create Environment File

Create a .env file in the root:

PORT=4000
MONGO_URI=mongodb://localhost:27017/assignment-portal
JWT_SECRET=your_jwt_secret_here

4️. Start the Server
npm run dev


Server runs on http://localhost:4000

 Authentication

Only login endpoint is available.
JWT tokens are returned on successful login and must be sent in all protected routes.

Example Header:
Authorization: Bearer <token>

 
 
 Sample Users (in MongoDB)
Role	Email	Password	Hashed
Teacher	teacher1@example.com	Portal@123	$2a$10$7rF8RDc44DKh3QbYD5uztOVARN7ORqF4srmvc.MBsQbL1AuS3Be6W
Student	student2@example.com	Portal@123	$2a$10$7rF8RDc44DKh3QbYD5uztOVARN7ORqF4srmvc.MBsQbL1AuS3Be6W

 Note: The password is hashed with bcrypt. Use Portal@123 when testing login.

 
 Middleware Summary
File	Purpose
auth.js	Verifies JWT and attaches user object
roles.js	Restricts endpoints by allowed roles
helmet, rateLimit, cors	Adds security headers, limits brute force, and enables cross-origin access
 
 
 Health Check

Test if server is running:

GET /health
Response: { "ok": true }


## 📁 Folder Structure

assignment-portal-backend/
├── app.js
├── server.js
├── .env
├── controllers/
│ ├── assignmentController.js
│ └── submissionController.js
├── middleware/
│ ├── auth.js
│ └── roles.js
├── models/
│ ├── Assignment.js
│ ├── Submission.js
│ └── User.js
├── routes/
│ ├── auth.js
│ ├── assignments.js
│ └── submissions.js
└── package.json