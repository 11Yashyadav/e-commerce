import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import { Order } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ orders: store.orders });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { items, total, paymentMethod, cardDetails } = body;

  if (!items || !paymentMethod) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const order: Order = {
    id: `ORD-${Date.now()}`,
    items,
    total,
    paymentMethod,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    ...(cardDetails && { cardDetails })
  };

  store.addOrder(order);
  return NextResponse.json({ order }, { status: 201 });
}
