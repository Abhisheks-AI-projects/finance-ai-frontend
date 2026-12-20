"use client";

import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { Transaction } from "@/lib/types";

interface TransactionTableProps {
  transactions: Transaction[];
}

export default function TransactionTable({
  transactions,
}: TransactionTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="bg-card border border-border rounded-xl p-8 md:p-12 text-center">
        <p className="text-muted text-xs md:text-sm">
          No transactions found. Use the AI chat to add transactions.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Mobile: card list */}
      <div className="md:hidden bg-card border border-border rounded-xl overflow-hidden flex flex-col h-full">
        <div className="flex-1 overflow-y-auto divide-y divide-border/50">
          {transactions.map((t) => {
            const isIncome = t.transaction_type === "income";
            return (
              <div key={t.id} className="flex items-center justify-between px-3 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${
                      isIncome ? "bg-accent/10" : "bg-danger/10"
                    }`}
                  >
                    {isIncome ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5 text-danger" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium capitalize truncate">{t.category}</p>
                    <p className="text-[10px] text-muted truncate">
                      {new Date(t.transaction_date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                      {t.description ? ` · ${t.description}` : ""}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-xs font-semibold tabular-nums shrink-0 ml-2 ${
                    isIncome ? "text-accent" : "text-danger"
                  }`}
                >
                  {isIncome ? "+" : "-"}₹
                  {t.amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop: table */}
      <div className="hidden md:flex bg-card border border-border rounded-xl flex-col h-full overflow-hidden">
        <table className="w-full table-fixed">
          <colgroup>
            <col className="w-[15%]" />
            <col className="w-[18%]" />
            <col className="w-[30%]" />
            <col className="w-[20%]" />
            <col className="w-[17%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider px-6 py-3">
                Type
              </th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider px-6 py-3">
                Category
              </th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider px-6 py-3">
                Description
              </th>
              <th className="text-left text-xs font-medium text-muted uppercase tracking-wider px-6 py-3">
                Date
              </th>
              <th className="text-right text-xs font-medium text-muted uppercase tracking-wider px-6 py-3">
                Amount
              </th>
            </tr>
          </thead>
        </table>
        <div className="flex-1 overflow-y-auto">
        <table className="w-full table-fixed">
          <colgroup>
            <col className="w-[15%]" />
            <col className="w-[18%]" />
            <col className="w-[30%]" />
            <col className="w-[20%]" />
            <col className="w-[17%]" />
          </colgroup>
          <tbody className="divide-y divide-border">
            {transactions.map((t) => (
              <tr key={t.id} className="hover:bg-secondary/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-md flex items-center justify-center ${
                        t.transaction_type === "income"
                          ? "bg-accent/10"
                          : "bg-danger/10"
                      }`}
                    >
                      {t.transaction_type === "income" ? (
                        <ArrowUpRight className="w-4 h-4 text-accent" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 text-danger" />
                      )}
                    </div>
                    <span className="text-sm capitalize">
                      {t.transaction_type}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm capitalize bg-secondary px-2.5 py-1 rounded-md">
                    {t.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-muted">
                  {t.description || "-"}
                </td>
                <td className="px-6 py-4 text-sm text-muted">
                  <div>{new Date(t.transaction_date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>
                  {t.created_at && (
                    <div className="text-xs text-muted">
                      {new Date(t.created_at).toLocaleTimeString("en-IN", {
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </>
  );
}
