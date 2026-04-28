import { useEffect, useState } from "react";
import axios from "axios";
import HeroSection from "../components/HeroSection";
import LoadingSpinner from "../components/LoadingSpinner";
import { getProducts } from "../services/api";
import cottonSareeImg from "../assets/cottonsaree.jpg";
import linenImg from "../assets/linen.jpg";
import banarasiImg from "../assets/banaras.jpg";
import silkImg from "../assets/silk.jpg";
import kurtaImg from "../assets/kurtaa.jpeg";
function HomePage({ refreshCartCount }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const { data } = await getProducts();
        setProducts(data);
      } catch (error) {
        setErrorMessage(error.response?.data?.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleAddToCart = async (productId) => {
    try {
      const selected = products.find((p) => p._id === productId);
      if (!selected) return;

      await axios.post("http://localhost:3000/api/cart/add", {
        productId: selected._id,
        name: selected.name,
        price: selected.price,
        image: getImageByIndex(products.indexOf(selected)), // use fixed image
        quantity: 1,
      });

      setSuccessMessage("Product added to cart");
      setErrorMessage("");
      alert("Added to cart");
      refreshCartCount();
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Could not add product to cart");
      setSuccessMessage("");
    }
  };

  // 🔥 FIXED IMAGE LIST (no mismatch)
  const imageList = [
    "https://images.unsplash.com/photo-1583391733956-6c78276477e9?q=80&w=1000&auto=format&fit=crop", // saree
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop", // stole
    "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1000&auto=format&fit=crop", // saree
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop", // shirt
    "https://images.unsplash.com/photo-1593032465171-8e1f0d0b3c67?q=80&w=1000&auto=format&fit=crop", // kurta
    "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1000&auto=format&fit=crop", // saree
    "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1000&auto=format&fit=crop", // dupatta
    "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1000&auto=format&fit=crop"  // saree
  ];

  const getImageByIndex = (index) => {
    return imageList[index % imageList.length];
  };

  if (loading) return <LoadingSpinner />;

  return (
    <section className="space-y-10 py-6">
      <HeroSection />

      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
          Featured Handloom Products
        </h2>
      </div>

      {successMessage && (
        <div className="rounded-md bg-emerald-100 px-4 py-3 text-emerald-800">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="rounded-md bg-red-100 px-4 py-3 text-red-700">
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => (
          <article
            key={product._id}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="overflow-hidden">
            <img
  src={
    product.name.toLowerCase().includes("banarasi")
      ? banarasiImg
      : product.name.toLowerCase().includes("linen")
      ? linenImg
      : product.name.toLowerCase().includes("silk")
      ? silkImg
      : product.name.toLowerCase().includes("kurta")
      ? kurtaImg
      : product.name.toLowerCase().includes("saree")
      ? cottonSareeImg
      : getImageByIndex(index)
  }
  alt={product.name}
  className="h-60 w-full object-cover"
/>
            </div>

            <div className="space-y-3 p-4">
              <h3 className="text-lg font-semibold text-slate-900">
                {product.name}
              </h3>

              <p className="min-h-10 text-sm text-slate-600">
                {product.description}
              </p>

              <p className="text-xl font-bold text-emerald-600">
                Rs. {product.price}
              </p>

              <button
                onClick={() => handleAddToCart(product._id)}
                className="w-full rounded-md bg-slate-900 px-4 py-2 font-medium text-white transition hover:bg-slate-800"
              >
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HomePage;