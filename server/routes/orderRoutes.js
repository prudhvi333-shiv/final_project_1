const express = require("express");
const { placeOrder, getOrdersByUser } = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/place", protect, placeOrder);
router.get("/", protect, getOrdersByUser);

module.exports = router;
