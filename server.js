const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/database");
require("./models");

const api = require("./routes/api");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", api);

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () =>
    console.log("Backend running on port", PORT)
  );
});
