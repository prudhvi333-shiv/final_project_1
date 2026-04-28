import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { getCart, placeOrder } from "../services/api";

const emptyForm = {
  fullName: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  pincode: "",
};

function CheckoutPage({ isAuthenticated, refreshCartCount }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getCart();
        setCart(Array.isArray(data) ? data : []);
      } catch {
        setCart([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 0) * Number(item.price || 0),
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSubmitting(true);
    try {
      await placeOrder(form);
      await refreshCartCount();
      navigate("/orders", { replace: true });
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Could not place order");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="py-10 text-center">
        <p className="mb-4 text-slate-600">Please log in to complete checkout.</p>
        <Link to="/login" className="font-semibold text-emerald-700 underline">
          Go to Login
        </Link>
      </section>
    );
  }

  if (loading) return <LoadingSpinner />;

  if (!cart.length) {
    return (
      <section className="py-10 text-center">
        <p className="mb-4 text-slate-600">Your cart is empty.</p>
        <Link to="/cart" className="font-semibold text-emerald-700 underline">
          Back to Cart
        </Link>
      </section>
    );
  }

  return (
    <section className="py-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-900">Checkout</h1>
      <p className="mb-6 text-slate-600">Enter your delivery details to place the order.</p>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-900">Order summary</h2>
          <ul className="space-y-3 text-sm">
            {cart.map((item) => (
              <li key={item.productId} className="flex justify-between border-b border-slate-100 pb-2">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span className="font-medium">Rs. {item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-lg font-bold text-emerald-700">Total: Rs. {total}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-2 font-semibold text-slate-900">Delivery address</h2>
          {errorMessage && (
            <div className="rounded-md bg-red-100 px-4 py-3 text-sm text-red-700">{errorMessage}</div>
          )}

          <input
            name="fullName"
            placeholder="Full name"
            value={form.fullName}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
          />
          <input
            name="phone"
            placeholder="Phone number"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
          />
          <input
            name="addressLine1"
            placeholder="Address line 1 (house / street)"
            value={form.addressLine1}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
          />
          <input
            name="addressLine2"
            placeholder="Address line 2 (optional)"
            value={form.addressLine2}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
            />
            <input
              name="state"
              placeholder="State"
              value={form.state}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
            />
          </div>
          <input
            name="pincode"
            placeholder="PIN code"
            value={form.pincode}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
          />

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-emerald-600 px-6 py-2.5 font-semibold text-white hover:bg-emerald-500 disabled:opacity-60"
            >
              {submitting ? "Placing order…" : "Confirm & place order"}
            </button>
            <Link
              to="/cart"
              className="rounded-lg border border-slate-300 px-6 py-2.5 font-medium text-slate-700 hover:bg-slate-50"
            >
              Back to cart
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}

export default CheckoutPage;
