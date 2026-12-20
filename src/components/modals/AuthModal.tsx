"use client";

import { SignIn, SignUp, useAuth } from "@clerk/nextjs";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeSignIn, closeSignUp, openSignIn, openSignUp } from "@/store/slices/modalSlice";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { TrendingUp, MessageSquare, PieChart, Zap, Shield, Sparkles, Bot } from "lucide-react";
import Modal from "./Modal";
import "./auth-form.css";

const AuthModal = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const isSignInOpen = useAppSelector((state) => state.modal.isSignInOpen);
  const isSignUpOpen = useAppSelector((state) => state.modal.isSignUpOpen);

  const isOpen = (isSignInOpen || isSignUpOpen) && !isSignedIn;
  // Track which view to show - defaults to whichever is open
  const [activeView, setActiveView] = useState<"signin" | "signup">("signin");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sync activeView with redux state when modal opens
  useEffect(() => {
    if (isSignInOpen) setActiveView("signin");
    if (isSignUpOpen) setActiveView("signup");
  }, [isSignInOpen, isSignUpOpen]);


  useEffect(() => {
    if (isSignedIn) {
      const wasSignIn = isSignInOpen;
      if (isSignInOpen) dispatch(closeSignIn());
      if (isSignUpOpen) dispatch(closeSignUp());
      if (wasSignIn || isSignUpOpen) {
        router.push(wasSignIn ? "/dashboard" : "/");
      }
    }
  }, [isSignedIn, isSignInOpen, isSignUpOpen, dispatch, router]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleClose = () => {
    if (isSignInOpen) dispatch(closeSignIn());
    if (isSignUpOpen) dispatch(closeSignUp());
  };

  const switchToSignUp = () => {
    setIsTransitioning(true);
    timeoutRef.current = setTimeout(() => {
      setActiveView("signup");
      dispatch(openSignUp());
      setIsTransitioning(false);
    }, 200);
  };

  const switchToSignIn = () => {
    setIsTransitioning(true);
    timeoutRef.current = setTimeout(() => {
      setActiveView("signin");
      dispatch(openSignIn());
      setIsTransitioning(false);
    }, 200);
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="flex flex-col md:flex-row min-h-120 overflow-hidden">
        {/* Left — Branding Panel (desktop only) */}
        <div
          className="hidden md:flex md:w-[45%] flex-col justify-between p-8 rounded-l-2xl relative overflow-hidden"
          style={{ background: "linear-gradient(160deg, #1a1a1a 0%, #2a2a2a 100%)" }}
        >
          <div>
            <div className="flex items-center gap-2 mb-10">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-bold text-sm">Finance AI</span>
            </div>

            {/* Animated heading & description */}
            <div className="relative">
              <div
                className={`transition-all duration-300 ease-in-out ${
                  activeView === "signin"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-3 absolute inset-0"
                }`}
              >
                <h2 className="text-2xl font-bold text-white leading-snug mb-3">Welcome back</h2>
                <p className="text-sm text-white/50 leading-relaxed">
                  Sign in to continue managing your finances with AI.
                </p>
              </div>
              <div
                className={`transition-all duration-300 ease-in-out ${
                  activeView === "signup"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3 absolute inset-0"
                }`}
              >
                <h2 className="text-2xl font-bold text-white leading-snug mb-3">Start your journey</h2>
                <p className="text-sm text-white/50 leading-relaxed">
                  Create an account and take control of your finances with AI.
                </p>
              </div>
            </div>
          </div>

          {/* Animated features */}
          <div className="relative">
            <div
              className={`space-y-3 transition-all duration-300 ease-in-out ${
                activeView === "signin"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2 absolute inset-x-0 bottom-0"
              }`}
            >
              <FeatureItem icon={<MessageSquare className="w-3.5 h-3.5" />} text="Chat-based tracking" />
              <FeatureItem icon={<PieChart className="w-3.5 h-3.5" />} text="Smart budgets & insights" />
              <FeatureItem icon={<Zap className="w-3.5 h-3.5" />} text="Instant expense logging" />
            </div>
            <div
              className={`space-y-3 transition-all duration-300 ease-in-out ${
                activeView === "signup"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2 absolute inset-x-0 bottom-0"
              }`}
            >
              <FeatureItem icon={<Sparkles className="w-3.5 h-3.5" />} text="5 free chats to get started" />
              <FeatureItem icon={<Bot className="w-3.5 h-3.5" />} text="AI-powered expense tracking" />
              <FeatureItem icon={<Shield className="w-3.5 h-3.5" />} text="Encrypted & private data" />
            </div>
          </div>
        </div>

        {/* Right — Form with crossfade animation */}
        <div className="flex-1 flex flex-col justify-center px-6 py-8 md:px-10 md:py-8 relative overflow-hidden">
          <div
            className={`transition-all duration-200 ease-in-out ${
              isTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"
            }`}
          >
            {activeView === "signin" ? (
              <>
                {/* Mobile header */}
                <div className="md:hidden text-center mb-6">
                  <h2 className="text-2xl font-bold tracking-tight font-(family-name:--font-lora) italic">Welcome back</h2>
                  <p className="text-sm text-muted mt-1">Sign in to your account</p>
                </div>
                {/* Desktop header */}
                <div className="hidden md:block mb-6">
                  <h2 className="text-2xl font-bold tracking-tight font-(family-name:--font-lora) italic">Sign in</h2>
                  <p className="text-sm text-muted mt-1">Enter your credentials to continue</p>
                </div>
                <SignIn
                  routing="hash"
                  forceRedirectUrl="/dashboard"
                  signUpForceRedirectUrl="/dashboard"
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
                    onClick={switchToSignUp}
                    className="text-foreground hover:underline font-medium cursor-pointer"
                  >
                    Sign Up
                  </button>
                </p>
              </>
            ) : (
              <>
                {/* Mobile header */}
                <div className="md:hidden text-center mb-6">
                  <h2 className="text-2xl font-bold tracking-tight font-(family-name:--font-lora) italic">Create your account</h2>
                  <p className="text-sm text-muted mt-1">Start managing your finances with AI</p>
                </div>
                {/* Desktop header */}
                <div className="hidden md:block mb-6">
                  <h2 className="text-2xl font-bold tracking-tight font-(family-name:--font-lora) italic">Create account</h2>
                  <p className="text-sm text-muted mt-1">It only takes a minute</p>
                </div>
                <SignUp
                  routing="hash"
                  forceRedirectUrl="/"
                  signInForceRedirectUrl="/"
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
                  Already have an account?{" "}
                  <button
                    onClick={switchToSignIn}
                    className="text-foreground hover:underline font-medium cursor-pointer"
                  >
                    Sign In
                  </button>
                </p>
              </>
            )}
          </div>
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

export default AuthModal;
