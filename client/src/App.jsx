import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AddProductPage from "./pages/AddProductPage";
import CartPage from "./pages/CartPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import OrdersPage from "./pages/OrdersPage";
import RegisterPage from "./pages/RegisterPage";
import CheckoutPage from "./pages/CheckoutPage";
import { getCart, getCurrentUser } from "./services/api";

function App() {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const isAuthenticated = Boolean(user);

  useEffect(() => {
    const loadCurrentUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;
      try {
        const { data } = await getCurrentUser();
        setUser(data);
      } catch (_error) {
        localStorage.removeItem("token");
        setUser(null);
      }
    };
    loadCurrentUser();
  }, []);

  const refreshCartCount = async () => {
    try {
      const { data } = await getCart();
      const count = (data || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0);
      setCartCount(count);
    } catch (_error) {
      setCartCount(0);
    }
  };

  useEffect(() => {
    refreshCartCount();
  }, [isAuthenticated]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setCartCount(0);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} cartCount={cartCount} />
        <main className="mx-auto max-w-6xl px-4">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  refreshCartCount={refreshCartCount}
                />
              }
            />
            <Route path="/add-product" element={<AddProductPage />} />
            <Route
              path="/cart"
              element={
                <CartPage
                  isAuthenticated={isAuthenticated}
                  refreshCartCount={refreshCartCount}
                />
              }
            />
            <Route
              path="/checkout"
              element={
                <CheckoutPage isAuthenticated={isAuthenticated} refreshCartCount={refreshCartCount} />
              }
            />
            <Route path="/orders" element={<OrdersPage isAuthenticated={isAuthenticated} />} />
            <Route path="/login" element={<LoginPage onAuthSuccess={setUser} />} />
            <Route path="/register" element={<RegisterPage onAuthSuccess={setUser} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
