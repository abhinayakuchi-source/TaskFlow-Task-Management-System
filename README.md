# 🚀 TaskFlow – Task Management System

<p align="center">
  <strong>A Full-Stack Task Management Application built with Node.js, Express.js, MongoDB, and JavaScript</strong>
</p>

<p align="center">
  <a href="https://taskflow-task-management-system.netlify.app/"><img src="https://img.shields.io/badge/🌐_LIVE_DEMO-OPEN_TASKFLOW-2563EB?style=for-the-badge" alt="Live Demo"></a>
  <a href="https://taskflow-task-management-system-llqw.onrender.com/"><img src="https://img.shields.io/badge/⚙️_BACKEND-RENDER-16A34A?style=for-the-badge" alt="Backend API"></a>
  <a href="https://taskflow-task-management-system-llqw.onrender.com/api-docs"><img src="https://img.shields.io/badge/📘_SWAGGER-API_DOCUMENTATION-85EA2D?style=for-the-badge" alt="Swagger Documentation"></a>
  <a href="https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System"><img src="https://img.shields.io/badge/💻_SOURCE_CODE-GITHUB-181717?style=for-the-badge&logo=github" alt="GitHub Repository"></a>
</p>

---

## 📌 1. Project Overview

TaskFlow is a full-stack Task Management System developed using Node.js, Express.js, MongoDB, Mongoose, HTML, CSS, and JavaScript.

It helps users organize their daily activities by creating, updating, deleting, searching, filtering, sorting, and tracking tasks through a responsive web dashboard connected to a RESTful backend API.

The frontend communicates with the backend through HTTP requests, while MongoDB Atlas stores task information. Mongoose manages database schemas, validation, and operations.

The project also includes interactive Swagger API documentation, reusable OpenAPI schemas, and a Postman collection for API testing.

### Main Objectives

- Build a full-stack web application.
- Understand RESTful API development.
- Implement CRUD operations.
- Integrate MongoDB with Node.js using Mongoose.
- Implement data validation and error handling.
- Connect a frontend dashboard with a backend API.
- Test API endpoints using Postman.
- Document APIs using Swagger and OpenAPI.
- Deploy the application using cloud platforms.

---

## 🌐 2. Live Applications and Project Links

| Application / Resource | Link |
|---|---|
| Live Frontend Dashboard | [Open TaskFlow](https://taskflow-task-management-system.netlify.app/) |
| Live Backend API | [Open Backend API](https://taskflow-task-management-system-llqw.onrender.com/) |
| Swagger API Documentation | [Explore API Documentation](https://taskflow-task-management-system-llqw.onrender.com/api-docs) |
| GitHub Repository | [View Source Code](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System) |
| Postman Collection | [View API Collection](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System/blob/main/TaskFlow%20API.postman_collection.json) |
| Project Screenshots | [View All Screenshots](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System/tree/main/screenshots) |

---

## ✨ 3. Features

### 📋 Task Management

- Create new tasks with title, description, status, priority, and due date.
- View all available tasks.
- Retrieve individual tasks using their IDs.
- Update existing task information.
- Delete tasks.
- Manage task statuses.
- Assign task priorities and due dates.

### 🔍 Search, Filter and Sorting

- Search tasks by title.
- Filter tasks by status.
- Filter tasks by priority.
- Sort tasks by latest created date.
- Sort tasks by oldest created date.
- Sort tasks by due date.

### 📊 Dashboard Statistics

- Total number of tasks.
- Pending tasks.
- In-progress tasks.
- Completed tasks.
- High-priority tasks.

### 🖥️ Frontend Dashboard

- Responsive dashboard interface.
- Task statistics cards.
- Task creation and editing interface.
- Task status and priority display.
- Search and filter controls.
- Integration with the deployed backend API.

### ⚙️ Backend Functionality

- RESTful API architecture.
- MongoDB Atlas integration.
- Mongoose schema validation.
- CRUD operations.
- Search, filtering, and sorting.
- Centralized error handling.
- CORS configuration.
- Environment variable configuration.

### 📘 API Documentation

- Swagger UI integration.
- OpenAPI 3.0 specification.
- Reusable API schemas.
- Request and response documentation.
- Local and production server configurations.
- Interactive API testing through Swagger UI.

---

## 🛠️ 4. Technologies and Applications Used

| Category | Technology / Application | Purpose |
|---|---|---|
| Frontend | HTML5 | Webpage structure |
| Frontend | CSS3 | Styling and responsive design |
| Frontend | JavaScript | Frontend functionality |
| Backend | Node.js | JavaScript runtime |
| Backend | Express.js | REST API development |
| Database | MongoDB Atlas | Cloud database storage |
| ODM | Mongoose | Database schemas and operations |
| API Documentation | Swagger UI Express | Interactive API documentation |
| API Documentation | Swagger JSDoc | OpenAPI specification generation |
| API Testing | Postman | API endpoint testing |
| Code Editor | Visual Studio Code | Development |
| Terminal | PowerShell | Commands and project execution |
| Version Control | Git | Version management |
| Repository | GitHub | Source code hosting |
| Backend Hosting | Render | Backend deployment |
| Frontend Hosting | Netlify | Frontend deployment |

### Technology Badges

<p align="left">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js">
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
  <img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white" alt="Mongoose">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Swagger">
  <img src="https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white" alt="Postman">
  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  <img src="https://img.shields.io/badge/Render-000000?style=for-the-badge&logo=render&logoColor=white" alt="Render">
  <img src="https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Netlify">
</p>

---

## 🏗️ 5. System Architecture

### Application Architecture

```text
                     USER
                       |
                       v
             Frontend Dashboard
               HTML / CSS / JS
                       |
                       | HTTP Requests
                       v
                Express.js Server
                       |
                       v
                  API Routes
                       |
                       v
                Task Controllers
                       |
                       v
                 Mongoose Model
                       |
                       v
                 MongoDB Atlas
```

### API Documentation Workflow

```text
Express API Routes
        |
        v
Swagger JSDoc Comments
        |
        v
OpenAPI 3.0 Specification
        |
        v
Swagger UI
        |
        v
Interactive API Documentation
```

---

## 📁 6. Project Folder Structure

```text
TaskFlow/
│
├── config/
│   ├── db.js
│   └── swagger.js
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
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── screenshots/
│   ├── tf1.png
│   ├── tf2.png
│   ├── tf3.png
│   └── ... tf14.png
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
├── TaskFlow API.postman_collection.json
└── README.md
```

### Folder Responsibilities

| Folder / File | Responsibility |
|---|---|
| `config/db.js` | MongoDB database connection |
| `config/swagger.js` | Swagger and OpenAPI configuration |
| `controllers/taskController.js` | Task business logic |
| `middleware/errorMiddleware.js` | Centralized error handling |
| `models/taskModel.js` | Mongoose task schema and model |
| `routes/taskRoutes.js` | REST API route definitions and Swagger documentation |
| `frontend/` | Frontend dashboard files |
| `screenshots/` | Project and API testing screenshots |
| `server.js` | Express server configuration |
| `.env.example` | Example environment configuration |
| `.gitignore` | Files excluded from Git |
| `package.json` | Dependencies and project scripts |
| `TaskFlow API.postman_collection.json` | Postman API collection |
| `README.md` | Project documentation |

---

## 🔄 7. Complete Development Journey

The project was developed through the following stages.

### Step 1: Project Planning and Setup

- Planned the TaskFlow application.
- Identified the required task management features.
- Selected the technology stack.
- Created the project directory.
- Opened the project in Visual Studio Code.

Create the project directory:

```powershell
mkdir F:\TaskFlow
cd F:\TaskFlow
```

Initialize the Node.js project:

```powershell
npm init -y
```

### Step 2: Install Dependencies

Installed the required backend dependencies:

```powershell
npm install express mongoose dotenv cors
```

Installed Nodemon for development:

```powershell
npm install -D nodemon
```

Swagger dependencies:

```powershell
npm install swagger-ui-express swagger-jsdoc
```

**Purpose of the dependencies:**

- Express.js – Creates the backend server and API routes.
- Mongoose – Connects Node.js with MongoDB.
- dotenv – Loads environment variables.
- CORS – Allows the frontend to communicate with the backend.
- Nodemon – Automatically restarts the server during development.
- Swagger UI Express – Displays interactive API documentation.
- Swagger JSDoc – Generates API documentation from code comments.

### Step 3: Configure the Database

- Configured MongoDB for the project.
- Created the TaskFlow database.
- Configured the MongoDB connection.
- Created `config/db.js`.
- Connected the backend to MongoDB using Mongoose.
- Configured the MongoDB Atlas connection for deployment.

Example local environment configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

Use your own MongoDB Atlas connection string when connecting to the cloud database.

### Step 4: Create the Task Model

Created `models/taskModel.js` using Mongoose.

Defined the following fields:

- Task title.
- Task description.
- Task status.
- Task priority.
- Due date.
- Creation timestamp.
- Updated timestamp.

Implemented required-field validation, allowed status values, allowed priority values, and default values.

### Step 5: Develop the Task Controllers

Created `controllers/taskController.js`.

Implemented six main controller functions:

1. `createTask` – Creates a new task.
2. `getAllTasks` – Retrieves all tasks.
3. `getTaskById` – Retrieves an individual task.
4. `updateTask` – Updates an existing task.
5. `deleteTask` – Deletes a task.
6. `getTaskStats` – Calculates task statistics.

Also implemented search, filtering, sorting, and error handling.

### Step 6: Configure API Routes

Created `routes/taskRoutes.js`.

Connected controller functions to their respective HTTP routes.

Implemented:

- POST for creating tasks.
- GET for retrieving all tasks.
- GET by ID for individual tasks.
- PATCH for updating tasks.
- DELETE for removing tasks.
- GET statistics for task summaries.

### Step 7: Configure the Express Server

Created `server.js`.

Configured:

- Express application.
- Environment variables.
- JSON request parsing.
- CORS middleware.
- MongoDB connection.
- Task routes.
- Swagger documentation route.
- Error handling middleware.
- Server startup.

Configured the application to start after the database connection succeeds.

### Step 8: Start and Test the Backend Locally

Started the backend using:

```powershell
npm run dev
```

Tested the root API endpoint:

```text
http://localhost:5000/
```

Verified that the server connected successfully to MongoDB.

### Step 9: Test CRUD Operations Using Postman

Created and tested REST API endpoints using Postman.

Performed the following operations:

1. Create a task.
2. Retrieve all tasks.
3. Retrieve a task using its ID.
4. Update a task.
5. Delete a task.
6. Retrieve task statistics.

Also tested invalid inputs and error responses.

### Step 10: Test Search, Filtering and Sorting

Tested the additional API functionality.

Examples:

```http
GET /api/tasks?status=Pending

GET /api/tasks?priority=High

GET /api/tasks?search=Assignment

GET /api/tasks?sort=latest

GET /api/tasks?sort=oldest

GET /api/tasks?sort=dueDate
```

Verified that the API returned the appropriate results.

### Step 11: Implement Validation and Error Handling

Tested different invalid scenarios:

- Missing required title.
- Invalid task status.
- Invalid task priority.
- Invalid task ID.
- Non-existing task ID.

Implemented validation through Mongoose and error handling through the backend controllers and middleware.

### Step 12: Build the Frontend Dashboard

Created the `frontend` directory.

Developed the following files:

- `index.html` – Dashboard structure.
- `style.css` – Dashboard styling and responsive layout.
- `script.js` – API integration and frontend functionality.

Implemented:

- Dashboard statistics.
- Task listing.
- Task creation.
- Task editing.
- Task deletion.
- Status and priority display.
- Search and filtering.
- User feedback messages.

### Step 13: Connect Frontend with Backend

Configured the frontend API URL to communicate with the deployed backend.

Production API configuration:

```javascript
const API_URL = "https://taskflow-task-management-system-llqw.onrender.com/api/tasks";
```

Enabled CORS in the Express application.

Tested frontend and backend integration, including task creation, editing, deletion, and statistics.

For local frontend testing, use:

```javascript
const API_URL = "http://localhost:5000/api/tasks";
```

### Step 14: Deploy the Backend Using Render

- Pushed the backend source code to GitHub.
- Connected the GitHub repository to Render.
- Configured the Node.js environment.
- Configured installation and start commands.
- Added the required environment variables.
- Connected the deployed application to MongoDB Atlas.
- Deployed the backend.
- Verified the live API endpoints.

**Live Backend:**

[https://taskflow-task-management-system-llqw.onrender.com/](https://taskflow-task-management-system-llqw.onrender.com/)

### Step 15: Deploy the Frontend Using Netlify

- Connected the frontend source code to Netlify.
- Selected the `main` branch.
- Configured `frontend` as the publish directory.
- Left the build command empty because the frontend uses static HTML, CSS, and JavaScript.
- Deployed the frontend.
- Verified the dashboard and backend integration.

**Live Frontend:**

[https://taskflow-task-management-system.netlify.app/](https://taskflow-task-management-system.netlify.app/)

### Step 16: GitHub Version Control and Documentation

- Managed project files using Git.
- Created meaningful project commits.
- Pushed project files to GitHub.
- Uploaded the Postman collection.
- Added API testing and project screenshots.
- Maintained backend and frontend source code.
- Prepared detailed project documentation.
- Updated Swagger API documentation with reusable schemas.

---

## 🗄️ 8. MongoDB Database Design

TaskFlow uses MongoDB Atlas to store task information.

The Mongoose Task model contains the following fields:

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Automatically generated document ID |
| `title` | String | Required task title |
| `description` | String | Optional task description |
| `status` | String | Pending / In Progress / Completed |
| `priority` | String | Low / Medium / High |
| `dueDate` | Date | Optional task due date |
| `createdAt` | Date | Creation timestamp |
| `updatedAt` | Date | Last modification timestamp |

### Default Values and Validation

| Field | Configuration |
|---|---|
| Title | Required and trimmed |
| Description | Defaults to an empty string |
| Status | Defaults to `Pending` |
| Priority | Defaults to `Medium` |
| Due Date | Optional |
| Timestamps | Automatically maintained by Mongoose |

Allowed status values:

```text
Pending
In Progress
Completed
```

Allowed priority values:

```text
Low
Medium
High
```

---

## 🔌 9. REST API Documentation

### Production Base URL

```text
https://taskflow-task-management-system-llqw.onrender.com
```

### API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API availability |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/stats` | Retrieve task statistics |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PATCH | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task by ID |

### 1. Create a Task

**POST** `/api/tasks`

Request body:

```json
{
  "title": "Complete AI Assignment",
  "description": "Finish the machine learning assignment",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-12-25T00:00:00.000Z"
}
```

### 2. Get All Tasks

**GET** `/api/tasks`

Retrieves all tasks.

Supported query parameters:

- `status` – Filter by task status.
- `priority` – Filter by priority.
- `search` – Search task titles.
- `sort` – Select a supported sorting option.

Example:

```text
/api/tasks?status=Pending&priority=High
```

### 3. Get Task Statistics

**GET** `/api/tasks/stats`

Returns task statistics, including:

- Total tasks.
- Pending tasks.
- In-progress tasks.
- Completed tasks.
- High-priority tasks.

Example response data:

```json
{
  "total": 7,
  "pending": 4,
  "inProgress": 2,
  "completed": 1,
  "highPriority": 5
}
```

*These are illustrative values; actual counts depend on the database.*

### 4. Get a Task by ID

**GET** `/api/tasks/:id`

Retrieves an individual task using its MongoDB document ID.

### 5. Update a Task

**PATCH** `/api/tasks/:id`

Updates an existing task. The request body can contain the fields that need to be changed.

Example:

```json
{
  "status": "Completed",
  "priority": "High"
}
```

### 6. Delete a Task

**DELETE** `/api/tasks/:id`

Deletes the selected task from the database.

---

## 📘 10. Swagger / OpenAPI API Documentation

TaskFlow includes interactive API documentation using Swagger UI Express and Swagger JSDoc.

**Swagger Documentation:**

[Open TaskFlow API Documentation](https://taskflow-task-management-system-llqw.onrender.com/api-docs)

The documentation uses the OpenAPI 3.0 specification and includes reusable schemas.

### Reusable Swagger Schemas

| Schema | Purpose |
|---|---|
| `Task` | Complete task data structure |
| `TaskInput` | Request body for creating a task |
| `TaskUpdateInput` | Request body for updating a task |
| `TaskResponse` | Single task response |
| `TaskListResponse` | List of tasks response |
| `TaskStatsResponse` | Task statistics response |
| `MessageResponse` | Standard success message |
| `ErrorResponse` | Error response structure |

### Swagger Configuration

The Swagger configuration is maintained in:

```text
config/swagger.js
```

The route documentation is maintained in:

```text
routes/taskRoutes.js
```

### Swagger Features

- OpenAPI 3.0 specification.
- API endpoint descriptions.
- HTTP method documentation.
- Request body definitions.
- Reusable request and response schemas.
- Response status codes.
- Local development server configuration.
- Production server configuration.
- Interactive **Try it out** functionality.

Swagger UI allows developers to explore and test API endpoints directly through the browser.

---

## 🧪 11. Postman API Testing

Postman was used to test the backend REST API endpoints and verify their responses.

### Testing Coverage

| Test Case | Expected HTTP Status |
|---|---|
| Create a task | 201 Created |
| Get all tasks | 200 OK |
| Get task by ID | 200 OK |
| Update a task | 200 OK |
| Delete a task | 200 OK |
| Get task statistics | 200 OK |
| Missing required title | 400 Bad Request |
| Invalid status or priority | 400 Bad Request |
| Invalid task ID | 400 Bad Request |
| Non-existing task | 404 Not Found |

### Postman Collection

The project includes a Postman collection containing the API requests.

[**Open TaskFlow Postman Collection**](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System/blob/main/TaskFlow%20API.postman_collection.json)

### API Testing Objectives

- Verify successful API requests.
- Validate task creation and updates.
- Check database operations.
- Test search and filtering.
- Verify response structures.
- Test invalid inputs and error handling.

---

## 📸 12. Project Screenshots

The repository contains 14 screenshots documenting the TaskFlow application, API implementation, and testing process.

**[View All 14 Project Screenshots](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System/tree/main/screenshots)**

Individual screenshots can also be displayed directly in this README using their repository paths.

Example:

```markdown
![TaskFlow Dashboard](screenshots/tf1.png)
```

---

## ⚙️ 13. Installation and Local Setup

### Prerequisites

Install the following applications:

- [Node.js](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) or MongoDB Atlas
- [Visual Studio Code](https://code.visualstudio.com/)
- [Postman](https://www.postman.com/)
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System.git
```

### Step 2: Navigate to the Project

```bash
cd TaskFlow-Task-Management-System
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

Example local configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

For MongoDB Atlas, replace the local connection string with your own Atlas connection string.

**Important:** Never upload actual database credentials or your private `.env` file to GitHub.

### Step 5: Start the Backend

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

### Step 6: Open the Backend

```text
http://localhost:5000
```

Swagger documentation:

```text
http://localhost:5000/api-docs
```

### Step 7: Run the Frontend

Open `frontend/index.html` using the VS Code Live Server extension or another local static server.

For local frontend testing, configure the API URL in `frontend/script.js`:

```javascript
const API_URL = "http://localhost:5000/api/tasks";
```

For the deployed application, use the Render backend URL.

---

## ☁️ 14. Deployment Details

TaskFlow uses separate platforms for frontend hosting, backend hosting, and database management.

### Backend Deployment – Render

The Node.js and Express API is hosted on Render.

**Live URL:**

[TaskFlow Backend API](https://taskflow-task-management-system-llqw.onrender.com/)

Deployment configuration:

- Source: GitHub repository.
- Environment: Node.js.
- Installation command: `npm install`.
- Start command: `npm start`.
- Database: MongoDB Atlas.
- Environment variables: Configured in Render.

*Note: Render free services may spin down after inactivity, so the first request can take longer while the service starts.*

### Frontend Deployment – Netlify

The frontend dashboard is hosted on Netlify.

**Live URL:**

[TaskFlow Frontend Dashboard](https://taskflow-task-management-system.netlify.app/)

Deployment configuration:

- Repository: GitHub.
- Branch: `main`.
- Base directory: Blank.
- Build command: Blank.
- Publish directory: `frontend`.

The frontend communicates with the deployed Render API.

### Database – MongoDB Atlas

MongoDB Atlas is used to store task records in the cloud.

Mongoose manages database connections, schemas, validation, and CRUD operations.

---

## 🛡️ 15. Validation and Error Handling

TaskFlow includes validation and error handling to improve API reliability.

Implemented checks include:

- Required task title validation.
- Status enum validation.
- Priority enum validation.
- Invalid MongoDB ObjectId handling.
- Missing task handling.
- Mongoose validation errors.
- Centralized Express error middleware.
- JSON-based API error responses.

### Common HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource successfully created |
| 400 | Bad request or validation error |
| 404 | Requested resource not found |
| 500 | Internal server error |

---

## 🧠 16. Learning Outcomes

Through the development of TaskFlow, I gained practical experience in:

- Full-stack web application development.
- Node.js and Express.js backend development.
- RESTful API design and implementation.
- MongoDB Atlas database integration.
- Mongoose schema design and validation.
- CRUD operations.
- Search, filtering, and sorting.
- API testing using Postman.
- API documentation using Swagger and OpenAPI 3.0.
- Frontend and backend integration.
- Environment configuration.
- Git and GitHub version control.
- Cloud deployment using Render and Netlify.
- Debugging and resolving development issues.

---

## 🔮 17. Future Enhancements

Possible improvements for future versions include:

- User registration and login.
- JWT-based authentication and protected routes.
- User-specific task management.
- Role-based access control.
- Task categories and labels.
- Task reminders and notifications.
- Pagination.
- Advanced dashboard analytics.
- Automated backend testing.

*These are planned enhancements and are not claimed as completed features of the current version.*

---

## 🤖 AI Assistance
AI tools, including ChatGPT and Claude, were used as development support for:
- Understanding Node.js, Express.js, MongoDB, and Mongoose concepts.
- Troubleshooting errors and debugging issues.
- Understanding REST API implementation and Swagger documentation.
- Improving code structure and project organization.
- Preparing and refining project documentation.
The application was developed through hands-on implementation, testing, debugging, version control, and deployment.

---

## 👩‍💻 19. Developed By

**Kuchi Abhinaya**

B.Tech – Artificial Intelligence and Data Science

GitHub: [abhinayakuchi-source](https://github.com/abhinayakuchi-source)

**Project:** TaskFlow – Task Management System

**Repository:** [TaskFlow-Task-Management-System](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System)
