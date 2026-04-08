const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, required: true, trim: true },
    image: { type: String, default: "" }   // 👈 ADD THIS LINE
  },
  { timestamps: true }
);