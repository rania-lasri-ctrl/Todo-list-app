import React, { useState } from "react";
import api from "../axiosConfig";

const AuthForm = ({ setToken }) => {
  // Basculement entre le mode de connexion et le mode d'inscription
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    // Déterminer le lien approprié en fonction de la situation actuelle    
    const endpoint = isLogin ? "/auth/login" : "/auth/register";

    try {
      const res = await api.post(endpoint, { email, password });
      
      // Si la connexion réussit, nous enregistrons le jeton
      if (isLogin && res.data?.token) {
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
      } else if (!isLogin) {
        // S'il s'agit d'un nouveau compte, nous le basculons automatiquement en mode de connexion
        setIsLogin(true);
        setError("Compte créé avec succès ! Connectez-vous.");
      }
    } catch (err) {
      console.error("Erreur d'authentification:", err);
      setError(err.response?.data?.message || "Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      width: "100vw",
      background: "linear-gradient(135deg, #f472b6 0%, #a855f7 50%, #6366f1 100%)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      margin: 0,
      padding: "20px",
      boxSizing: "border-box"
    }}>
      
      <div style={{
        background: "rgba(255, 255, 255, 0.25)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRadius: "24px",
        padding: "40px 30px",
        width: "100%",
        maxWidth: "420px",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
        border: "1px solid rgba(255, 255, 255, 0.3)",
        boxSizing: "border-box",
        textAlign: "center"
      }}>
        
        <h2 style={{
          margin: "0 0 10px 0",
          color: "#ffffff",
          fontSize: "28px",
          fontWeight: "800",
          letterSpacing: "0.5px"
        }}>
          {isLogin ? "Connexion" : "Inscription"}
        </h2>
        
        <p style={{
          margin: "0 0 30px 0",
          color: "rgba(255, 255, 255, 0.85)",
          fontSize: "14px"
        }}>
          {isLogin ? "Ravi de vous revoir ! Accédez à vos tâches." : "Créez un compte pour organiser votre journée."}
        </p>

        {error && (
          <div style={{
            background: error.includes("succès") ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.2)",
            border: `1px solid ${error.includes("succès") ? "rgba(34, 197, 94, 0.4)" : "rgba(239, 68, 68, 0.4)"}`,
            color: "#ffffff",
            padding: "12px",
            borderRadius: "12px",
            marginBottom: "20px",
            fontSize: "14px",
            fontWeight: "500"
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          
          <div style={{ textAlign: "left" }}>
            <label style={{ display: "block", color: "#ffffff", fontSize: "13px", fontWeight: "600", marginBottom: "6px", marginLeft: "4px" }}>
              Adresse Email
            </label>
            <input
              type="email"
              placeholder="exemple@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "14px 16px",
                border: "1px solid rgba(255, 255, 255, 0.4)",
                borderRadius: "12px",
                fontSize: "15px",
                outline: "none",
                background: "rgba(255, 255, 255, 0.9)",
                color: "#1e1b4b",
                boxSizing: "border-box",
                transition: "0.3s"
              }}
            />
          </div>

          <div style={{ textAlign: "left" }}>
            <label style={{ display: "block", color: "#ffffff", fontSize: "13px", fontWeight: "600", marginBottom: "6px", marginLeft: "4px" }}>
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "14px 16px",
                border: "1px solid rgba(255, 255, 255, 0.4)",
                borderRadius: "12px",
                fontSize: "15px",
                outline: "none",
                background: "rgba(255, 255, 255, 0.9)",
                color: "#1e1b4b",
                boxSizing: "border-box",
                transition: "0.3s"
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              background: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
              color: "#ffffff",
              border: "none",
              padding: "14px",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
              boxSizing: "border-box",
              boxShadow: "0 8px 20px rgba(139, 92, 246, 0.3)",
              transition: "0.3s",
              marginTop: "10px",
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? "Chargement..." : isLogin ? "Se connecter" : "S'inscrire"}
          </button>
        </form>

        <div style={{ marginTop: "25px" }}>
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "#ffffff",
              fontSize: "13px",
              cursor: "pointer",
              textDecoration: "underline",
              opacity: 0.9
            }}
          >
            {isLogin ? "Changer pour créer un compte" : "Vous avez déjà un compte ? Se connecter"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default AuthForm;