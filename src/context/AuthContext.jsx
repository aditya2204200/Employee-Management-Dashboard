import { createContext, useContext, useState } from "react";
import axios from "axios";

const AuthContext = createContext();
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_BASE = `${API_URL}/api/auth`;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("hr_user");
    return saved ? JSON.parse(saved) : null;
  });

  const saveSession = (data) => {
    setUser(data.user);
    localStorage.setItem("hr_user", JSON.stringify(data.user));
    localStorage.setItem("hr_token", data.token);
  };

  const register = async (name, email, password) => {
    try {
      const res = await axios.post(`${API_BASE}/register`, {
        name,
        email,
        password,
      });
      saveSession(res.data);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        message: err.response?.data?.message || "Registration failed.",
      };
    }
  };

  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API_BASE}/login`, { email, password });
      saveSession(res.data);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        message: err.response?.data?.message || "Login failed.",
      };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("hr_user");
    localStorage.removeItem("hr_token");
  };

  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider value={{ user, isAdmin, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
