const Cart = require("../models/Cart");
const Order = require("../models/Order");

const placeOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      fullName,
      phone,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
    } = req.body;

    if (!fullName || !phone || !addressLine1 || !city || !state || !pincode) {
      return res.status(400).json({
        message:
          "Missing shipping details. Please provide full name, phone, address, city, state, and pincode.",
      });
    }

    const lines = await Cart.find();

    if (!lines.length) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const items = lines.map((line) => ({
      product: line.productId,
      quantity: line.quantity,
      price: line.price,
    }));

    const totalAmount = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const shipping = {
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      addressLine1: String(addressLine1).trim(),
      addressLine2: addressLine2 ? String(addressLine2).trim() : "",
      city: String(city).trim(),
      state: String(state).trim(),
      pincode: String(pincode).trim(),
    };

    const order = await Order.create({
      user: userId,
      items,
      totalAmount,
      shipping,
    });

    await Cart.deleteMany({});

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: "Failed to place order", error: error.message });
  }
};

const getOrdersByUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.find({ user: userId })
      .populate("items.product")
      .sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};

const cancelOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const order = await Order.findOne({ _id: id, user: userId });
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    if (order.status !== "placed") {
      return res.status(400).json({
        message: "Only orders that are still placed can be cancelled.",
      });
    }

    order.status = "cancelled";
    await order.save();

    const updated = await Order.findById(order._id).populate("items.product");
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to cancel order", error: error.message });
  }
};

module.exports = { placeOrder, getOrdersByUser, cancelOrder };
