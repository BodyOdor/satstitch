import { NextRequest, NextResponse } from "next/server";
import { getOrder, markShipped } from "@/lib/db";
import { sendShippedEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  const { invoiceId } = await req.json();
  if (!invoiceId) return NextResponse.json({ error: "Missing invoiceId" }, { status: 400 });

  const order = getOrder(invoiceId);
  markShipped(invoiceId);

  // Send shipped notification if we have an email
  if (order?.email) {
    sendShippedEmail(order.email, {
      productName: order.product_name,
      size: order.size,
      price: order.price,
      invoiceId: order.invoice_id,
      name: order.name,
      address1: order.address1,
      address2: order.address2,
      city: order.city,
      state: order.state,
      zip: order.zip,
    }).catch((err) => console.error("Shipped email failed:", err));
  }

  return NextResponse.json({ success: true });
}
