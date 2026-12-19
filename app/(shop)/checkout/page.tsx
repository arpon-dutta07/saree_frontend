import type { Metadata } from "next";
import CheckoutForm from "@/components/shop/CheckoutForm";
import { dbReady } from "@/lib/db";
import { isTestMode, paymentsReady } from "@/lib/razorpay";

export const metadata: Metadata = {
  title: "Checkout | Aarohi",
  robots: { index: false },
};

// Read the keys on every request, so adding them never needs a code change
export const dynamic = "force-dynamic";

export default function CheckoutPage() {
  return <CheckoutForm online={dbReady() && paymentsReady()} testMode={isTestMode()} />;
}
