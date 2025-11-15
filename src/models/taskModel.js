const { DataTypes } = require("sequelize");
const sequelize = require("./index");
const User = require("./userModel");

const Task = sequelize.define("tasks", {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  status: {
    type: DataTypes.ENUM("pending", "completed"),
    defaultValue: "pending",
  }
});

User.hasMany(Task, { foreignKey: "userId" });
Task.belongsTo(User, { foreignKey: "userId" });

module.exports = Task;
