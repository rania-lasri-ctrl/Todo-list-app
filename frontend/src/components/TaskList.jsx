import React, { useState } from "react";
import api from "../axiosConfig";

const TaskList = ({ tasks = [], setTasks }) => {
  
  // ضبط الحالات البرمجية لتطابق الـ Schema في السيرفر
  const columns = [
    { title: "Aujourd'hui", status: "todo" },
    { title: "Cette semaine", status: "doing" },
    { title: "Terminé", status: "done" },
  ];

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  // Supprimer une tâche
  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) =>
        prev.filter((task) => (task._id || task.id) !== id)
      );
    } catch (err) {
      console.error("Erreur lors de la suppression :", err);
    }
  };

  // Commencer la modification
  const startEdit = (task) => {
    setEditingId(task._id || task.id);
    setEditTitle(task.title || "");
  };

  // Sauvegarder la modification
  const handleUpdate = async (task) => {
    if (!editTitle.trim()) return;

    const taskId = task._id || task.id;

    try {
      const updatedTask = {
        title: editTitle,
        status: task.status || "todo",
      };

      const res = await api.put(`/tasks/${taskId}`, updatedTask);

      setTasks((prev) =>
        prev.map((t) =>
          (t._id || t.id) === taskId ? { ...t, ...res.data, title: editTitle } : t
        )
      );

      setEditingId(null);
      setEditTitle("");
    } catch (err) {
      console.error("Erreur lors de la modification :", err);
    }
  };

  // Changer le statut terminé / non terminé
  const toggleTaskCompletion = async (task) => {
    const taskId = task._id || task.id;
    let newStatus = "done";

    // إذا كانت المهمة مكتملة وألغينا التحديد، نعيدها إلى عمود "todo" الافتراضي
    if (task.status === "done") {
      newStatus = "todo";
    }

    try {
      const res = await api.put(`/tasks/${taskId}`, {
        title: task.title,
        status: newStatus,
      });

      setTasks((prev) =>
        prev.map((t) =>
          (t._id || t.id) === taskId
            ? { ...t, ...res.data, status: newStatus }
            : t
        )
      );
    } catch (err) {
      console.error("Erreur changement statut :", err);
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "20px",
        marginTop: "25px",
      }}
    >
      {columns.map((column) => {
     
        // تصفية دقيقة مبنية على الحالات الكلاسيكية المتوافقة مع قاعدة البيانات
        const filteredTasks = tasks.filter(
          (task) => (task.status || "todo") === column.status
        );

        return (
          <div
            key={column.title}
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "20px",
              minHeight: "400px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <h2 style={{ margin: 0, fontSize: "16px", color: "#1e1b4b", fontWeight: "700" }}>
                {column.title}
                {column.status === "done" && " ✅"}
              </h2>

              <span style={{
                background: "rgba(0, 0, 0, 0.06)",
                padding: "4px 10px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "bold",
                color: "#1e1b4b"
              }}>{filteredTasks.length}</span>
            </div>

            {/* Tasks */}
            {filteredTasks.length === 0 ? (
              <p style={{ color: "#777", textAlign: "center", fontSize: "13px", marginTop: "30px" }}>
                Aucune tâche
              </p>
            ) : (
              filteredTasks.map((task) => {
                const taskId = task._id || task.id;
                const isDone = task.status === "done";

                return (
                  <div
                    key={taskId}
                    style={{
                      background: "#f9fafb",
                      borderRadius: "12px",
                      padding: "12px",
                      marginBottom: "10px",
                      borderLeft: `5px solid ${
                        column.status === "todo" ? "#ec4899" : 
                        column.status === "doing" ? "#a855f7" : "#10b981"
                      }`,
                    }}
                  >
                    {editingId === taskId ? (
                      <>
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          style={{
                            width: "100%",
                            padding: "8px",
                            marginBottom: "10px",
                            border: "1px solid #8b5cf6",
                            borderRadius: "8px",
                            boxSizing: "border-box"
                          }}
                        />

                        <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                          <button onClick={() => setEditingId(null)} style={{ background: "#e5e7eb", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" }}>
                            Annuler
                          </button>
                          <button onClick={() => handleUpdate(task)} style={{ background: "linear-gradient(135deg, #ec4899, #8b5cf6)", color: "white", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer", fontWeight: "600" }}>
                            Sauvegarder
                          </button>
                        </div>
                      </>
                    ) : (
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <input
                            type="checkbox"
                            checked={isDone}
                            onChange={() => toggleTaskCompletion(task)}
                            style={{ width: "16px", height: "16px", cursor: "pointer", accentColor: "#10b981" }}
                          />
                          <div>
                            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: "600", textDecoration: isDone ? "line-through" : "none", color: isDone ? "#a1a1aa" : "#1e1b4b" }}>
                              {task.title}
                            </h3>
                            <small style={{ color: "#6b7280", fontSize: "11px" }}>
                              {task.createdAt ? new Date(task.createdAt).toLocaleDateString("fr-FR") : "30/05/2026"}
                            </small>
                          </div>
                        </div>

                        <div style={{ display: "flex", gap: "2px" }}>
                          <button onClick={() => startEdit(task)} style={{ background: "transparent", border: "none", color: "#8b5cf6", cursor: "pointer", padding: "6px" }}>
                            ✏️
                          </button>
                          <button onClick={() => handleDelete(taskId)} style={{ background: "transparent", border: "none", color: "#ef4444", cursor: "pointer", padding: "6px" }}>
                            🗑️
                          </button>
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