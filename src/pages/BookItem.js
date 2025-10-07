import React, { useState } from "react";

function BookItem() {
const [itemName, setItemName] = useState("");
const [userName, setUserName] = useState("");
const [email, setEmail] = useState("");
const [bookedDate, setBookedDate] = useState("");
const [returnDate, setReturnDate] = useState("");

const handleBooking = (e) => {
    e.preventDefault();
    alert(
    `Booking confirmed for "${itemName}" by ${userName} (${email})\nBooking Date: ${bookedDate}\nReturn Date: ${returnDate}`
    );
    setItemName("");
    setUserName("");
    setEmail("");
    setBookedDate("");
    setReturnDate("");
};

const inputStyle = {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "none",
    outline: "none",
    backgroundColor: "#EAF3F0", 
    color: "#1a2238", 
};

return (
    <main style={{ flex: "1", padding: "20px 20px 60px", backgroundColor: "#e9f2ef" }}>
    <div
        style={{
        backgroundColor: "#1a2238", 
        padding: "40px",
        borderRadius: "15px",
        maxWidth: "500px",
        width: "100%",
        margin: "40px auto", 
        boxShadow: "0 0 15px rgba(0,0,0,0.5)",
        color: "#e9f2ef", 
        }}
    >
        <h1 style={{ color: "#e9f2ef", textAlign: "center", marginBottom: "20px" }}>
        Book Item
        </h1>

        <form onSubmit={handleBooking}>
        <input
            type="text"
            placeholder="Item Name"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            required
            style={{ ...inputStyle, fontWeight: "bold" }}
        />

        <input
            type="text"
            placeholder="Your Name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
            style={inputStyle}
        />

        <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
        />

        <input
            type="text"
            placeholder="Booking Date"
            value={bookedDate}
            onChange={(e) => setBookedDate(e.target.value)}
            required
            style={inputStyle}
        />

        <input
            type="text"
            placeholder="Return Date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            required
            style={inputStyle}
        />

        <button
            type="submit"
            style={{
            backgroundColor: "#6c838c", 
            color: "#1a2238", 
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
            Confirm Booking
        </button>
        </form>
    </div>
    </main>
);
}

export default BookItem;
