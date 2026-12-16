const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/wasteDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// Routes
const wasteRoutes = require("./routes/wasteRoutes");
app.use("/api/waste", wasteRoutes);

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});