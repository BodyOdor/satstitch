import { NextResponse } from "next/server";
import { deleteShippedOrders } from "@/lib/db";

export async function POST() {
  const count = deleteShippedOrders();
  return NextResponse.json({ success: true, deleted: count });
}
