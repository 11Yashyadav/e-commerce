"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/AppContext";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalItems, subtotal, totalDiscount, finalTotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="text-8xl mb-6">🛒</div>
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-3">Your cart is empty</h1>
        <p className="text-gray-500 mb-8">Looks like you haven&apos;t added anything to your cart yet.</p>
        <Link href="/products" className="inline-block bg-purple-600 text-white font-bold px-8 py-4 rounded-2xl hover:bg-purple-700 transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">Shopping Cart ({totalItems} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity, discountApplied }) => {
            const itemDiscount = discountApplied || 0;
            const unitPrice = product.price * (1 - itemDiscount / 100);
            const lineTotal = unitPrice * quantity;
            return (
              <div key={product.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-4">
                <Link href={`/products/${product.id}`} className="relative w-24 h-24 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden">
                  <Image src={product.image} alt={product.title} fill className="object-contain p-2" sizes="96px" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${product.id}`}>
                    <p className="text-xs text-purple-600 capitalize font-medium">{product.category}</p>
                    <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 mb-2 hover:text-purple-600 transition-colors">{product.title}</h3>
                  </Link>
                  
                  {/* Price row */}
                  <div className="flex items-center gap-2 mb-3">
                    {itemDiscount > 0 ? (
                      <>
                        <span className="font-bold text-green-700">${unitPrice.toFixed(2)}</span>
                        <span className="text-xs text-gray-400 line-through">${product.price.toFixed(2)}</span>
                        <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full">-{itemDiscount}%</span>
                      </>
                    ) : (
                      <span className="font-bold text-gray-900">${product.price.toFixed(2)}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button onClick={() => updateQuantity(product.id, quantity - 1)} className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 font-bold text-sm">−</button>
                      <span className="px-3 py-1.5 text-sm font-semibold">{quantity}</span>
                      <button onClick={() => updateQuantity(product.id, quantity + 1)} className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 font-bold text-sm">+</button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-gray-900">${lineTotal.toFixed(2)}</span>
                      <button onClick={() => removeFromCart(product.id)} className="text-red-400 hover:text-red-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <h2 className="font-display text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal ({totalItems} items)</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              {totalDiscount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-600 flex items-center gap-1">
                    <span>🎉</span> Discount savings
                  </span>
                  <span className="font-bold text-green-600">-${totalDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                <span className="text-green-600 font-medium">FREE</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between">
                <span className="font-bold text-gray-900">Total</span>
                <span className="font-bold text-2xl text-purple-600">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {totalDiscount > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-4">
                <p className="text-green-700 text-sm font-semibold">💰 You save ${totalDiscount.toFixed(2)} with active discounts!</p>
              </div>
            )}

            <Link
              href="/checkout"
              className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition-colors block text-center hover:scale-105 active:scale-95 transition-all"
            >
              Proceed to Checkout →
            </Link>

            <Link href="/products" className="w-full mt-3 text-center text-sm text-gray-500 hover:text-purple-600 transition-colors block">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
