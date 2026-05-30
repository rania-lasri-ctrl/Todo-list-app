import React, { useState, useEffect } from "react";
import { FaTasks } from "react-icons/fa";

const Header = ({ onLogout, tasks = [], user }) => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const availableThemes = [
    "light",
    "dark",
    "cupcake",
    "bumblebee",
    "emerald",
    "corporate",
    "synthwave",
    "retro",
    "cyberpunk",
    "valentine",
    "halloween",
    "garden",
    "forest",
    "aqua",
    "lofi",
    "pastel",
    "fantasy",
    "wireframe",
    "black",
    "luxury",
    "dracula",
    "cmyk",
    "autumn",
    "business",
    "acid",
    "lemonade",
    "night",
    "coffee",
    "winter",
  ];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // حساب المهام الجارية فقط (الموجودة في اليوم أو الأسبوع ولم تنتهِ بعد)
  const activeTasksCount = tasks.filter(task => task.status !== "done").length;
  const todayCount = tasks.filter(task => task.status === "todo").length;
  const weekCount = tasks.filter(task => task.status === "doing").length;

  return (
    <>
      {/* Navbar */}
      <div className="navbar bg-base-100 shadow-lg fixed top-0 w-full z-20 h-16">
        <div className="flex-1">
          <button onClick={toggleSidebar} className="btn btn-ghost btn-circle" title="Changer de thème">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
          <a href="/" className="btn btn-ghost text-xl font-black bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            To-Do App
          </a>
        </div>
        
        <div className="flex-none gap-2">
          {/* Indicateur de tâches */}
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <div className="indicator">
                <FaTasks className="h-5 w-5 text-base-content/80" />
                {activeTasksCount > 0 && (
                  <span className="badge badge-sm badge-secondary indicator-item font-bold animate-pulse">
                    {activeTasksCount}
                  </span>
                )}
              </div>
            </div>
            
            <div
              tabIndex={0}
              className="card card-compact dropdown-content bg-base-100 z-10 mt-3 w-64 shadow-xl border border-base-content/5"
            >
              <div className="card-body p-4">
                <span className="text-base font-extrabold text-base-content">{activeTasksCount} Tâches en cours</span>
                
                {/* تفصيل ذكي للمهام حسب عمودها الحالي */}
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

                <div className="card-actions mt-1">
                  <button 
                    onClick={() => {
                      document.activeElement?.blur();
                      window.scrollTo({ top: 220, behavior: "smooth" });
                    }}
                    className="btn btn-primary btn-block min-h-0 h-10 shadow-md transition-all active:scale-95 text-xs font-bold"
                  >
                    Voir toutes
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bouton thème rapide */}
          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-circle text-base-content/80"
            title={theme === "light" ? "Passer au thème sombre" : "Passer au thème clair"}
          >
            {theme === "light" ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Avatar et menu déroulant */}
          {user && (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar border border-base-content/10">
                <div className="w-10 rounded-full overflow-hidden">
                  <img
                    alt="Profil utilisateur"
                    src={user.profilePicture ? `http://localhost:3001${user.profilePicture}` : "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}
                    onError={(e) => {
                      e.target.src = "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp";
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <ul tabIndex={0} className="menu dropdown-content bg-base-100 rounded-box z-10 mt-3 w-72 p-4 shadow-xl border border-base-content/5">
                <li className="text-center mb-3">
                  <span className="text-xs font-black tracking-widest text-primary block p-0">COMPTE</span>
                </li>
                <li>
                  <div className="flex items-center gap-4 p-2 bg-base-200/50 rounded-xl mb-2">
                    <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-base-content/10">
                      <img
                        alt="Profil utilisateur"
                        src={user.profilePicture ? `http://localhost:3001${user.profilePicture}` : "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}
                        onError={(e) => {
                          e.target.src = "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp";
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-bold text-base-content truncate">
                        {user.fullName || (user.email ? user.email.split("@")[0] : "Rania")}
                      </p>
                      <p className="text-xs text-base-content/50 truncate">
                        {user.email || "rania@example.com"}
                      </p>
                    </div>
                  </div>
                </li>
                <li>
                  <a className="py-2.5 font-semibold text-sm">Paramètres</a>
                </li>
                <li>
                  <a onClick={onLogout} className="py-2.5 font-bold text-sm text-error hover:bg-error/10">Déconnexion</a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar Themes */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-base-200 z-30 transform transition-transform duration-300 shadow-2xl ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 h-full flex flex-col">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-base-content/10">
            <h2 className="text-lg font-black bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">Thèmes DaisyUI</h2>
            <button onClick={toggleSidebar} className="btn btn-sm btn-circle btn-ghost">✕</button>
          </div>
          <div className="flex-grow overflow-y-auto pr-1">
            <ul className="menu menu-md w-full p-0 gap-1">
              {availableThemes.map((themeName) => (
                <li key={themeName}>
                  <a
                    onClick={() => handleThemeChange(themeName)}
                    className={`py-2 rounded-lg font-medium ${theme === themeName ? "active bg-primary text-primary-content" : ""}`}
                  >
                    {themeName.charAt(0).toUpperCase() + themeName.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-20 transition-opacity"
          onClick={toggleSidebar}
        ></div>
      )}
    </>
  );
};

export default Header;