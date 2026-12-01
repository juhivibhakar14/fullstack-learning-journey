let nextId = 1;
const tasks = [];

const TaskModel = {
  async getAll({ projectId, status } = {}) {
    return tasks.filter((task) => {
      if (projectId !== undefined && String(task.projectId) !== String(projectId)) {
        return false;
      }
      if (status !== undefined && task.status !== status) {
        return false;
      }
      return true;
    });
  },

  async getById(id) {
    return tasks.find((task) => task.id === Number(id)) || null;
  },

  async create(taskData) {
    const newTask = {
      id: nextId++,
      title: taskData.title,
      status: taskData.status || "pending",
      dueDate: taskData.dueDate || null,
      projectId: taskData.projectId ?? null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    tasks.push(newTask);
    return newTask;
  },

  async updateById(id, updates) {
    const task = tasks.find((t) => t.id === Number(id));
    if (!task) return null;

    Object.assign(task, updates, { updatedAt: new Date().toISOString() });
    return task;
  },

  async deleteById(id) {
    const index = tasks.findIndex((t) => t.id === Number(id));
    if (index === -1) return null;

    const [deleted] = tasks.splice(index, 1);
    return deleted;
  }
};

module.exports = TaskModel;
