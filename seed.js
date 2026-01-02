const sequelize = require("./config/database");
const Node = require("./models/Node");

async function seed() {
  try {
    await sequelize.sync();

    await Node.bulkCreate([
      { name: "Gate", latitude: 12.9716, longitude: 77.5946 },
      { name: "Stage", latitude: 12.9720, longitude: 77.5950 },
      { name: "Food Court", latitude: 12.9725, longitude: 77.5955 }
    ]);

    console.log("✅ Nodes seeded successfully");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}

seed();
