import React, { useState } from "react";

function AddItem() {
const [itemName, setItemName] = useState("");
const [description, setDescription] = useState("");
const [location, setLocation] = useState("");
const [category, setCategory] = useState("");

const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Item "${itemName}" added!\nCategory: ${category}\nLocation: ${location}\nDescription: ${description}`);
    setItemName("");
    setDescription("");
    setLocation("");
    setCategory("");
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
    <div
    style={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        backgroundColor: "#e9f2ef",   
    }}
    >
    <div
        style={{
        backgroundColor: "#1a2238",   
        padding: "40px",
        borderRadius: "15px",
        maxWidth: "500px",
        width: "100%",
        boxShadow: "0 0 15px rgba(0,0,0,0.5)",
        color: "#e9f2ef",             
        }}
    >
        <h1 style={{ color: "#e9f2ef", textAlign: "center", marginBottom: "20px" }}>
        Add New Item
        </h1>
        <form onSubmit={handleSubmit}>
        <input
            type="text"
            placeholder="Item Name"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            required
            style={inputStyle}
        />
        <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            style={inputStyle}
        />
        <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            style={inputStyle}
        />
        <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={inputStyle}
        />
        <button
            type="submit"
            style={{
            backgroundColor: "#9daaf2",   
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
            Add Item
        </button>
        </form>
    </div>
    </div>
);
}

export default AddItem;

