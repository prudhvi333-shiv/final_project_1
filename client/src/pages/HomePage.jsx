import { useEffect, useState } from "react";
import axios from "axios";
import HeroSection from "../components/HeroSection";
import LoadingSpinner from "../components/LoadingSpinner";
import { getProducts } from "../services/api";

const buildMatchedSvgDataUri = (name) => {
  const safeName = String(name || "Handloom Product").slice(0, 32);
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f172a"/>
      <stop offset="1" stop-color="#065f46"/>
    </linearGradient>
    <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="18" flood-color="#000" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect width="1200" height="900" fill="url(#g)"/>
  <rect x="80" y="90" width="1040" height="720" rx="36" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.18)"/>
  <g filter="url(#s)">
    <rect x="140" y="190" width="920" height="520" rx="28" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.22)"/>
  </g>
  <text x="160" y="260" fill="rgba(255,255,255,0.82)" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="26" letter-spacing="6">
    HANDLOOM STORE
  </text>
  <text x="160" y="430" fill="#ffffff" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="72" font-weight="700">
    ${safeName.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}
  </text>
  <text x="160" y="490" fill="rgba(255,255,255,0.85)" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="26">
    Authentic handloom fashion
  </text>
  <circle cx="960" cy="420" r="120" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.25)"/>
  <path d="M900 455c40-30 80-30 120 0" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="10" stroke-linecap="round"/>
  <path d="M930 392c18-16 42-16 60 0" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="10" stroke-linecap="round"/>
  <circle cx="930" cy="360" r="10" fill="rgba(255,255,255,0.7)"/>
  <circle cx="990" cy="360" r="10" fill="rgba(255,255,255,0.7)"/>
</svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const getImageSrc = (image, name) => {
  if (!image || typeof image !== "string") return buildMatchedSvgDataUri(name);
  if (/^https?:\/\//i.test(image)) return image;
  if (/^data:image\//i.test(image)) return image;
  return buildMatchedSvgDataUri(name);
};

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
        image: getImageSrc(selected.image, selected.name),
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

  if (loading) return <LoadingSpinner />;

  return (
    <section className="space-y-10 py-6">
      <HeroSection />
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Featured Handloom Products</h2>
      </div>
      {successMessage && <div className="rounded-md bg-emerald-100 px-4 py-3 text-emerald-800">{successMessage}</div>}
      {errorMessage && <div className="rounded-md bg-red-100 px-4 py-3 text-red-700">{errorMessage}</div>}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <article
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            key={product._id}
          >
            <div className="overflow-hidden">
              <img
                src={getImageSrc(product.image, product.name)}
                className="h-60 w-full object-cover transition duration-300 group-hover:scale-105"
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = buildMatchedSvgDataUri(product.name);
                }}
                loading="lazy"
                referrerPolicy="no-referrer"
                decoding="async"
              />
            </div>
            <div className="space-y-3 p-4">
              <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
              <p className="min-h-10 text-sm text-slate-600">{product.description}</p>
              <p className="text-xl font-bold text-emerald-600">Rs. {product.price}</p>
              <button
                className="w-full rounded-md bg-slate-900 px-4 py-2 font-medium text-white transition hover:bg-slate-800"
                onClick={() => handleAddToCart(product._id)}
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
