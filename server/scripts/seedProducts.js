const mongoose = require("mongoose");
const Product = require("../models/Product");

const MONGO_URI = "mongodb://127.0.0.1:27017/handloom_db";
const FALLBACK_IMAGE = "https://placehold.co/800x600/png?text=Handloom+Product";

const sampleProducts = [
  {
    name: "Banarasi Silk Saree",
    price: 3299,
    description: "Premium woven silk saree with traditional zari pattern.",
    image:
      "https://images.pexels.com/photos/2731034/pexels-photo-2731034.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Cotton Dupatta",
    price: 899,
    description: "Soft handloom cotton dupatta for daily and festive wear.",
    image:
      "https://images.pexels.com/photos/7697333/pexels-photo-7697333.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Handloom Kurta Set",
    price: 1899,
    description: "Comfortable breathable kurta set made from handwoven fabric.",
    image:
      "https://images.pexels.com/photos/2531734/pexels-photo-2531734.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Khadi Shirt",
    price: 1299,
    description: "Classic khadi shirt with natural texture and modern fit.",
    image:
      "https://images.pexels.com/photos/6311387/pexels-photo-6311387.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Linen Handloom Saree",
    price: 2599,
    description: "Lightweight linen saree with handcrafted border details.",
    image:
      "https://images.pexels.com/photos/7005934/pexels-photo-7005934.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Artisan Stole",
    price: 699,
    description: "Elegant woven stole with subtle handcrafted motifs.",
    image:
      "https://images.pexels.com/photos/5705489/pexels-photo-5705489.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

async function seedProducts() {
  await mongoose.connect(MONGO_URI);

  for (const item of sampleProducts) {
    await Product.updateOne(
      { name: item.name },
      {
        $set: {
          ...item,
          image: /^https?:\/\//i.test(item.image) ? item.image : FALLBACK_IMAGE,
        },
      },
      { upsert: true }
    );
  }

  await Product.updateMany(
    {
      $or: [{ image: { $exists: false } }, { image: "" }, { image: null }],
    },
    { $set: { image: FALLBACK_IMAGE } }
  );

  console.log("Sample products seeded successfully.");
  await mongoose.disconnect();
}

seedProducts().catch(async (error) => {
  console.error("Seeding failed:", error.message);
  await mongoose.disconnect();
  process.exit(1);
});
