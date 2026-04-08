const Cart = require("../models/Cart");

const addToCart = async (req, res) => {
  try {
    console.log("Cart add req.body:", req.body);
    const { productId, name, price, image, quantity = 1 } = req.body;

    const existing = await Cart.findOne({ productId });
    if (existing) {
      existing.quantity += Number(quantity);
      await existing.save();
      return res.status(200).json(existing);
    }

    const cartItem = await Cart.create({
      productId,
      name,
      price,
      image,
      quantity: Number(quantity),
    });
    return res.status(201).json(cartItem);
  } catch (error) {
    return res.status(400).json({ message: "Failed to add to cart", error: error.message });
  }
};

const getCart = async (_req, res) => {
  try {
    const items = await Cart.find().sort({ createdAt: -1 });
    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch cart", error: error.message });
  }
};

const removeCartItem = async (req, res) => {
  try {
    const { productId } = req.body;
    await Cart.deleteOne({ productId });
    return res.status(200).json({ message: "Item removed" });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "Failed to remove cart item", error: error.message });
  }
};

module.exports = { addToCart, getCart, removeCartItem };
