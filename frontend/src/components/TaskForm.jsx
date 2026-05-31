import React, { useState } from "react";
import api from "../axiosConfig";

const TaskForm = ({ setTasks }) => {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const res = await api.post("/tasks", { title, status });
      setTasks((prev) => [...prev, res.data]);
      setTitle("");
    } catch (err) {
      console.error("Erreur lors de l'ajout :", err);
    }
  };

  return (
    <form
  onSubmit={handleSubmit}
  className="bg-base-100 rounded-3xl p-6 shadow-lg border border-base-300 flex flex-col md:flex-row gap-4 items-center"
>
  <input
    type="text"
    placeholder="Que devez-vous faire ?"
    className="input input-bordered w-full md:flex-grow"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />

  <select
    className="select select-bordered"
    value={status}
    onChange={(e) => setStatus(e.target.value)}
  >
    <option value="todo">Aujourd'hui</option>
    <option value="doing">Cette semaine</option>
  </select>

  <button
    type="submit"
    className="btn btn-primary font-bold px-8"
  >
    + Ajouter
  </button>
</form>
  );
};

export default TaskForm;