const env = require("./env");

const connectDB = async () => {
  try {
    // Database connection logic (e.g. PostgreSQL pg pool, Prisma, or MongoDB mongoose)
    console.log("Database connection initialized...");
    return true;
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = { connectDB };
