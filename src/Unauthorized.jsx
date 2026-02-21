import React from "react";
import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #fef2f2, #fee2e2)",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "30px 40px",
          borderRadius: "14px",
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.12)",
          maxWidth: "480px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#991b1b",
            marginBottom: "12px",
            letterSpacing: "1px",
          }}
        >
          Unauthorized
        </h1>

        <p
          style={{
            color: "#444",
            marginBottom: "20px",
            lineHeight: "1.6",
          }}
        >
          You are not allowed to access this page..
        </p>

        <Link
          to="/"
          style={{
            display: "inline-block",
            padding: "10px 18px",
            backgroundColor: "#dc2626",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "600",
            boxShadow: "0 4px 12px rgba(220, 38, 38, 0.3)",
          }}
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
