import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/AddWaste.css";

const AddWaste = () => {

  const navigate = useNavigate();

  const [foodName, setFoodName] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/waste/add",
        {
          foodName,
          wasteKg: quantity,
          reason: "Food Waste"
        }
      );

      alert("Waste Added Successfully ✅");

      setFoodName("");
      setQuantity("");

      navigate("/dashboard");

    } catch (err) {
  console.log("FULL ERROR:", err);
  console.log("RESPONSE:", err.response);
  alert(JSON.stringify(err.response?.data || err.message));
}
  };

  return (
    <div className="container">

      <h2>➕ Add Waste</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Food Name"
          value={foodName}
          onChange={(e) =>
            setFoodName(e.target.value)
          }
          required
        />

        <input
          type="number"
          placeholder="Waste Quantity (KG)"
          value={quantity}
          onChange={(e) =>
            setQuantity(e.target.value)
          }
          required
        />

        <button type="submit">
          Submit
        </button>

      </form>

    </div>
  );
};

export default AddWaste;