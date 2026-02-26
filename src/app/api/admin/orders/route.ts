import { NextResponse } from "next/server";
import { getActiveOrders } from "@/lib/db";

export async function GET() {
  try {
    const orders = getActiveOrders();
    return NextResponse.json({ orders });
  } catch (err) {
    console.error("Fetch orders error:", err);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}
