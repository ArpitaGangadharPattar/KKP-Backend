const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

module.exports = sequelize.define("Volunteer", {
  name: DataTypes.STRING,
  phone: DataTypes.STRING,
  age: DataTypes.INTEGER,
  workingDays: DataTypes.JSON,
  workingTime: DataTypes.STRING,
  email: DataTypes.STRING
});
