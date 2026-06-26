"use client";
import Image from "next/image";
import Link from "next/link";
import { Product, Discount } from "@/lib/types";
import { useCart } from "@/context/AppContext";
import { useState } from "react";

interface Props {
  product: Product;
  discounts?: Discount[];
}

function getBestDiscount(product: Product, discounts: Discount[]): number {
  let best = 0;
  for (const d of discounts) {
    if (d.type === "all") best = Math.max(best, d.percentage);
    if (d.type === "category" && d.target === product.category) best = Math.max(best, d.percentage);
    if (d.type === "product" && d.target === String(product.id)) best = Math.max(best, d.percentage);
  }
  return best;
}

export default function ProductCard({ product, discounts = [] }: Props) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const discount = getBestDiscount(product, discounts);
  const discountedPrice = product.price * (1 - discount / 100);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
      <Link href={`/products/${product.id}`} className="relative block aspect-square bg-gray-50 overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain p-6 group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}
        {product.isCustom && (
          <span className="absolute top-3 right-3 bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded-full">
            New
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link href={`/products/${product.id}`}>
          <p className="text-xs text-purple-600 font-medium capitalize mb-1">{product.category}</p>
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-2 hover:text-purple-600 transition-colors leading-tight">
            {product.title}
          </h3>
        </Link>

        <div className="mt-auto flex items-end justify-between gap-2">
          <div>
            {discount > 0 ? (
              <div>
                <p className="text-xs text-gray-400 line-through">${product.price.toFixed(2)}</p>
                <p className="text-lg font-bold text-green-600">${discountedPrice.toFixed(2)}</p>
              </div>
            ) : (
              <p className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</p>
            )}
          </div>
          <button
            onClick={handleAdd}
            className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
              added
                ? "bg-green-500 text-white scale-95"
                : "bg-purple-600 text-white hover:bg-purple-700 active:scale-95"
            }`}
          >
            {added ? "✓ Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
