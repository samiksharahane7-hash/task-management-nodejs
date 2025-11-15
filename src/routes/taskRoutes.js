const router = require("express").Router();
const auth = require("../middlewares/authMiddleware");
const {
  createTask,
  getMyTasks,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

router.post("/", auth, createTask);
router.get("/", auth, getMyTasks);
router.put("/:id", auth, updateTask);
router.delete("/:id", auth, deleteTask);

module.exports = router;
