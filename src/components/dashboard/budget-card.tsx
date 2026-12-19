"use client";

import { Target } from "lucide-react";

interface Budget {
  id: string;
  amount: number;
  spent: number;
  remaining: number;
  start_date: string;
  end_date: string;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function BudgetCard({ budget }: { budget: Budget }) {
  const percentSpent = Math.min((budget.spent / budget.amount) * 100, 100);
  const isOverBudget = budget.spent > budget.amount;

  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Your {new Date(budget.start_date).toLocaleDateString("en-IN", { month: "long" })} Budget</h2>
            <p className="text-xs text-muted">
              {formatDate(budget.start_date)} — {formatDate(budget.end_date)}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold">
            ₹{budget.amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
          </p>
          <p className="text-xs text-muted">Total Budget</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2.5 bg-secondary rounded-full overflow-hidden mb-4">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isOverBudget ? "bg-danger" : percentSpent > 80 ? "bg-yellow-500" : "bg-accent"
          }`}
          style={{ width: `${percentSpent}%` }}
        />
      </div>

      <div className="flex justify-between text-sm">
        <div>
          <p className="text-xs text-muted mb-0.5">Spent</p>
          <p className={`font-semibold ${isOverBudget ? "text-danger" : "text-foreground"}`}>
            ₹{budget.spent.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted mb-0.5">{isOverBudget ? "Over by" : "Remaining"}</p>
          <p className={`font-semibold ${isOverBudget ? "text-danger" : "text-accent"}`}>
            ₹{isOverBudget
              ? (budget.spent - budget.amount).toLocaleString("en-IN", { maximumFractionDigits: 0 })
              : budget.remaining.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
          </p>
        </div>
      </div>
    </div>
  );
}
