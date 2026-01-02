const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

module.exports = sequelize.define("Parking", {
  capacity: DataTypes.INTEGER,
  currentCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
});
