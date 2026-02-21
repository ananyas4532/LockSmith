import React from "react";

const UserPage = ({ role }) => {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #eef2ff, #e0e7ff)",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "30px 40px",
          borderRadius: "14px",
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.1)",
          maxWidth: "520px",
          width: "100%",
        }}
      >
        <h1
          style={{
            color: "#1e3a8a",
            marginBottom: "15px",
            letterSpacing: "1px",
          }}
        >
          User Page
        </h1>

        <p
          style={{
            color: "#374151",
            lineHeight: "1.7",
            marginBottom: "20px",
          }}
        >
          User Dashboard
          <br />
          <b style={{ display: "block", marginTop: "6px" }}>
            Access your features, manage your activity, and stay in control.
          </b>
          <b style={{ display: "block", marginTop: "6px" }}>
            Everything you need is right here.
          </b>
        </p>

        {role === "admin" ? (
          <p
            style={{
              color: "#166534",
              backgroundColor: "#dcfce7",
              padding: "12px",
              borderRadius: "8px",
              lineHeight: "1.6",
            }}
          >
            You’re viewing this page with administrator privileges.
            <br />
            <b style={{ display: "block", marginTop: "6px" }}>
              Standard user features are available, along with elevated access
              behind the scenes.
            </b>
          </p>
        ) : (
          <p
            style={{
              color: "#1d4ed8",
              backgroundColor: "#dbeafe",
              padding: "12px",
              borderRadius: "8px",
              lineHeight: "1.6",
            }}
          >
            You’re signed in as a User
            <br />
            <b style={{ display: "block", marginTop: "6px" }}>
              Your access is secure and optimized for everyday use..
            </b>
          </p>
        )}
      </div>
    </div>
  );
};

export default UserPage;
