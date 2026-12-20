"use client";

import { Check, Zap, Loader2 } from "lucide-react";
import Modal from "./Modal";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeUpgrade } from "@/store/slices/modalSlice";
import { PLANS } from "@/lib/constants";
import { useUpgrade } from "@/hooks/useUpgrade";

const freePlan = {
  features: [
    "5 messages per chat",
    "5 total chats",
    "Basic transaction tracking",
    "Monthly dashboard",
  ],
};

const proPlan = {
  features: [
    "Unlimited messages",
    "Unlimited chats",
    "Advanced AI insights",
    "Export transactions",
    "Multiple budgets",
    "Priority support",
  ],
};

export default function UpgradeModal() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const isOpen = useAppSelector((state) => state.modal.isUpgradeOpen);
  const onClose = () => dispatch(closeUpgrade());
  const isPro = user?.plan === PLANS.PRO;
  const { upgrade, orderLoading } = useUpgrade();

  if (!user) return null;

  const handleUpgrade = async () => {
    await upgrade(PLANS.PRO);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="780px">
      <div className="p-4 pt-6 md:p-8">
        <div className="text-center mb-5 md:mb-7">
          <h2
            className="text-2xl md:text-3xl font-bold italic"
            style={{ fontFamily: "var(--font-lora)" }}
          >
            Upgrade your plan
          </h2>
          <p className="text-xs md:text-sm text-muted mt-1.5">
            Unlock unlimited access to Finance AI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {/* Free */}
          <div
            className="rounded-2xl p-4 md:p-6 flex flex-col"
            style={{
              border: "1px solid rgba(253,186,116,0.4)",
              background: "rgba(255,247,237,0.5)",
            }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "#f97316" }}
            >
              Free
            </p>
            <div className="flex items-baseline gap-1 mt-2 mb-3 md:mb-5">
              <span className="text-3xl md:text-4xl font-bold tracking-tight">
                ₹0
              </span>
              <span className="text-sm text-muted">/forever</span>
            </div>

            <ul className="space-y-2 md:space-y-3 flex-1">
              {freePlan.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 text-[12px] md:text-[13px]"
                >
                  <Check
                    className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0"
                    style={{ color: "#fb923c" }}
                    strokeWidth={2.5}
                  />
                  <span className="text-foreground/70">{f}</span>
                </li>
              ))}
            </ul>

            <button
              disabled
              className="w-full mt-4 md:mt-6 py-2 md:py-2.5 rounded-full text-sm font-medium cursor-not-allowed"
              style={{
                border: "1px solid rgba(253,186,116,0.5)",
                color: "#f97316",
              }}
            >
              {isPro ? "Free Plan" : "Current Plan"}
            </button>
          </div>

          {/* Pro */}
          <div className="rounded-2xl border-2 border-primary p-4 md:p-6 flex flex-col relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Recommended
            </div>

            <p className="text-xs font-semibold text-primary uppercase tracking-wider">
              Pro
            </p>
            <div className="flex items-baseline gap-1 mt-2 mb-3 md:mb-5">
              <span className="text-3xl md:text-4xl font-bold tracking-tight">
                ₹299
              </span>
              <span className="text-sm text-muted">/month</span>
            </div>

            <ul className="space-y-2 md:space-y-3 flex-1">
              {proPlan.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 text-[12px] md:text-[13px]"
                >
                  <Check
                    className="w-3.5 h-3.5 md:w-4 md:h-4 text-accent shrink-0"
                    strokeWidth={2.5}
                  />
                  <span className="text-foreground">{f}</span>
                </li>
              ))}
            </ul>

            {isPro ? (
              <button
                disabled
                className="w-full mt-4 md:mt-6 py-2 md:py-2.5 rounded-full text-sm font-medium border border-primary text-primary cursor-not-allowed"
              >
                Current Plan
              </button>
            ) : (
              <button
                onClick={handleUpgrade}
                disabled={orderLoading}
                className="w-full mt-4 md:mt-6 py-2.5 md:py-3 rounded-full text-sm font-semibold bg-primary text-white hover:opacity-90 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {orderLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Upgrade to Pro
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
