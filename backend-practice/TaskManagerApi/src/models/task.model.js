const TaskModel = {
  async getAll(projectId) {
    return [];
  },
  async create(taskData) {
    return { id: 1, ...taskData };
  }
};

module.exports = TaskModel;
