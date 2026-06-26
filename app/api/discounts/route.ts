import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import { Discount } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ discounts: store.discounts });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { type, target, percentage, label } = body;

  if (!type || !percentage || !label) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const discount: Discount = {
    id: `disc-${Date.now()}`,
    type,
    target: target || "all",
    percentage: Number(percentage),
    label,
    createdAt: new Date().toISOString()
  };

  store.addDiscount(discount);
  return NextResponse.json({ discount }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  store.removeDiscount(id);
  return NextResponse.json({ ok: true });
}
