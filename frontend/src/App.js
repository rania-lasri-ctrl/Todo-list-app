import React, { useEffect, useState } from "react";
import api from "./axiosConfig"; 
import AuthForm from "./components/AuthForm";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Header from "./components/Header"; 
import Footer from "./components/Footer";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (token) {
      api.get("/tasks").then((res) => setTasks(res.data));
    }
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setTasks([]);
  };

  if (!token) {
    return (
      
      <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 flex items-center justify-center">
        <AuthForm setToken={setToken} />
      </div>
    );
  }

  return (
    
    <div className="min-h-screen bg-base-200">
      
  
      <div className="min-h-screen flex flex-col">
        <Header onLogout={logout} tasks={tasks} />

        <main className="flex-grow container mx-auto px-4 mt-24 mb-12">
          <TaskForm setTasks={setTasks} />
          <div className="mt-8">
            <TaskList tasks={tasks} setTasks={setTasks} />
          </div>
        </main>

        <Footer />
        
      </div>
    </div>
  );
}

export default App;