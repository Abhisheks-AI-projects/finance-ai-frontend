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
  const isWarning = percentSpent > 80 && !isOverBudget;

  const barColor = isOverBudget ? "#ef4444" : isWarning ? "#f59e0b" : "#10b981";

  return (
    <div className="bg-card border border-border rounded-xl md:rounded-2xl p-3.5 md:p-6">
      <div className="flex items-center justify-between mb-3 md:mb-5">
        <div className="flex items-center gap-2 md:gap-3">
          <div
            className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center"
            style={{ background: "rgba(249,115,22,0.1)" }}
          >
            <Target className="w-4 h-4 md:w-5 md:h-5" style={{ color: "#f97316" }} />
          </div>
          <div>
            <h2 className="text-sm md:text-base font-semibold text-foreground">
              {new Date(budget.start_date).toLocaleDateString("en-IN", { month: "long" })} Budget
            </h2>
            <p className="text-[11px] text-muted">
              {formatDate(budget.start_date)} — {formatDate(budget.end_date)}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-base md:text-2xl font-bold tabular-nums">
            ₹{budget.amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
          </p>
          <p className="text-[11px] text-muted">Total Budget</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative w-full h-2 bg-secondary rounded-full overflow-hidden mb-1.5">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${percentSpent}%`, background: barColor }}
        />
      </div>
      <p className="text-[10px] text-muted text-right mb-4 tabular-nums">
        {Math.round(percentSpent)}% used
      </p>

      <div className="flex justify-between items-end">
        <div>
          <p className="text-[11px] text-muted mb-0.5">Spent</p>
          <p className="text-sm font-semibold tabular-nums" style={{ color: isOverBudget ? "#ef4444" : undefined }}>
            ₹{budget.spent.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-muted mb-0.5">{isOverBudget ? "Over by" : "Remaining"}</p>
          <p className="text-sm font-semibold tabular-nums" style={{ color: isOverBudget ? "#ef4444" : "#10b981" }}>
            ₹{isOverBudget
              ? (budget.spent - budget.amount).toLocaleString("en-IN", { maximumFractionDigits: 0 })
              : budget.remaining.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
          </p>
        </div>
      </div>
    </div>
  );
}
