"use client";

import { useEffect } from "react";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchUserMetadata } from "@/store/slices/authSlice";
import { fetchDashboard, fetchTransactions } from "@/store/slices/transactionSlice";
import { useAuthReady } from "@/components/auth-sync";
import StatsCards from "@/components/dashboard/stats-cards";
import RecentTransactions from "@/components/dashboard/recent-transactions";
import BudgetCard from "@/components/dashboard/budget-card";

function DashboardSkeleton() {
  return (
    <div className="flex-1 p-4 md:p-6 space-y-5 md:space-y-7 animate-pulse">
      {/* Welcome skeleton */}
      <div className="rounded-2xl p-5 md:p-7 bg-secondary">
        <div className="h-7 w-56 bg-muted/20 rounded-lg mb-2" />
        <div className="h-4 w-40 bg-muted/15 rounded-lg" />
      </div>
      {/* Stats skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-card border border-border rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="h-3 w-20 bg-muted/20 rounded" />
              <div className="w-10 h-10 bg-muted/10 rounded-xl" />
            </div>
            <div className="h-7 w-28 bg-muted/20 rounded-lg" />
          </div>
        ))}
      </div>
      {/* Budget skeleton */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-muted/10 rounded-xl" />
            <div>
              <div className="h-5 w-36 bg-muted/20 rounded mb-1.5" />
              <div className="h-3 w-28 bg-muted/15 rounded" />
            </div>
          </div>
        </div>
        <div className="h-2.5 bg-muted/10 rounded-full mb-4" />
        <div className="flex justify-between">
          <div className="h-5 w-20 bg-muted/15 rounded" />
          <div className="h-5 w-20 bg-muted/15 rounded" />
        </div>
      </div>
      {/* Transactions skeleton */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="h-5 w-40 bg-muted/20 rounded mb-5" />
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-muted/10 rounded-xl" />
              <div>
                <div className="h-4 w-24 bg-muted/15 rounded mb-1.5" />
                <div className="h-3 w-16 bg-muted/10 rounded" />
              </div>
            </div>
            <div className="h-4 w-16 bg-muted/15 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const authReady = useAuthReady();
  const { user } = useAppSelector((state) => state.auth);
  const { dashboard, transactions, loading } = useAppSelector((state) => state.transaction);

  useEffect(() => {
    if (authReady) {
      dispatch(fetchUserMetadata());
      dispatch(fetchDashboard());
      dispatch(fetchTransactions());
    }
  }, [dispatch, authReady]);

  if (loading && !dashboard) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="flex-1 p-4 md:p-6 space-y-5 md:space-y-7 overflow-auto">
      {/* Welcome */}
      <div
        className="relative overflow-hidden rounded-xl md:rounded-2xl p-3.5 md:p-7"
        style={{
          background: "linear-gradient(135deg, #ffedd5, #fff7ed, #fffbf5)",
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium mb-1" style={{ color: "#c2410c" }}>
              {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
            </p>
            <h1 className="text-lg md:text-2xl font-bold" style={{ color: "#9a3412" }}>
              Welcome back{user?.name ? `, ${user.name}` : ""}
            </h1>
            <p className="text-sm mt-1" style={{ color: "#c2410c" }}>
              Here&apos;s your financial overview
            </p>
          </div>
          <Link
            href="/chat"
            className="inline-flex items-center justify-center w-full sm:w-auto gap-1.5 md:gap-2 bg-white font-medium text-xs md:text-sm px-3.5 md:px-5 py-2 md:py-2.5 rounded-full transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{
              color: "#f97316",
              border: "1.5px solid #f97316",
            }}
          >
            <MessageSquare className="w-4 h-4" />
            Chat with AI
          </Link>
        </div>
      </div>

      {/* Stats */}
      <StatsCards
        totalIncome={dashboard?.month_income ?? 0}
        totalExpense={dashboard?.month_expense ?? 0}
        yearExpense={transactions
          .filter((t) => t.transaction_type === "expense" && new Date(t.transaction_date).getFullYear() === new Date().getFullYear())
          .reduce((sum, t) => sum + t.amount, 0)}
        balance={dashboard?.balance ?? 0}
        transactionCount={dashboard?.transaction_count ?? 0}
        budget={dashboard?.budget}
      />

      {/* Budget */}
      {dashboard?.budget && <BudgetCard budget={dashboard.budget} />}

      {/* Recent Transactions */}
      <RecentTransactions transactions={transactions} />
    </div>
  );
}
