import React, { useState, useEffect, useContext } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import ProgressTracking from "./components/ProgressTracking.jsx";
import Signup from "./components/Signup.jsx";
import Login from "./components/Login.jsx";
import TaskOrganization from "./components/TaskOrganization.jsx";
import TaskDisplay from "./components/TaskDisplay.jsx";
import Tools from "./components/Tools";
import MindMap from "./components/MindMap.jsx";
import Whiteboard from "./components/Whiteboard";
import Notes from "./components/Notes";
import { UserContext } from "./Contexts/UserContext.jsx";
import "./App.css";

const App = () => {
  const [focusActive, setFocusActive] = useState(false);
  const { user, setUser } = useContext(UserContext);

  useEffect(() => {
    const preventTabSwitch = (event) => {
      if (focusActive) {
        event.preventDefault();
        alert("Focus Mode is on. You cannot switch tabs.");
      }
    };

    window.addEventListener("visibilitychange", preventTabSwitch);
    return () => window.removeEventListener("visibilitychange", preventTabSwitch);
  }, [focusActive]);

  // Optional: sync user state with localStorage on app mount
  useEffect(() => {
    if (!user) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
  }, [user, setUser]);

  return (
    <Router>
      <div className={`app-container ${focusActive ? "focus-mode-active" : ""}`}>
        <Navbar focusActive={focusActive} user={user} onLogout={() => {
          localStorage.removeItem("user");
          setUser(null);
        }} />

        <div className="main-content">
          <Routes>
            {/* Redirect root path based on user login */}
            <Route
              path="/"
              element={
                user ? (
                  <Navigate replace to="/dashboard" />
                ) : (
                  <Navigate replace to="/signup" />
                )
              }
            />

            {/* Protect dashboard and other private routes */}
            <Route
              path="/dashboard"
              element={user ? <Dashboard /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/progress"
              element={user ? <ProgressTracking /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/task-organization"
              element={user ? <TaskOrganization /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/tasks"
              element={user ? <TaskDisplay /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/tools"
              element={user ? <Tools /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/mindmap"
              element={user ? <MindMap /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/whiteboard"
              element={user ? <Whiteboard /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/notes"
              element={user ? <Notes /> : <Navigate to="/login" replace />}
            />

            {/* Public routes */}
            <Route path="/signup" element={<Signup setUser={setUser} />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
