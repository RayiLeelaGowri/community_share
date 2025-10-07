import React from "react";
import "../styles/Browse.css";

function Browse() {
const items = [
    { id: 1, name: "Drilling Machine", image: "/images/drilling machine.jpg" },
    { id: 2, name: "Ladder", image: "/images/ladder.jpg" },
    { id: 3, name: "Lawn Mower", image: "/images/lawnmower.jpg" },
    { id: 4, name: "Skateboard", image: "/images/skateboard.jpg" },
    { id: 5, name: "Speaker", image: "/images/speaker.jpg" },
];

return (
    <div>
    <b><h1 style={{ color: "#1a2238", textAlign: "center" , marginTop: "20px"}}>
    Browse Items</h1></b>
    <div className="items-grid">
        {items.map((item) => (
        <div key={item.id} className="item-card">
            <img src={item.image} alt={item.name} />
            <h4>{item.name}</h4>
            <button>Book Item</button>
        </div>
        ))}
    </div>
    </div>
);
}

export default Browse;
