import React, { useState } from "react";
import { FaHotel, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const [hotel, setHotel] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (hotel && password) {
      localStorage.setItem("hotelName", hotel);

      // MENU PAGE KU POGUM
      navigate("/menu");
    } else {
      alert("Enter Hotel Name & Password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h1>🍽 Hotel Waste Tracker</h1>

        <div className="input-group">
          <FaHotel />

          <input
            type="text"
            placeholder="Hotel Name"
            value={hotel}
            onChange={(e) => setHotel(e.target.value)}
          />
        </div>

        <div className="input-group">
          <FaLock />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button onClick={handleLogin}>
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;