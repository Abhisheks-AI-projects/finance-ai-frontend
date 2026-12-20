"use client";

import { useEffect } from "react";
import { Crown, Loader2, RotateCcw, Zap } from "lucide-react";
import { useClerk } from "@clerk/nextjs";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchUserMetadata } from "@/store/slices/authSlice";
import { fetchBilling, resetToFree } from "@/store/slices/billingSlice";
import { PLANS } from "@/lib/constants";
import { openUpgrade } from "@/store/slices/modalSlice";

export default function BillingPage() {
  const dispatch = useAppDispatch();
  const { closeUserProfile } = useClerk();
  const user = useAppSelector((state) => state.auth.user);
  const { planExpiresAt, payments, loading, resetting } = useAppSelector((state) => state.billing);
  const isPro = user?.plan === PLANS.PRO;

  useEffect(() => {
    dispatch(fetchBilling());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-[400px] animate-pulse">
        {/* Current Plan skeleton */}
        <div>
          <div className="h-3 w-24 bg-black/5 rounded mb-3" />
          <div className="rounded-xl p-4 bg-black/[0.03]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-black/5" />
                <div className="space-y-2">
                  <div className="h-3.5 w-16 bg-black/5 rounded" />
                  <div className="h-3 w-36 bg-black/5 rounded" />
                </div>
              </div>
              <div className="h-7 w-20 bg-black/5 rounded-full" />
            </div>
          </div>
        </div>

        {/* Payment History skeleton */}
        <div className="mt-8">
          <div className="h-3 w-32 bg-black/5 rounded mb-3" />
          <div className="space-y-3">
            <div className="h-3.5 w-full bg-black/5 rounded" />
            <div className="h-3.5 w-3/4 bg-black/5 rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full min-h-[400px]">
      {/* Current Plan */}
      <div>
        <p className="text-xs text-foreground/70 font-semibold uppercase tracking-wider mb-3">Current Plan</p>
        <div
          className="rounded-xl p-4 flex items-center justify-between"
          style={{
            background: isPro ? "rgba(255,247,237,0.7)" : "var(--secondary)",
            border: isPro ? "1px solid rgba(249,115,22,0.2)" : undefined,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={isPro ? { background: "rgba(249,115,22,0.12)" } : {}}
            >
              {isPro ? (
                <Crown className="w-4.5 h-4.5" style={{ color: "#f97316" }} />
              ) : (
                <Zap className="w-4.5 h-4.5 text-muted" />
              )}
            </div>
            <div>
              <p className="text-sm font-semibold" style={isPro ? { color: "#9a3412" } : {}}>
                {isPro ? "Pro" : "Free"}
              </p>
              <p className="text-xs" style={{ color: isPro ? "#c2410c" : "var(--muted)" }}>
                {isPro && planExpiresAt
                  ? `Renews ${new Date(planExpiresAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`
                  : isPro
                    ? "Active"
                    : "5 chats · 5 messages per chat"}
              </p>
            </div>
          </div>
          {isPro ? (
            <span
              className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ background: "rgba(249,115,22,0.12)", color: "#f97316" }}
            >₹299/mo</span>
          ) : (
            <button
              onClick={() => {
                closeUserProfile();
                dispatch(openUpgrade());
              }}
              className="text-xs font-semibold bg-primary text-white px-3.5 py-1.5 rounded-full hover:opacity-90 transition-colors cursor-pointer"
            >
              Upgrade
            </button>
          )}
        </div>
      </div>

      {/* Payment History */}
      <div className="mt-8">
        <p className="text-xs text-foreground/70 font-semibold uppercase tracking-wider mb-3">Payment History</p>
        {payments.length > 0 ? (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted border-b border-border">
                <th className="pb-2 font-medium">Description</th>
                <th className="pb-2 font-medium">Date</th>
                <th className="pb-2 font-medium text-right">Amount</th>
                <th className="pb-2 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} className="border-b border-border/50 last:border-0">
                  <td className="py-2.5">Pro Plan</td>
                  <td className="py-2.5 text-muted">
                    {new Date(payment.created_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="py-2.5 text-right font-medium">₹{payment.amount.toLocaleString("en-IN")}</td>
                  <td className="py-2.5 text-right">
                    <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                      payment.status === "captured"
                        ? "text-accent bg-accent/10"
                        : "text-yellow-600 bg-yellow-50"
                    }`}>
                      {payment.status === "captured" ? "Paid" : payment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-sm text-muted">No payments yet</p>
        )}
      </div>

      {/* QA: Reset to Free */}
      <div className="border-t border-dashed border-border pt-3 mt-auto">
        <button
          onClick={async () => {
            await dispatch(resetToFree());
            dispatch(fetchUserMetadata());
          }}
          disabled={resetting}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-danger border border-danger/20 bg-danger/5 hover:bg-danger/10 px-3 py-1.5 rounded-full cursor-pointer transition-colors disabled:opacity-50"
        >
          {resetting ? <Loader2 className="w-3 h-3 animate-spin" /> : <RotateCcw className="w-3 h-3" />}
          Reset to Free Plan
        </button>
      </div>
    </div>
  );
}
