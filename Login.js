import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [hotel, setHotel] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("hotel", hotel);
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <h1>🏨 Hotel Waste Tracker</h1>

      <input
        placeholder="Enter Hotel Name"
        onChange={(e) => setHotel(e.target.value)}
      />

      <button onClick={handleLogin}>
        🚀 Login
      </button>
    </div>
  );
}

export default Login;