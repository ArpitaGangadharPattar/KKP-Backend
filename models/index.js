const Node = require("./Node");
const Vendor = require("./Vendor");
const Volunteer = require("./Volunteer");
const Parking = require("./Parking");

Node.hasMany(Vendor);
Vendor.belongsTo(Node);

Node.hasMany(Volunteer);
Volunteer.belongsTo(Node);

Node.hasOne(Parking);
Parking.belongsTo(Node);

module.exports = { Node, Vendor, Volunteer, Parking };
