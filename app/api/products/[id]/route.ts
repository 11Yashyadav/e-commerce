import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const productId = Number(params.id);

  const index = store.products.findIndex(
    (product) => product.id === productId
  );

  if (index === -1) {
    return NextResponse.json(
      { error: "Product not found" },
      { status: 404 }
    );
  }

  store.products.splice(index, 1);

  return NextResponse.json({
    success: true,
    message: "Product deleted successfully",
  });
}