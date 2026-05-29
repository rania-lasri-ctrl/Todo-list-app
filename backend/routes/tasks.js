const express = require("express");
const router = express.Router();

const Task = require("../models/Task");
const auth = require("../middleware/auth");


// =========================
// GET TASKS
// =========================
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Erreur serveur",
    });
  }
});


// =========================
// ADD TASK
// =========================
router.post("/", auth, async (req, res) => {
  try {
    const task = new Task({
      title: req.body.title,
      status: req.body.status || "todo",
      user: req.user.id,
    });

    await task.save();

    res.json(task);

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Erreur serveur",
    });
  }
});


// =========================
// UPDATE TASK
// =========================
router.put("/:id", auth, async (req, res) => {
  try {

    const updatedTask = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        title: req.body.title,
        status: req.body.status,
      },
      {
        new: true,
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Tâche non trouvée",
      });
    }

    res.json(updatedTask);

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Erreur modification",
    });
  }
});


// =========================
// DELETE TASK
// =========================
router.delete("/:id", auth, async (req, res) => {
  try {

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Tâche non trouvée",
      });
    }

    await Task.deleteOne({
      _id: req.params.id,
    });

    res.json({
      message: "Tâche supprimée",
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Erreur suppression",
    });
  }
});

module.exports = router;