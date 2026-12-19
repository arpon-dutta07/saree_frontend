import { NextResponse } from "next/server";
import { randomInt } from "crypto";
import { PRODUCTS, getProduct } from "@/lib/products";
import { Customer, OrderLine, dbReady, ordersCollection } from "@/lib/db";
import { createRazorpayOrder, paymentsReady } from "@/lib/razorpay";

// Starts an order: checks the bag and address, prices it from the product
// list (never from the browser), opens a Razorpay payment and saves the order.

export const dynamic = "force-dynamic";

const MAX_QTY = 5;
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O or 1/I/L

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function newOrderNumber() {
  let s = "";
  for (let i = 0; i < 8; i++) s += LETTERS[randomInt(LETTERS.length)];
  return `AR-${s}`;
}

function readCustomer(c: Record<string, unknown>): Customer | string {
  const phone = text(c.phone, 20).replace(/[\s-]/g, "");
  const customer: Customer = {
    name: text(c.name, 80),
    email: text(c.email, 120).toLowerCase(),
    phone: phone.slice(-10),
    address: text(c.address, 300),
    city: text(c.city, 60),
    state: text(c.state, 60),
    pin: text(c.pin, 6),
  };
  if (customer.name.length < 2) return "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) return "Please check your email address.";
  if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(phone)) return "Please enter a 10-digit Indian mobile number.";
  if (customer.address.length < 6) return "Please enter your delivery address.";
  if (!customer.city || !customer.state) return "Please enter your city and state.";
  if (!/^[1-9]\d{5}$/.test(customer.pin)) return "Please check the 6-digit PIN code.";
  return customer;
}

export async function POST(req: Request) {
  if (!dbReady() || !paymentsReady()) return bad("Online payment is not switched on yet.", 503);

  let body: { items?: unknown; customer?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return bad("Could not read the order.");
  }

  const items: OrderLine[] = [];
  const lines = Array.isArray(body.items) ? body.items.slice(0, PRODUCTS.length) : [];
  for (const line of lines as { id?: unknown; qty?: unknown }[]) {
    const p = getProduct(String(line?.id));
    const qty = Number(line?.qty);
    if (!p || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY || items.some((i) => i.id === p.id)) {
      return bad("Something in your bag has changed. Please reload the page.");
    }
    items.push({ id: p.id, name: p.name, price: p.price, qty });
  }
  if (!items.length) return bad("Your bag is empty.");

  const customer = readCustomer(body.customer ?? {});
  if (typeof customer === "string") return bad(customer);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const number = newOrderNumber();

  try {
    const razorpayOrderId = await createRazorpayOrder(total * 100, number);
    const orders = await ordersCollection();
    await orders.insertOne({ number, status: "pending", items, total, customer, razorpayOrderId, createdAt: new Date() });
    return NextResponse.json({ number, razorpayOrderId, amount: total * 100, keyId: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    console.error("[orders] could not start an order", err);
    return bad("We could not start the payment. Please try again in a minute.", 502);
  }
}
