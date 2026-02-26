const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzZ-aids8Nk0lXU9X7TQL6Sdqn1TmdBa0x-yroLkpz8NTEaCQulSkauLw_xeyfX5r7I/exec";
const API_KEY = "ss_larry_2026_xK9mP3vQ";

interface OrderInfo {
  productName: string;
  size?: string | null;
  price: number;
  invoiceId: string;
  name?: string | null;
  address1?: string | null;
  address2?: string | null;
  city?: string | null;
  state?: string | null;
  zip?: string | null;
}

export async function sendConfirmationEmail(email: string, order: OrderInfo): Promise<boolean> {
  const address = [order.name, order.address1, order.address2, `${order.city}, ${order.state} ${order.zip}`]
    .filter(Boolean)
    .join("<br>");

  const subject = `Order Confirmed — ${order.productName} ⚡`;
  const body = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #e0e0e0; padding: 40px; border-radius: 12px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <h1 style="color: #f7931a; font-size: 28px; margin: 0;">⚡ SatStitch</h1>
    <p style="color: #666; margin-top: 4px;">Bitcoin-Only Apparel</p>
  </div>
  
  <h2 style="color: #fff; font-size: 22px;">Thanks for your order!</h2>
  <p style="color: #a0a0a0;">Your payment has been confirmed. Here's your order summary:</p>
  
  <div style="background: #111; border: 1px solid #222; border-radius: 8px; padding: 20px; margin: 20px 0;">
    <p style="margin: 0 0 8px 0;"><strong style="color: #fff;">${order.productName}</strong>${order.size ? ` — Size ${order.size}` : ""}</p>
    <p style="margin: 0 0 8px 0; color: #f7931a; font-weight: bold;">$${order.price.toFixed(2)} (paid in BTC)</p>
    <p style="margin: 0; color: #666; font-size: 12px;">Invoice: ${order.invoiceId}</p>
  </div>

  <div style="background: #111; border: 1px solid #222; border-radius: 8px; padding: 20px; margin: 20px 0;">
    <p style="margin: 0 0 8px 0; color: #fff; font-weight: bold;">📦 Shipping to:</p>
    <p style="margin: 0; color: #a0a0a0;">${address}</p>
  </div>

  <p style="color: #a0a0a0;">We'll send you another email when your order ships. Questions? Reply to this email.</p>
  
  <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #222;">
    <p style="color: #444; font-size: 12px; margin: 0;">SatStitch — Stack sats, wear Bitcoin 🧡</p>
  </div>
</div>`.trim();

  return sendEmail(email, subject, body);
}

export async function sendShippedEmail(email: string, order: OrderInfo): Promise<boolean> {
  const subject = `Your order has shipped! 📦 — ${order.productName}`;
  const body = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #e0e0e0; padding: 40px; border-radius: 12px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <h1 style="color: #f7931a; font-size: 28px; margin: 0;">⚡ SatStitch</h1>
    <p style="color: #666; margin-top: 4px;">Bitcoin-Only Apparel</p>
  </div>
  
  <h2 style="color: #fff; font-size: 22px;">Your order is on its way! 🚀</h2>
  
  <div style="background: #111; border: 1px solid #222; border-radius: 8px; padding: 20px; margin: 20px 0;">
    <p style="margin: 0 0 8px 0;"><strong style="color: #fff;">${order.productName}</strong>${order.size ? ` — Size ${order.size}` : ""}</p>
    <p style="margin: 0; color: #666; font-size: 12px;">Invoice: ${order.invoiceId}</p>
  </div>

  <p style="color: #a0a0a0;">Your order has been packed and shipped. Delivery typically takes 3-7 business days.</p>
  <p style="color: #a0a0a0;">Questions? Just reply to this email.</p>
  
  <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #222;">
    <p style="color: #444; font-size: 12px; margin: 0;">SatStitch — Stack sats, wear Bitcoin 🧡</p>
  </div>
</div>`.trim();

  return sendEmail(email, subject, body);
}

async function sendEmail(to: string, subject: string, body: string): Promise<boolean> {
  try {
    const params = new URLSearchParams({
      apiKey: API_KEY,
      action: "sendEmail",
      to,
      subject,
      body,
    });
    const res = await fetch(`${SCRIPT_URL}?${params}`, { redirect: "follow" });
    const data = await res.json();
    return data.status === "sent";
  } catch (err) {
    console.error("Email send error:", err);
    return false;
  }
}
