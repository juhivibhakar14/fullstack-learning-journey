const projectService = require("../services/project.service");
const asyncHandler = require("../utils/asyncHandler");

const getProjects = asyncHandler(async (req, res) => {
  const projects = await projectService.getProjects(req.user.id);
  res.status(200).json({ success: true, data: projects });
});

const createProject = asyncHandler(async (req, res) => {
  const project = await projectService.createProject(req.user.id, req.body);
  res.status(201).json({ success: true, data: project });
});

module.exports = { getProjects, createProject };
