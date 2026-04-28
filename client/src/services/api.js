import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const addProduct = (payload) => API.post("/add-product", payload);
export const getProducts = () => API.get("/products");

export const registerUser = (payload) => API.post("/api/auth/register", payload);
export const loginUser = (payload) => API.post("/api/auth/login", payload);
export const getCurrentUser = () => API.get("/api/auth/me");

export const addToCart = (payload) => API.post("/api/cart/add", payload);
export const removeCartItem = (payload) => API.post("/api/cart/remove", payload);
export const getCart = () => API.get("/api/cart");

export const placeOrder = (shippingPayload) => API.post("/api/orders/place", shippingPayload);
export const getOrders = () => API.get("/api/orders");
export const cancelOrder = (orderId) => API.patch(`/api/orders/${orderId}/cancel`);
