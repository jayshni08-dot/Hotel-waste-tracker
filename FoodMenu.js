const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema({
  foodName: String,
  price: Number,
  image: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Menu", menuSchema);