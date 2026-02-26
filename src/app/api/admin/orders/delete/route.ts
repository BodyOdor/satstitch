import { NextRequest, NextResponse } from "next/server";
import { deleteOrder } from "@/lib/db";

export async function POST(req: NextRequest) {
  const { invoiceId } = await req.json();
  if (!invoiceId) return NextResponse.json({ error: "Missing invoiceId" }, { status: 400 });
  deleteOrder(invoiceId);
  return NextResponse.json({ success: true });
}
