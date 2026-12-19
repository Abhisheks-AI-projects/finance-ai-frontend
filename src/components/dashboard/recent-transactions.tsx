"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowDownRight, ArrowRight } from "lucide-react";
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
        <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
        <p className="text-muted text-sm text-center py-8">
          No transactions yet. Start a chat with AI to add your first
          transaction!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold">Recent Transactions</h2>
        <Link
          href="/transactions"
          className="text-xs font-medium text-muted hover:text-foreground flex items-center gap-1 transition-colors"
        >
          View all
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
      <div className="space-y-1">
        {transactions.slice(0, 5).map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between py-3 px-3 -mx-3 rounded-xl hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  t.transaction_type === "income"
                    ? "bg-accent/10"
                    : "bg-danger/10"
                }`}
              >
                {t.transaction_type === "income" ? (
                  <ArrowUpRight className="w-5 h-5 text-accent" />
                ) : (
                  <ArrowDownRight className="w-5 h-5 text-danger" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium capitalize">{t.category}</p>
                <p className="text-xs text-muted mt-0.5">
                  {t.description || new Date(t.transaction_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
            </div>
            <span
              className={`text-sm font-semibold ${
                t.transaction_type === "income"
                  ? "text-accent"
                  : "text-danger"
              }`}
            >
              {t.transaction_type === "income" ? "+" : "-"}₹
              {t.amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
