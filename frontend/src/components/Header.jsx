import React, { useState, useEffect } from "react";
import { FaTasks, FaSignOutAlt } from "react-icons/fa";

const Header = ({ onLogout, tasks = [], user }) => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const availableThemes = [
    "light", "dark", "cupcake", "bumblebee", "emerald", "corporate", "synthwave",
    "retro", "cyberpunk", "valentine", "halloween", "garden", "forest", "aqua",
    "lofi", "pastel", "fantasy", "wireframe", "black", "luxury", "dracula",
    "cmyk", "autumn", "business", "acid", "lemonade", "night", "coffee", "winter"
  ];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    setIsSidebarOpen(false);
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const activeTasksCount = tasks.filter((task) => task.status !== "done").length;
  const todayCount = tasks.filter((task) => task.status === "todo").length;
  const weekCount = tasks.filter((task) => task.status === "doing").length;

  return (
    <>
      <div className="navbar bg-base-100/80 backdrop-blur-md shadow-lg rounded-2xl border border-base-300 fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl z-20 h-16 text-base-content px-4">
        <div className="flex-1">
          <button onClick={toggleSidebar} className="btn btn-ghost btn-circle" title="Menu">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
          <a href="/" className="btn btn-ghost text-xl font-black text-base-content ml-2">To-Do App</a>
        </div>

        <div className="flex-none gap-2">
          {/* Dropdown */}
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
              <div className="indicator">
                <FaTasks className="h-5 w-5" />
                {activeTasksCount > 0 && (
                  <span className="badge badge-sm badge-secondary indicator-item font-bold animate-pulse">{activeTasksCount}</span>
                )}
              </div>
            </div>
            <div tabIndex={0} className="card card-compact dropdown-content bg-base-100 z-10 mt-3 w-64 shadow-xl border border-base-content/10">
              <div className="card-body p-4">
                <span className="text-base font-extrabold text-base-content">{activeTasksCount} Tâches en cours</span>
                <div className="flex flex-col gap-1.5 my-2 bg-base-200/50 p-2 rounded-xl text-xs font-semibold">
                  <div className="flex justify-between items-center px-1">
                    <span className="text-pink-500">Aujourd'hui</span>
                    <span className="badge badge-sm bg-pink-500/10 text-pink-600 border-none">{todayCount}</span>
                  </div>
                  <div className="flex justify-between items-center px-1">
                    <span className="text-purple-500">Cette semaine</span>
                    <span className="badge badge-sm bg-purple-500/10 text-purple-600 border-none">{weekCount}</span>
                  </div>
                </div>
                <button onClick={() => window.scrollTo({ top: 220, behavior: "smooth" })} className="btn btn-primary btn-block h-10 text-xs font-bold">
                  Voir toutes
                </button>
              </div>
            </div>
          </div>

          {/* Déconnexion*/}
          <button 
            onClick={onLogout} 
            className="btn btn-ghost btn-sm text-base-content hidden md:flex"
            title="Déconnexion"
          >
            <FaSignOutAlt className="text-lg" />
            <span className="hidden lg:inline ml-1">Déconnexion</span>
          </button>

          {/* user*/}
          {user && (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar border border-base-300">
                <div className="w-10 rounded-full">
                  <img src={user.profilePicture || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} alt="Profil" />
                </div>
              </div>
              <ul tabIndex={0} className="menu dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow-xl">
                <li><a onClick={onLogout} className="font-bold text-error">Déconnexion</a></li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar Themes */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-base-200 z-30 transition-transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-4 h-full flex flex-col">
          <div className="flex justify-between mb-4">
            <h2 className="font-black text-primary">Thèmes DaisyUI</h2>
            <button onClick={toggleSidebar} className="btn btn-sm btn-circle">✕</button>
          </div>
          <div className="overflow-y-auto">
            {availableThemes.map((themeName) => (
              <a key={themeName} onClick={() => handleThemeChange(themeName)} className={`block py-2 px-4 rounded-lg cursor-pointer ${theme === themeName ? "bg-primary text-primary-content" : ""}`}>
                {themeName.charAt(0).toUpperCase() + themeName.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </div>
      {isSidebarOpen && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-20" onClick={toggleSidebar}></div>}
    </>
  );
};

export default Header;