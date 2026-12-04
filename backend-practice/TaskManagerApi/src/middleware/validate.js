import AppError from "../utils/AppError.js";

const validate = (schema) => (req, res, next) => {
  if (!schema || typeof schema.parse !== "function") {
    return next();
  }

  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    const errorMsg = error.errors ? error.errors.map((e) => e.message).join(", ") : error.message;
    next(new AppError(`Validation error: ${errorMsg}`, 400));
  }
};

export default validate;
