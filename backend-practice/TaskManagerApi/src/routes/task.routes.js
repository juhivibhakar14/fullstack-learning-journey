import { Router } from "express";
import * as taskController from "../controllers/task.controller.js";
import authenticate from "../middleware/auth.js";
import validate from "../middleware/validate.js";
import { createTaskSchema, updateTaskSchema } from "../validators/task.schema.js";

const router = Router({ mergeParams: true });

router.use(authenticate);

router.get("/", taskController.getTasks);
router.post("/", validate(createTaskSchema), taskController.createTask);
router.get("/:id", taskController.getTaskById);
router.patch("/:id", validate(updateTaskSchema), taskController.updateTask);
router.delete("/:id", taskController.deleteTask);

export default router;
