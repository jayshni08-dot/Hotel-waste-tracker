import { useState } from "react";
import api from "../api";

function WasteForm() {
  const [foodType, setFoodType] = useState("");
  const [wasteKg, setWasteKg] = useState("");
  const [reason, setReason] = useState("");

  const submit = async () => {
    await api.post("/add", {
      hotelName: localStorage.getItem("hotel"),
      foodType,
      wasteKg,
      reason,
      date: new Date().toLocaleDateString()
    });

    alert("Waste Added ✅");
  };

  return (
    <div className="form-box">
      <input placeholder="Food Type" onChange={(e) => setFoodType(e.target.value)} />
      <input placeholder="Waste Kg" onChange={(e) => setWasteKg(e.target.value)} />
      <input placeholder="Reason" onChange={(e) => setReason(e.target.value)} />

      <button onClick={submit}>➕ Add Waste</button>
    </div>
  );
}

export default WasteForm;