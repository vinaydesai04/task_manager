const path = require("path");
const taskService = require("../services/task.service");

const getTasks = async (req, res) => {
  try {
    const tasks = await taskService.getAllTasks();
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createTask = async (req, res) => {
  try {
    const taskData = { ...req.body };

    if (req.file) {
      taskData.fileName = req.file.originalname;
      taskData.fileUrl = `/uploads/${req.file.filename}`;
    }

    const created = await taskService.createTask(taskData);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const taskData = { ...req.body };

    if (req.file) {
      taskData.fileName = req.file.originalname;
      taskData.fileUrl = `/uploads/${req.file.filename}`;
    }

    const updated = await taskService.updateTask(req.params.id, taskData);
    if (!updated) return res.status(404).json({ message: "Task not found" });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const deleted = await taskService.deleteTask(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Task not found" });
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const downloadTaskFile = async (req, res) => {
  try {
    const task = await taskService.getTaskById(req.params.id);
    if (!task || !task.fileUrl) {
      return res.status(404).json({ message: "File not found for this task" });
    }

    const filePath = path.join(
      __dirname,
      "..",
      task.fileUrl.replace(/^\/+/, "")
    );
    return res.download(filePath, task.fileName || "attachment.pdf");
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  downloadTaskFile,
};