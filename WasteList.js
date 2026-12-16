import { useEffect, useState } from "react";
import api from "../api";

function WasteList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/all").then((res) => setData(res.data));
  }, []);

  return (
    <div>
      <h3>📦 Waste Records</h3>

      {data.map((item, i) => (
        <div className="card" key={i}>
          <h4>🏨 {item.hotelName}</h4>
          <p>🍽 {item.foodType}</p>
          <p>⚖ {item.wasteKg} kg</p>
          <p>📝 {item.reason}</p>
          <p>📅 {item.date}</p>
        </div>
      ))}
    </div>
  );
}

export default WasteList;