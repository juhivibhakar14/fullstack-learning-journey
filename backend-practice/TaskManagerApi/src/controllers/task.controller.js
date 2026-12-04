import taskService from "../services/task.service.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getTasks = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const { status } = req.query;
  const tasks = await taskService.getTasks(projectId, { status });
  res.status(200).json({ success: true, count: tasks.length, data: tasks });
});

export const getTaskById = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id);
  res.status(200).json({ success: true, data: task });
});

export const createTask = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const task = await taskService.createTask(projectId, req.body);
  res.status(201).json({ success: true, data: task });
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body);
  res.status(200).json({ success: true, data: task });
});

export const deleteTask = asyncHandler(async (req, res) => {
  await taskService.deleteTask(req.params.id);
  res.status(200).json({ success: true, message: "Task deleted successfully" });
});
