const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("⏳ Connecting MongoDB...");

    await mongoose.connect(
      "mongodb://127.0.0.1:27017/wasteTracker"
    );

    console.log("✅ MongoDB Connected Successfully");

  } catch (err) {
    console.log("❌ MongoDB Connection Error");
    console.log(err);
  }
};

module.exports = connectDB;