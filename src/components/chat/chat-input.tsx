"use client";

import { useState, useRef, useEffect, useCallback, KeyboardEvent } from "react";
import { Send, Crown, Sparkles } from "lucide-react";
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

export default function ChatInput({ onSend, disabled, prefill, onPrefillConsumed, upgradeStrip, floatingStrip }: ChatInputProps) {
  const authUser = useAppSelector((state) => state.auth.user);
  const isPro = authUser?.plan === PLANS.PRO;
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);
  const [placeholder, setPlaceholder] = useState("");
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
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
    <div className="px-3 md:px-4 pb-4 md:pb-6 pt-2 shrink-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, transparent, #fdfbf8 30%)" }}>
      <div className="max-w-3xl mx-auto pointer-events-auto relative">
        {/* Upgrade strip */}
        {upgradeStrip && (
          <div className={floatingStrip ? "absolute bottom-full left-0 right-0 z-0 -mb-5" : "relative -mb-5 z-0"}>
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
          className="relative z-10 flex flex-col justify-between gap-[6px] w-full min-h-[100px] md:min-h-[120px] rounded-2xl md:rounded-3xl p-3 md:p-4 bg-white transition-all duration-200"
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
              className="w-full resize-none bg-transparent py-0 pl-1 pr-0 overflow-y-auto text-[16px] leading-[22px] tracking-normal text-foreground disabled:bg-transparent disabled:opacity-50 max-h-[110px] relative z-10"
            />
            {!input && !focused && (
              <span className="absolute top-0 left-1 text-[16px] leading-[22px] text-[#9A9A9A] pointer-events-none z-0">
                {placeholder}
                <span className="inline-block w-[1.5px] h-[17px] bg-[#AAAAAA] ml-[1px] align-middle animate-pulse" />
              </span>
            )}
          </div>
          <div className="flex items-center justify-between">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg px-4 py-[10px]"
              style={isPro ? {
                color: "#f97316",
                background: "rgba(249,115,22,0.08)",
              } : {
                color: "#6B7280",
                background: "rgba(107,114,128,0.08)",
              }}
            >
              {isPro ? <Crown className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
              {isPro ? "Pro" : "Free"}
            </span>
            <button
              onClick={handleSend}
              disabled={disabled || !input.trim()}
              className="rounded-full p-[10px] bg-foreground text-white hover:opacity-80 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
