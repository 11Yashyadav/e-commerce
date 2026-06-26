import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Product, Discount } from "@/lib/types";
import { store } from "@/lib/store";
import ProductDetailClient from "./ProductDetailClient";

interface Props { params: { id: string } }

export async function generateStaticParams() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products: Product[] = await res.json();
  return products.map(p => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params.id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.title,
    description: product.description.slice(0, 160),
    openGraph: { images: [{ url: product.image }] }
  };
}

async function getProduct(id: string): Promise<Product | null> {
  // Check custom products first
  const custom = store.products.find(p => String(p.id) === id);
  if (custom) return custom;
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
}

async function getRelated(category: string, currentId: number): Promise<Product[]> {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`, { next: { revalidate: 3600 } });
    const products: Product[] = await res.json();
    return products.filter(p => p.id !== currentId).slice(0, 4);
  } catch { return []; }
}

export default async function ProductDetailPage({ params }: Props) {
  const product = await getProduct(params.id);
  if (!product) notFound();

  const related = await getRelated(product.category, product.id);
  const discounts: Discount[] = store.discounts;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ProductDetailClient product={product} related={related} discounts={discounts} />
    </div>
  );
}
