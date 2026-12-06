const Task = require("../models/task.model");

const getAllTasks = async () => Task.find().sort({ createdAt: -1 });
const createTask = async (data) => await new Task(data).save();
const updateTask = async (id, data) =>
  await Task.findByIdAndUpdate(id, data, { new: true, runValidators: true });
const deleteTask = async (id) => await Task.findByIdAndDelete(id);

module.exports = { getAllTasks, createTask, updateTask, deleteTask };