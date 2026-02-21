import React from "react";

const Home = ({ role }) => {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "30px 40px",
          borderRadius: "12px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
          textAlign: "center",
          maxWidth: "500px",
          width: "100%",
        }}
      >
        <h1
          style={{
            marginBottom: "15px",
            color: "#2c3e50",
            letterSpacing: "1px",
          }}
        >
          HOME PAGE
        </h1>

        <p
          style={{
            fontSize: "16px",
            color: "#555",
            fontStyle: "italic",
            marginBottom: "25px",
          }}
        >
          “One app. Many roles. The right access at the right time.”
        </p>

        <p
          style={{
            fontSize: "16px",
            color: "#333",
          }}
        >
          Current Role:
          <b
            style={{
              marginLeft: "8px",
              color: "#4f46e5",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            {role}
          </b>
        </p>
      </div>
    </div>
  );
};

export default Home;
