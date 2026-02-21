import { useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import "./App.css";

import Home from "./Home";
import AdminPage from "./AdminPage";
import UserPage from "./UserPage";
import Unauthorized from "./Unauthorized";

function App() {
  const [role, setRole] = useState("guest");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc, #e2e8f0)",
        padding: "20px",
      }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
          marginBottom: "20px",
        }}
      >
        <h2
          style={{
            marginBottom: "12px",
            color: "#1e293b",
            letterSpacing: "0.5px",
          }}
        >
          Welcome…
        </h2>

        {/* Role Selector */}
        <label style={{ fontWeight: "600", color: "#334155" }}>
          Select role
        </label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            padding: "6px 10px",
            marginLeft: "10px",
            borderRadius: "6px",
            border: "1px solid #cbd5f5",
            outline: "none",
            cursor: "pointer",
          }}
        >
          <option value="guest">GUEST</option>
          <option value="user">USER</option>
          <option value="admin">ADMIN</option>
        </select>

        {/* Navigation */}
        <nav style={{ marginTop: "15px" }}>
          <Link
            to="/"
            style={{
              marginRight: "15px",
              textDecoration: "none",
              color: "#2563eb",
              fontWeight: "500",
            }}
          >
            Home
          </Link>

          <Link
            to="/user"
            style={{
              marginRight: "15px",
              textDecoration: "none",
              color: "#2563eb",
              fontWeight: "500",
            }}
          >
            User Page
          </Link>

          <Link
            to="/admin"
            style={{
              textDecoration: "none",
              color: "#2563eb",
              fontWeight: "500",
            }}
          >
            Admin
          </Link>
        </nav>
      </div>

      
      <Routes>
        <Route path="/" element={<Home role={role} />} />

        <Route
          path="/user"
          element={
            role === "user" || role === "admin" ? (
              <UserPage role={role} />
            ) : (
              <Navigate to="/unauthorized" />
            )
          }
        />

        <Route
          path="/admin"
          element={
            role === "admin" ? (
              <AdminPage role={role} />
            ) : (
              <Navigate to="/unauthorized" />
            )
          }
        />

        <Route path="/unauthorized" element={<Unauthorized />} />
      </Routes>
    </div>
  );
}

export default App;
