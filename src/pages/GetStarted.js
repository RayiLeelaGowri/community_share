import React from "react";
import { Link } from "react-router-dom";
import "../styles/GetStarted.css";
import heroImage from "../assets/neighbourhood-bg.png";

function GetStarted() {
  return (
    <div
      className="get-started"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "90% 125%",
        backgroundPosition: "center",
        height: "100vh",
      }}
    >
      {/* Top navigation */}
      <div className="top-nav">
        <Link to="/login" className="nav-btn">Login</Link>
        <Link to="/register" className="nav-btn">Register</Link>
      </div>

      {/* Center overlay */}
      <div className="overlay">
        <h1>Neighbourhood Resource Pool</h1>
        <p>Share & Save with your Community</p>
        <Link to="/login" className="get-started-btn">
          Get Started
        </Link>
      </div>

      {/* Features Section */}
      <div className="features-section">
        
        <div className="features-grid">
          <div className="feature-card">
            <h4>Save Money
            <p>Borrow items instead of buying new ones.</p></h4>
          </div>
          <div className="feature-card">
            <h4>Build Community
            <p>Connect and share resources with neighbors.</p></h4>
          </div>
          <div className="feature-card">
            <h4>Easy & Secure</h4>
            <h4><p>Manage items and bookings safely.</p></h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GetStarted;
