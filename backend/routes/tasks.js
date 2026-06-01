const express = require("express");
const router = express.Router();

const taskController = require("../controllers/taskController");
const auth = require("../middleware/auth"); // 👈 مهم

// GET all tasks
router.get("/", auth, taskController.getTasks);

// CREATE task
router.post("/", auth, taskController.createTask);

// UPDATE task
router.put("/:id", auth, taskController.updateTask);

// DELETE task
router.delete("/:id", auth, taskController.deleteTask);

module.exports = router;