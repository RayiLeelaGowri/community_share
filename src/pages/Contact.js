import React, { useState } from "react";

function Contact() {
const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
const [feedback, setFeedback] = useState("");

const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
};

const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
    setFeedback("⚠ Please fill in all required fields");
    return;
    }
    const existingMessages = JSON.parse(localStorage.getItem("contactMessages") || "[]");
    const newMessage = { id: Date.now(), ...formData, timestamp: new Date().toISOString(), status: "pending" };
    existingMessages.push(newMessage);
    localStorage.setItem("contactMessages", JSON.stringify(existingMessages));
    setFeedback("✅ Message sent successfully!");
    setFormData({ name: "", email: "", subject: "", message: "" });
};

return (
    <main style={{ flex: "1", padding: "20px 20px 60px", backgroundColor: "#e9f2ef" }}>
      {/* contact form container */}
    <div
        style={{
        backgroundColor: "#1a2238", 
        padding: "40px",
        borderRadius: "15px",
        maxWidth: "600px",
        margin: "40px auto", 
        color: "#e9f2ef", 
        boxShadow: "0 0 15px rgba(0,0,0,0.5)",
        }}
    >
        <h1 style={{ color: "#e9f2ef", textAlign: "center", marginBottom: "20px" }}>Contact Us</h1>

        {feedback && (
        <div style={{ color: "#e9f2ef", textAlign: "center", marginBottom: "20px" }}>
            {feedback}
        </div>
        )}

        <form onSubmit={handleSubmit}>
        <input
            type="text"
            name="name"
            placeholder="Name *"
            value={formData.name}
            onChange={handleInputChange}
            required
            style={{
            width: "100%",
            padding: "12px",
            margin: "10px 0",
            borderRadius: "6px",
            border: "none",
            outline: "none",
            backgroundColor: "#e9f2ef",
            color: "#1b1a3a",
            }}
        />
        <input
            type="email"
            name="email"
            placeholder="Email *"
            value={formData.email}
            onChange={handleInputChange}
            required
            style={{
            width: "100%",
            padding: "12px",
            margin: "10px 0",
            borderRadius: "6px",
            border: "none",
            outline: "none",
            backgroundColor: "#e9f2ef",
            color: "#1b1a3a",
            }}
        />
        <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleInputChange}
            style={{
            width: "100%",
            padding: "12px",
            margin: "10px 0",
            borderRadius: "6px",
            border: "none",
            outline: "none",
            backgroundColor: "#e9f2ef",
            color: "#1b1a3a",
            }}
        />
        <textarea
            name="message"
            rows="6"
            placeholder="Message *"
            value={formData.message}
            onChange={handleInputChange}
            required
            style={{
            width: "100%",
            padding: "12px",
            margin: "10px 0",
            borderRadius: "6px",
            border: "none",
            outline: "none",
            backgroundColor: "#e9f2ef",
            color: "#1b1a3a",
            }}
        />
        <button
            type="submit"
            style={{
            backgroundColor: "#6c838c",
            color: "#e9f2ef",
            padding: "12px 20px",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
            width: "100%",
            marginTop: "10px",
            }}
        >
            Send Message
        </button>
        </form>
    </div>
    </main>
);
}

export default Contact;
