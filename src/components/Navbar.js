import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
return (
    <nav className="navbar">
    <h2 className="logo">Neighbourhood Resource Pool </h2>
    <ul className="nav-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/browse">Browse</Link></li>
        <li><Link to="/book-item">Book Item</Link></li>
        <li><Link to="/add-item">Add Item</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
    </ul>
    </nav>
);
}

export default Navbar;
