"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowDownRight, ArrowRight, MessageSquare } from "lucide-react";
import type { Transaction } from "@/lib/types";

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export default function RecentTransactions({
  transactions,
}: RecentTransactionsProps) {
  if (transactions.length === 0) {
    return (
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="text-base font-semibold mb-6">Recent Transactions</h2>
        <div className="flex flex-col items-center py-8">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
            style={{ background: "rgba(107,114,128,0.08)" }}
          >
            <MessageSquare className="w-5 h-5 text-muted" />
          </div>
          <p className="text-sm text-muted text-center max-w-xs">
            No transactions yet. Start a chat with AI to add your first transaction.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-5 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold">Recent Transactions</h2>
        <Link
          href="/transactions"
          className="text-xs font-medium text-muted hover:text-foreground flex items-center gap-1 transition-colors"
        >
          View all
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
      <div className="divide-y divide-border/50">
        {transactions.slice(0, 5).map((t) => {
          const isIncome = t.transaction_type === "income";
          return (
            <div
              key={t.id}
              className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    background: isIncome ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.08)",
                  }}
                >
                  {isIncome ? (
                    <ArrowUpRight className="w-4 h-4" style={{ color: "#10b981" }} />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" style={{ color: "#ef4444" }} />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium capitalize truncate">{t.category}</p>
                  <p className="text-[11px] text-muted mt-0.5 truncate">
                    {t.description ||
                      new Date(t.transaction_date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                  </p>
                </div>
              </div>
              <span
                className="text-sm font-semibold tabular-nums shrink-0 ml-3"
                style={{ color: isIncome ? "#10b981" : "#ef4444" }}
              >
                {isIncome ? "+" : "-"}₹
                {t.amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
