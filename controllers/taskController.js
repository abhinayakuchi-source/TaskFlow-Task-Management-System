
const Task = require("../models/taskModel");

// 1. CREATE TASK
const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// 2. GET ALL TASKS WITH FILTER, SEARCH AND SORT
const getAllTasks = async (req, res) => {
  try {
    const { status, priority, search, sort } = req.query;
    const filter = {};

    if (status) {
      const allowedStatus = [
        "Pending",
        "In Progress",
        "Completed"
      ];

      if (!allowedStatus.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid status value"
        });
      }

      filter.status = status;
    }

    if (priority) {
      const allowedPriority = ["Low", "Medium", "High"];

      if (!allowedPriority.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: "Invalid priority value"
        });
      }

      filter.priority = priority;
    }

    if (search) {
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.title = {
        $regex: escapedSearch,
        $options: "i"
      };
    }

    let sortOption = { createdAt: -1 };

    if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    } else if (sort === "dueDate") {
      sortOption = { dueDate: 1 };
    } else if (sort === "latest") {
      sortOption = { createdAt: -1 };
    }

    const tasks = await Task.find(filter).sort(sortOption);

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 3. GET SINGLE TASK
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid task ID"
    });
  }
};

// 4. UPDATE TASK
const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// 5. DELETE TASK
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid task ID"
    });
  }
};

// 6. GET TASK SUMMARY
const getTaskStats = async (req, res) => {
  try {
    const total = await Task.countDocuments();

    const pending = await Task.countDocuments({
      status: "Pending"
    });

    const inProgress = await Task.countDocuments({
      status: "In Progress"
    });

    const completed = await Task.countDocuments({
      status: "Completed"
    });

    const highPriority = await Task.countDocuments({
      priority: "High"
    });

    res.status(200).json({
      success: true,
      message: "Task summary fetched successfully",
      data: {
        total,
        pending,
        inProgress,
        completed,
        highPriority
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// EXPORT ALL FUNCTIONS
module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
};
