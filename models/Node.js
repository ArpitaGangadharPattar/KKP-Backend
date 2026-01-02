const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Node = sequelize.define("Node", {
  name: DataTypes.STRING,
  latitude: DataTypes.FLOAT,
  longitude: DataTypes.FLOAT
});

module.exports = Node;
