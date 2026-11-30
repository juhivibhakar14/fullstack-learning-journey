const ProjectModel = require("../models/project.model");

const projectService = {
  async getProjects(userId) {
    return await ProjectModel.getAll(userId);
  },
  async createProject(userId, data) {
    return await ProjectModel.create({ ...data, userId });
  }
};

module.exports = projectService;
