const Product = require("../models/Product");

const FALLBACK_IMAGE =
  "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=1200";

const normalizeImageUrl = (image) => {
  if (!image || typeof image !== "string") return FALLBACK_IMAGE;
  const trimmed = image.trim();
  if (!trimmed) return FALLBACK_IMAGE;
  const isHttp = /^https?:\/\//i.test(trimmed);
  return isHttp ? trimmed : FALLBACK_IMAGE;
};

const addProduct = async (req, res) => {
  try {
    const { name, price, description, image } = req.body;
    const product = new Product({
      name,
      price,
      description,
      image: normalizeImageUrl(image),
    });
    const savedProduct = await product.save();
    res.status(201).json({
      message: "Product added successfully",
      product: savedProduct,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to add product",
      error: error.message,
    });
  }
};

const getProducts = async (_req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};

module.exports = { addProduct, getProducts };
