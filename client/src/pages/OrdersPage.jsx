import { useEffect, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import { cancelOrder, getOrders } from "../services/api";

function OrdersPage({ isAuthenticated }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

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

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Cancel this order?")) return;
    setMessage("");
    setCancellingId(orderId);
    try {
      const { data } = await cancelOrder(orderId);
      setOrders((prev) => prev.map((o) => (o._id === orderId ? data : o)));
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not cancel order");
    } finally {
      setCancellingId(null);
    }
  };

  const statusBadgeClass = (status) => {
    if (status === "cancelled") return "bg-red-700";
    if (status === "delivered") return "bg-emerald-700";
    if (status === "shipped") return "bg-blue-700";
    return "bg-slate-900";
  };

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
                Status:{" "}
                <span
                  className={`rounded-full px-3 py-1 text-xs text-white ${statusBadgeClass(order.status)}`}
                >
                  {order.status}
                </span>
              </p>
              <p className="mb-1 font-semibold text-emerald-700">Total: Rs. {order.totalAmount}</p>
              <p className="text-sm text-slate-600">Items: {order.items.length}</p>
              {order.shipping && (
                <div className="mt-3 border-t border-slate-100 pt-3 text-sm text-slate-700">
                  <p className="font-medium text-slate-900">Ship to</p>
                  <p>{order.shipping.fullName}</p>
                  <p>{order.shipping.phone}</p>
                  <p>
                    {order.shipping.addressLine1}
                    {order.shipping.addressLine2 ? `, ${order.shipping.addressLine2}` : ""}
                  </p>
                  <p>
                    {order.shipping.city}, {order.shipping.state} — {order.shipping.pincode}
                  </p>
                </div>
              )}
              {order.status === "placed" && (
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => handleCancelOrder(order._id)}
                    disabled={cancellingId === order._id}
                    className="rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {cancellingId === order._id ? "Cancelling…" : "Cancel order"}
                  </button>
                </div>
              )}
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
