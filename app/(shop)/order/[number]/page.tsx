import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Order, dbReady, ordersCollection } from "@/lib/db";
import { capturedPayment, paymentsReady } from "@/lib/razorpay";
import { formatPrice, getProduct } from "@/lib/products";
import { SITE, mailto } from "@/lib/site";

export const metadata: Metadata = {
  title: "Your order | Aarohi",
  robots: { index: false },
};

export const dynamic = "force-dynamic";

// If the browser closed before the payment was confirmed, ask Razorpay directly
async function settle(order: Order): Promise<Order> {
  if (order.status === "paid" || !paymentsReady()) return order;
  try {
    const paymentId = await capturedPayment(order.razorpayOrderId);
    if (!paymentId) return order;
    const paidAt = new Date();
    const orders = await ordersCollection();
    await orders.updateOne({ number: order.number }, { $set: { status: "paid", razorpayPaymentId: paymentId, paidAt } });
    return { ...order, status: "paid", razorpayPaymentId: paymentId, paidAt };
  } catch (err) {
    console.error("[orders] could not check a payment", err);
    return order;
  }
}

export default async function OrderPage({ params }: { params: { number: string } }) {
  if (!dbReady()) notFound();
  const orders = await ordersCollection();
  const found = await orders.findOne({ number: params.number.toUpperCase() });
  if (!found) notFound();
  const order = await settle(found);

  const paid = order.status === "paid";
  const firstName = order.customer.name.split(" ")[0];
  const placed = order.createdAt.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

  return (
    <div className="max-w-[760px] mx-auto px-5 sm:px-8">
      <span
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full font-sans text-[10px] font-semibold tracking-[0.24em] uppercase ${
          paid ? "bg-[#E3F1E5] text-[#1F5E2E]" : "bg-[#F5E8BE] text-[#6B5320]"
        }`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${paid ? "bg-[#2E8B47]" : "bg-[#C99A2E]"}`} />
        {paid ? "Paid" : "Waiting for payment"}
      </span>

      <h1 className="mt-5 font-serif text-[40px] sm:text-[52px] leading-[1.05]">
        {paid ? `Thank you, ${firstName}.` : "We have not received the payment yet."}
      </h1>
      <p className="mt-4 font-sans text-[15px] leading-relaxed text-[#3A2A2A] max-w-[54ch]">
        {paid
          ? "Your order is confirmed. Your sarees leave the atelier in 2 to 4 working days, packed flat in muslin. Keep this page: it always shows your order."
          : "If money left your account, it shows up here within a few minutes. Otherwise your bag is still saved and you can pay again from checkout."}
      </p>

      <dl className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-xl border border-[#E5DACB] bg-[#F4EDE2] p-5">
        <div>
          <dt className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-[#8C6D58]">Order</dt>
          <dd className="mt-1 font-sans text-[15px] font-medium">{order.number}</dd>
        </div>
        <div>
          <dt className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-[#8C6D58]">Placed</dt>
          <dd className="mt-1 font-sans text-[15px]">{placed}</dd>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <dt className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-[#8C6D58]">Delivering to</dt>
          <dd className="mt-1 font-sans text-[15px]">
            {order.customer.city}, {order.customer.pin}
          </dd>
        </div>
      </dl>

      <ul className="mt-8 divide-y divide-[#E5DACB] border-y border-[#E5DACB]">
        {order.items.map((item) => {
          const p = getProduct(item.id);
          return (
            <li key={item.id} className="flex items-center gap-4 py-4">
              {p && (
                <Link href={`/sarees/${p.id}`} className="relative w-16 h-24 shrink-0 rounded-sm overflow-hidden bg-[#E5DACB]">
                  <Image src={p.image} alt={item.name} fill sizes="64px" className="object-cover object-top" />
                </Link>
              )}
              <div className="flex-1 min-w-0">
                <span className="block font-serif text-xl leading-tight">{item.name}</span>
                <span className="block font-sans text-[12px] text-[#7A6458]">Qty {item.qty}</span>
              </div>
              <span className="font-serif text-xl">{formatPrice(item.price * item.qty)}</span>
            </li>
          );
        })}
      </ul>
      <div className="flex justify-between items-baseline py-4">
        <span className="font-sans text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[#8C6D58]">
          Total {paid ? "paid" : "due"}
        </span>
        <span className="font-serif text-3xl font-semibold">{formatPrice(order.total)}</span>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        {!paid && (
          <Link
            href="/checkout"
            className="flex-1 text-center px-7 py-4 rounded-full bg-[#4A0E17] text-[#FAF6F0] font-sans text-[11px] font-semibold tracking-[0.24em] uppercase hover:bg-[#2A080C] transition-colors"
          >
            Back to checkout
          </Link>
        )}
        <a
          href={mailto(`Order ${order.number}`, `Hello Aarohi,\n\nA question about order ${order.number}:\n\n`)}
          className="flex-1 text-center px-7 py-4 rounded-full border border-[#4A0E17]/30 text-[#4A0E17] font-sans text-[11px] font-semibold tracking-[0.24em] uppercase hover:bg-[#4A0E17] hover:text-[#FAF6F0] transition-colors"
        >
          Write to {SITE.name}
        </a>
      </div>
    </div>
  );
}
