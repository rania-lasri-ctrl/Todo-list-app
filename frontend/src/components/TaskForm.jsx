import React, { useState } from "react";
import api from "../axiosConfig";

const TaskForm = ({ setTasks }) => {
  const [titre, setTitre] = useState("");
  const [statut, setStatut] = useState("todo"); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titre.trim()) return;

    const dataToSend = {
      title: titre,
      status: statut
    };

    try {
      const res = await api.post("/tasks", dataToSend);

      if (res.data) {
        const fixedTask = {
          ...res.data,
          status: statut 
        };

        setTasks((prev) => {
          const currentTasks = Array.isArray(prev) ? prev : [];
          return [...currentTasks, fixedTask];
        });
        
        setTitre(""); 
      }
    } catch (err) {
      console.error("Erreur lors de l'ajout:", err);
    }
  };

  return (
    <div style={{
      background: "rgba(255, 255, 255, 0.75)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      padding: "20px",
      borderRadius: "16px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
      border: "1px solid rgba(255, 255, 255, 0.3)"
    }}>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Que devez-vous faire ?"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          style={{
            flex: "2",
            minWidth: "200px",
            padding: "12px 16px",
            border: "1px solid rgba(0,0,0,0.1)",
            borderRadius: "12px",
            fontSize: "15px",
            outline: "none",
            background: "#ffffff",
            color: "#1e1b4b"
          }}
          required
        />
        
        <select
          value={statut}
          onChange={(e) => setStatut(e.target.value)}
          style={{
            flex: "1",
            minWidth: "150px",
            padding: "12px 16px",
            border: "1px solid rgba(0,0,0,0.1)",
            borderRadius: "12px",
            fontSize: "15px",
            outline: "none",
            background: "#ffffff",
            cursor: "pointer",
            color: "#1e1b4b"
          }}
        >
          <option value="todo">Aujourd'hui</option>
          <option value="doing">Cette semaine</option>
          <option value="done">Terminé</option>
        </select>

        <button type="submit" style={{
          background: "linear-gradient(135deg, #ec4899, #8b5cf6)",
          color: "white",
          border: "none",
          padding: "12px 24px",
          borderRadius: "12px",
          cursor: "pointer",
          fontWeight: "600",
          boxShadow: "0 4px 12px rgba(139, 92, 246, 0.2)"
        }}>
          + Ajouter
        </button>
      </form>
    </div>
  );
};

export default TaskForm;