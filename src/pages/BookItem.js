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
    backgroundColor: "#e0e7e5ff",
    color: "#1b3a2f",
};

return (
    <div
    style={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        backgroundColor: "#f2f5f4ff",
    }}
    >
    <div
        style={{
        backgroundColor: "#2e5d45",
        padding: "40px",
        borderRadius: "15px",
        maxWidth: "500px",
        width: "100%",
        boxShadow: "0 0 15px rgba(0,0,0,0.5)",
        color: "#d9f0d9",
        }}
    >
        <h1 style={{ color: "#ffa500", textAlign: "center", marginBottom: "20px" }}>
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
            Confirm Booking
        </button>
        </form>
    </div>
    </div>
);
}

export default BookItem;
