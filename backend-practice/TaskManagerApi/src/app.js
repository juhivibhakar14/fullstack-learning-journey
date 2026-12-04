import express from "express";
import routes from "./routes/index.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());

// Welcome / Root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Task Manager API!",
    endpoints: {
      health: "/health",
      api: "/api/v1"
    }
  });
});

// API health route
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

// Main API routes
app.use("/api/v1", routes);

// 404 Handler
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

export default app;
