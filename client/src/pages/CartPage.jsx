import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { getCart, removeCartItem } from "../services/api";

const buildMatchedSvgDataUri = (name) => {
  const safeName = String(name || "Cart Item").slice(0, 32);
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f172a"/>
      <stop offset="1" stop-color="#0f766e"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="900" fill="url(#g)"/>
  <text x="80" y="220" fill="jrgba(255, 255, 255, 0.85)" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="26" letter-spacing="6">
    HANDLOOM STORE
  </text>
  <text x="80" y="420" fill="#ffffff" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="72" font-weight="700">
    ${safeName.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}
  </text>
  <text x="80" y="490" fill="rgba(255,255,255,0.85)" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="26">
    Added to your cart
  </text>
</svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

function CartPage({ isAuthenticated, refreshCartCount }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const loadCart = async () => {
    try {
      const { data } = await getCart();
      setCart(data);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Failed to fetch cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, [isAuthenticated]);

  const total = cart?.reduce(
    (sum, item) => sum + Number(item.quantity || 0) * Number(item.price || 0),
    0
  );

  const handleRemoveItem = async (productId) => {
    try {
      await removeCartItem({ productId });
      setSuccessMessage("Item removed from cart");
      setErrorMessage("");
      loadCart();
      refreshCartCount();
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Failed to remove item");
    }
  };

  if (loading) return <LoadingSpinner />;
  return (
    <section className="space-y-4 py-8">
      <h2 className="text-2xl font-bold text-slate-900">Your Cart</h2>
      {successMessage && <div className="rounded-md bg-emerald-100 px-4 py-3 text-emerald-800">{successMessage}</div>}
      {errorMessage && <div className="rounded-md bg-red-100 px-4 py-3 text-red-700">{errorMessage}</div>}
      <div className="space-y-3">
        {cart.length ? (
          cart.map((item) => (
            <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" key={item.productId}>
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                <img
                  src={item.image || buildMatchedSvgDataUri(item.name)}
                  alt={item.name}
                  className="h-20 w-28 rounded-md object-cover ring-1 ring-slate-200"
                  onError={(e) => {
                    e.currentTarget.src = buildMatchedSvgDataUri(item.name);
                  }}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  decoding="async"
                />
                <div>
                  <h5 className="mb-1 text-lg font-semibold text-slate-900">{item.name}</h5>
                  <p className="text-sm text-slate-500">Quantity: {item.quantity}</p>
                  <p className="font-semibold text-slate-800">Rs. {item.price}</p>
                </div>
                <button
                  className="rounded-md border border-red-300 px-4 py-2 text-red-600 hover:bg-red-50"
                  onClick={() => handleRemoveItem(item.productId)}
                >
                  Remove Item
                </button>
              </div>
            </article>
          ))
        ) : (
          <p className="text-slate-600">No items in cart yet.</p>
        )}
      </div>
      <h4 className="text-xl font-bold text-emerald-700">Total: Rs. {total || 0}</h4>
      {isAuthenticated ? (
        <Link
          to="/checkout"
          className={`inline-block rounded-md px-5 py-2 font-semibold text-white transition ${
            cart.length
              ? "bg-emerald-600 hover:bg-emerald-500"
              : "cursor-not-allowed bg-slate-300 pointer-events-none"
          }`}
        >
          Proceed to checkout
        </Link>
      ) : (
        <p className="text-slate-600">
          <Link to="/login" className="font-semibold text-emerald-700 underline">
            Log in
          </Link>{" "}
          to proceed to checkout.
        </p>
      )}
    </section>
  );
}

export default CartPage;
