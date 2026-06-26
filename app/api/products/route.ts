import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import { Product } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ products: store.products });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { title, description, price, category, image } = body;

  if (!title || !price || !category) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const newProduct: Product = {
    id: Date.now(),
    title,
    description: description || "",
    price: parseFloat(price),
    category,
    image: image || "https://fakestoreapi.com/img/81fAn2xrMeL._AC_UY879_.jpg",
    isCustom: true
  };

  store.addProduct(newProduct);
  return NextResponse.json({ product: newProduct }, { status: 201 });
}
