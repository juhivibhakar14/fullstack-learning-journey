const app = require("./app");
const env = require("./config/env");
const { connectDB } = require("./config/db");

const startServer = async () => {
  await connectDB();

  app.listen(env.PORT, () => {
    console.log(`Server listening on http://localhost:${env.PORT} in ${env.NODE_ENV} mode`);
  });
};

startServer();
