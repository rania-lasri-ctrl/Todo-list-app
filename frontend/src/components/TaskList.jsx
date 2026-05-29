import React, { useState } from "react";
import api from "../axiosConfig";

const TaskList = ({ tasks, setTasks }) => {
 
  const columns = ["Aujourd'hui", "Cette semaine", "Plus tard", "Terminé"];
  
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  // دالة الحذف
  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => {
        const currentTasks = Array.isArray(prev) ? prev : [];
        return currentTasks.filter((task) => task._id !== id && task.id !== id);
      });
    } catch (err) {
      console.error("Erreur lors de la suppression de la tâche:", err);
    }
  };

// Commencez à modifier et à enregistrer les données
  const startEdit = (task) => {
    const taskId = task._id || task.id;
    setEditingId(taskId);
    setEditTitle(task.title || task.titre || "");
  };

  const handleUpdate = async (id, currentStatus, currentColumn) => {
    if (!editTitle.trim()) return;

  
    const taskId = id || editingId; 
    let fixedStatus = currentStatus || "";
    
    if (!fixedStatus) {
      if (currentColumn === "Aujourd'hui") fixedStatus = "todo";
      else if (currentColumn === "Cette semaine") fixedStatus = "doing";
      else if (currentColumn === "Plus tard") fixedStatus = "later";
      else if (currentColumn === "Terminé") fixedStatus = "done";
    }

    try {
      const res = await api.put(`/tasks/${taskId}`, {
        title: editTitle,
        status: fixedStatus,
      });
      
      if (res.data) {
        setTasks((prev) => {
          const currentTasks = Array.isArray(prev) ? prev : [];
          return currentTasks.map((task) => {
            const isTarget = task._id === taskId || task.id === taskId;
            return isTarget ? { ...task, ...res.data, title: editTitle, status: fixedStatus } : task;
          });
        });
        setEditingId(null);
        setEditTitle("");
      }
    } catch (err) {
      console.error("Erreur lors de la modification de la tâche:", err);
      alert("Erreur lors de la modification de la tâche");
    }
  };

  //  
  const toggleTaskCompletion = async (task, currentColumn) => {
    const taskId = task._id || task.id;
    const currentStatus = (task.status || "").toLowerCase().trim();
    
    let newStatus = "done";
    
    if (currentStatus === "done") {
      newStatus = "todo";
    }

    try {
      const res = await api.put(`/tasks/${taskId}`, {
        title: task.title || task.titre,
        status: newStatus
      });

      if (res.data) {
        setTasks((prev) => {
          const currentTasks = Array.isArray(prev) ? prev : [];
          return currentTasks.map((t) => 
            (t._id === taskId || t.id === taskId) ? { ...t, status: newStatus } : t
          );
        });
      }
    } catch (err) {
      console.error("Erreur lors du changement de statut de la tâche:", err);
    }
  };

  const safeTasks = Array.isArray(tasks) ? tasks : [];

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "15px",
      alignItems: "start",
      width: "100%",
      marginTop: "25px"
    }}>
      {columns.map((col) => {
        
        const filteredTasks = safeTasks.filter((t) => {
          const cleanStatus = (t.status || t.statut || "todo").toLowerCase().trim();
          
          if (col === "Aujourd'hui") return cleanStatus === "todo" || cleanStatus === "";
          if (col === "Cette semaine") return cleanStatus === "doing";
          if (col === "Plus tard") return cleanStatus === "later"; 
          if (col === "Terminé") return cleanStatus === "done"; 
          return false;
        });

        return (
          <div key={col} style={{
            background: "rgba(255, 255, 255, 0.75)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            borderRadius: "20px",
            padding: "15px",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.05)",
            minHeight: "400px",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            boxSizing: "border-box"
          }}>
            
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
              borderBottom: "2px solid rgba(0,0,0,0.05)",
              paddingBottom: "10px"
            }}>
              <h2 style={{ fontSize: "16px", margin: 0, color: "#1e1b4b", fontWeight: "700" }}>
                {col === "Terminé" ? "Terminé ✅" : col}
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

            {filteredTasks.length === 0 ? (
              <p style={{ textAlign: "center", color: "#6b7280", fontSize: "13px", marginTop: "30px" }}>
                Aucune tâche
              </p>
            ) : (
              filteredTasks.map((task) => {
                const currentId = task._id || task.id;
                const isDone = (task.status || "").toLowerCase().trim() === "done";
                
                return (
                  <div key={currentId} style={{
                    background: "#ffffff",
                    borderRadius: "14px",
                    padding: "14px",
                    marginBottom: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    borderLeft: `5px solid ${
                      col === "Aujourd'hui" ? "#ec4899" : 
                      col === "Cette semaine" ? "#a855f7" : 
                      col === "Plus tard" ? "#6366f1" : "#10b981"
                    }`,
                    boxSizing: "border-box",
                    opacity: isDone ? 0.8 : 1
                  }}>
                    
                    {editingId === currentId ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px", width: "100%" }}>
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          style={{
                            width: "100%",
                            padding: "8px 12px",
                            border: "1px solid #8b5cf6",
                            borderRadius: "8px",
                            fontSize: "14px",
                            outline: "none",
                            boxSizing: "border-box",
                            color: "#1e1b4b"
                          }}
                        />
                        <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                          <button
                            onClick={() => setEditingId(null)}
                            style={{
                              background: "#e5e7eb",
                              border: "none",
                              padding: "6px 12px",
                              borderRadius: "6px",
                              cursor: "pointer",
                              fontSize: "12px",
                              color: "#1e1b4b"
                            }}
                          >
                            Annuler
                          </button>
                          <button
                            onClick={() => handleUpdate(currentId, task.status || task.statut, col)}
                            style={{
                              background: "linear-gradient(135deg, #ec4899, #8b5cf6)",
                              color: "white",
                              border: "none",
                              padding: "6px 12px",
                              borderRadius: "6px",
                              cursor: "pointer",
                              fontSize: "12px",
                              fontWeight: "600"
                            }}
                          >
                            Sauvegarder
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                        
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <input 
                            type="checkbox" 
                            checked={isDone}
                            onChange={() => toggleTaskCompletion(task, col)}
                            style={{
                              width: "16px",
                              height: "16px",
                              cursor: "pointer",
                              accentColor: "#10b981"
                            }}
                          />
                          <div>
                            <h3 style={{ 
                              margin: "0 0 4px 0", 
                              fontSize: "15px", 
                              color: "#1e1b4b", 
                              fontWeight: "600",
                              textDecoration: isDone ? "line-through" : "none",
                              color: isDone ? "#a1a1aa" : "#1e1b4b"
                            }}>
                              {task.title || task.titre}
                            </h3>
                            <span style={{ fontSize: "11px", color: "#6b7280" }}>
                              {task.createdAt || task.dateCreation ? new Date(task.createdAt || task.dateCreation).toLocaleDateString("fr-FR") : "29/05/2026"}
                            </span>
                          </div>
                        </div>
                        
                        <div style={{ display: "flex", gap: "2px" }}>
                          <button
                            onClick={() => startEdit(task)}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "#8b5cf6",
                              cursor: "pointer",
                              padding: "6px",
                              borderRadius: "8px",
                              fontSize: "13px"
                            }}
                            title="Modifier"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => handleDelete(currentId)}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "#ef4444",
                              cursor: "pointer",
                              padding: "6px",
                              borderRadius: "8px",
                              fontSize: "13px"
                            }}
                            title="Supprimer"
                          >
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