const ALLOWED_STATUSES = ["pending", "in-progress", "completed"];

function validateTaskPayload(data, { requireTitle }) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Request body must be a JSON object");
  }

  const sanitized = {};

  if (requireTitle || data.title !== undefined) {
    if (typeof data.title !== "string" || !data.title.trim()) {
      throw new Error("Title is required and must be a non-empty string");
    }
    sanitized.title = data.title.trim();
  }

  if (data.status !== undefined) {
    if (!ALLOWED_STATUSES.includes(data.status)) {
      throw new Error(`Status must be one of: ${ALLOWED_STATUSES.join(", ")}`);
    }
    sanitized.status = data.status;
  }

  if (data.dueDate !== undefined) {
    if (typeof data.dueDate !== "string" || Number.isNaN(Date.parse(data.dueDate))) {
      throw new Error("dueDate must be a valid date string");
    }
    sanitized.dueDate = data.dueDate;
  }

  if (!requireTitle && Object.keys(sanitized).length === 0) {
    throw new Error("Provide at least one field to update (title, status, or dueDate)");
  }

  return sanitized;
}

const createTaskSchema = {
  parse: (data) => validateTaskPayload(data, { requireTitle: true })
};

const updateTaskSchema = {
  parse: (data) => validateTaskPayload(data, { requireTitle: false })
};

module.exports = {
  ALLOWED_STATUSES,
  taskSchema: createTaskSchema,
  createTaskSchema,
  updateTaskSchema
};
