# TaskFlow – Task Management System

A RESTful Task Management API built using **Node.js, Express.js, MongoDB, and Mongoose** as part of the **She Builds Program**.

TaskFlow helps users create, view, update, delete, search, filter, and organize tasks based on their status, priority, and due date. It also provides a task summary to track overall progress.

---

## 1. Project Overview

TaskFlow is a backend application developed to understand and implement REST API development using Node.js and Express.js, with MongoDB as the database.

The project demonstrates how a backend application receives HTTP requests, processes data, interacts with a database, and returns JSON responses.

### Objectives

- Understand backend development using Node.js.
- Build RESTful APIs using Express.js.
- Connect a Node.js application to MongoDB.
- Perform CRUD operations using Mongoose.
- Implement data validation and error handling.
- Understand HTTP methods and status codes.
- Test APIs using Postman.
- Organize backend code using the MVC architecture.
- Manage project versions using Git and GitHub.

---

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime for backend development |
| Express.js | Backend framework for building APIs |
| MongoDB | NoSQL database for storing tasks |
| Mongoose | ODM for interacting with MongoDB |
| JavaScript | Backend programming language |
| npm | Package and dependency management |
| dotenv | Managing environment variables |
| Nodemon | Automatically restarting the server during development |
| Postman | Testing REST API endpoints |
| Git | Version control |
| GitHub | Hosting and managing project source code |
| VS Code | Development environment |

---

## 3. Project Structure

```text
TaskFlow/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── node_modules/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
│
└── TaskFlow API.postman_collection.json
```

### Folder and File Explanation

**config/db.js**

Contains the MongoDB connection configuration. It uses Mongoose to connect the application to the database.

**models/taskModel.js**

Defines the Task schema, including title, description, status, priority, and due date.

**controllers/taskController.js**

Contains the main application logic for creating, retrieving, updating, deleting, filtering, and summarizing tasks.

**routes/taskRoutes.js**

Defines the API endpoints and connects each endpoint to its corresponding controller function.

**middleware/errorMiddleware.js**

Handles application errors and sends consistent JSON error responses.

**server.js**

The main entry point of the application. It loads environment variables, initializes Express, connects MongoDB, registers routes, and starts the server.

**.env**

Stores environment-specific configuration such as the port and MongoDB connection string. This file is excluded from GitHub.

**.env.example**

Provides an example of the environment variables required to run the application.

**.gitignore**

Prevents unnecessary or sensitive files, such as node_modules and .env, from being uploaded to GitHub.

**TaskFlow API.postman_collection.json**

Contains the exported Postman collection for testing the TaskFlow API.

---

## 4. Project Setup and Installation

### Step 1: Install the prerequisites

The following tools were installed and configured:

- Node.js
- npm
- MongoDB Community Server
- MongoDB Shell (mongosh)
- Visual Studio Code
- Postman
- Git

Check the installed versions:

```bash
node -v
npm -v
mongosh --version
git --version
```

### Step 2: Create the project folder

```powershell
mkdir F:\TaskFlow
cd F:\TaskFlow
```

### Step 3: Initialize the Node.js project

```bash
npm init -y
```

This creates the package.json file, which stores project information, scripts, and dependencies.

### Step 4: Install dependencies

Install Express:

```bash
npm install express
```

Install Mongoose:

```bash
npm install mongoose
```

Install dotenv:

```bash
npm install dotenv
```

Install Nodemon as a development dependency:

```bash
npm install --save-dev nodemon
```

### Purpose of the packages

- express: Creates the backend server and API routes.
- mongoose: Provides schema-based interaction with MongoDB.
- dotenv: Loads environment variables from the .env file.
- nodemon: Restarts the server automatically when source files change.

### Step 5: Configure package.json scripts

The following scripts are used:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

Run the application in development mode:

```bash
npm run dev
```

Run the application normally:

```bash
npm start
```

---

## 5. MongoDB Database Configuration

TaskFlow uses MongoDB as its database.

### Start MongoDB

MongoDB was installed locally using MongoDB Community Server.

The MongoDB service can be started from an Administrator Command Prompt:

```cmd
net start MongoDB
```

### Open MongoDB Shell

```bash
mongosh
```

### Create the database

```javascript
use taskflow
```

### Create the tasks collection

```javascript
db.createCollection("tasks")
```

### Verify the collection

```javascript
show collections
```

The database name is:

```text
taskflow
```

The collection name is:

```text
tasks
```

### MongoDB connection string

```text
mongodb://127.0.0.1:27017/taskflow
```

---

## 6. Environment Variables

The .env file contains:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

The .env.example file contains the same configuration template:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

### Why use environment variables?

Environment variables keep configuration separate from application source code.

They make it easier to use different database connections and port settings in development and production.

**Security:** The actual .env file is included in .gitignore and should never be committed to GitHub.

---

## 7. Task Data Model

The TaskFlow application uses a Mongoose schema to define the structure of task documents.

### Task Fields

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Automatically generated unique identifier |
| title | String | Required task title |
| description | String | Optional task description |
| status | String | Pending, In Progress, or Completed |
| priority | String | Low, Medium, or High |
| dueDate | Date | Optional task deadline |
| createdAt | Date | Automatically generated creation time |
| updatedAt | Date | Automatically updated modification time |

### Default Values

- Status: Pending
- Priority: Medium
- Description: Empty string

### Validation Rules

- Task title is required.
- Status must be Pending, In Progress, or Completed.
- Priority must be Low, Medium, or High.
- Title and description are trimmed to remove unnecessary surrounding spaces.
- Mongoose timestamps automatically maintain createdAt and updatedAt.

### Why Mongoose?

Mongoose is an Object Data Modeling (ODM) library that allows Node.js applications to work with MongoDB using schemas and models.

It provides:

- Schema definition
- Data validation
- Database queries
- CRUD operations
- Document management

---

## 8. REST API Concepts Learned and Applied

### What is an API?

API stands for Application Programming Interface.

An API allows two software applications to communicate with each other through defined requests and responses.

In TaskFlow, Postman sends HTTP requests to the Express server. The server processes those requests, communicates with MongoDB, and returns JSON responses.

### What is REST?

REST stands for Representational State Transfer.

It is an architectural style for designing web APIs.

TaskFlow follows REST principles by using:

- Resource-based URLs.
- Standard HTTP methods.
- JSON request and response bodies.
- Appropriate HTTP status codes.
- Stateless HTTP requests.

The main resource in this project is:

```text
/api/tasks
```

### HTTP Methods Applied

| HTTP Method | Purpose | TaskFlow Usage |
|---|---|---|
| GET | Retrieve data | View tasks |
| POST | Create data | Add a new task |
| PATCH | Partially update data | Update task details |
| DELETE | Remove data | Delete a task |

### What is JSON?

JSON stands for JavaScript Object Notation.

It is a lightweight data format used to exchange information between the client and server.

Example:

```json
{
  "title": "Complete AI Assignment",
  "description": "Finish machine learning assignment",
  "status": "Pending",
  "priority": "High"
}
```

TaskFlow uses JSON for incoming request data and outgoing API responses.

---

## 9. API Endpoints – Complete Documentation

Base URL:

```text
http://localhost:5000
```

### 1. Welcome API

**Method:** GET

**Endpoint:**

```text
GET /
```

**Purpose:** Checks whether the TaskFlow API server is running.

**Expected response:**

```json
{
  "success": true,
  "message": "Welcome to TaskFlow API!"
}
```

### 2. Create a New Task

**Method:** POST

**Endpoint:**

```text
POST /api/tasks
```

**Purpose:** Creates a new task and saves it in MongoDB.

**Postman URL:**

```text
http://localhost:5000/api/tasks
```

**Request Body:**

```json
{
  "title": "Complete AI Assignment",
  "description": "Finish machine learning assignment",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-12-20"
}
```

**Expected response:**

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "GENERATED_OBJECT_ID",
    "title": "Complete AI Assignment",
    "description": "Finish machine learning assignment",
    "status": "Pending",
    "priority": "High",
    "dueDate": "2026-12-20T00:00:00.000Z"
  }
}
```

**Concepts applied:**

- HTTP POST method
- Request body
- Express JSON middleware
- Mongoose model
- MongoDB document creation
- Input validation
- HTTP 201 Created status code

### 3. Get All Tasks

**Method:** GET

**Endpoint:**

```text
GET /api/tasks
```

**Purpose:** Retrieves all tasks stored in MongoDB.

**Postman URL:**

```text
http://localhost:5000/api/tasks
```

**Concepts applied:**

- HTTP GET method
- MongoDB find query
- JSON response
- HTTP 200 OK status code

### 4. Get a Task by ID

**Method:** GET

**Endpoint:**

```text
GET /api/tasks/:id
```

**Example:**

```text
http://localhost:5000/api/tasks/6b1bd8ed1e10fcf8f95930fe
```

**Purpose:** Retrieves one specific task using its MongoDB ObjectId.

**Concepts applied:**

- Route parameters
- req.params
- Mongoose findById()
- ObjectId validation
- 404 Not Found handling

### 5. Update a Task

**Method:** PATCH

**Endpoint:**

```text
PATCH /api/tasks/:id
```

**Example:**

```text
http://localhost:5000/api/tasks/6b1bd94d1e10fcf8f95930ff
```

**Request Body:**

```json
{
  "status": "Completed",
  "priority": "High"
}
```

**Purpose:** Updates selected fields of an existing task.

**Concepts applied:**

- HTTP PATCH method
- Partial updates
- req.params
- req.body
- Mongoose findByIdAndUpdate()
- runValidators option
- HTTP 200 OK status code

### 6. Delete a Task

**Method:** DELETE

**Endpoint:**

```text
DELETE /api/tasks/:id
```

**Example:**

```text
http://localhost:5000/api/tasks/6b1bd96f1e10fcf8f9593100
```

**Purpose:** Deletes a task permanently from the database.

**Concepts applied:**

- HTTP DELETE method
- Mongoose findByIdAndDelete()
- Resource deletion
- 404 Not Found handling

### 7. Filter Tasks by Status

**Method:** GET

**Endpoint:**

```text
GET /api/tasks?status=Pending
```

**Other examples:**

```text
GET /api/tasks?status=In%20Progress
```

```text
GET /api/tasks?status=Completed
```

**Purpose:** Retrieves tasks that match the specified status.

**Concepts applied:**

- Query parameters
- req.query
- Database filtering
- Input validation

### 8. Filter Tasks by Priority

**Method:** GET

**Endpoint:**

```text
GET /api/tasks?priority=High
```

Other values:

```text
GET /api/tasks?priority=Medium
```

```text
GET /api/tasks?priority=Low
```

**Purpose:** Retrieves tasks based on their priority.

### 9. Search Tasks by Title

**Method:** GET

**Endpoint:**

```text
GET /api/tasks?search=AI
```

**Purpose:** Searches task titles using a case-insensitive search.

**Concepts applied:**

- Query parameters
- Regular expressions
- MongoDB filtering
- Case-insensitive matching

### 10. Sort Tasks

**Method:** GET

**Sort by newest first:**

```text
GET /api/tasks?sort=latest
```

**Sort by oldest first:**

```text
GET /api/tasks?sort=oldest
```

**Sort by due date:**

```text
GET /api/tasks?sort=dueDate
```

**Purpose:** Organizes tasks based on creation date or due date.

### 11. Combine Filters

TaskFlow allows multiple query parameters to be used together.

**Example 1:**

```text
GET /api/tasks?status=Pending&priority=High
```

Retrieves pending tasks with high priority.

**Example 2:**

```text
GET /api/tasks?status=Completed&sort=latest
```

Retrieves completed tasks, sorted by newest first.

**Example 3:**

```text
GET /api/tasks?search=AI&priority=High
```

Searches for tasks containing AI in the title and having high priority.

### 12. Task Summary API

**Method:** GET

**Endpoint:**

```text
GET /api/tasks/stats
```

**Purpose:** Provides an overview of task progress.

**Expected response structure:**

```json
{
  "success": true,
  "message": "Task summary fetched successfully",
  "data": {
    "total": 3,
    "pending": 1,
    "inProgress": 0,
    "completed": 2,
    "highPriority": 2
  }
}
```

The values above are an illustrative example; actual counts depend on the current database contents.

**Concepts applied:**

- MongoDB countDocuments()
- Database queries
- Aggregated summary logic
- Multiple database counts
- JSON response formatting

---

## 10. API Testing Using Postman

Postman was used to test the TaskFlow REST API.

### Testing Steps

1. Start the MongoDB service.
2. Open the TaskFlow project in VS Code.
3. Open the terminal.
4. Start the backend server.
5. Open Postman.
6. Select the required HTTP method.
7. Enter the API endpoint.
8. For POST and PATCH, select Body → raw → JSON.
9. Enter the request body.
10. Click Send.
11. Verify the response body and HTTP status code.

### Server Command

```bash
npm run dev
```

### Example Test Data

**Task 1:**

```json
{
  "title": "Complete AI Assignment",
  "description": "Finish machine learning assignment",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-12-20"
}
```

**Task 2:**

```json
{
  "title": "Prepare for Mock Interview",
  "description": "Practice technical and HR questions",
  "status": "In Progress",
  "priority": "Medium"
}
```

**Task 3:**

```json
{
  "title": "Complete Power BI Dashboard",
  "description": "Finish the student performance dashboard",
  "status": "Completed",
  "priority": "Low"
}
```

### CRUD Testing Checklist

- [x] Create a task
- [x] Retrieve all tasks
- [x] Retrieve a task using its ID
- [x] Update a task
- [x] Delete a task
- [x] Check task summary endpoint

### Additional API Testing

- [x] Status filtering
- [x] Priority filtering
- [x] Title search
- [x] Sorting
- [x] Validation testing
- [x] Error-response testing
- [x] Postman collection export

---

## 11. Validation and Error Handling

Validation ensures that incorrect data is not accepted by the application.

TaskFlow uses Mongoose schema validation and controller-level checks.

### Test 1: Missing Task Title

Request:

```json
{
  "description": "Task without a title",
  "status": "Pending",
  "priority": "High"
}
```

Expected result:

```text
HTTP 400 – Bad Request
```

Reason: The title field is required.

### Test 2: Invalid Status

Request:

```json
{
  "title": "Test Task",
  "status": "Started",
  "priority": "High"
}
```

Expected result:

```text
HTTP 400 – Bad Request
```

Reason: Started is not an allowed status value.

### Test 3: Invalid Priority

Request:

```json
{
  "title": "Test Task",
  "status": "Pending",
  "priority": "Urgent"
}
```

Expected result:

```text
HTTP 400 – Bad Request
```

Reason: Urgent is not an allowed priority value.

### Test 4: Task Not Found

Request:

```text
GET /api/tasks/000000000000000000000000
```

Expected result:

```text
HTTP 404 – Not Found
```

### Test 5: Invalid ObjectId

Request:

```text
GET /api/tasks/invalid123
```

Expected result:

```text
HTTP 400 – Bad Request
```

### HTTP Status Codes Used

| Status Code | Meaning | Usage |
|---|---|---|
| 200 | OK | Successful retrieval or update |
| 201 | Created | Task successfully created |
| 400 | Bad Request | Invalid input or ID |
| 404 | Not Found | Requested task does not exist |
| 500 | Internal Server Error | Unexpected server error |

---

## 12. Backend Concepts Learned in She Builds and Applied

This project helped me understand and apply the following backend development concepts.

### 1. Node.js

**Theory:** Node.js is a JavaScript runtime environment that allows JavaScript to execute outside the browser.

**Application:** Used Node.js to execute the backend application and manage server-side logic.

### 2. npm

**Theory:** npm is the Node Package Manager used to install and manage JavaScript packages.

**Application:** Installed Express, Mongoose, dotenv, and Nodemon.

### 3. Express.js

**Theory:** Express.js is a lightweight web framework built on Node.js. It simplifies server creation, routing, middleware, and request handling.

**Application:** Used Express to create the TaskFlow server and define REST API routes.

### 4. HTTP Request and Response

**Theory:** An HTTP request is sent by a client to a server. The server processes it and returns an HTTP response.

**Application:** Postman sends requests to TaskFlow, and Express returns JSON responses.

### 5. REST API Architecture

**Theory:** REST organizes application functionality around resources and standard HTTP methods.

**Application:** Created resource-based endpoints under `/api/tasks` using GET, POST, PATCH, and DELETE.

### 6. Middleware

**Theory:** Middleware functions execute during the request-response cycle. They can access the request, response, and next middleware function.

**Application:** Used `express.json()` to parse incoming JSON request bodies and custom error middleware to handle errors.

### 7. Routing

**Theory:** Routing determines how an application responds to a particular URL and HTTP method.

**Application:** Created separate task routes in `routes/taskRoutes.js`.

### 8. Controllers

**Theory:** Controllers contain the application logic for processing requests and returning responses.

**Application:** Implemented separate controller functions for creating, retrieving, updating, deleting, filtering, and summarizing tasks.

### 9. MongoDB

**Theory:** MongoDB is a NoSQL document database that stores information in flexible, JSON-like documents.

**Application:** Stored TaskFlow task records in the `tasks` collection.

### 10. Mongoose

**Theory:** Mongoose is an ODM library that provides schemas, models, validation, and database operations for MongoDB.

**Application:** Defined the Task schema and performed database CRUD operations.

### 11. CRUD Operations

**Theory:** CRUD stands for Create, Read, Update, and Delete.

**Application:**

- Create: Add a new task.
- Read: Retrieve tasks.
- Update: Modify task details.
- Delete: Remove a task.

### 12. Async and Await

**Theory:** Async and await simplify asynchronous JavaScript operations and make Promise-based code easier to read.

**Application:** Used asynchronous controller functions to wait for MongoDB operations before returning responses.

### 13. Try and Catch

**Theory:** Try and catch handle errors that occur while executing code.

**Application:** Used error handling in controller functions to manage database and validation errors.

### 14. Environment Variables

**Theory:** Environment variables store configuration separately from application code.

**Application:** Used dotenv to load the port and MongoDB connection string from `.env`.

### 15. Git and GitHub

**Theory:** Git is a version control system. GitHub is a platform for hosting and collaborating on Git repositories.

**Application:** Initialized a Git repository, tracked project files, created commits, and prepared the project for publishing on GitHub.

### 16. Postman

**Theory:** Postman is an API development and testing platform used to send requests and inspect responses.

**Application:** Tested TaskFlow endpoints, request bodies, status codes, validation, filtering, and error responses.

---

## 13. MVC Architecture

TaskFlow follows a modular, MVC-inspired structure.

MVC stands for Model–View–Controller.

- **Model:** Defines the database structure and data validation.
- **View:** In this backend API, JSON responses act as the output consumed by a client; there is no separate frontend view.
- **Controller:** Handles application logic and database operations.

### Request Flow

```text
             POSTMAN / CLIENT
                    |
                    v
               HTTP REQUEST
                    |
                    v
              EXPRESS SERVER
                    |
                    v
                API ROUTES
                    |
                    v
                CONTROLLER
                    |
                    v
                 MONGOOSE
                    |
                    v
                 MONGODB
                    |
                    v
              JSON RESPONSE
                    |
                    v
                 POSTMAN
```

This separation makes the application easier to understand, maintain, and extend.

---

## 14. Running the Project Locally

### Step 1: Clone the repository

```bash
git clone https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System.git
```

### Step 2: Navigate into the project

```bash
cd TaskFlow-Task-Management-System
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Create the .env file

Create a `.env` file in the root directory and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

### Step 5: Start MongoDB

Ensure that the local MongoDB service is running.

### Step 6: Start the application

```bash
npm run dev
```

### Step 7: Open the API

```text
http://localhost:5000
```

Test the endpoints using Postman.

---

## 15. Git and GitHub Commands Used

Initialize Git:

```bash
git init
```

Rename the default branch:

```bash
git branch -M main
```

Check repository status:

```bash
git status
```

Check whether `.env` is ignored:

```bash
git check-ignore .env
```

Stage project files:

```bash
git add .
```

Commit changes:

```bash
git commit -m "Initial commit: TaskFlow API project setup"
```

Connect the GitHub repository:

```bash
git remote add origin https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System.git
```

Push the project:

```bash
git push -u origin main
```

For future updates:

```bash
git add .
git commit -m "Describe your changes"
git push
```

### Git Concepts Applied

- Repository initialization
- Branch management
- Staging changes
- Creating commits
- Remote repository configuration
- Pushing code to GitHub
- Ignoring sensitive files

---

## 16. Postman Collection

The project includes an exported Postman collection:

```text
TaskFlow API.postman_collection.json
```

It can be imported into Postman to access the saved API requests.

This makes API testing easier and provides a reusable record of the endpoints.

---

## 17. Key Features

- Create new tasks.
- Retrieve all tasks.
- Retrieve individual tasks by ID.
- Update existing tasks.
- Delete tasks.
- Filter tasks by status.
- Filter tasks by priority.
- Search tasks by title.
- Sort tasks by creation date and due date.
- View task statistics.
- Validate incoming data.
- Handle invalid IDs and missing tasks.
- Return structured JSON responses.

---

## 18. Learning Outcomes

Through this project, I gained practical experience in:

1. Building backend applications using Node.js.
2. Creating RESTful APIs using Express.js.
3. Understanding HTTP methods and status codes.
4. Connecting Node.js applications with MongoDB.
5. Designing schemas and models using Mongoose.
6. Performing CRUD operations.
7. Handling asynchronous operations.
8. Implementing middleware and error handling.
9. Validating user input.
10. Testing APIs using Postman.
11. Organizing code using a modular MVC-inspired structure.
12. Managing source code using Git and GitHub.

This project helped me connect the backend development concepts learned through the She Builds Program with a practical application.

---

## 19. Future Enhancements

The following features can be added in future versions:

- User registration and login.
- JWT-based authentication.
- User-specific task management.
- Pagination.
- Task categories.
- Overdue task tracking.
- Swagger API documentation.
- MongoDB Atlas cloud database.
- Deployment using Render or Railway.
- Frontend integration using React.

These are planned enhancements and are not claimed as completed features.

---

## 20. Project Information

**Project Name:** TaskFlow – Task Management System

**Program:** She Builds

**Project Type:** Backend Development / REST API

**Technologies:** Node.js, Express.js, MongoDB, Mongoose, JavaScript

**Development Tools:** VS Code, Postman, MongoDB Shell, Git, GitHub

**GitHub Repository:**

https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System

**Live API:** To be added after deployment.

---

## 21. Acknowledgement

Developed as part of the She Builds Program, where I learned practical concepts in web and backend development.

This project represents my hands-on learning in Node.js, Express.js, REST API development, MongoDB, Mongoose, API testing, and version control.

**Built with learning, practice, and continuous improvement.**
## 👩‍💻 Developed By

**Kuchi Abhinaya**

B.Tech – Artificial Intelligence and Data Science  
Prathyusha Engineering College

- GitHub: [@abhinayakuchi-source](https://github.com/abhinayakuchi-source)
- Project: [TaskFlow – Task Management System](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System)

---

## ⭐ Support

If you find this project useful or interesting, please consider giving this repository a **star ⭐** on GitHub!

Your support and feedback are appreciated. Thank you for visiting! 😊
