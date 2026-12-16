// const Waste = require("../models/Waste");
// exports.getWaste = async (req, res) => {
//   try {
//     const data = await Waste.find();
//     res.json(data);
//   } catch (err) {
//     res.status(500).json(err);
//   }
// };

// // ADD WASTE
// exports.addWaste = async (req, res) => {
//   try {
//     const data = await Waste.create(req.body);

//     console.log("NEW WASTE ADDED:");
//     console.log(data);

//     res.status(201).json(data);
//   } catch (err) {
//     console.log(err);
//     res.status(500).json(err);
//   }
// };

// // GET ALL WASTE
// exports.getWaste = async (req, res) => {
//   try {
//     const data = await Waste.find();

//     console.log("===== WASTE DATA =====");
//     console.log(data);

//     res.json(data);
//   } catch (err) {
//     console.log(err);
//     res.status(500).json(err);
//   }
// };
// exports.deleteWaste = async (req, res) => {
//   try {
//     await Waste.findByIdAndDelete(req.params.id);
//     res.json({ message: "Deleted Successfully" });
//   } catch (err) {
//     res.status(500).json(err);
//   }
// };

const Waste = require("../models/Waste");

// ADD WASTE
const addWaste = async (req, res) => {
  try {
    console.log("📥 New Waste Request:");
    console.log(req.body);

    const newWaste = new Waste(req.body);

    await newWaste.save();

    console.log("✅ Saved To MongoDB:");
    console.log(newWaste);

    res.status(201).json(newWaste);

  } catch (error) {
    console.log("❌ Error Saving:");
    console.log(error);

    res.status(500).json(error);
  }
};

// GET ALL WASTE
const getWaste = async (req, res) => {
  try {
    const waste = await Waste.find().sort({ date: -1 });

    res.json(waste);
  } catch (error) {
    res.status(500).json(error);
  }
};

// DELETE WASTE
const deleteWaste = async (req, res) => {
  try {
    await Waste.findByIdAndDelete(req.params.id);

    res.json({
      message: "Waste deleted successfully"
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = {
  addWaste,
  getWaste,
  deleteWaste
};