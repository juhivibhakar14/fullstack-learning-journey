const { Router } = require("express");
const projectController = require("../controllers/project.controller");
const authenticate = require("../middleware/auth");
const validate = require("../middleware/validate");
const { projectSchema } = require("../validators/project.schema");

const router = Router();

router.use(authenticate);

router.get("/", projectController.getProjects);
router.post("/", validate(projectSchema), projectController.createProject);

module.exports = router;
