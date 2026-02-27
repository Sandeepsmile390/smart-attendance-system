import { createContext, useState, useEffect } from "react";
import { loginUser, registerUser } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setUser({ email: payload.email, role: payload.role });
    }
  }, []);

  const register = async (data) => {
    const res = await registerUser(data);
    return res.data;
  };

  const login = async (data) => {
    const res = await loginUser(data);
    localStorage.setItem("token", res.data.token);

    const payload = JSON.parse(atob(res.data.token.split(".")[1]));
    setUser({ email: payload.email, role: payload.role });

    return payload;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};