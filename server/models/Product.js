const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, required: true, trim: true },
    image: {
      type: String,
      trim: true,
      default:
        "https://images.unsplash.com/photo-1610030469668-8e9f9c1f5f26?auto=format&fit=crop&w=800&q=80",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
