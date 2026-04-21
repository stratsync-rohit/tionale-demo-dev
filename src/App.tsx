

import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { setSessionId, setUserProfile } from "./slices/authSlice";
import DashboardLayout from "./layout/DashboardLayout";
import Login from "./pages/Login";

// Simple auth state for demo
function RequireAuth({ children }: { children: React.ReactNode }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const location = useLocation();
  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("isLoggedIn") === "true");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Sync session_id from localStorage to Redux on mount
  useEffect(() => {
    const sessionId = localStorage.getItem("session_id");
    const userProfile = localStorage.getItem("user_profile");
    if (sessionId) {
      dispatch(setSessionId(sessionId));
    }
    if (userProfile) {
      try {
        dispatch(setUserProfile(JSON.parse(userProfile)));
      } catch {
        localStorage.removeItem("user_profile");
      }
    }
  }, [dispatch]);

  const handleLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    const sessionId = localStorage.getItem("session_id");
    const userProfile = localStorage.getItem("user_profile");
    if (sessionId) {
      dispatch(setSessionId(sessionId));
    }
    if (userProfile) {
      try {
        dispatch(setUserProfile(JSON.parse(userProfile)));
      } catch {
        localStorage.removeItem("user_profile");
      }
    }
    setIsLoggedIn(true);
    navigate("/");
  };

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={handleLogin} />} />
      <Route
        path="/*"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}