import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { exportPDF, exportExcel } from "../utils/export";
import "../styles/Dashboard.css";

function Dashboard() {
  const [wasteData, setWasteData] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    foodName: "",
    wasteKg: "",
    reason: ""
  });

  const navigate = useNavigate();

  // FETCH DATA
  useEffect(() => {
    fetchWaste();
  }, []);

  const fetchWaste = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/waste/all");
      setWasteData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  
  const getWeekRange = (date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d.setDate(diff));
    const sunday = new Date(d.setDate(monday.getDate() + 6));
    return { monday, sunday };
  };

  const today = new Date();
  const thisWeek = getWeekRange(today);

  const lastWeekStart = new Date(thisWeek.monday);
  lastWeekStart.setDate(lastWeekStart.getDate() - 7);

  const lastWeekEnd = new Date(thisWeek.sunday);
  lastWeekEnd.setDate(lastWeekEnd.getDate() - 7);


  const thisWeekWaste = wasteData.reduce((sum, item) => {
    const d = new Date(item.date);
    return d >= thisWeek.monday && d <= thisWeek.sunday
      ? sum + Number(item.wasteKg || 0)
      : sum;
  }, 0);

  const lastWeekWaste = wasteData.reduce((sum, item) => {
    const d = new Date(item.date);
    return d >= lastWeekStart && d <= lastWeekEnd
      ? sum + Number(item.wasteKg || 0)
      : sum;
  }, 0);

  const totalWaste = wasteData.reduce(
    (sum, item) => sum + Number(item.wasteKg || 0),
    0
  );

  const todayWaste = wasteData.reduce((sum, item) => {
    const todayStr = new Date().toDateString();
    const itemDate = item.date ? new Date(item.date).toDateString() : "";
    return todayStr === itemDate
      ? sum + Number(item.wasteKg || 0)
      : sum;
  }, 0);

  const wasteChange =
    lastWeekWaste === 0
      ? 100
      : (((thisWeekWaste - lastWeekWaste) / lastWeekWaste) * 100).toFixed(2);

  const estimatedLoss = totalWaste * 100;

  const highestWasteFood = wasteData.reduce(
    (max, item) =>
      Number(item.wasteKg || 0) > Number(max.wasteKg || 0)
        ? item
        : max,
    {}
  );


  // const filteredData = wasteData.filter((item) =>
  //   (item.foodName || "")
  //     .toLowerCase()
  //     .includes(search.toLowerCase())
  // );

  const filteredData = wasteData.filter((item) => {
  const foodMatch = (item.foodName || "")
    .toLowerCase()
    .includes(search.toLowerCase());

  const itemDate = new Date(item.date);
  const today = new Date();

  if (filterType === "weekly") {
    const weekAgo = new Date();
    weekAgo.setDate(today.getDate() - 7);

    return foodMatch && itemDate >= weekAgo;
  }

  if (filterType === "monthly") {
    return (
      foodMatch &&
      itemDate.getMonth() === today.getMonth() &&
      itemDate.getFullYear() === today.getFullYear()
    );
  }

  // Default -> Show everything
  return foodMatch;
});

  const deleteWaste = async (id) => {
    if (!window.confirm("Delete this record?")) return;

    await axios.delete(
      `http://localhost:5000/api/waste/delete/${id}`
    );

    setWasteData((prev) =>
      prev.filter((item) => item._id !== id)
    );
  };

  
  const handleEdit = (item) => {
    setEditId(item._id);
    setForm({
      foodName: item.foodName,
      wasteKg: item.wasteKg,
      reason: item.reason
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    await axios.put(
      `http://localhost:5000/api/waste/update/${editId}`,
      form
    );

    setEditId(null);
    fetchWaste();
  };

  // ================= UI =================
  return (
    <div className="dashboard">

      {/* NAVBAR */}
      <div className="navbar">
        <h2>🍽 Waste Tracker</h2>

        <div style={{ display: "flex", gap: "10px" }}>
          <button className="primary-btn" onClick={() => navigate("/chart")}>
            📊 Chart
          </button>

          <button className="primary-btn" onClick={() => exportPDF(filteredData)}>
            📄 PDF
          </button>

          <button className="primary-btn" onClick={() => exportExcel(filteredData)}>
            📊 Excel
          </button>
        </div>
      </div>

      {/* CARDS */}
      <div className="cards">

        <div className="card">
          <h2>{totalWaste} KG</h2>
          <p>Total Waste</p>
        </div>

        <div className="card">
          <h2>{todayWaste} KG</h2>
          <p>Today</p>
        </div>

        <div className="card">
          <h2>{thisWeekWaste} KG</h2>
          <p>This Week</p>
        </div>

        <div className="card">
          <h2>{lastWeekWaste} KG</h2>
          <p>Last Week</p>
        </div>

        <div className="card">
          <h2 style={{ color: wasteChange > 0 ? "red" : "green" }}>
            {wasteChange}%
          </h2>
          <p>Change</p>
        </div>

        <div className="card">
          <h2>₹ {estimatedLoss}</h2>
          <p>Loss</p>
        </div>

        <div className="card">
          <h2>{highestWasteFood?.foodName || "N/A"}</h2>
          <p>Highest Waste</p>
        </div>

      </div>

      {/* SEARCH */}
      <input
        className="search-box"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filter-buttons">

  <button
    className={filterType === "all" ? "active-btn" : ""}
    onClick={() => setFilterType("all")}
  >
    📋 All Waste
  </button>

  <button
    className={filterType === "weekly" ? "active-btn" : ""}
    onClick={() => setFilterType("weekly")}
  >
    📅 Weekly Waste
  </button>

  <button
    className={filterType === "monthly" ? "active-btn" : ""}
    onClick={() => setFilterType("monthly")}
  >
    📆 Monthly Waste
  </button>

</div>
      {/* EDIT BOX */}
      {editId && (
        <div className="edit-box">
          <h3>Edit Waste</h3>

          <input
            name="foodName"
            value={form.foodName}
            onChange={handleChange}
            placeholder="Food Name"
          />

          <input
            name="wasteKg"
            value={form.wasteKg}
            onChange={handleChange}
            placeholder="Waste KG"
          />

          <input
            name="reason"
            value={form.reason}
            onChange={handleChange}
            placeholder="Reason"
          />

          <div className="edit-buttons">
            <button onClick={handleUpdate}>Update</button>
            <button onClick={() => setEditId(null)}>Cancel</button>
          </div>
        </div>
      )}

      {/* TABLE */}
      <div className="history-section">
        <h2>History</h2>

        <table>
          <thead>
            <tr>
              <th>Food</th>
              <th>KG</th>
              <th>Reason</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((item) => (
              <tr key={item._id}>
                <td>{item.foodName}</td>
                <td>{item.wasteKg}</td>
                <td>{item.reason}</td>
                <td>
                  {item.date
                    ? new Date(item.date).toLocaleDateString()
                    : "N/A"}
                </td>

                <td>
                  <div className="action-btns">

                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(item)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteWaste(item._id)}
                    >
                      🗑 Delete
                    </button>

                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default Dashboard;