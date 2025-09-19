import React from "react";

function About() {
return (
    <div style={{ padding: "50px", textAlign: "center" }}>
    <div
        style={{
        backgroundColor: "#2e5d45",
        padding: "40px",
        borderRadius: "15px",
        maxWidth: "1000px",
        margin: "0 auto",
        boxShadow: "0 0 15px rgba(0,0,0,0.5)",
        color: "#d9f0d9",
        lineHeight: "1.6",
        }}
    >
        <h1 style={{ color: "#ffa500", marginBottom: "20px" }}>
        About Neighbourhood Resource Pool
        </h1>
        <p>
        The Neighbourhood Resource Pool is a community-driven platform that promotes sustainability and collaboration.
        </p>
        <p>
        Members can lend and borrow items, keep track of shared resources, and build stronger connections within their neighborhood.
        </p>
        <p>
        Our mission is to reduce unnecessary purchases, foster trust among neighbors, and make sharing effortless for everyone.
        </p>
        <p>
        Join our community today and experience a smarter, greener, and more connected way of living!
        </p>
    </div>
    </div>
);
}

export default About;
