"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then(r => r.json())
      .then(data => { setProducts(data.products || []); setLoading(false); });
  }, []);
async function handleDelete(id: number) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      throw new Error("Failed to delete product");
    }

    setProducts((prev) => prev.filter((p) => p.id !== id));
  } catch (error) {
    console.error(error);
    alert("Failed to delete product");
  }
}
  return (
    <div>
      
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900 mb-1">Custom Products</h1>
          <p className="text-gray-500">{products.length} products added by admin</p>
        </div>
        <Link href="/admin/add-product" className="bg-purple-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-purple-700 transition-colors text-sm">
          ➕ Add Product
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 h-48 animate-pulse" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <div className="text-5xl mb-4">📦</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No custom products yet</h3>
          <p className="text-gray-500 mb-6">Add your first product to see it here.</p>
          <Link href="/admin/add-product" className="bg-purple-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-purple-700 transition-colors">
            Add First Product
          </Link>
        </div>
      ) : (
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {products.map((p) => (
     <div
      key={p.id}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-4"
     >
      <div className="relative w-20 h-20 bg-gray-50 rounded-xl flex-shrink-0">
        <Image
          src={p.image}
          alt={p.title}
          fill
          className="object-contain p-2"
          sizes="80px"
        />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs text-purple-600 capitalize font-medium">
          {p.category}
        </p>

        <p className="font-semibold text-gray-900 text-sm line-clamp-2 mb-2">
          {p.title}
        </p>

        <p className="font-bold text-gray-900 mb-3">
          ${p.price.toFixed(2)}
        </p>

        <button
          onClick={() => handleDelete(p.id)}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-xs font-medium transition-colors"
        >
          Delete Product
        </button>
      </div>
    </div>
  ))}
</div>
      )}
    </div>
  );
}
