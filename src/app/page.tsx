"use client";

import {
  ArrowRight,
  TrendingUp,
  Zap,
  MessageSquare,
  PieChart,
  Sparkles,
} from "lucide-react";
import { useAppDispatch } from "@/store/hooks";
import { openSignIn, openSignUp } from "@/store/slices/modalSlice";
import SignInModal from "@/components/modals/SignInModal";
import SignUpModal from "@/components/modals/SignUpModal";

export default function HomePage() {
  const dispatch = useAppDispatch();

  return (
    <div className="md:h-dvh flex flex-col bg-background md:overflow-hidden">
      {/* Auth Modals */}
      <SignInModal />
      <SignUpModal />

      {/* Navbar */}
      <nav className="shrink-0 sticky top-0 z-50 bg-background/70 backdrop-blur-xl" style={{ boxShadow: "0 4px 20px rgba(249,115,22,0.08)" }}>
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight">Finance AI</span>
          </div>
          <div
            className="flex items-center gap-1 p-1 rounded-full"
            style={{ background: "rgba(0,0,0,0.04)" }}
          >
            <button
              onClick={() => dispatch(openSignIn())}
              className="text-sm font-medium text-muted hover:text-foreground transition-colors cursor-pointer px-4 py-1.5 rounded-full hover:bg-white"
            >
              Sign In
            </button>
            <button
              onClick={() => dispatch(openSignUp())}
              className="text-sm font-medium cursor-pointer px-4 py-1.5 rounded-full bg-foreground text-white hover:opacity-90 transition-opacity"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Main — fills remaining space */}
      <main className="flex-1 flex flex-col justify-center min-h-0">
        <div className="max-w-6xl mx-auto px-6 w-full">
          {/* Hero */}
          <div className="text-center mb-10 md:mb-14 mt-6 md:mt-0">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 text-xs font-medium px-3.5 py-1.5 rounded-full mb-5 md:mb-6"
              style={{ background: "rgba(0,0,0,0.04)", color: "#555" }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Finance Assistant
            </div>

            {/* Heading */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 font-[family-name:var(--font-lora)] italic leading-[1.1]">
              Manage Your Money
              <br />
              <span className="not-italic" style={{ color: "#f97316" }}>Through Conversation</span>
            </h1>

            {/* Subheading */}
            <p className="text-sm md:text-base text-muted max-w-md mx-auto mb-7 md:mb-8 leading-relaxed">
              Track income, expenses, and budgets by simply talking to AI.
              No forms, no spreadsheets — just say what you spent.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => dispatch(openSignUp())}
                className="btn-primary inline-flex items-center gap-2 text-sm md:text-base cursor-pointer px-6! py-2.5! md:px-7! md:py-3!"
              >
                Start Free
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => dispatch(openSignIn())}
                className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground px-5 py-2.5 rounded-full transition-colors cursor-pointer border border-border hover:border-foreground/20"
              >
                I have an account
              </button>
            </div>
          </div>

          {/* Feature Cards — inline row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 max-w-3xl mx-auto">
            <FeatureCard
              icon={<MessageSquare className="w-4 h-4" />}
              title="Chat Interface"
              description="Add transactions through natural conversation."
            />
            <FeatureCard
              icon={<Zap className="w-4 h-4" />}
              title="Instant Tracking"
              description="Say what you spent — it's categorized automatically."
            />
            <FeatureCard
              icon={<PieChart className="w-4 h-4" />}
              title="Smart Budgets"
              description="Set budgets and get alerts before you overspend."
            />
          </div>
        </div>
      </main>

      {/* Footer — minimal */}
      <footer className="shrink-0 py-4 px-6">
        <p className="text-[11px] text-muted text-center">&copy; {new Date().getFullYear()} Finance AI</p>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div
      className="flex items-start gap-3 rounded-xl px-4 py-3 border border-border/60 bg-card hover:border-border transition-colors"
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
        style={{ background: "rgba(0,0,0,0.04)" }}
      >
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-0.5">{title}</h3>
        <p className="text-xs text-muted leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
