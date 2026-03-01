import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <div className="home-container" style={{
        backgroundColor: "var(--card-bg)",
        padding: "4rem 2rem",
        borderRadius: "20px",
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}>
        <h1 style={{ marginTop: 0 }}>Welcome to Mane Made</h1>
        <p>Experience the modern, responsive difference in web design.</p>
        <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", justifyContent: "center" }}>
          <Link to="/login" style={{
            padding: "0.875rem 2rem",
            backgroundColor: "white",
            color: "var(--primary-color)",
            border: "2px solid var(--primary-color)",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600",
            transition: "all 0.2s"
          }}>Sign In</Link>
          <Link to="/register" style={{
            padding: "0.875rem 2rem",
            backgroundColor: "var(--primary-color)",
            color: "white",
            border: "2px solid var(--primary-color)",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600",
            transition: "all 0.2s"
          }}>Create Account</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;