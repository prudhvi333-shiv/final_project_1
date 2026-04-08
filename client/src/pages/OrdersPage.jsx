import { useEffect, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import { getOrders } from "../services/api";

function OrdersPage({ isAuthenticated }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      if (!isAuthenticated) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await getOrders();
        setOrders(data);
      } catch (error) {
        setMessage(error.response?.data?.message || "Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, [isAuthenticated]);

  if (loading) return <LoadingSpinner />;
  if (!isAuthenticated) {
    return <p className="py-10 text-center text-slate-600">Please login to view orders.</p>;
  }

  return (
    <section className="space-y-4 py-8">
      <h2 className="text-2xl font-bold text-slate-900">Your Orders</h2>
      {message && <div className="rounded-md bg-red-100 px-4 py-3 text-red-700">{message}</div>}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {orders.length ? (
          orders.map((order) => (
            <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" key={order._id}>
              <h6 className="mb-2 text-xs text-slate-500">Order ID: {order._id}</h6>
              <p className="mb-2 text-sm">
                Status: <span className="rounded-full bg-slate-900 px-3 py-1 text-xs text-white">{order.status}</span>
              </p>
              <p className="mb-1 font-semibold text-emerald-700">Total: Rs. {order.totalAmount}</p>
              <p className="text-sm text-slate-600">Items: {order.items.length}</p>
            </article>
          ))
        ) : (
          <p className="text-slate-600">No orders yet.</p>
        )}
      </div>
    </section>
  );
}

export default OrdersPage;
