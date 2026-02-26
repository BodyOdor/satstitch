import { NextRequest, NextResponse } from "next/server";
import { addShippingInfo, getOrder } from "@/lib/db";
import { sendConfirmationEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { invoiceId, name, address1, address2, city, state, zip, country, email, notes } = body;

    if (!invoiceId) {
      return NextResponse.json({ error: "Missing invoice ID" }, { status: 400 });
    }

    if (!name || !address1 || !city || !state || !zip) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const order = getOrder(invoiceId);
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const updated = addShippingInfo(invoiceId, {
      name, address1, address2, city, state, zip, country, email, notes,
    });

    // Send confirmation email if email provided
    if (email && updated) {
      sendConfirmationEmail(email, {
        productName: updated.product_name,
        size: updated.size,
        price: updated.price,
        invoiceId: updated.invoice_id,
        name, address1, address2, city, state, zip,
      }).catch((err) => console.error("Confirmation email failed:", err));
    }

    return NextResponse.json({ success: true, order: updated });
  } catch (err) {
    console.error("Shipping info error:", err);
    return NextResponse.json({ error: "Failed to save shipping info" }, { status: 500 });
  }
}
