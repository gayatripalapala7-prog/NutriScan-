import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = sessionStorage.getItem("nutriscan_user");
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData) => {
    sessionStorage.setItem("nutriscan_user", JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("nutriscan_user");
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return <Dashboard user={user} onLogout={handleLogout} />;
}
