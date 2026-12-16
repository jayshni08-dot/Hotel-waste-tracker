import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Menu.css";

function Menu() {
    const navigate = useNavigate();

    const foods = [
        {
            name: "Chicken Gravy",
            price: 220,
            image: "https://images.pexels.com/photos/9609844/pexels-photo-9609844.jpeg",
            tag: "🔥 Top Selling"
        },
        {
            name: "Chicken Biriyani",
            price: 280,
            image:
                "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=500",
            tag: "⭐ Chef Special"
        },
        {
            name: "Dosa",
            price: 120,
            image:
                "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500",
            tag: "🍛 Unlimited"
        },
        {
            name: "Idly",
            price: 80,
            image:
                "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500",
            tag: "🥗 Healthy"
        },
        {
            name: "Meals",
            price: 200,
            image: "https://media.istockphoto.com/id/1156130293/photo/group-of-gujarati-snacks-like-jalebi-fafda-thepla-khaman-dhokla-aloo-bhujiya-khandvi-khakra.webp?a=1&b=1&s=612x612&w=0&k=20&c=7SgQryng4KNiZ7h_5dhQVhp4_Vph8U9a1Z9s2JJEfwg=",
            tag: "🍛 Unlimited"
        },
        {
            name: "Fried Rice",
            price: 150,
            image:
                "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500",
            tag: "🔥 Trending"
        }
    ];

    return (
        <div className="menu-container">
            <h1 className="menu-title">🍽 Today's Menu</h1>

            <div className="menu-grid">
                {foods.map((food, index) => (
                    <div className="food-card" key={index}>

                        <img
                            src={food.image}
                            alt={food.name}
                        />

                        <div className="food-content">

                            <span className="food-tag">
                                {food.tag}
                            </span>

                            <h3>{food.name}</h3>

                            <h4>₹ {food.price}</h4>

                        </div>

                    </div>
                ))}
            </div>

            <button
                className="continue-btn"
                onClick={() => navigate("/add-waste")}
            >
                Continue →
            </button>
        </div>
    );
}

export default Menu;