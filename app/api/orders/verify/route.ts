import { NextResponse } from "next/server";
import { dbReady, ordersCollection } from "@/lib/db";
import { paymentsReady, signatureValid } from "@/lib/razorpay";

// Called by the checkout after Razorpay says the payment went through.
// The order is marked paid only if Razorpay's signature checks out.

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!dbReady() || !paymentsReady()) {
    return NextResponse.json({ error: "Online payment is not switched on yet." }, { status: 503 });
  }

  const body = await req.json().catch(() => ({}));
  const field = (k: string) => (typeof body?.[k] === "string" ? (body[k] as string) : "");
  const number = field("number");
  const razorpayOrderId = field("razorpay_order_id");
  const paymentId = field("razorpay_payment_id");
  const signature = field("razorpay_signature");

  try {
    const orders = await ordersCollection();
    const order = await orders.findOne({ number });
    if (!order || order.razorpayOrderId !== razorpayOrderId || !signatureValid(razorpayOrderId, paymentId, signature)) {
      return NextResponse.json({ error: "We could not confirm this payment." }, { status: 400 });
    }
    if (order.status !== "paid") {
      await orders.updateOne(
        { number },
        { $set: { status: "paid", razorpayPaymentId: paymentId, paidAt: new Date() } }
      );
    }
    return NextResponse.json({ ok: true, number });
  } catch (err) {
    console.error("[orders] could not confirm a payment", err);
    return NextResponse.json({ error: "We could not confirm the payment right now." }, { status: 502 });
  }
}
