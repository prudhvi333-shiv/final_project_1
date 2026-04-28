const express = require("express");
const { placeOrder, getOrdersByUser, cancelOrder } = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/place", protect, placeOrder);
router.get("/", protect, getOrdersByUser);
router.patch("/:id/cancel", protect, cancelOrder);

module.exports = router;
