const BTCPAY_URL = process.env.BTCPAY_URL || "http://localhost:49392";
const BTCPAY_API_KEY = process.env.BTCPAY_API_KEY || "";

export interface InvoiceRequest {
  productId: string;
  productName: string;
  price: number;
  currency: string;
  size?: string;
  email?: string;
}

export interface InvoiceResponse {
  id: string;
  checkoutLink: string;
  status: string;
}

export async function createInvoice(req: InvoiceRequest): Promise<InvoiceResponse> {
  // Get the store ID first
  const storesRes = await fetch(`${BTCPAY_URL}/api/v1/stores`, {
    headers: {
      Authorization: `token ${BTCPAY_API_KEY}`,
    },
  });
  const stores = await storesRes.json();
  const storeId = stores[0]?.id;

  if (!storeId) throw new Error("No store found in BTCPay Server");

  const res = await fetch(
    `${BTCPAY_URL}/api/v1/stores/${storeId}/invoices`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `token ${BTCPAY_API_KEY}`,
      },
      body: JSON.stringify({
        amount: req.price,
        currency: req.currency,
        metadata: {
          productId: req.productId,
          productName: req.productName,
          size: req.size,
          buyerEmail: req.email,
        },
        checkout: {
          redirectURL: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001"}/order/shipping?invoiceId={InvoiceId}`,
          defaultLanguage: "en",
        },
      }),
    }
  );

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`BTCPay error: ${err}`);
  }

  const invoice = await res.json();
  return {
    id: invoice.id,
    checkoutLink: invoice.checkoutLink,
    status: invoice.status,
  };
}

export async function getInvoice(invoiceId: string): Promise<InvoiceResponse> {
  const storesRes = await fetch(`${BTCPAY_URL}/api/v1/stores`, {
    headers: { Authorization: `token ${BTCPAY_API_KEY}` },
  });
  const stores = await storesRes.json();
  const storeId = stores[0]?.id;

  const res = await fetch(
    `${BTCPAY_URL}/api/v1/stores/${storeId}/invoices/${invoiceId}`,
    {
      headers: { Authorization: `token ${BTCPAY_API_KEY}` },
    }
  );

  const invoice = await res.json();
  return {
    id: invoice.id,
    checkoutLink: invoice.checkoutLink,
    status: invoice.status,
  };
}
