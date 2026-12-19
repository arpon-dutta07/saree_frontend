import { createHmac, timingSafeEqual } from "crypto";

// Razorpay through its REST API (no SDK needed). Test keys (rzp_test_...) move no real money.

const API = "https://api.razorpay.com/v1";

export const paymentsReady = () => Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);

export const isTestMode = () => (process.env.RAZORPAY_KEY_ID ?? "").startsWith("rzp_test_");

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64");
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Razorpay ${path} answered ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

/** Opens a payment for `amountPaise` and returns Razorpay's order id. */
export async function createRazorpayOrder(amountPaise: number, receipt: string) {
  const order = await call<{ id: string }>("/orders", {
    method: "POST",
    body: JSON.stringify({ amount: amountPaise, currency: "INR", receipt }),
  });
  return order.id;
}

/** The captured payment for a Razorpay order, if there is one. */
export async function capturedPayment(razorpayOrderId: string) {
  const list = await call<{ items: { id: string; status: string }[] }>(`/orders/${razorpayOrderId}/payments`);
  return list.items.find((p) => p.status === "captured")?.id;
}

/** Checkout's signature proves the payment came from Razorpay for this order. */
export function signatureValid(razorpayOrderId: string, paymentId: string, signature: string) {
  const expected = createHmac("sha256", process.env.RAZORPAY_KEY_SECRET ?? "")
    .update(`${razorpayOrderId}|${paymentId}`)
    .digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
