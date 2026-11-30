const ProjectModel = {
  async getAll(userId) {
    return [];
  },
  async create(projectData) {
    return { id: 1, ...projectData };
  }
};

module.exports = ProjectModel;
