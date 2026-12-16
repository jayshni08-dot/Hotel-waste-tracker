import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      <div className="overlay">

        <h1>🍽 GRAND PALACE HOTEL</h1>

        <p>
          Smart Food Waste Management System
        </p>

        <p className="desc">
          Monitor food sales, track food waste,
          analyze losses and improve sustainability.
        </p>

        <button
          onClick={() => navigate("/login")}
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Home;