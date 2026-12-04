import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";
import validate from "../middleware/validate.js";
import { authSchema } from "../validators/auth.schema.js";

const router = Router();

// Informational GET routes (for browser testing)
router.get("/login", (req, res) => {
  res.status(200).json({
    message: "Login requires a POST request with JSON body",
    method: "POST",
    exampleBody: {
      email: "user@example.com",
      password: "yourPassword"
    }
  });
});

router.get("/register", (req, res) => {
  res.status(200).json({
    message: "Registration requires a POST request with JSON body",
    method: "POST",
    exampleBody: {
      name: "Your Name",
      email: "user@example.com",
      password: "yourPassword"
    }
  });
});

router.post("/register", validate(authSchema), authController.register);
router.post("/login", validate(authSchema), authController.login);

export default router;
