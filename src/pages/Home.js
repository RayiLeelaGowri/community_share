import React from "react";

function Home() {
return (
    <div style={{ padding: "50px", textAlign: "center" }}>
    <div
        style={{
        backgroundColor: "#1a2238",   
        padding: "40px",
        borderRadius: "15px",
        maxWidth: "1050px",
        margin: "0 auto",
        boxShadow: "0 0 15px rgba(25,23,52,0.5)", 
        color: "#EAF3F0",            
        lineHeight: "1.6",
        }}
    >
        <h1 style={{ color: "#A6C3BF", marginBottom: "20px" }}>
        Welcome to Neighbourhood Resource Pool
        </h1>
        <p>
        Discover the power of sharing! Our platform connects neighbors so you can borrow items you need or lend items you no longer use.
        </p>
        <p>
        Easily explore resources available in your community, find what you need quickly, and help reduce waste by sharing.
        </p>
        <p>
        Whether it's tools, books, or household items, <strong>Neighbourhood Resource Pool</strong> makes sharing simple and safe.
        </p>
        <p>
        Start exploring your neighborhood’s resources today!
        </p>
    </div>
    </div>
);
}

export default Home;
