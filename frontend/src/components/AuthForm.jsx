import React, { useState } from "react";
import api from "../axiosConfig";

const AuthForm = ({ setToken }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);

      window.location.href = "/";
    } catch (err) {
      alert(err.response?.data?.message || "Erreur serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-base-200 px-4">
      
      <div className="w-full max-w-md bg-base-100 shadow-xl rounded-3xl p-8 border border-base-300">

        <h2 className="text-3xl font-bold text-center text-base-content">
          {isLogin ? "Connexion" : "Inscription"}
        </h2>

        <p className="text-center text-base-content/70 mt-2 mb-6 text-sm">
          {isLogin
            ? "Ravi de vous revoir !"
            : "Créez un compte pour commencer"}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <div>
            <label className="label">
              <span className="label-text">Email</span>
            </label>

            <input
              type="email"
              placeholder="exemple@mail.com"
              className="input input-bordered w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text">Mot de passe</span>
            </label>

            <input
              type="password"
              placeholder="••••••••"
              className="input input-bordered w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading
              ? "Chargement..."
              : isLogin
              ? "Se connecter"
              : "S'inscrire"}
          </button>

        </form>

        <div className="text-center mt-6">

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-primary hover:underline"
          >
            {isLogin
              ? "Créer un compte"
              : "Déjà un compte ? Se connecter"}
          </button>

        </div>

      </div>
    </div>
  );
};

export default AuthForm;