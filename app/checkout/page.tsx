"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart, useAuth } from "@/context/AppContext";
import { useRouter } from "next/navigation";

type PayMethod = "cod" | "card";
type Step = "details" | "payment" | "success";

export default function CheckoutPage() {
  const { items, subtotal, totalDiscount, finalTotal, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState<Step>("details");
  const [method, setMethod] = useState<PayMethod>("cod");
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [error, setError] = useState("");

  const [details, setDetails] = useState({
    name: user?.name || "", email: user?.email || "",
    address: "", city: "", pincode: "", phone: ""
  });
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", name: "" });

  if (items.length === 0 && step !== "success") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
        <Link href="/products" className="bg-purple-600 text-white px-8 py-3 rounded-xl font-bold inline-block hover:bg-purple-700 transition-colors">
          Shop Now
        </Link>
      </div>
    );
  }

  async function handlePlaceOrder() {
    if (method === "card") {
      if (!card.number || !card.expiry || !card.cvv || !card.name) {
        setError("Please fill in all card details.");
        return;
      }
      const num = card.number.replace(/\s/g, "");
      if (num.length < 16) { setError("Invalid card number."); return; }
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          total: finalTotal,
          paymentMethod: method,
          cardDetails: method === "card" ? { last4: card.number.slice(-4), brand: "Visa" } : undefined
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOrderId(data.order.id);
      clearCart();
      setStep("success");
    } catch (e: any) {
      setError(e.message || "Something went wrong. Try again.");
    }
    setLoading(false);
  }

  if (step === "success") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-lg p-10">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-display text-3xl font-bold text-gray-900 mb-3">Order Placed! 🎉</h1>
          <p className="text-gray-500 mb-2">Thank you for your order.</p>
          <p className="bg-gray-50 rounded-xl px-4 py-3 font-mono text-purple-700 font-bold text-lg mb-6">{orderId}</p>
          <div className="bg-blue-50 rounded-xl p-4 mb-6 text-left">
            <p className="text-blue-800 font-semibold mb-1">
              {method === "cod" ? "💵 Cash on Delivery" : "💳 Card Payment"}
            </p>
            <p className="text-blue-700 text-sm">
              {method === "cod"
                ? "Please keep exact change ready. Our delivery partner will collect payment."
                : `Payment confirmed on card ending in ****${card.number.slice(-4)}`}
            </p>
          </div>
          <Link href="/products" className="bg-purple-600 text-white px-8 py-3 rounded-xl font-bold inline-block hover:bg-purple-700 transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      {/* Progress */}
      <div className="flex items-center gap-4 mb-8">
        {["details", "payment"].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step === s || (step === "payment" && s === "details") ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-500"}`}>
              {i + 1}
            </div>
            <span className={`text-sm font-medium capitalize ${step === s ? "text-purple-600" : "text-gray-400"}`}>{s}</span>
            {i === 0 && <div className="w-8 h-0.5 bg-gray-200" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Details */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 text-lg mb-4">📦 Delivery Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: "name", label: "Full Name", type: "text", full: false },
                { key: "email", label: "Email", type: "email", full: false },
                { key: "phone", label: "Phone", type: "tel", full: false },
                { key: "pincode", label: "Pincode", type: "text", full: false },
                { key: "address", label: "Address", type: "text", full: true },
                { key: "city", label: "City", type: "text", full: false }
              ].map(({ key, label, type, full }) => (
                <div key={key} className={full ? "sm:col-span-2" : ""}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  <input
                    type={type}
                    value={(details as any)[key]}
                    onChange={e => setDetails({ ...details, [key]: e.target.value })}
                    required
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 text-lg mb-4">💳 Payment Method</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                onClick={() => setMethod("cod")}
                className={`p-4 rounded-xl border-2 transition-all text-left ${method === "cod" ? "border-purple-600 bg-purple-50" : "border-gray-200 hover:border-purple-300"}`}
              >
                <div className="text-2xl mb-2">💵</div>
                <p className="font-semibold text-sm text-gray-900">Cash on Delivery</p>
                <p className="text-xs text-gray-500 mt-1">Pay when your order arrives</p>
              </button>
              <button
                onClick={() => setMethod("card")}
                className={`p-4 rounded-xl border-2 transition-all text-left ${method === "card" ? "border-purple-600 bg-purple-50" : "border-gray-200 hover:border-purple-300"}`}
              >
                <div className="text-2xl mb-2">💳</div>
                <p className="font-semibold text-sm text-gray-900">Credit / Debit Card</p>
                <p className="text-xs text-gray-500 mt-1">Visa, Mastercard, Rupay</p>
              </button>
            </div>

            {/* Card form */}
            {method === "card" && (
              <div className="space-y-4 bg-gray-50 rounded-xl p-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                  <input
                    type="text"
                    value={card.number}
                    onChange={e => {
                      const v = e.target.value.replace(/\D/g, "").slice(0, 16);
                      const formatted = v.match(/.{1,4}/g)?.join(" ") || v;
                      setCard({ ...card, number: formatted });
                    }}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono tracking-widest"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name on Card</label>
                  <input
                    type="text"
                    value={card.name}
                    onChange={e => setCard({ ...card, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                    <input
                      type="text"
                      value={card.expiry}
                      onChange={e => {
                        let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                        if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
                        setCard({ ...card, expiry: v });
                      }}
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                    <input
                      type="password"
                      value={card.cvv}
                      onChange={e => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                      placeholder="•••"
                      maxLength={4}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Your payment info is encrypted and secure
                </div>
              </div>
            )}

            {method === "cod" && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <p className="text-amber-800 text-sm font-medium">📋 COD Instructions</p>
                <ul className="text-amber-700 text-xs mt-2 space-y-1 list-disc list-inside">
                  <li>Keep exact change ready: ${(finalTotal).toFixed(0)}</li>
                  <li>Payment collected by delivery partner</li>
                  <li>Delivery within 3-5 business days</li>
                </ul>
              </div>
            )}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-4 rounded-xl">{error}</div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <h2 className="font-display text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {items.map(({ product, quantity, discountApplied }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div className="relative w-12 h-12 bg-gray-50 rounded-lg flex-shrink-0">
                    <Image src={product.image} alt={product.title} fill className="object-contain p-1" sizes="48px" />
                    <span className="absolute -top-1.5 -right-1.5 bg-purple-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">{quantity}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-900 line-clamp-1">{product.title}</p>
                    {discountApplied ? (
                      <p className="text-xs text-green-600">${(product.price * (1 - discountApplied / 100)).toFixed(2)} (-{discountApplied}%)</p>
                    ) : (
                      <p className="text-xs text-gray-500">${product.price.toFixed(2)}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <div className="flex justify-between text-sm"><span className="text-gray-600">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              {totalDiscount > 0 && <div className="flex justify-between text-sm text-green-600"><span>Discount</span><span>-${totalDiscount.toFixed(2)}</span></div>}
              <div className="flex justify-between text-sm"><span className="text-gray-600">Shipping</span><span className="text-green-600">FREE</span></div>
              <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                <span>Total</span>
                <span className="text-purple-600">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              className="w-full mt-6 bg-purple-600 text-white py-4 rounded-xl font-bold hover:bg-purple-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing...
                </span>
              ) : (
                `Place Order — $${finalTotal.toFixed(2)}`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
