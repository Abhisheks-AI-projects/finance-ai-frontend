"use client";

import { TrendingUp, TrendingDown, Wallet, Activity, Target } from "lucide-react";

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
        color: "text-primary",
        bg: "bg-primary/10",
      }
    : {
        label: "Total Income",
        value: `₹${totalIncome.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`,
        icon: TrendingUp,
        color: "text-accent",
        bg: "bg-accent/10",
      };

  const stats = [
    firstCard,
    {
      label: "Expenses This Month",
      value: `₹${totalExpense.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`,
      icon: TrendingDown,
      color: "text-danger",
      bg: "bg-danger/10",
    },
    {
      label: "Expenses This Year",
      value: `₹${yearExpense.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`,
      icon: Wallet,
      color: "text-danger",
      bg: "bg-danger/10",
    },
    {
      label: "Transactions",
      value: transactionCount.toString(),
      icon: Activity,
      color: "text-muted",
      bg: "bg-secondary",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-card border border-border rounded-2xl p-5 hover:shadow-sm transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-muted uppercase tracking-wide">{stat.label}</span>
            <div
              className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center`}
            >
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
          </div>
          <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
          {"sub" in stat && stat.sub && (
            <p className="text-[10px] text-muted mt-1">{stat.sub}</p>
          )}
        </div>
      ))}
    </div>
  );
}
