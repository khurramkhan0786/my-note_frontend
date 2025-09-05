import React from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function LogoutButton({ className, children }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // OPTIONAL: if you want to notify backend (not required for localStorage)
      // await api.post("/auth/logout");
    } catch (err) {
      console.warn("Optional logout request failed", err);
    } finally {
      // Clear client-side auth
      localStorage.removeItem("token");
      localStorage.removeItem("user"); // if you stored user info
      // any other cleanup (e.g., context state) can go here
      navigate("/login"); // send user to login page
    }
  };

  return (
    <button className={className} onClick={handleLogout}>
      {children || "Logout"}
    </button>
  );
}
