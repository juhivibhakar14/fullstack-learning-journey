const { Router } = require("express");
const taskController = require("../controllers/task.controller");
const authenticate = require("../middleware/auth");
const validate = require("../middleware/validate");
const { createTaskSchema, updateTaskSchema } = require("../validators/task.schema");

const router = Router({ mergeParams: true });

router.use(authenticate);

router.get("/", taskController.getTasks);
router.post("/", validate(createTaskSchema), taskController.createTask);
router.get("/:id", taskController.getTaskById);
router.patch("/:id", validate(updateTaskSchema), taskController.updateTask);
router.delete("/:id", taskController.deleteTask);

module.exports = router;
