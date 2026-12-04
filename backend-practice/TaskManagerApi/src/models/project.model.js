const ProjectModel = {
  async getAll(userId) {
    return [];
  },
  async create(projectData) {
    return { id: 1, ...projectData };
  }
};

export default ProjectModel;
