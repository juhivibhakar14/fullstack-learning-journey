import projectService from "../services/project.service.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getProjects = asyncHandler(async (req, res) => {
  const projects = await projectService.getProjects(req.user.id);
  res.status(200).json({ success: true, data: projects });
});

export const createProject = asyncHandler(async (req, res) => {
  const project = await projectService.createProject(req.user.id, req.body);
  res.status(201).json({ success: true, data: project });
});
