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
        backgroundColor: "#EAF3F0", 
    }}
    >
      {/* Header */}
    <header
        style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#1a2238", 
        padding: "15px 30px",
        borderBottom: "3px solid #A6C3BF", 
        borderRadius: "0 0 10px 10px",
        boxShadow: "0 4px 8px rgba(25, 23, 52, 0.5)", 
        marginBottom: "50px",
        }}
    >
        <h1 style={{ color: "#A6C3BF", fontSize: "28px", fontWeight: "bold", margin: 0 }}>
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
            backgroundColor: "#1a2238",  
            padding: "40px",
            borderRadius: "15px",
            maxWidth: "400px",
            width: "100%",
            boxShadow: "0 0 15px rgba(25, 23, 52, 0.5)", 
            color: "#EAF3F0",  
            textAlign: "center",
        }}
        >
        <h1 style={{ color: "#A6C3BF", marginBottom: "20px" }}>Login</h1>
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
                border: "1px solid #A6C3BF",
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
                border: "1px solid #A6C3BF",
                outline: "none",
            }}
            />
            <button
            type="submit"
            style={{
                backgroundColor: "#A6C3BF", 
                color: "#191734",          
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
