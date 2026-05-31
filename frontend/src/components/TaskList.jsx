import React, { useState } from "react";
import api from "../axiosConfig";

const TaskList = ({ tasks = [], setTasks }) => {
  const columns = [
    { title: "Aujourd'hui", status: "todo" },
    { title: "Cette semaine", status: "doing" },
    { title: "Terminé", status: "done" },
  ];

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((task) => (task._id || task.id) !== id));
    } catch (err) {
      console.error("Erreur lors de la suppression :", err);
    }
  };

  const startEdit = (task) => {
    setEditingId(task._id || task.id);
    setEditTitle(task.title || "");
  };

  const handleUpdate = async (task) => {
    if (!editTitle.trim()) return;
    const taskId = task._id || task.id;

    try {
      const res = await api.put(`/tasks/${taskId}`, {
        title: editTitle,
        status: task.status,
      });

      setTasks((prev) =>
        prev.map((t) => ((t._id || t.id) === taskId ? res.data : t))
      );
      setEditingId(null);
      setEditTitle("");
    } catch (err) {
      console.error("Erreur lors de la modification :", err);
    }
  };

  const toggleTaskCompletion = async (task) => {
    const taskId = task._id || task.id;
    const newStatus = task.status === "done" ? "todo" : "done";

    try {
      const res = await api.put(`/tasks/${taskId}`, {
        title: task.title,
        status: newStatus,
      });

      setTasks((prev) =>
        prev.map((t) => ((t._id || t.id) === taskId ? res.data : t))
      );
    } catch (err) {
      console.error("Erreur changement statut :", err);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      {columns.map((column) => {
        const filteredTasks = tasks.filter((task) => (task.status || "todo") === column.status);

        return (
          <div key={column.title} className="bg-base-100 rounded-3xl p-6 min-h-[400px] shadow-lg border border-base-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg text-base-content">
                {column.title} {column.status === "done" && " ✅"}
              </h2>
              <span className="badge badge-neutral font-bold">
                {filteredTasks.length}
              </span>
            </div>

            {filteredTasks.length === 0 ? (
              <p className="text-base-content/50 text-center text-sm mt-10">Aucune tâche</p>
            ) : (
              filteredTasks.map((task) => {
                const taskId = task._id || task.id;
                return (
                  <div key={taskId} className="bg-base-200 rounded-xl p-4 mb-3 border-l-4 border-primary shadow-sm">
                    {editingId === taskId ? (
                      <div className="flex flex-col gap-2">
                        <input 
                          value={editTitle} 
                          onChange={(e) => setEditTitle(e.target.value)} 
                          className="input input-bordered input-sm w-full" 
                        />
                        <div className="flex justify-end gap-2">
                          <button onClick={() => setEditingId(null)} className="btn btn-ghost btn-xs">Annuler</button>
                          <button onClick={() => handleUpdate(task)} className="btn btn-primary btn-xs">Sauvegarder</button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <input 
                            type="checkbox" 
                            className="checkbox checkbox-primary"
                            checked={task.status === "done"} 
                            onChange={() => toggleTaskCompletion(task)} 
                          />
                          <h3 className={`font-medium ${task.status === "done" ? "line-through opacity-50" : ""}`}>
                            {task.title}
                          </h3>
                        </div>
                        <div className="flex gap-1">
                          <button onClick={() => startEdit(task)} className="btn btn-ghost btn-xs">✏️</button>
                          <button onClick={() => handleDelete(taskId)} className="btn btn-ghost btn-xs">🗑️</button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;