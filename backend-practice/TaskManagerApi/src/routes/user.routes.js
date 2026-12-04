import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
import authenticate from "../middleware/auth.js";

const router = Router();

router.get("/profile", authenticate, userController.getProfile);

export default router;
