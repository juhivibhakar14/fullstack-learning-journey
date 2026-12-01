const TaskModel = require("../models/task.model");
const AppError = require("../utils/AppError");
const { ALLOWED_STATUSES } = require("../validators/task.schema");

const taskService = {
  async getTasks(projectId, { status } = {}) {
    if (status !== undefined && !ALLOWED_STATUSES.includes(status)) {
      throw new AppError(`Invalid status filter. Use one of: ${ALLOWED_STATUSES.join(", ")}`, 400);
    }
    return await TaskModel.getAll({ projectId, status });
  },

  async getTaskById(id) {
    const task = await TaskModel.getById(id);
    if (!task) {
      throw new AppError("Task not found", 404);
    }
    return task;
  },

  async createTask(projectId, data) {
    return await TaskModel.create({ ...data, projectId });
  },

  async updateTask(id, data) {
    const task = await TaskModel.updateById(id, data);
    if (!task) {
      throw new AppError("Task not found", 404);
    }
    return task;
  },

  async deleteTask(id) {
    const task = await TaskModel.deleteById(id);
    if (!task) {
      throw new AppError("Task not found", 404);
    }
    return task;
  }
};

module.exports = taskService;
