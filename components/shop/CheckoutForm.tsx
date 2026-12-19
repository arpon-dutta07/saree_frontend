"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { formatPrice, getProduct } from "@/lib/products";
import { mailto } from "@/lib/site";

declare global {
  interface Window {
    // Razorpay Checkout, loaded on demand from checkout.razorpay.com
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay?: any;
  }
}

function loadRazorpay(): Promise<boolean> {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

const label = "block font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-[#8C6D58] mb-1.5";
const field =
  "w-full rounded-lg border border-[#E5DACB] bg-white/70 px-4 py-3 font-sans text-[15px] text-[#1E0409] placeholder:text-[#B5A493] focus:outline-none focus:border-[#4A0E17] focus:ring-1 focus:ring-[#4A0E17]";

export default function CheckoutForm({ online, testMode }: { online: boolean; testMode: boolean }) {
  const { bag, ready, subtotal, count, clear, openCatalogue } = useStore();
  const router = useRouter();
  const [working, setWorking] = useState(false);
  const [note, setNote] = useState<{ tone: "error" | "info"; text: string } | null>(null);

  if (!ready) return <div className="min-h-[60vh]" />;

  if (bag.length === 0) {
    return (
      <div className="max-w-[560px] mx-auto px-5 py-20 text-center">
        <h1 className="font-serif text-4xl sm:text-5xl">Your bag is empty</h1>
        <p className="mt-4 font-sans text-[15px] text-[#7A6458]">Add a saree to your bag and come back here to pay.</p>
        <button
          type="button"
          onClick={() => openCatalogue("all")}
          className="mt-8 px-8 py-3.5 rounded-full bg-[#4A0E17] text-[#FAF6F0] font-sans text-[11px] font-semibold tracking-[0.24em] uppercase hover:bg-[#2A080C] transition-colors cursor-pointer"
        >
          Explore the collection
        </button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setNote(null);

    // Payments not set up yet: send the filled-in order to the concierge by email
    if (!online) {
      const lines = bag.map((l) => {
        const p = getProduct(l.id)!;
        return `${l.qty} x ${p.name} (${p.category}): ${formatPrice(p.price * l.qty)}`;
      });
      const body = [
        "Hello Aarohi,",
        "",
        "I would like to order:",
        ...lines,
        "",
        `Total: ${formatPrice(subtotal)} (taxes included)`,
        "",
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `Address: ${data.address}, ${data.city}, ${data.state} ${data.pin}`,
      ].join("\n");
      window.location.href = mailto("Order request", body);
      setNote({ tone: "info", text: "Your email app should have opened with the order written out. Send it and the concierge replies with a payment link." });
      return;
    }

    setWorking(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: bag, customer: data }),
      });
      const order = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(order.error || "We could not start the payment. Please try again.");

      if (!(await loadRazorpay())) throw new Error("The payment window did not load. Check your connection and try again.");

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: "INR",
        name: "Aarohi",
        description: `Order ${order.number}`,
        order_id: order.razorpayOrderId,
        prefill: { name: data.name, email: data.email, contact: data.phone },
        theme: { color: "#4A0E17" },
        // Only called when the payment went through
        handler: async (payment: Record<string, string>) => {
          setNote({ tone: "info", text: "Payment received. Confirming your order…" });
          await fetch("/api/orders/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ number: order.number, ...payment }),
          }).catch(() => null); // the order page checks with Razorpay again if this fails
          clear();
          router.push(`/order/${order.number}`);
        },
        modal: {
          ondismiss: () => {
            setWorking(false);
            setNote({ tone: "info", text: "Payment window closed. Your bag is still here." });
          },
        },
      });
      rzp.on("payment.failed", (r: { error?: { description?: string } }) => {
        setNote({ tone: "error", text: r.error?.description || "The payment did not go through. You can try again." });
      });
      rzp.open();
    } catch (err) {
      setWorking(false);
      setNote({ tone: "error", text: err instanceof Error ? err.message : "Something went wrong. Please try again." });
    }
  };

  return (
    <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
      <h1 className="font-serif text-[40px] sm:text-[52px] leading-none">Checkout</h1>
      <p className="mt-3 font-sans text-[13px] text-[#7A6458]">
        {count} {count === 1 ? "saree" : "sarees"} · free insured delivery across India
      </p>

      <div className="mt-10 grid md:grid-cols-[minmax(0,1fr)_380px] gap-10 lg:gap-16 items-start">
        {/* Order summary: first on phones so the total is seen before the form */}
        <aside className="md:order-last md:sticky md:top-28 rounded-xl border border-[#E5DACB] bg-[#F4EDE2] p-5 sm:p-6">
          <h2 className="font-sans text-[10px] font-semibold tracking-[0.3em] uppercase text-[#8C6D58]">Your order</h2>
          <ul className="mt-4 divide-y divide-[#E5DACB]">
            {bag.map((l) => {
              const p = getProduct(l.id);
              if (!p) return null;
              return (
                <li key={l.id} className="flex gap-3 py-3">
                  <Link href={`/sarees/${p.id}`} className="relative w-14 h-20 shrink-0 rounded-sm overflow-hidden bg-[#E5DACB]">
                    <Image src={p.image} alt={p.name} fill sizes="56px" className="object-cover object-top" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <span className="block font-serif text-lg leading-tight">{p.name}</span>
                    <span className="block font-sans text-[11px] text-[#7A6458]">
                      {p.category} · Qty {l.qty}
                    </span>
                  </div>
                  <span className="font-serif text-lg">{formatPrice(p.price * l.qty)}</span>
                </li>
              );
            })}
          </ul>
          <dl className="mt-3 pt-3 border-t border-[#E5DACB] space-y-1.5 font-sans text-[13px]">
            <div className="flex justify-between">
              <dt className="text-[#7A6458]">Delivery</dt>
              <dd>Free</dd>
            </div>
            <div className="flex justify-between items-baseline pt-1">
              <dt className="font-semibold tracking-[0.2em] uppercase text-[10.5px] text-[#8C6D58]">Total</dt>
              <dd className="font-serif text-2xl font-semibold">{formatPrice(subtotal)}</dd>
            </div>
          </dl>
          <p className="mt-1 text-right font-sans text-[10.5px] text-[#8C6D58]">Taxes included</p>
        </aside>

        <form onSubmit={handleSubmit} className="space-y-8">
          <fieldset className="space-y-4">
            <legend className="font-serif text-2xl mb-1">Contact</legend>
            <div>
              <label htmlFor="name" className={label}>Full name</label>
              <input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" className={field} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className={label}>Email</label>
                <input id="email" name="email" type="email" required maxLength={120} autoComplete="email" className={field} />
              </div>
              <div>
                <label htmlFor="phone" className={label}>Mobile</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  pattern="(\+91|91|0)?[6-9][0-9]{9}"
                  title="A 10-digit Indian mobile number"
                  placeholder="98xxxxxxxx"
                  autoComplete="tel-national"
                  className={field}
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="font-serif text-2xl mb-1">Delivery</legend>
            <div>
              <label htmlFor="address" className={label}>Address</label>
              <textarea
                id="address"
                name="address"
                required
                minLength={6}
                maxLength={300}
                rows={2}
                autoComplete="street-address"
                placeholder="House, street, area"
                className={`${field} resize-none`}
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="city" className={label}>City</label>
                <input id="city" name="city" required maxLength={60} autoComplete="address-level2" className={field} />
              </div>
              <div>
                <label htmlFor="state" className={label}>State</label>
                <input id="state" name="state" required maxLength={60} autoComplete="address-level1" className={field} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="pin" className={label}>PIN code</label>
                <input
                  id="pin"
                  name="pin"
                  required
                  inputMode="numeric"
                  pattern="[1-9][0-9]{5}"
                  maxLength={6}
                  title="A 6-digit PIN code"
                  autoComplete="postal-code"
                  className={field}
                />
              </div>
            </div>
          </fieldset>

          <div className="space-y-3">
            <button
              type="submit"
              disabled={working}
              className="w-full px-8 py-4 rounded-full bg-[#4A0E17] text-[#FAF6F0] font-sans text-[12px] font-semibold tracking-[0.24em] uppercase hover:bg-[#2A080C] disabled:opacity-60 disabled:cursor-wait transition-colors cursor-pointer"
            >
              {online ? (working ? "Opening payment…" : `Pay ${formatPrice(subtotal)}`) : "Send order by email"}
            </button>

            {note && (
              <p
                role={note.tone === "error" ? "alert" : "status"}
                className={`font-sans text-[13px] leading-relaxed ${note.tone === "error" ? "text-[#B3261E]" : "text-[#4A0E17]"}`}
              >
                {note.text}
              </p>
            )}

            <p className="font-sans text-[12px] leading-relaxed text-[#7A6458]">
              {online
                ? "Payments are handled by Razorpay: UPI, cards and netbanking. Aarohi never sees your card or UPI details."
                : "Online payment is not switched on yet. Your email app opens with this order written out, and the concierge replies with a payment link."}
            </p>
            {online && testMode && (
              <p className="font-sans text-[12px] leading-relaxed rounded-lg bg-[#F5E8BE]/60 border border-[#D4AF37]/40 px-4 py-3 text-[#4A3A20]">
                Test mode: no real money moves. In the payment window, pay by UPI with the ID{" "}
                <span className="font-semibold">success@razorpay</span>.
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
