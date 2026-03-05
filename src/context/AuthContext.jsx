import { createContext, useContext, useState } from "react";

const AuthCtx = createContext();

// Simple hardcoded admin credentials
// In production, replace with a real backend auth system
const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "GrandLighting@2026"
};

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem("gl_admin_auth") === "true"
  );
  const [loginError, setLoginError] = useState("");

  const login = (username, password) => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      sessionStorage.setItem("gl_admin_auth", "true");
      setIsAuthenticated(true);
      setLoginError("");
      return true;
    }
    setLoginError("Invalid username or password.");
    return false;
  };

  const logout = () => {
    sessionStorage.removeItem("gl_admin_auth");
    setIsAuthenticated(false);
  };

  return (
    <AuthCtx.Provider value={{ isAuthenticated, login, logout, loginError, setLoginError }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
