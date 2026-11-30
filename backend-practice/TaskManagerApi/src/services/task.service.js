const TaskModel = require("../models/task.model");

const taskService = {
  async getTasks(projectId) {
    return await TaskModel.getAll(projectId);
  },
  async createTask(projectId, data) {
    return await TaskModel.create({ ...data, projectId });
  }
};

module.exports = taskService;
