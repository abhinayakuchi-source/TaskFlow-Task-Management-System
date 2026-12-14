# TaskFlow – Full-Stack Task Management System

A full-stack Task Management System developed using **Node.js, Express.js, MongoDB, Mongoose, HTML, CSS, and JavaScript**.

TaskFlow helps users organize their daily activities by creating, updating, deleting, searching, filtering, and tracking tasks through a responsive web dashboard connected to a RESTful backend API.

---

## 🌐 1. Live Applications and Project Links

| Application | Link |
|---|---|
| Live Frontend Dashboard | [Open TaskFlow](https://taskflow-task-management-system.netlify.app/) |
| Live Backend API | [Open Backend API](https://taskflow-task-management-system-llqw.onrender.com/) |
| GitHub Repository | [View Source Code](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System) |
| Postman Collection | [View API Collection](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System/blob/main/TaskFlow%20API.postman_collection.json) |
| Project Screenshots | [View Screenshots](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System/tree/main/screenshots) |

---

## 📌 2. Project Overview

TaskFlow is designed to make task management simple and efficient.

It provides a centralized dashboard where users can manage their tasks and monitor their progress. The frontend communicates with a backend REST API, while MongoDB stores the task information.

The application supports task creation, editing, deletion, status management, priority management, search, filtering, sorting, and task statistics.

### Main Objectives

- Build a full-stack web application.
- Understand REST API development.
- Implement CRUD operations.
- Integrate MongoDB with Node.js.
- Implement validation and error handling.
- Connect a frontend dashboard with a backend API.
- Test API endpoints using Postman.
- Deploy the application using cloud platforms.

---

## ✨ 3. Features

### Task Management
- Create new tasks.
- View all tasks.
- Retrieve individual tasks by ID.
- Update existing tasks.
- Delete tasks.
- Change task status.
- Set task priorities and due dates.

### Search, Filter and Sorting
- Search tasks by title.
- Filter by task status.
- Filter by priority.
- Sort by latest created date.
- Sort by oldest created date.
- Sort by due date.

### Dashboard Statistics
- Total tasks.
- Pending tasks.
- In-progress tasks.
- Completed tasks.
- High-priority tasks.

### Frontend
- Responsive dashboard.
- Task statistics cards.
- Create and edit task interface.
- Task status and priority display.
- Search and filter controls.
- Integration with the live backend API.

### Backend
- RESTful API architecture.
- MongoDB database integration.
- Mongoose schema validation.
- Centralized error handling.
- CORS configuration.
- Environment variable configuration.

---

## 🛠️ 4. Technologies and Applications Used

| Category | Technology / Application | Purpose |
|---|---|---|
| Frontend | HTML5 | Webpage structure |
| Frontend | CSS3 | Styling and responsive design |
| Frontend | JavaScript | Frontend functionality |
| Backend | Node.js | JavaScript runtime |
| Backend | Express.js | REST API development |
| Database | MongoDB | Task data storage |
| ODM | Mongoose | Database schema and operations |
| API Testing | Postman | API endpoint testing |
| Code Editor | Visual Studio Code | Development |
| Terminal | PowerShell | Commands and project execution |
| Version Control | Git | Version management |
| Repository | GitHub | Source code hosting |
| Backend Hosting | Render | Backend deployment |
| Frontend Hosting | Netlify | Frontend deployment |

---

## 🏗️ 5. Project Folder Structure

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
├── .env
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
| `config/db.js` | MongoDB connection |
| `controllers/taskController.js` | Task business logic |
| `middleware/errorMiddleware.js` | Centralized error handling |
| `models/taskModel.js` | Task database schema |
| `routes/taskRoutes.js` | API route definitions |
| `frontend/` | Frontend dashboard files |
| `screenshots/` | Project and API testing screenshots |
| `server.js` | Express server configuration |
| `.env` | Environment configuration |
| `.env.example` | Example environment configuration |
| `package.json` | Project dependencies and scripts |

---

## 🔄 6. Complete Development Steps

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

Installed the required backend dependencies.

```powershell
npm install express mongoose dotenv cors
```

Installed Nodemon for development:

```powershell
npm install -D nodemon
```

**Purpose of the dependencies:**

- Express: Creates the backend server and API routes.
- Mongoose: Connects Node.js with MongoDB.
- dotenv: Loads environment variables.
- CORS: Allows the frontend to communicate with the backend.
- Nodemon: Automatically restarts the server during development.

### Step 3: Configure the Database

- Installed and configured MongoDB.
- Created the TaskFlow database.
- Configured the MongoDB connection.
- Created `config/db.js`.
- Connected the backend to MongoDB using Mongoose.

Example local environment configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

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

Added required-field validation, allowed status values, allowed priority values, and default values.

### Step 5: Develop the Task Controllers

Created `controllers/taskController.js`.

Implemented the main task management operations:

1. `createTask` – Creates a new task.
2. `getAllTasks` – Retrieves all tasks.
3. `getTaskById` – Retrieves an individual task.
4. `updateTask` – Updates an existing task.
5. `deleteTask` – Deletes a task.
6. `getTaskStats` – Calculates task statistics.

Also implemented search, filtering, sorting, and error handling.

### Step 6: Configure API Routes

Created `routes/taskRoutes.js`.

Connected the controller functions to their respective HTTP routes.

Implemented:

- POST for creating tasks.
- GET for retrieving tasks.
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

Created and tested the REST API endpoints using Postman.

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

```text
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

Verified appropriate HTTP status codes and JSON error responses.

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
- Status updates.
- Search and filtering.
- User feedback messages.

### Step 13: Connect Frontend with Backend

Configured the frontend API URL to communicate with the deployed backend.

```javascript
const API_URL = "https://taskflow-task-management-system-llqw.onrender.com/api/tasks";
```

Enabled CORS in the Express application.

Tested frontend and backend integration, including task creation, editing, deletion, and statistics.

### Step 14: Deploy the Backend Using Render

- Pushed the backend source code to GitHub.
- Connected the GitHub repository to Render.
- Configured the Node.js environment.
- Configured the installation and start commands.
- Added the required environment variables.
- Connected the deployed application to MongoDB Atlas.
- Deployed the backend.
- Verified the live API endpoints.

Live backend:

https://taskflow-task-management-system-llqw.onrender.com/

### Step 15: Deploy the Frontend Using Netlify

- Connected the GitHub repository to Netlify.
- Selected the `main` branch.
- Configured `frontend` as the publish directory.
- Left the build command empty because the frontend uses static HTML, CSS, and JavaScript.
- Deployed the frontend.
- Verified the dashboard and backend integration.

Live frontend:

https://taskflow-task-management-system.netlify.app/

### Step 16: GitHub Version Control and Documentation

- Initialized Git.
- Created meaningful project commits.
- Pushed project files to GitHub.
- Uploaded Postman collection.
- Uploaded API testing screenshots.
- Verified frontend and backend source files.
- Prepared project documentation.

---

## 📊 7. Task Database Schema

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Automatically generated ID |
| `title` | String | Required task title |
| `description` | String | Optional description |
| `status` | String | Pending / In Progress / Completed |
| `priority` | String | Low / Medium / High |
| `dueDate` | Date | Optional due date |
| `createdAt` | Date | Creation timestamp |
| `updatedAt` | Date | Last update timestamp |

**Default values:**

- Status: `Pending`
- Priority: `Medium`

---

## 🔗 8. REST API Documentation

### Base URL

```text
https://taskflow-task-management-system-llqw.onrender.com
```

### API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API availability |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks/stats` | Get task statistics |

### Example: Create a Task

**Request:**

```http
POST /api/tasks
Content-Type: application/json
```

**Request Body:**

```json
{
  "title": "Complete AI Assignment",
  "description": "Finish the machine learning assignment",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-12-20"
}
```

### Example: Update a Task

```http
PATCH /api/tasks/:id
Content-Type: application/json
```

```json
{
  "status": "Completed",
  "priority": "High"
}
```

### Example: Get Task Statistics

```http
GET /api/tasks/stats
```

The statistics endpoint returns:

- Total tasks.
- Pending tasks.
- In-progress tasks.
- Completed tasks.
- High-priority tasks.

---

## 🧪 9. Postman API Testing

The TaskFlow API was tested using Postman.

### Testing Coverage

| Test Case | Expected Result |
|---|---|
| Create task | 201 Created |
| Get all tasks | 200 OK |
| Get task by ID | 200 OK |
| Update task | 200 OK |
| Delete task | Successful deletion |
| Get task statistics | 200 OK |
| Missing title | 400 Bad Request |
| Invalid status | 400 Bad Request |
| Invalid priority | 400 Bad Request |
| Invalid task ID | 400 Bad Request |
| Non-existing task | 404 Not Found |

**Postman Collection:**

[View TaskFlow API Collection](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System/blob/main/TaskFlow%20API.postman_collection.json)

---

## 📸 10. Project Screenshots

The repository includes 14 screenshots documenting API testing and project functionality.

[View All Screenshots](https://github.com/abhinayakuchi-source/TaskFlow-Task-Management-System/tree/main/screenshots)

---

## ⚙️ 11. Installation and Local Setup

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

Create a `.env` file in the project root.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

For MongoDB Atlas, use your own connection string.

Never upload actual database credentials or the `.env` file to GitHub.

### Step 5: Start the Backend

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Backend address:

```text
http://localhost:5000
```

### Step 6: Run the Frontend

Open `frontend/index.html` using the VS Code Live Server extension or another local static server.

For local frontend testing, update the API URL in `frontend/script.js` to:

```javascript
const API_URL = "http://localhost:5000/api/tasks";
```

The deployed frontend uses the Render API URL.

---

## 🚀 12. Deployment Details

### Backend Deployment – Render

The Node.js and Express API is hosted on Render.

**Live URL:**

https://taskflow-task-management-system-llqw.onrender.com/

Deployment configuration:

- Source: GitHub repository.
- Environment: Node.js.
- Build/install command: `npm install`.
- Start command: `npm start`.
- Database: MongoDB Atlas.

Note: Render free services may spin down after inactivity, so the first request can take longer while the service starts.

### Frontend Deployment – Netlify

The frontend is hosted on Netlify.

**Live URL:**

https://taskflow-task-management-system.netlify.app/

Deployment configuration:

- Repository: GitHub.
- Branch: `main`.
- Base directory: Blank.
- Build command: Blank.
- Publish directory: `frontend`.

### Database – MongoDB

MongoDB is used to store task records.

Mongoose manages database connections, schemas, validation, and CRUD operations.

---

## 🛡️ 13. Validation and Error Handling

TaskFlow includes:

- Required title validation.
- Status enum validation.
- Priority enum validation.
- Invalid ObjectId handling.
- Missing task handling.
- Centralized Express error middleware.
- JSON-based API error responses.

---

## 🎯 14. Learning Outcomes

By developing this project, I gained practical experience in:

- Full-stack application development.
- Node.js and Express.js backend development.
- REST API design and implementation.
- MongoDB database integration.
- Mongoose schema design and validation.
- CRUD operations.
- Search, filtering, and sorting.
- API testing using Postman.
- Frontend and backend integration.
- Git and GitHub version control.
- Cloud deployment using Render and Netlify.

---

## 🔮 15. Future Enhancements

Possible future improvements:

- User authentication and authorization.
- User-specific task management.
- Pagination.
- Task categories.
- Overdue task notifications.
- Advanced dashboard analytics.

---

## 🤖 16. AI Assistance

AI tools were used as development support for understanding technical concepts, troubleshooting errors, improving implementation, and preparing documentation. The application was configured, developed, tested, and deployed through hands-on work.

---

## 👩‍💻 17. Developed By

**Kuchi Abhinaya**

B.Tech – Artificial Intelligence and Data Science

GitHub: [abhinayakuchi-source](https://github.com/abhinayakuchi-source)

**Project:** TaskFlow – Task Management System

---

⭐ If you find this project useful, consider giving the repository a star!
