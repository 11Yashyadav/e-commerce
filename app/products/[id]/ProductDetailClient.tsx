"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Product, Discount } from "@/lib/types";
import { useCart } from "@/context/AppContext";
import ProductCard from "@/components/ProductCard";

interface Props { product: Product; related: Product[]; discounts: Discount[] }

function getBestDiscount(product: Product, discounts: Discount[]): Discount | null {
  let best: Discount | null = null;
  for (const d of discounts) {
    if (d.type === "all" || (d.type === "category" && d.target === product.category) || (d.type === "product" && d.target === String(product.id))) {
      if (!best || d.percentage > best.percentage) best = d;
    }
  }
  return best;
}

export default function ProductDetailClient({ product, related, discounts }: Props) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const bestDiscount = getBestDiscount(product, discounts);
  const discountedPrice = bestDiscount ? product.price * (1 - bestDiscount.percentage / 100) : product.price;
  const savings = product.price - discountedPrice;

  function handleAdd() {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-purple-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-purple-600 transition-colors">Products</Link>
        <span>/</span>
        <span className="capitalize">{product.category}</span>
        <span>/</span>
        <span className="text-gray-900 font-medium truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Product */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image */}
        <div className="relative aspect-square bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <Image src={product.image} alt={product.title} fill className="object-contain p-12" sizes="(max-width: 1024px) 100vw, 50vw" priority />
          {bestDiscount && (
            <div className="absolute top-4 left-4 bg-red-500 text-white font-bold px-4 py-2 rounded-full text-sm">
              -{bestDiscount.percentage}% OFF
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-purple-600 font-semibold capitalize text-sm mb-2">{product.category}</p>
          <h1 className="font-display text-3xl font-bold text-gray-900 mb-4 leading-tight">{product.title}</h1>

          {product.rating && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < Math.round(product.rating!.rate) ? "text-amber-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray-600">{product.rating.rate} ({product.rating.count} reviews)</span>
            </div>
          )}

          {/* Price */}
          <div className="mb-6">
            {bestDiscount ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-4xl font-bold text-green-700">${discountedPrice.toFixed(2)}</span>
                  <span className="text-xl text-gray-400 line-through">${product.price.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full">{bestDiscount.percentage}% OFF</span>
                  <span className="text-green-700 text-sm font-medium">You save ${savings.toFixed(2)}</span>
                </div>
                <p className="text-xs text-green-600 mt-1">{bestDiscount.label}</p>
              </div>
            ) : (
              <span className="text-4xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

          {/* Qty + Add */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-3 text-gray-600 hover:bg-gray-50 transition-colors font-bold">−</button>
              <span className="px-4 py-3 font-semibold w-12 text-center">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-4 py-3 text-gray-600 hover:bg-gray-50 transition-colors font-bold">+</button>
            </div>
            <button
              onClick={handleAdd}
              className={`flex-1 py-3 rounded-xl font-bold text-lg transition-all duration-200 ${
                added ? "bg-green-500 text-white scale-95" : "bg-purple-600 text-white hover:bg-purple-700 active:scale-95"
              }`}
            >
              {added ? "✓ Added to Cart!" : "Add to Cart"}
            </button>
          </div>

          <Link href="/cart" className="w-full py-3 rounded-xl font-bold text-center border-2 border-purple-600 text-purple-600 hover:bg-purple-50 transition-colors block">
            View Cart & Checkout
          </Link>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div>
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.map(p => <ProductCard key={p.id} product={p} discounts={discounts} />)}
          </div>
        </div>
      )}
    </div>
  );
}
