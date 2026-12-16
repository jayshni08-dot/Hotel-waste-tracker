const Menu = require("../models/FoodMenu");

// Add Food
const addFood = async (req, res) => {
  try {
    const food = await Menu.create(req.body);
    res.status(201).json(food);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Get Foods
const getFoods = async (req, res) => {
  try {
    const foods = await Menu.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Delete Food
const deleteFood = async (req, res) => {
  try {
    await Menu.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
};

module.exports = {
  addFood,
  getFoods,
  deleteFood
};