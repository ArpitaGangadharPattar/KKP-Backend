const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Node = require("./Node");

const Edge = sequelize.define("Edge", {
  distance: DataTypes.FLOAT,
});

Node.hasMany(Edge, { foreignKey: "fromId" });
Node.hasMany(Edge, { foreignKey: "toId" });

Edge.belongsTo(Node, { foreignKey: "fromId" });
Edge.belongsTo(Node, { foreignKey: "toId" });

module.exports = Edge;
