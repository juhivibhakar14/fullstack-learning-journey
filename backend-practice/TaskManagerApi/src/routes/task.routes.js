const { Router } = require("express");
const taskController = require("../controllers/task.controller");
const authenticate = require("../middleware/auth");
const validate = require("../middleware/validate");
const { taskSchema } = require("../validators/task.schema");

const router = Router({ mergeParams: true });

router.use(authenticate);

router.get("/", taskController.getTasks);
router.post("/", validate(taskSchema), taskController.createTask);

module.exports = router;
