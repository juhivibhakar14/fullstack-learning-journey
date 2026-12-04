import env from "../config/env.js";

export const signToken = (payload) => {
  // Replace with jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN })
  return `mock_token_for_${payload.id || "user"}`;
};

export const verifyToken = (token) => {
  // Replace with jwt.verify(token, env.JWT_SECRET)
  return { id: 1, email: "user@example.com" };
};
