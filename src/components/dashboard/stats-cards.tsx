"use client";

import { TrendingUp, TrendingDown, Wallet, Activity, Target } from "lucide-react";
import { clsx } from "clsx";

interface Budget {
  id: string;
  amount: number;
  spent: number;
  remaining: number;
  start_date: string;
  end_date: string;
}

interface StatsCardsProps {
  totalIncome: number;
  totalExpense: number;
  yearExpense: number;
  balance: number;
  transactionCount: number;
  budget?: Budget | null;
}

export default function StatsCards({
  totalIncome,
  totalExpense,
  yearExpense,
  balance,
  transactionCount,
  budget,
}: StatsCardsProps) {
  const firstCard = budget
    ? {
        label: `${new Date(budget.start_date).toLocaleDateString("en-IN", { month: "long" })} Budget`,
        value: `₹${budget.amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`,
        sub: `${new Date(budget.start_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} — ${new Date(budget.end_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`,
        icon: Target,
        iconColor: "#f97316",
        iconBg: "rgba(249,115,22,0.1)",
      }
    : {
        label: "Total Income",
        value: `₹${totalIncome.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`,
        icon: TrendingUp,
        iconColor: "#10b981",
        iconBg: "rgba(16,185,129,0.1)",
      };

  const stats = [
    firstCard,
    {
      label: "Expenses This Month",
      value: `₹${totalExpense.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`,
      icon: TrendingDown,
      iconColor: "#ef4444",
      iconBg: "rgba(239,68,68,0.1)",
    },
    {
      label: "Expenses This Year",
      value: `₹${yearExpense.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`,
      icon: Wallet,
      iconColor: "#ef4444",
      iconBg: "rgba(239,68,68,0.08)",
      mobileHidden: true,
    },
    {
      label: "Transactions",
      value: transactionCount.toString(),
      icon: Activity,
      iconColor: "#6B7280",
      iconBg: "rgba(107,114,128,0.08)",
      mobileHidden: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={clsx("group bg-card border border-border rounded-xl md:rounded-2xl p-3 md:p-5 hover:border-border/80 transition-all duration-200 hover:shadow-[0_2px_12px_rgba(0,0,0,0.04)]", "mobileHidden" in stat && stat.mobileHidden && "hidden sm:block")}
          style={{ animationDelay: `${i * 50}ms` }}
        >
          <div className="flex items-center justify-between mb-2 md:mb-3">
            <span className="text-[10px] md:text-[11px] font-medium text-muted uppercase tracking-wider">{stat.label}</span>
            <div
              className="w-7 h-7 md:w-9 md:h-9 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
              style={{ background: stat.iconBg }}
            >
              <stat.icon className="w-3.5 h-3.5 md:w-[18px] md:h-[18px]" style={{ color: stat.iconColor }} />
            </div>
          </div>
          <p className="text-base md:text-[22px] font-bold tracking-tight text-foreground tabular-nums">{stat.value}</p>
          {"sub" in stat && stat.sub && (
            <p className="text-[10px] text-muted mt-1">{stat.sub}</p>
          )}
        </div>
      ))}
    </div>
  );
}
