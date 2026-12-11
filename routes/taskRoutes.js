
const express = require("express");
const router = express.Router();

const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
} = require("../controllers/taskController");

// CREATE TASK
router.post("/", createTask);

// GET ALL TASKS
router.get("/", getAllTasks);

// GET TASK SUMMARY
router.get("/stats", getTaskStats);

// GET SINGLE TASK
router.get("/:id", getTaskById);

// UPDATE TASK
router.patch("/:id", updateTask);

// DELETE TASK
router.delete("/:id", deleteTask);

module.exports = router;
