# Student Management REST API

A RESTful backend application built using **Node.js** and **Express.js** to manage student records. This project supports CRUD operations, data validation, custom middleware, and API testing using Postman.

## Project Overview

The Student Management API allows users to:

- Retrieve all student records.
- Retrieve a student by ID.
- Add new student records.
- Update existing student information.
- Delete student records.
- Search students by name or course.
- Get the total number of students.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- npm
- dotenv
- Nodemon
- Postman
- Git & GitHub

## Project Structure

```text
student-management-api/
│
├── src/
│   ├── data/
│   │   └── students.js
│   │
│   ├── middleware/
│   │   └── logger.js
│   │
│   ├── routes/
│   │   └── studentRoutes.js
│   │
│   ├── controllers/
│   │   └── studentController.js
│   │
│   └── app.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── .env
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Project Folder

```bash
cd student-management-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
```

### 5. Start Development Server

```bash
npm run dev
```

### 6. Start Production Server

```bash
npm start
```

The server will run at:

`http://localhost:5000`

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/api/health` | Check server status |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Create a new student |
| PUT | `/api/students/:id` | Update student details |
| DELETE | `/api/students/:id` | Delete a student |
| GET | `/api/students/search?q=BCA` | Search students |
| GET | `/api/students/count` | Get total student count |

## Student Data Format

Each student record contains:

```json
{
    "id": 1,
    "name": "Rahul Sharma",
    "email": "rahul@gmail.com",
    "course": "BCA",
    "enrollmentYear": 2024
}
```

## API Request Examples

### 1. Create Student (POST)

Endpoint:

`POST /api/students`

Request Body:

```json
{
    "name": "Raj Singh",
    "email": "raj@gmail.com",
    "course": "BCA",
    "enrollmentYear": 2024
}
```

### 2. Update Student (PUT)

Endpoint:

`PUT /api/students/1`

Request Body:

```json
{
    "name": "Rahul Sharma",
    "email": "rahul.updated@gmail.com",
    "course": "MCA",
    "enrollmentYear": 2025
}
```

### 3. Search Students

Endpoint:

`GET /api/students/search?q=BCA`

Search students by name or course.

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | OK - Request successful |
| 201 | Created - Student created |
| 400 | Bad Request - Invalid input |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

## Middleware and Error Handling

This project includes:

- Custom request logging middleware.
- JSON request body parsing using `express.json()`.
- Input validation for student records.
- Try/catch error handling.
- Global error-handling middleware.
- Consistent JSON response format.

## API Testing with Postman

All API endpoints can be tested using Postman.

Test cases include:

- Health check endpoint.
- Retrieve all students.
- Retrieve a student by ID.
- Create a student with valid data.
- Create a student with invalid or missing data.
- Update an existing student.
- Delete an existing student.
- Test non-existing student IDs.
- Search students by name or course.
- Retrieve total student count.

**Postman Collection Name:** Student Management API

## Data Storage

This project uses an in-memory JavaScript array to store student records.

No MongoDB or external database is used.

**Note:** Student records are reset when the server restarts.

## Learning Outcomes

Through this project, I learned:

- Node.js fundamentals.
- Express.js server configuration.
- REST API development.
- HTTP methods and status codes.
- CommonJS modules.
- Middleware implementation.
- CRUD operations.
- Request validation and error handling.
- API testing using Postman.
- Environment variable configuration.

## Author

**Raj Singh**

BCA Student | Web Development Intern

## Project Status

Completed - Student Management REST API

Built as part of my Web Development Internship.