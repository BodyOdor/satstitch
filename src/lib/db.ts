import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "orders.db");

let db: Database.Database | null = null;

function getDb(): Database.Database {
  if (!db) {
    // Ensure data directory exists
    const fs = require("fs");
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");

    // Create orders table
    db.exec(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        invoice_id TEXT UNIQUE NOT NULL,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        size TEXT,
        price REAL NOT NULL,
        name TEXT,
        address1 TEXT,
        address2 TEXT,
        city TEXT,
        state TEXT,
        zip TEXT,
        country TEXT DEFAULT 'US',
        email TEXT,
        notes TEXT,
        status TEXT DEFAULT 'paid',
        created_at TEXT DEFAULT (datetime('now')),
        shipped_at TEXT
      )
    `);
  }
  return db;
}

export interface Order {
  id: number;
  invoice_id: string;
  product_id: string;
  product_name: string;
  size: string | null;
  price: number;
  name: string | null;
  address1: string | null;
  address2: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  country: string;
  email: string | null;
  notes: string | null;
  status: string;
  created_at: string;
  shipped_at: string | null;
}

export function createOrder(invoiceId: string, productId: string, productName: string, price: number, size?: string): Order {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT OR IGNORE INTO orders (invoice_id, product_id, product_name, price, size)
    VALUES (?, ?, ?, ?, ?)
  `);
  stmt.run(invoiceId, productId, productName, price, size || null);
  return db.prepare("SELECT * FROM orders WHERE invoice_id = ?").get(invoiceId) as Order;
}

export function addShippingInfo(invoiceId: string, shipping: {
  name: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  country?: string;
  email?: string;
  notes?: string;
}): Order | null {
  const db = getDb();
  const stmt = db.prepare(`
    UPDATE orders SET
      name = ?, address1 = ?, address2 = ?, city = ?, state = ?, zip = ?,
      country = ?, email = ?, notes = ?, status = 'ready'
    WHERE invoice_id = ?
  `);
  stmt.run(
    shipping.name, shipping.address1, shipping.address2 || null,
    shipping.city, shipping.state, shipping.zip,
    shipping.country || "US", shipping.email || null, shipping.notes || null,
    invoiceId
  );
  return db.prepare("SELECT * FROM orders WHERE invoice_id = ?").get(invoiceId) as Order | null;
}

export function getOrder(invoiceId: string): Order | null {
  return getDb().prepare("SELECT * FROM orders WHERE invoice_id = ?").get(invoiceId) as Order | null;
}

export function getActiveOrders(): Order[] {
  return getDb().prepare("SELECT * FROM orders WHERE status IN ('paid', 'ready', 'shipped') ORDER BY created_at DESC").all() as Order[];
}

export function markShipped(invoiceId: string): void {
  getDb().prepare("UPDATE orders SET status = 'shipped', shipped_at = datetime('now') WHERE invoice_id = ?").run(invoiceId);
}

export function deleteOrder(invoiceId: string): void {
  getDb().prepare("DELETE FROM orders WHERE invoice_id = ?").run(invoiceId);
}

export function deleteShippedOrders(): number {
  const result = getDb().prepare("DELETE FROM orders WHERE status = 'shipped'").run();
  return result.changes;
}
