import type { OrderData } from "@/store/slices/billingSlice";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function loadRazorpayScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Razorpay"));
    document.head.appendChild(script);
  });
}

export const RAZORPAY_CONFIG = {
  name: "Finance AI",
  description: "Pro Plan - Monthly",
  theme: { color: "#1A1A1A" },
  method: {
    card: true,
    upi: true,
    netbanking: false,
    wallet: false,
    paylater: false,
  },
  config: {
    display: {
      sequence: ["block.card", "block.upi"],
      preferences: { show_default_blocks: true },
    },
  },
} as const;

export interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export function buildRazorpayOptions(
  order: OrderData,
  prefill: { email: string; name: string },
  onSuccess: (response: RazorpayResponse) => void,
) {
  return {
    key: order.razorpay_key_id,
    amount: order.amount,
    currency: order.currency,
    order_id: order.order_id,
    ...RAZORPAY_CONFIG,
    prefill,
    handler: onSuccess,
  };
}
