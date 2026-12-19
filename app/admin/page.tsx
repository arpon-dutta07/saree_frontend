import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminReady, isAdmin } from "@/lib/admin";
import { Order, dbReady, ordersCollection } from "@/lib/db";
import { formatPrice } from "@/lib/products";
import { signIn, signOut } from "./actions";

export const metadata: Metadata = {
  title: "Orders | Aarohi admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const small = "font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-[#D4AF37]/80";

function Shell({ children }: { children: React.ReactNode }) {
  return <main className="min-h-screen bg-[#140306] text-[#FAF6F0] px-5 sm:px-10 py-10">{children}</main>;
}

function Message({ title, body }: { title: string; body: string }) {
  return (
    <Shell>
      <div className="max-w-[460px] mx-auto mt-[12vh] text-center">
        <h1 className="font-serif text-4xl">{title}</h1>
        <p className="mt-4 font-sans text-[14px] leading-relaxed text-[#FAF6F0]/70">{body}</p>
      </div>
    </Shell>
  );
}

export default async function AdminPage({ searchParams }: { searchParams: { wrong?: string } }) {
  if (!adminReady()) {
    return <Message title="Admin is off" body="Set ADMIN_PASSWORD in .env.local (and on Vercel), then restart the site." />;
  }

  if (!isAdmin(cookies().get(ADMIN_COOKIE)?.value)) {
    return (
      <Shell>
        <form action={signIn} className="max-w-[380px] mx-auto mt-[14vh] rounded-2xl border border-[#D4AF37]/25 bg-[#1E0409] p-8">
          <span className={small}>Aarohi</span>
          <h1 className="mt-2 font-serif text-4xl">Orders</h1>
          <label htmlFor="password" className={`${small} block mt-8 mb-2`}>
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            className="w-full rounded-lg border border-[#FAF6F0]/20 bg-black/30 px-4 py-3 font-sans text-[15px] focus:outline-none focus:border-[#D4AF37]"
          />
          {searchParams.wrong && <p className="mt-3 font-sans text-[13px] text-[#F28B82]">That password is not right.</p>}
          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-[#D4AF37] text-[#140306] py-3 font-sans text-[11px] font-semibold tracking-[0.24em] uppercase hover:bg-[#F3E5AB] transition-colors cursor-pointer"
          >
            Sign in
          </button>
        </form>
      </Shell>
    );
  }

  if (!dbReady()) {
    return <Message title="No database yet" body="Set MONGODB_URI in .env.local (and on Vercel) to start saving orders." />;
  }

  let orders: Order[] = [];
  let failed = false;
  try {
    const col = await ordersCollection();
    orders = await col.find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(200).toArray();
  } catch (err) {
    console.error("[admin] could not read orders", err);
    failed = true;
  }

  const paid = orders.filter((o) => o.status === "paid");
  const revenue = paid.reduce((sum, o) => sum + o.total, 0);
  const when = (d: Date) =>
    d.toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

  return (
    <Shell>
      <div className="max-w-[1200px] mx-auto">
        <header className="flex items-end justify-between gap-4 border-b border-[#D4AF37]/20 pb-6">
          <div>
            <span className={small}>Aarohi</span>
            <h1 className="mt-1 font-serif text-4xl sm:text-5xl">Orders</h1>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-full border border-[#FAF6F0]/25 px-5 py-2 font-sans text-[10px] font-semibold tracking-[0.24em] uppercase hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Sign out
            </button>
          </form>
        </header>

        <dl className="mt-8 grid grid-cols-3 gap-3 sm:gap-5">
          {[
            ["Paid orders", String(paid.length)],
            ["Revenue", formatPrice(revenue)],
            ["Waiting for payment", String(orders.length - paid.length)],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-[#FAF6F0]/10 bg-[#1E0409] p-4 sm:p-5">
              <dt className={small}>{label}</dt>
              <dd className="mt-2 font-serif text-2xl sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>

        {failed ? (
          <p className="mt-12 font-sans text-[14px] text-[#F28B82]">
            Could not reach the database. Check MONGODB_URI and that this server&apos;s IP is allowed in Atlas.
          </p>
        ) : orders.length === 0 ? (
          <p className="mt-12 font-sans text-[14px] text-[#FAF6F0]/60">No orders yet.</p>
        ) : (
          <ul className="mt-8 space-y-3">
            {orders.map((o) => (
              <li
                key={o.number}
                className="rounded-xl border border-[#FAF6F0]/10 bg-[#1E0409]/70 p-4 sm:p-5 grid gap-3 sm:grid-cols-[150px_1fr_1fr_120px] sm:items-start"
              >
                <div>
                  <Link href={`/order/${o.number}`} className="font-sans text-[14px] font-medium hover:text-[#D4AF37]">
                    {o.number}
                  </Link>
                  <span className="block font-sans text-[12px] text-[#FAF6F0]/55">{when(o.createdAt)}</span>
                  <span
                    className={`mt-2 inline-block rounded-full px-2.5 py-0.5 font-sans text-[9.5px] font-semibold tracking-[0.2em] uppercase ${
                      o.status === "paid" ? "bg-[#1F5E2E] text-[#D7F5DD]" : "bg-[#6B5320] text-[#F5E8BE]"
                    }`}
                  >
                    {o.status === "paid" ? "Paid" : "Waiting"}
                  </span>
                </div>
                <div className="font-sans text-[13px] leading-relaxed">
                  <span className="block font-medium">{o.customer.name}</span>
                  <a href={`tel:+91${o.customer.phone}`} className="block text-[#FAF6F0]/70 hover:text-[#D4AF37]">
                    +91 {o.customer.phone}
                  </a>
                  <a href={`mailto:${o.customer.email}`} className="block text-[#FAF6F0]/70 hover:text-[#D4AF37] break-all">
                    {o.customer.email}
                  </a>
                  <span className="block mt-1 text-[#FAF6F0]/60">
                    {o.customer.address}, {o.customer.city}, {o.customer.state} {o.customer.pin}
                  </span>
                </div>
                <ul className="font-sans text-[13px] leading-relaxed">
                  {o.items.map((i) => (
                    <li key={i.id}>
                      {i.qty} × {i.name}
                    </li>
                  ))}
                </ul>
                <span className="font-serif text-2xl sm:text-right">{formatPrice(o.total)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Shell>
  );
}
