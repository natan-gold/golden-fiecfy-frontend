import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

function getAvatarKey(userObj) {
  return userObj?.id ? `avatar_${userObj.id}` : "avatar_user";
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [avatar, setAvatar] = useState(() => {
    const saved = localStorage.getItem("user");
    const parsed = saved ? JSON.parse(saved) : null;
    return localStorage.getItem(getAvatarKey(parsed)) || "";
  });

  async function login(email, password) {
    const response = await api.post("/login", { email, password });
    const { token: newToken, user: loggedUser } = response.data;

    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(loggedUser));
    setToken(newToken);
    setUser(loggedUser);
    setAvatar(localStorage.getItem(getAvatarKey(loggedUser)) || "");

    return loggedUser;
  }

  async function register(name, email, password) {
    const response = await api.post("/register", { name, email, password });
    return response.data;
  }

  function updateAvatar(imageDataUrl) {
    const key = getAvatarKey(user);
    if (imageDataUrl) {
      localStorage.setItem(key, imageDataUrl);
    } else {
      localStorage.removeItem(key);
    }
    setAvatar(imageDataUrl || "");
  }

  async function logout() {
    try {
      await api.post("/logout");
    } catch {
      // ignora erro se o token já tiver expirado
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setToken(null);
      setUser(null);
      setAvatar("");
    }
  }

  return (
    <AuthContext.Provider value={{ token, user, avatar, updateAvatar, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
