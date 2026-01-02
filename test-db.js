require("dotenv").config();
const sequelize = require("./config/database");

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ DB connection OK");
  } catch (err) {
    console.error("❌ DB connection failed:", err.message);
  }
})();
