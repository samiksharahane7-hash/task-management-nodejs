const Task = require("../models/taskModel");
const { Op } = require("sequelize");
exports.createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const task = await Task.create({
      title,
      description,
      status,
      userId: req.user.id
    });

    res.json({ message: "Task created" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getMyTasks = async (req, res) => {
  try {
    let { page = 1, limit = 10, status, search } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const where = { userId: req.user.id };

   
    if (status) where.status = status;

   
    if (search) {
      where.title = { [Op.iLike]: `%${search}%` };
    }

    const tasks = await Task.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      order: [["createdAt", "DESC"]],
    });

    res.json({
      total: tasks.count,
      page,
      pages: Math.ceil(tasks.count / limit),
      tasks: tasks.rows,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!task) return res.status(404).json({ message: "Task not found" });

    await task.update(req.body);
    res.json(task);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const deleted = await Task.destroy({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!deleted) return res.status(404).json({ message: "Task not found" });

    res.json({ message: "Task deleted" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
