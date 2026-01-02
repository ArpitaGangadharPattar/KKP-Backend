const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

module.exports = sequelize.define("Vendor", {
  name: DataTypes.STRING,
  phone: DataTypes.STRING,
  stallNumber: DataTypes.STRING,
  stallLocation: DataTypes.STRING,
  stallType: DataTypes.STRING,
  items: DataTypes.JSON,
  customersVisited: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
});
