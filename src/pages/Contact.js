import React, { useState } from "react";

function Contact() {
const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
const [feedback, setFeedback] = useState("");

const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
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
    <div style={{ minHeight: "80vh", padding: "20px", backgroundColor: "#f2f5f4ff" }}>
    <div style={{
        backgroundColor: "#2e5d45",
        padding: "40px",
        borderRadius: "15px",
        maxWidth: "600px",
        margin: "0 auto",
        color: "#d9f0d9",
        boxShadow: "0 0 15px rgba(0,0,0,0.5)"
    }}>
        <h1 style={{ color: "#ffa500", textAlign: "center", marginBottom: "20px" }}>Contact Us</h1>

        {feedback && <div style={{ color: "#ffa500", textAlign: "center", marginBottom: "20px" }}>{feedback}</div>}

        <form onSubmit={handleSubmit}>
        <input
            type="text"
            name="name"
            placeholder="Name *"
            value={formData.name}
            onChange={handleInputChange}
            required
            style={{ width: "100%", padding: "12px", margin: "10px 0", borderRadius: "6px", border: "none", outline: "none", backgroundColor: "#e0e7e5ff", color: "#1b3a2f" }}
        />
        <input
            type="email"
            name="email"
            placeholder="Email *"
            value={formData.email}
            onChange={handleInputChange}
            required
            style={{ width: "100%", padding: "12px", margin: "10px 0", borderRadius: "6px", border: "none", outline: "none", backgroundColor: "#e0e7e5ff", color: "#1b3a2f" }}
        />
        <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleInputChange}
            style={{ width: "100%", padding: "12px", margin: "10px 0", borderRadius: "6px", border: "none", outline: "none", backgroundColor: "#e0e7e5ff", color: "#1b3a2f" }}
        />
        <textarea
            name="message"
            rows="6"
            placeholder="Message *"
            value={formData.message}
            onChange={handleInputChange}
            required
            style={{ width: "100%", padding: "12px", margin: "10px 0", borderRadius: "6px", border: "none", outline: "none", backgroundColor: "#e0e7e5ff", color: "#1b3a2f" }}
        />
        <button type="submit" style={{ backgroundColor: "#ffa500", color: "#1b3a2f", padding: "12px 20px", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer", width: "100%", marginTop: "10px" }}>
            Send Message
        </button>
        </form>
    </div>
    </div>
);
}

export default Contact;
