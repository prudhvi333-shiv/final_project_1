const mongoose = require("mongoose");
const Product = require("../models/Product");

const MONGO_URI = "mongodb://127.0.0.1:27017/handloom_db";

// Real product images (relevant + stable direct URLs).
// If you add more products, add them here to keep perfect matches.
const exactNameImages = {
  "Artisan Stole":
    "https://images.pexels.com/photos/5705489/pexels-photo-5705489.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Linen Handloom Saree":
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80",
  "Khadi Shirt":
    "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=80",
  "Handloom Kurta Set":
    "https://images.pexels.com/photos/2531734/pexels-photo-2531734.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Banarasi Silk Saree":
    "https://images.pexels.com/photos/7005934/pexels-photo-7005934.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Cotton Dupatta":
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
  "Silk Saree":
    "https://images.pexels.com/photos/2731034/pexels-photo-2731034.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

const curatedImages = {
  saree:
    "https://images.unsplash.com/photo-1610030429352-43c1be8fbe0a?auto=format&fit=crop&w=1200&q=80",
  silk:
    "https://images.unsplash.com/photo-1583391733956-6c77a1f2d6f6?auto=format&fit=crop&w=1200&q=80",
  cotton:
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
  dupatta:
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
  kurta:
    "https://images.unsplash.com/photo-1593032465171-8bd8f1f083cf?auto=format&fit=crop&w=1200&q=80",
  khadi:
    "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=80",
  stole:
    "https://images.pexels.com/photos/5705489/pexels-photo-5705489.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

const defaultImage =
  "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80";

const buildImageFromName = (name) => {
  if (exactNameImages[name]) return exactNameImages[name];
  const normalized = String(name || "").toLowerCase();
  const keyword = Object.keys(curatedImages).find((key) => normalized.includes(key));
  return keyword ? curatedImages[keyword] : defaultImage;
};

async function syncProductImagesByName() {
  await mongoose.connect(MONGO_URI);

  const products = await Product.find();
  for (const product of products) {
    product.image = buildImageFromName(product.name);
    await product.save();
  }

  console.log(`Updated ${products.length} product images to match product names.`);
  await mongoose.disconnect();
}

syncProductImagesByName().catch(async (error) => {
  console.error("Image sync failed:", error.message);
  await mongoose.disconnect();
  process.exit(1);
});
