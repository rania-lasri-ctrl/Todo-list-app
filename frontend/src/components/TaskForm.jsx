import React, { useState } from "react";
import api from "../axiosConfig";

const TaskForm = ({ setTasks }) => {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo"); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert("Veuillez saisir un titre pour la tâche");
      return;
    }

    try {
      // نرسل فقط العناوين والحالة البرمجية المتوافقة (todo أو doing)
      const taskData = { title, status };

      const res = await api.post("/tasks", taskData);
      
      // تحديث الواجهة مباشرة بالرد الناجح من السيرفر
      setTasks((prev) => [...prev, res.data]);
      setTitle("");
    } catch (err) {
      console.error("Erreur détaillée du serveur:", err.response?.data || err.message);
      alert("Erreur lors de l'ajout. Vérifiez la console.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-base-100 p-4 rounded-2xl shadow-sm flex flex-col md:flex-row items-center gap-4 w-full relative z-10">
      <div className="w-full md:flex-1">
        <input
          type="text"
          placeholder="Que devez-vous faire ?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input input-bordered w-full focus:outline-none focus:border-primary text-base-content"
        />
      </div>

      <div className="w-full md:w-auto">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="select select-bordered w-full md:w-48 text-base-content/80"
        >
          <option value="todo">Aujourd'hui</option>
          <option value="doing">Cette semaine</option>
        </select>
      </div>

      <div className="w-full md:w-auto shrink-0">
        <button type="submit" className="btn bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white border-none w-full md:w-auto px-6 shadow-md transition-all active:scale-95">
          + Ajouter
        </button>
      </div>
    </form>
  );
};

export default TaskForm;