import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
const navigate = useNavigate();
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true); 
    navigate("/home");    
};

return (
    <div
    style={{
        minHeight: "100vh",
        backgroundColor: "#f2f2f2", // Light background
    }}
    >
      {/* Header */}
    <header
        style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
          backgroundColor: "#2e5d45", // Dark green
        padding: "15px 30px",
          borderBottom: "3px solid #ffa500", // Orange accent
        borderRadius: "0 0 10px 10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
        marginBottom: "50px",
        }}
    >
        <h1 style={{ color: "#ffa500", fontSize: "28px", fontWeight: "bold", margin: 0 }}>
        Neighbourhood Resource Pool – Share & Save
        </h1>
    </header>

      {/* Login card */}
    <div
        style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 20px",
        }}
    >
        <div
        style={{
            backgroundColor: "#2e5d45",  
            padding: "40px",
            borderRadius: "15px",
            maxWidth: "400px",
            width: "100%",
            boxShadow: "0 0 15px rgba(0,0,0,0.5)",
            color: "#d9f0d9",  
            textAlign: "center",
        }}
        >
        <h1 style={{ color: "#ffa500", marginBottom: "20px" }}>Login</h1>
        <form onSubmit={handleLogin}>
            <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
                width: "100%",
                padding: "12px",
                margin: "10px 0",
                borderRadius: "6px",
                border: "none",
                outline: "none",
            }}
            />
            <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
                width: "100%",
                padding: "12px",
                margin: "10px 0",
                borderRadius: "6px",
                border: "none",
                outline: "none",
            }}
            />
            <button
            type="submit"
            style={{
                backgroundColor: "#ffa500",
                color: "#1b3a2f",
                padding: "12px 20px",
                border: "none",
                borderRadius: "6px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "0.3s",
                width: "100%",
                marginTop: "10px",
            }}
            >
            Login
            </button>
        </form>
        </div>
    </div>
    </div>
);
}

export default Login;
