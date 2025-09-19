import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
return (
    <nav className="navbar navbar-expand-lg custom-navbar">
    <div className="container">
        <Link className="navbar-brand" to="/home">
        Community Share
        </Link>
        <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
        >
        <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
        <ul className="navbar-nav">
            <li className="nav-item">
            <Link className="nav-link" to="/home">Home</Link>
            </li>
            <li className="nav-item">
            <Link className="nav-link" to="/browse">Browse</Link>
            </li>
            <li className="nav-item">
            <Link className="nav-link" to="/add">Add Item</Link>
            </li>
            <li className="nav-item">
            <Link className="nav-link" to="/book/1">Book Item</Link>
            </li>
            <li className="nav-item">
            <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item">
            <Link className="nav-link" to="/contact">Contact</Link>
            </li>
        </ul>
        </div>
    </div>
    </nav>
);
};

export default Navbar;
