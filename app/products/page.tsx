import type { Metadata } from "next";
import { Product, Discount } from "@/lib/types";
import { store } from "@/lib/store";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "All Products",
  description: "Browse our full catalog of electronics, clothing, jewelry and more."
};

export const dynamic = "force-dynamic"; // SSR

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products", { cache: "no-store" });
  const apiProducts: Product[] = await res.json();
  const custom = store.products;
  return [...apiProducts, ...custom];
}

export default async function ProductsPage({
  searchParams
}: {
  searchParams: { category?: string; search?: string };
}) {
  const products = await getProducts();
  const discounts: Discount[] = store.discounts;
  const categories = Array.from(new Set(products.map(p => p.category)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-gray-900 mb-2">All Products</h1>
        <p className="text-gray-500">{products.length} products available</p>
      </div>
      <ProductsClient
        products={products}
        categories={categories}
        discounts={discounts}
        initialCategory={searchParams.category}
        initialSearch={searchParams.search}
      />
    </div>
  );
}
