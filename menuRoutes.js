const express = require("express");
const router = express.Router();

const {
  addFood,
  getFoods,
  deleteFood
} = require("../controllers/menuController");

router.post("/add", addFood);
router.get("/all", getFoods);
router.delete("/delete/:id", deleteFood);

module.exports = router;