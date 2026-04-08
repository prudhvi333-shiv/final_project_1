import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

function RegisterPage({ onAuthSuccess }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "buyer" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const { data } = await registerUser(form);
      localStorage.setItem("token", data.token);
      onAuthSuccess(data.user);
      navigate("/");
    } catch (error) {
      const apiError =
        typeof error.response?.data === "string"
          ? "Backend route unavailable. Restart server and try again."
          : error.response?.data?.message;
      setMessage(apiError || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-8">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold text-slate-900">Register</h2>
        {message && <div className="mb-3 rounded-md bg-red-100 px-4 py-3 text-red-700">{message}</div>}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <select
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="buyer">Buyer</option>
            <option value="artisan">Artisan</option>
            <option value="admin">Admin</option>
          </select>
          <button
            className="w-full rounded-md bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-800 disabled:bg-slate-400"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default RegisterPage;
