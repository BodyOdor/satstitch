import { NextRequest, NextResponse } from "next/server";
import { createInvoice } from "@/lib/btcpay";
import { getProduct } from "@/lib/products";
import { createOrder } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productId, size, email } = body;

    const product = getProduct(productId);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    if (!product.inStock) {
      return NextResponse.json({ error: "Product is sold out" }, { status: 400 });
    }

    const invoice = await createInvoice({
      productId: product.id,
      productName: product.name,
      price: product.price,
      currency: "USD",
      size,
      email,
    });

    // Create order record in local DB
    createOrder(invoice.id, product.id, product.name, product.price, size);

    return NextResponse.json({
      invoiceId: invoice.id,
      checkoutLink: invoice.checkoutLink,
    });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json(
      { error: "Failed to create invoice" },
      { status: 500 }
    );
  }
}
