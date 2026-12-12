
const API_URL = "https://taskflow-task-management-system-llqw.onrender.com/api/tasks";

const taskList = document.getElementById("taskList");
const taskModal = document.getElementById("taskModal");
const taskForm = document.getElementById("taskForm");

let tasks = [];
let editingTaskId = null;

// Show notification
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// API request helper
async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
    }

    return result;
}

// Load tasks and statistics
async function loadTasks() {
    taskList.innerHTML = '<p class="loading">Loading tasks...</p>';

    try {
        const result = await apiRequest(API_URL);
        tasks = result.data || [];

        displayTasks(tasks);
        updateStatistics();
    } catch (error) {
        taskList.innerHTML = `
            <p class="empty-state">
                Unable to load tasks. Please refresh and try again.
            </p>`;
        showToast(error.message);
    }
}

// Display task cards
function displayTasks(taskData) {
    if (taskData.length === 0) {
        taskList.innerHTML = `
            <p class="empty-state">
                No tasks found. Click "Add New Task" to create one.
            </p>`;
        return;
    }

    taskList.innerHTML = taskData.map(task => {
        const statusClass = {
            "Pending": "status-pending",
            "In Progress": "status-progress",
            "Completed": "status-completed"
        }[task.status] || "status-pending";

        const priorityClass = `priority-${task.priority.toLowerCase()}`;

        const dueDate = task.dueDate
            ? new Date(task.dueDate).toLocaleDateString()
            : "No due date";

        return `
            <div class="task-card">
                <h3>${escapeHTML(task.title)}</h3>

                <p class="task-description">
                    ${escapeHTML(task.description || "No description provided")}
                </p>

                <div class="task-meta">
                    <span class="tag ${statusClass}">
                        ${escapeHTML(task.status)}
                    </span>

                    <span class="tag ${priorityClass}">
                        ${escapeHTML(task.priority)} Priority
                    </span>
                </div>

                <p class="task-date">📅 ${dueDate}</p>

                <div class="task-actions">
                    <button class="action-btn"
                        onclick="editTask('${task._id}')">
                        Edit
                    </button>

                    <button class="action-btn"
                        onclick="toggleTaskStatus('${task._id}')">
                        ${task.status === "Completed" ? "Reopen" : "Complete"}
                    </button>

                    <button class="action-btn delete-btn"
                        onclick="deleteTask('${task._id}')">
                        Delete
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

// Escape user-provided text before inserting into HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Update dashboard statistics
async function updateStatistics() {
    try {
        const result = await apiRequest(`${API_URL}/stats`);
        const stats = result.data;

        document.getElementById("totalTasks").textContent = stats.total;
        document.getElementById("pendingTasks").textContent = stats.pending;
        document.getElementById("progressTasks").textContent = stats.inProgress;
        document.getElementById("completedTasks").textContent = stats.completed;
    } catch (error) {
        console.error("Statistics error:", error);
    }
}

// Open modal for new task
document.getElementById("openFormBtn").addEventListener("click", () => {
    editingTaskId = null;
    taskForm.reset();
    document.getElementById("modalTitle").textContent = "Add New Task";
    document.getElementById("saveBtn").textContent = "Save Task";
    taskModal.classList.remove("hidden");
});

// Close modal
function closeModal() {
    taskModal.classList.add("hidden");
    taskForm.reset();
    editingTaskId = null;
}

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancelBtn").addEventListener("click", closeModal);

// Create or update task
taskForm.addEventListener("submit", async event => {
    event.preventDefault();

    const taskData = {
        title: document.getElementById("title").value.trim(),
        description: document.getElementById("description").value.trim(),
        priority: document.getElementById("priority").value,
        status: document.getElementById("status").value,
        dueDate: document.getElementById("dueDate").value || null
    };

    if (!taskData.title) {
        showToast("Please enter a task title.");
        return;
    }

    const isEditing = Boolean(editingTaskId);
    const url = isEditing ? `${API_URL}/${editingTaskId}` : API_URL;

    try {
        await apiRequest(url, {
            method: isEditing ? "PATCH" : "POST",
            body: JSON.stringify(taskData)
        });

        closeModal();
        await loadTasks();
        showToast(isEditing ? "Task updated successfully!" : "Task created successfully!");
    } catch (error) {
        showToast(error.message);
    }
});

// Edit task
function editTask(id) {
    const task = tasks.find(item => item._id === id);
    if (!task) return;

    editingTaskId = id;

    document.getElementById("title").value = task.title;
    document.getElementById("description").value = task.description || "";
    document.getElementById("priority").value = task.priority;
    document.getElementById("status").value = task.status;
    document.getElementById("dueDate").value = task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : "";

    document.getElementById("modalTitle").textContent = "Edit Task";
    document.getElementById("saveBtn").textContent = "Update Task";

    taskModal.classList.remove("hidden");
}

// Delete task
async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
        await apiRequest(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        await loadTasks();
        showToast("Task deleted successfully!");
    } catch (error) {
        showToast(error.message);
    }
}

// Change task status
async function toggleTaskStatus(id) {
    const task = tasks.find(item => item._id === id);
    if (!task) return;

    const newStatus = task.status === "Completed"
        ? "Pending"
        : "Completed";

    try {
        await apiRequest(`${API_URL}/${id}`, {
            method: "PATCH",
            body: JSON.stringify({ status: newStatus })
        });

        await loadTasks();
        showToast("Task status updated!");
    } catch (error) {
        showToast(error.message);
    }
}

// Search and filters
function applyFilters() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const status = document.getElementById("statusFilter").value;
    const priority = document.getElementById("priorityFilter").value;

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(search);
        const matchesStatus = !status || task.status === status;
        const matchesPriority = !priority || task.priority === priority;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    displayTasks(filteredTasks);
}

document.getElementById("searchInput").addEventListener("input", applyFilters);
document.getElementById("statusFilter").addEventListener("change", applyFilters);
document.getElementById("priorityFilter").addEventListener("change", applyFilters);

// Start application
loadTasks();
