"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setPlan, fetchUserMetadata } from "@/store/slices/authSlice";
import { createOrder, verifyPayment } from "@/store/slices/billingSlice";
import type { PlanType } from "@/lib/constants";
import { loadRazorpayScript, buildRazorpayOptions } from "@/lib/razorpay";
import type { RazorpayResponse } from "@/lib/razorpay";

export function useUpgrade() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const orderLoading = useAppSelector((state) => state.billing.orderLoading);

  const prefill = {
    email: user?.email || "",
    name: user?.name || "",
  };

  const handlePaymentSuccess = async (response: RazorpayResponse, plan: PlanType) => {
    try {
      await dispatch(verifyPayment(response)).unwrap();
      dispatch(setPlan(plan));
      dispatch(fetchUserMetadata());
    } catch {
      console.error("Payment verification failed");
    }
  };

  const upgrade = async (plan: PlanType) => {
    if (!user) return;
    try {
      await loadRazorpayScript();
      const order = await dispatch(createOrder(plan)).unwrap();
      const options = buildRazorpayOptions(
        order,
        prefill,
        (response: RazorpayResponse) => handlePaymentSuccess(response, plan),
      );
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Failed to create order:", error);
    }
  };

  return { upgrade, orderLoading };
}
