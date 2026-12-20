"use client";

import { SignIn, useAuth } from "@clerk/nextjs";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeSignIn, openSignUp } from "@/store/slices/modalSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { TrendingUp, MessageSquare, PieChart, Zap } from "lucide-react";
import Modal from "./Modal";
import "./auth-form.css";

const SignInModal = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const isOpen = useAppSelector((state) => state.modal.isSignInOpen);

  useEffect(() => {
    if (isSignedIn && isOpen) {
      dispatch(closeSignIn());
      router.push("/chat");
    }
  }, [isSignedIn, isOpen, dispatch, router]);

  const handleSwitchToSignUp = () => {
    dispatch(closeSignIn());
    dispatch(openSignUp());
  };

  return (
    <Modal isOpen={isOpen} onClose={() => dispatch(closeSignIn())}>
      <div className="flex flex-col md:flex-row min-h-[480px]">
        {/* Left — Branding Panel (desktop only) */}
        <div
          className="hidden md:flex md:w-[45%] flex-col justify-between p-8 rounded-l-2xl"
          style={{ background: "linear-gradient(160deg, #1a1a1a 0%, #2a2a2a 100%)" }}
        >
          <div>
            <div className="flex items-center gap-2 mb-10">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-bold text-sm">Finance AI</span>
            </div>
            <h2 className="text-2xl font-bold text-white leading-snug mb-3">
              Welcome back
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              Sign in to continue managing your finances with AI.
            </p>
          </div>

          <div className="space-y-3">
            <FeatureItem icon={<MessageSquare className="w-3.5 h-3.5" />} text="Chat-based tracking" />
            <FeatureItem icon={<PieChart className="w-3.5 h-3.5" />} text="Smart budgets & insights" />
            <FeatureItem icon={<Zap className="w-3.5 h-3.5" />} text="Instant expense logging" />
          </div>
        </div>

        {/* Right — Form */}
        <div className="flex-1 flex flex-col justify-center px-6 py-8 md:px-10 md:py-8">
          {/* Mobile header */}
          <div className="md:hidden text-center mb-6">
            <h2 className="text-2xl font-bold tracking-tight font-[family-name:var(--font-lora)] italic">Welcome back</h2>
            <p className="text-sm text-muted mt-1">Sign in to your account</p>
          </div>

          {/* Desktop header */}
          <div className="hidden md:block mb-6">
            <h2 className="text-2xl font-bold tracking-tight font-[family-name:var(--font-lora)] italic">Sign in</h2>
            <p className="text-sm text-muted mt-1">Enter your credentials to continue</p>
          </div>

          <SignIn
            routing="hash"
            forceRedirectUrl="/chat"
            signUpForceRedirectUrl="/chat"
            appearance={{
              elements: {
                rootBox: { width: "100%" },
                cardBox: { width: "100%", maxWidth: "100%", boxShadow: "none", border: "none" },
                card: { width: "100%", maxWidth: "100%", padding: "0", boxShadow: "none" },
                header: { display: "none" },
                headerTitle: { display: "none" },
                headerSubtitle: { display: "none" },
                formFieldInput: { width: "100%", boxSizing: "border-box" },
                formButtonPrimary: { width: "100%" },
                socialButtonsBlockButton: { width: "100%" },
              },
            }}
          />
          <p className="mt-5 text-center text-sm text-muted">
            Don&apos;t have an account?{" "}
            <button
              onClick={handleSwitchToSignUp}
              className="text-foreground hover:underline font-medium cursor-pointer"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </Modal>
  );
};

function FeatureItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-7 h-7 rounded-lg bg-white/8 flex items-center justify-center text-white/70">
        {icon}
      </div>
      <span className="text-sm text-white/60">{text}</span>
    </div>
  );
}

export default SignInModal;
