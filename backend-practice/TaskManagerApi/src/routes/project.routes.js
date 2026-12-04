import { Router } from "express";
import * as projectController from "../controllers/project.controller.js";
import authenticate from "../middleware/auth.js";
import validate from "../middleware/validate.js";
import { projectSchema } from "../validators/project.schema.js";

const router = Router();

router.use(authenticate);

router.get("/", projectController.getProjects);
router.post("/", validate(projectSchema), projectController.createProject);

export default router;
