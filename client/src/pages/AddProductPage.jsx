import { useState } from "react";
import { addProduct } from "../services/api";

function AddProductPage() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
  });
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await addProduct({
        name: form.name,
        price: Number(form.price),
        description: form.description,
        image: form.image,
      });
      setSuccessMessage("Product added successfully");
      setErrorMessage("");
      setForm({
        name: "",
        price: "",
        description: "",
        image:
          "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
      });
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Failed to add product");
      setSuccessMessage("");
    }
  };

  return (
    <section className="py-8">
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <h2 className="mb-4 text-2xl font-bold text-slate-900">Add New Product</h2>
        {successMessage && <div className="mb-4 rounded-md bg-emerald-100 px-4 py-3 text-emerald-800">{successMessage}</div>}
        {errorMessage && <div className="mb-4 rounded-md bg-red-100 px-4 py-3 text-red-700">{errorMessage}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
              name="name"
              placeholder="Product name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Price</label>
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
              name="price"
              type="number"
              min="0"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Description</label>
            <textarea
              className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
              name="description"
              placeholder="Description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Image URL</label>
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none ring-emerald-500 focus:ring-2"
              name="image"
              placeholder="Image URL"
              value={form.image}
              onChange={handleChange}
              required
            />
          </div>
          <button
            className="w-full rounded-md bg-emerald-600 px-4 py-2 font-semibold text-white transition hover:bg-emerald-500"
            type="submit"
          >
            Save Product
          </button>
        </form>
      </div>
    </section>
  );
}

export default AddProductPage;
