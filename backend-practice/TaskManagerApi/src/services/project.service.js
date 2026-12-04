import ProjectModel from "../models/project.model.js";

const projectService = {
  async getProjects(userId) {
    return await ProjectModel.getAll(userId);
  },
  async createProject(userId, data) {
    return await ProjectModel.create({ ...data, userId });
  }
};

export default projectService;
