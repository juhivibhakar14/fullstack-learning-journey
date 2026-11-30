const taskService = require("../services/task.service");
const asyncHandler = require("../utils/asyncHandler");

const getTasks = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const tasks = await taskService.getTasks(projectId);
  res.status(200).json({ success: true, data: tasks });
});

const createTask = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const task = await taskService.createTask(projectId, req.body);
  res.status(201).json({ success: true, data: task });
});

module.exports = { getTasks, createTask };
