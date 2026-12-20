"use client";

import { useState, useRef, useEffect, useCallback, KeyboardEvent } from "react";
import { Send, Crown, Sparkles, Plus, FileText, X } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { PLANS } from "@/lib/constants";

const placeholders = [
  "Paid ₹200 for auto rickshaw today",
  "How much did I spend on food this week?",
  "Add ₹3,000 salary income for December",
  "Compare my spending last month vs this month",
  "Show my top 5 expense categories",
  "I spent ₹1,200 on electricity bill",
];

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  prefill?: string;
  onPrefillConsumed?: () => void;
  upgradeStrip?: React.ReactNode;
  floatingStrip?: boolean;
}

export default function ChatInput({
  onSend,
  disabled,
  prefill,
  onPrefillConsumed,
  upgradeStrip,
  floatingStrip,
}: ChatInputProps) {
  const authUser = useAppSelector((state) => state.auth.user);
  const isPro = authUser?.plan === PLANS.PRO;
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);
  const [placeholder, setPlaceholder] = useState("");
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (prefill) {
      setInput(prefill);
      setFocused(true);
      onPrefillConsumed?.();
      setTimeout(() => textareaRef.current?.focus(), 0);
    }
  }, [prefill, onPrefillConsumed]);

  useEffect(() => {
    if (input || focused) return; // stop animation when user is typing or focused

    const current = placeholders[placeholderIdx];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      if (charIdx < current.length) {
        timeout = setTimeout(() => {
          setPlaceholder(current.slice(0, charIdx + 1));
          setCharIdx(charIdx + 1);
        }, 40);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => {
          setPlaceholder(current.slice(0, charIdx - 1));
          setCharIdx(charIdx - 1);
        }, 25);
      } else {
        setIsDeleting(false);
        setPlaceholderIdx((placeholderIdx + 1) % placeholders.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [charIdx, isDeleting, placeholderIdx, input, focused]);

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }, [input, disabled, onSend]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 110) + "px";
  };

  return (
    <div
      className="px-3 md:px-4 pb-4 md:pb-6 pt-2 shrink-0 pointer-events-none"
      style={{
        background: "linear-gradient(to bottom, transparent, #fdfbf8 30%)",
      }}
    >
      <div className="max-w-3xl mx-auto pointer-events-auto relative">
        {/* Upgrade strip */}
        {upgradeStrip && (
          <div
            className={
              floatingStrip
                ? "absolute bottom-full left-0 right-0 z-0 -mb-5"
                : "relative -mb-5 z-0"
            }
          >
            {upgradeStrip}
          </div>
        )}
        <div
          style={{
            outline: "none",
            border: "1px solid rgba(249,115,22,0.2)",
            boxShadow: focused
              ? "0px 4px 24px rgba(249,115,22,0.12), 0px 0px 16px 6px rgba(249,115,22,0.06)"
              : "0px 2px 12px rgba(249,115,22,0.1), 0px 1px 4px rgba(249,115,22,0.05)",
          }}
          className="relative z-10 flex flex-col justify-between gap-1.5 w-full min-h-25 md:min-h-30 rounded-2xl md:rounded-3xl p-3 md:p-4 bg-white transition-all duration-200"
        >
          <div className="relative w-full">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              rows={1}
              disabled={disabled}
              style={{ outline: "none", boxShadow: "none", border: "none" }}
              className="w-full resize-none bg-transparent py-0 pl-1 pr-0 overflow-y-auto text-[16px] leading-5.5 tracking-normal text-foreground disabled:bg-transparent disabled:opacity-50 max-h-27.5 relative z-10"
            />
            {!input && !focused && (
              <span className="absolute top-0 left-1 text-[16px] leading-5.5 text-[#9A9A9A] pointer-events-none z-0">
                {placeholder}
                <span className="inline-block w-[1.5px] h-4.25 bg-[#AAAAAA] ml-px align-middle animate-pulse" />
              </span>
            )}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowUploadModal(true)}
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer"
                style={{ background: "#eee" }}
              >
                <Plus className="w-4 h-4 text-foreground/70" />
              </button>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg px-4 py-2.5"
                style={
                  isPro
                    ? {
                        color: "#f97316",
                        background: "rgba(249,115,22,0.08)",
                      }
                    : {
                        color: "#6B7280",
                        background: "rgba(107,114,128,0.08)",
                      }
                }
              >
                {isPro ? (
                  <Crown className="w-3 h-3" />
                ) : (
                  <Sparkles className="w-3 h-3" />
                )}
                {isPro ? "Pro" : "Free"}
              </span>
            </div>
            <button
              onClick={handleSend}
              disabled={disabled || !input.trim()}
              className="rounded-full p-2.5 bg-foreground text-white hover:opacity-80 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Upload Files Modal */}
      {showUploadModal && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 pointer-events-auto"
          onClick={() => setShowUploadModal(false)}
        >
          <div
            className="relative bg-card rounded-2xl p-6 mx-4 max-w-sm w-full text-center animate-[slide-up_200ms_ease-out]"
            style={{ boxShadow: "0 24px 48px rgba(0,0,0,0.12)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowUploadModal(false);
              }}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center text-muted hover:text-foreground hover:bg-black/5 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
              style={{ background: "rgba(249,115,22,0.1)" }}
            >
              <FileText className="w-6 h-6" style={{ color: "#f97316" }} />
            </div>
            <h3 className="text-base font-semibold text-foreground mb-1">
              Upload Bills & Files
            </h3>
            <p className="text-sm text-muted mb-4">
              Soon you&apos;ll be able to upload receipts, bills, and documents
              for automatic expense tracking.
            </p>
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full"
              style={{ color: "#f97316", background: "rgba(249,115,22,0.08)" }}
            >
              Coming Soon
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
