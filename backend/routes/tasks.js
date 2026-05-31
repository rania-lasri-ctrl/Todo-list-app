const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");


router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur lors de la récupération" });
  }
});


router.post("/", auth, async (req, res) => {
  try {
    const newTask = new Task({
      title: req.body.title,
      status: req.body.status || "todo",
      user: req.user.id, 
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de l'ajout" });
  }
});


router.put("/:id", auth, async (req, res) => {
  try {
    const updatedTask = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { $set: { title: req.body.title, status: req.body.status } },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Tâche non trouvée ou accès refusé" });
    }

    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la modification" });
  }
});


router.delete("/:id", auth, async (req, res) => {
  try {
    const deletedTask = await Task.findOneAndDelete({ 
      _id: req.params.id, 
      user: req.user.id 
    });

    if (!deletedTask) {
      return res.status(404).json({ message: "Tâche non trouvée ou accès refusé" });
    }

    res.json({ message: "Tâche supprimée avec succès" });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la suppression" });
  }
});

module.exports = router;