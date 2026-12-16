import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { useNavigate } from "react-router-dom";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

function ChartPage() {
  const [wasteData, setWasteData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/waste/all");
      setWasteData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ GROUP SAME FOOD NAME
  const grouped = wasteData.reduce((acc, item) => {
    const name = item.foodName;
    acc[name] = (acc[name] || 0) + Number(item.wasteKg || 0);
    return acc;
  }, {});

  const labels = Object.keys(grouped);
  const values = Object.values(grouped);

  // TOTAL
  const total = values.reduce((a, b) => a + b, 0);

  const chartData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          "#ff6b6b",
          "#4ecdc4",
          "#ffe66d",
          "#5f27cd",
          "#1dd1a1",
          "#ff9f43",
          "#36A2EB",
          "#FF9F40"
        ],
        borderColor: "#fff",
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#fff",
          boxWidth: 12
        }
      },

      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.raw;
            const percent = ((value / total) * 100).toFixed(1);
            return `${context.label}: ${value} KG (${percent}%)`;
          }
        }
      },

      // ✅ CLEAN PERCENTAGE DISPLAY
      datalabels: {
        color: "#fff",
        font: {
          weight: "bold",
          size: 12
        },
        anchor: "center",
        align: "center",
        clamp: true,

        // show only if slice is big enough
        display: (context) => {
          const value = context.dataset.data[context.dataIndex];
          const total = context.dataset.data.reduce((a, b) => a + b, 0);
          const percent = (value / total) * 100;
          return percent > 5; // 👈 avoids clutter
        },

        formatter: (value, context) => {
          const total = context.dataset.data.reduce((a, b) => a + b, 0);
          const percent = ((value / total) * 100).toFixed(1);
          return `${percent}%`;
        }
      }
    }
  };

  return (
    <div className="elite-bg">

      {/* HEADER */}
      <div className="elite-header">
        <h2>📊 Waste Analytics</h2>

        <button onClick={() => navigate("/dashboard")}>
          ⬅ Dashboard
        </button>
      </div>

      {/* CARD */}
      <div className="elite-card">
        <h3>Food Waste Percentage</h3>

        <div className="chart-box">
          <Pie data={chartData} options={options} />
        </div>

      </div>
    </div>
  );
}

export default ChartPage;