"use client";
import { useEffect, useState } from "react";
import { Discount } from "@/lib/types";

const CATEGORIES = ["electronics", "jewelery", "men's clothing", "women's clothing"];

export default function AdminDiscountsPage() {
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [form, setForm] = useState({ type: "all", target: "", percentage: "", label: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function loadDiscounts() {
    const res = await fetch("/api/discounts");
    const data = await res.json();
    setDiscounts(data.discounts || []);
  }

  useEffect(() => { loadDiscounts(); }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/discounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: form.type,
          target: form.type === "all" ? "all" : form.target,
          percentage: Number(form.percentage),
          label: form.label
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccess(true);
      setForm({ type: "all", target: "", percentage: "", label: "" });
      await loadDiscounts();
      setTimeout(() => setSuccess(false), 3000);
    } catch (e: any) { setError(e.message); }
    setLoading(false);
  }

  async function handleDelete(id: string) {
    await fetch("/api/discounts", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    await loadDiscounts();
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Discount Management</h1>
      <p className="text-gray-500 mb-8">Create discounts for all products, specific categories, or individual products.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Create Discount */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Create New Discount</h2>

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-xl mb-4 text-sm font-medium">
              ✅ Discount created successfully!
            </div>
          )}
          {error && <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl mb-4 text-sm">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Discount Label *</label>
              <input
                type="text"
                value={form.label}
                onChange={e => setForm(f => ({ ...f, label: e.target.value }))}
                required
                placeholder="e.g. Summer Sale, Flash Deal"
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Apply To *</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { val: "all", label: "All Products", icon: "🌐" },
                  { val: "category", label: "Category", icon: "📂" },
                  { val: "product", label: "Product ID", icon: "📦" }
                ].map(opt => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, type: opt.val, target: "" }))}
                    className={`p-3 rounded-xl border-2 text-xs font-medium transition-all ${form.type === opt.val ? "border-purple-600 bg-purple-50 text-purple-700" : "border-gray-200 text-gray-600 hover:border-purple-300"}`}
                  >
                    <div className="text-lg mb-1">{opt.icon}</div>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {form.type === "category" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Category *</label>
                <select
                  value={form.target}
                  onChange={e => setForm(f => ({ ...f, target: e.target.value }))}
                  required
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white capitalize"
                >
                  <option value="">Choose category...</option>
                  {CATEGORIES.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                </select>
              </div>
            )}

            {form.type === "product" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product ID *</label>
                <input
                  type="text"
                  value={form.target}
                  onChange={e => setForm(f => ({ ...f, target: e.target.value }))}
                  required
                  placeholder="e.g. 1, 2, 15"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <p className="text-xs text-gray-400 mt-1">Find product IDs at /products</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Discount Percentage *</label>
              <div className="relative">
                <input
                  type="number"
                  min="1"
                  max="90"
                  value={form.percentage}
                  onChange={e => setForm(f => ({ ...f, percentage: e.target.value }))}
                  required
                  placeholder="e.g. 20"
                  className="w-full border border-gray-200 rounded-xl px-3 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold">%</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition-all disabled:opacity-60"
            >
              {loading ? "Creating..." : "🏷️ Create Discount"}
            </button>
          </form>
        </div>

        {/* Active Discounts */}
        <div>
          <h2 className="font-semibold text-gray-900 mb-4">Active Discounts ({discounts.length})</h2>
          {discounts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center text-gray-400">
              <div className="text-4xl mb-3">🏷️</div>
              <p className="text-sm">No active discounts. Create one!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {discounts.map(d => (
                <div key={d.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-red-100 text-red-700 text-sm font-bold px-2 py-0.5 rounded-full">-{d.percentage}%</span>
                      <span className="font-semibold text-gray-900 text-sm">{d.label}</span>
                    </div>
                    <p className="text-xs text-gray-500 capitalize">
                      {d.type === "all" ? "🌐 All Products" : d.type === "category" ? `📂 Category: ${d.target}` : `📦 Product ID: ${d.target}`}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(d.id)}
                    className="text-red-400 hover:text-red-600 transition-colors p-1"
                    title="Delete discount"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
