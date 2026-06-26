import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import HomeClient from "./HomeClient";
import "./globals.css";
export const metadata: Metadata = {
  title: "ShopVerse – Quality Products Online",
  description: "Discover thousands of products across electronics, clothing, jewelry and more."
};

async function getFeaturedProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products?limit=8", { next: { revalidate: 3600 } });
    return await res.json();
  } catch { return []; }
}

export default async function HomePage() {
  const featured = await getFeaturedProducts();
  const categories = ["electronics", "jewelery", "men's clothing", "women's clothing"];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-amber-400 blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-purple-400 blur-3xl animate-bounce" style={{ animationDuration: "5s" }}/>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/30 rounded-full px-4 py-2 text-sm text-amber-300 mb-6">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              New arrivals every week
            </div>
            <h1 className="font-display text-5xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in-up">
              Shop the<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300">
                world&apos;s best
              </span><br />
              products
            </h1>
            <p className="text-lg text-purple-200 mb-8 max-w-xl animate-fade-in-up delay-200">
              Discover thousands of curated products across electronics, fashion, jewelry and more — all at unbeatable prices.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-500">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-4 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/25"
              >
                Start Shopping
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <HomeClient />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(cat => (
            <Link
              key={cat}
              href={`/products?category=${encodeURIComponent(cat)}`}
              className="group relative bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all hover:border-purple-200 text-center"
            >
              <div className="text-3xl mb-3">
                {cat === "electronics" ? "📱" : cat === "jewelery" ? "💍" : cat.includes("men") && !cat.includes("women") ? "👔" : "👗"}
              </div>
              <p className="font-semibold text-gray-800 capitalize group-hover:text-purple-600 transition-colors text-sm">{cat}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-bold text-gray-900">Featured Products</h2>
          <Link href="/products" className="text-purple-600 font-medium hover:text-purple-800 transition-colors text-sm">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {featured.map((p: any) => (
            <Link key={p.id} href={`/products/${p.id}`} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all overflow-hidden">
              <div className="relative aspect-square bg-gray-50">
                <Image src={p.image} alt={p.title} fill className="object-contain p-6 group-hover:scale-105 transition-transform duration-300" sizes="25vw" />
              </div>
              <div className="p-4">
                <p className="text-xs text-purple-600 capitalize mb-1">{p.category}</p>
                <p className="text-sm font-semibold text-gray-900 line-clamp-2 mb-2">{p.title}</p>
                <p className="font-bold text-gray-900">${p.price.toFixed(2)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: "🚚", title: "Free Shipping", desc: "On orders over $50" },
              { icon: "🔒", title: "Secure Payment", desc: "100% protected" },
              { icon: "↩️", title: "Easy Returns", desc: "30-day return policy" },
              { icon: "💬", title: "24/7 Support", desc: "Always here to help" }
            ].map(b => (
              <div key={b.title} className="flex flex-col items-center gap-2">
                <span className="text-3xl">{b.icon}</span>
                <p className="font-semibold text-gray-900 text-sm">{b.title}</p>
                <p className="text-xs text-gray-500">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
