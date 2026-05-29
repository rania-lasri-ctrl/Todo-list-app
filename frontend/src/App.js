import React, { useEffect, useState } from "react";
import api from "./axiosConfig"; 
import AuthForm from "./components/AuthForm";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      setLoading(true);
      api
        .get("/tasks")
        .then((res) => {
          setTasks(res.data);
          setLoading(false);
        })
        .catch(() => {
          localStorage.removeItem("token");
          setToken("");
          setLoading(false);
        });
    }
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setTasks([]);
  };

  if (!token) {
    return <AuthForm setToken={setToken} />;
  }

  return (
    <div style={{
      minHeight: "100vh",
      width: "100vw",
      background: "linear-gradient(135deg, #f472b6 0%, #a855f7 50%, #6366f1 100%)",
      padding: "30px 20px",
      boxSizing: "border-box",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        
        <header style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          padding: "15px 25px",
          borderRadius: "16px",
          marginBottom: "30px",
          color: "#ffffff",
          border: "1px solid rgba(255, 255, 255, 0.3)"
        }}>
          <div>
            <h1 style={{ color: "white", margin: 0, fontSize: "28px", fontWeight: "bold" }}>To-do List</h1>
            <p style={{ color: "rgba(255,255,255,0.8)", margin: "5px 0 0 0", fontSize: "14px" }}>
  Gérez vos tâches quotidiennes✨
</p>
          </div>
          <button onClick={logout} style={{
            background: "rgba(255, 255, 255, 0.2)",
            border: "1px solid rgba(255, 255, 255, 0.4)",
            color: "white",
            padding: "10px 20px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "600",
            transition: "0.3s"
          }}>
            Déconnexion
          </button>
        </header>
        <main>
          <div style={{ marginBottom: "30px" }}>
            <TaskForm setTasks={setTasks} />
          </div>
          <div>
            <TaskList tasks={tasks} setTasks={setTasks} />
          </div>
        </main>

      </div>
    </div>
  );
}

export default App;