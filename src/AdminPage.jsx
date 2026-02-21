import React from "react";

const AdminPage = ({ role }) => {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #fff1f2, #ffe4e6)",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "30px 40px",
          borderRadius: "14px",
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.12)",
          maxWidth: "520px",
          width: "100%",
        }}
      >
        <h1
          style={{
            color: "#7f1d1d",
            marginBottom: "15px",
            letterSpacing: "1px",
          }}
        >
          Admin Page
        </h1>

        <p
          style={{
            color: "#444",
            lineHeight: "1.7",
            marginBottom: "20px",
          }}
        >
          Welcome, Admin
          <br />
          <b style={{ display: "block", marginTop: "8px" }}>
            You’re in control of roles, permissions, and critical settings.
          </b>
          <b style={{ display: "block", marginTop: "6px" }}>
            Build, manage, and protect the system from here.
          </b>
        </p>

        <button
          style={{
            padding: "10px 18px",
            marginTop: "10px",
            backgroundColor: "#dc2626",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
            boxShadow: "0 4px 12px rgba(220, 38, 38, 0.3)",
          }}
        > Delete</button>

        <p
          style={{
            marginTop: "16px",
            fontSize: "14px",
            color: "#555",
          }}
        >
          Current Role:
          <b style={{ marginLeft: "6px", color: "#dc2626" }}>{role}</b>
        </p>
      </div>
    </div>
  );
};

export default AdminPage;
