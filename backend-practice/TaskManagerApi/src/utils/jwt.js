const env = require("../config/env");

const signToken = (payload) => {
  // Replace with jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN })
  return `mock_token_for_${payload.id || "user"}`;
};

const verifyToken = (token) => {
  // Replace with jwt.verify(token, env.JWT_SECRET)
  return { id: 1, email: "user@example.com" };
};

module.exports = { signToken, verifyToken };
