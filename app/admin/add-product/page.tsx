"use client";
import { useState, useEffect } from "react";

const CATEGORIES = ["electronics", "jewelery", "men's clothing", "women's clothing", "other"];

export default function AddProductPage() {
  const [form, setForm] = useState({ title: "", description: "", price: "", category: "electronics", image: "" });
  const [imageInput, setImageInput] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function update(k: string, v: string) { setForm(f => ({ ...f, [k]: v })); }

  // Debounce image URL — only update preview 800ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setPreviewUrl(imageInput);
      setForm(f => ({ ...f, image: imageInput }));
    }, 800);
    return () => clearTimeout(timer);
  }, [imageInput]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccess(true);
      setForm({ title: "", description: "", price: "", category: "electronics", image: "" });
      setImageInput("");
      setPreviewUrl("");
      setTimeout(() => setSuccess(false), 4000);
    } catch (e: any) {
      setError(e.message);
    }
    setLoading(false);
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Add New Product</h1>
      <p className="text-gray-500 mb-8">Fill in the details to add a new product to the store.</p>

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl mb-6 flex items-center gap-3">
          <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="font-medium">Product added successfully! It will now appear in the store.</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6">{error}</div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Title *</label>
            <input type="text" value={form.title} onChange={e => update("title", e.target.value)} required
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="e.g. Wireless Bluetooth Headphones" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea value={form.description} onChange={e => update("description", e.target.value)} rows={4}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              placeholder="Describe the product features..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (USD) *</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                <input type="number" step="0.01" min="0" value={form.price} onChange={e => update("price", e.target.value)} required
                  className="w-full border border-gray-200 rounded-xl pl-7 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="29.99" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <select value={form.category} onChange={e => update("category", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white capitalize">
                {CATEGORIES.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input
              type="text"
              value={imageInput}
              onChange={e => setImageInput(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="https://example.com/product-image.jpg"
            />
            {previewUrl && (
              <div className="mt-2 w-24 h-24 bg-gray-50 rounded-xl overflow-hidden border flex items-center justify-center">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-contain p-2"
                  onError={e => {
                    e.currentTarget.style.display = "none";
                  }}
                  onLoad={e => {
                    e.currentTarget.style.display = "block";
                  }}
                />
              </div>
            )}
            {imageInput && !previewUrl && (
              <p className="text-xs text-gray-400 mt-1">Loading preview...</p>
            )}
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded-xl font-bold hover:bg-purple-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed">
            {loading ? "Adding Product..." : "Add Product to Store"}
          </button>
        </form>
      </div>
    </div>
  );
}