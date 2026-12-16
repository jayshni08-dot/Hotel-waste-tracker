const mongoose = require("mongoose");

const wasteSchema = new mongoose.Schema({
foodName: {
type: String,
required: true,
},

wasteKg: {
type: Number,
required: true,
},

reason: {
type: String,
default: "Food Waste",
},

date: {
type: Date,
default: Date.now,
},
});

module.exports = mongoose.model("Waste", wasteSchema);
