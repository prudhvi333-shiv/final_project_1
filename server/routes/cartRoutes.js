const express = require("express");
const { addToCart, getCart, removeCartItem } = require("../controllers/cartController");

const router = express.Router();

router.post("/add", addToCart);
router.post("/remove", removeCartItem);
router.get("/", getCart);

module.exports = router;
