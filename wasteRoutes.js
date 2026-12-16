const express = require("express");
const router = express.Router();
const Waste = require("../models/Waste");


router.post("/add", async (req, res) => {
  try {
    const waste = new Waste(req.body);
    await waste.save();

    console.log("➕ NEW WASTE ADDED:", waste);

    res.status(201).json({
      success: true,
      message: "Waste added successfully",
      data: waste,
    });
  } catch (err) {
    console.error("ADD ERROR:", err);

    res.status(500).json({
      success: false,
      message: "Error adding waste",
    });
  }
});


router.get("/all", async (req, res) => {
  try {
    const data = await Waste.find();

    console.log("🔥 DATA FROM DB:", data);

    res.json(data);
  } catch (err) {
    console.error("FETCH ERROR:", err);

    res.status(500).json({
      success: false,
      message: "Error fetching data",
    });
  }
});


router.delete("/delete/:id", async (req, res) => {
  try {
    const deleted = await Waste.findByIdAndDelete(req.params.id);

    console.log("🗑 DELETED:", deleted);

    res.json({
      success: true,
      message: "Waste deleted successfully",
    });
  } catch (err) {
    console.error("DELETE ERROR:", err);

    res.status(500).json({
      success: false,
      message: "Delete failed",
    });
  }
});


router.put("/update/:id", async (req, res) => {
  try {
    const updated = await Waste.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    console.log("✏️ UPDATED:", updated);

    res.json({
      success: true,
      message: "Waste updated successfully",
      data: updated,
    });
  } catch (err) {
    console.error("UPDATE ERROR:", err);

    res.status(500).json({
      success: false,
      message: "Update failed",
    });
  }
});

module.exports = router;