import React from "react";
import "../styles/Footer.css";

function Footer() {
return (
    <footer className="footer">
    <p>© {new Date().getFullYear()} Neighbourhood Resource Pool. All rights reserved.</p>
    <ul className="footer-links">
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
    </ul>
    </footer>
);
}

export default Footer;
