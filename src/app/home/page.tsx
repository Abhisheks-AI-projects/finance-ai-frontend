"use client";

import { useState } from "react";
import { TrendingUp, ShoppingCart, Wallet, BarChart3, Sparkles, ArrowRight } from "lucide-react";
import InitiatingChatLoader from "@/components/chat/initiating-chat-loader";
import ChatInput from "@/components/chat/chat-input";
import UpgradeStrip from "@/components/chat/upgrade-strip";
import { LIMIT_TYPE } from "@/lib/constants";
import { useChat } from "@/hooks/useChat";
import { useAppDispatch } from "@/store/hooks";
import { setTitleLoading } from "@/store/slices/threadSlice";
import { useUser } from "@clerk/nextjs";

const suggestions = [
  {
    text: "Set this month's budget to \u20B915,000",
    icon: Wallet,
    gradient: "from-emerald-500/10 to-emerald-500/5",
    iconColor: "#000",
    iconBg: "rgba(136,136,136,0.1)",
  },
  {
    text: "I spent \u20B9500 on groceries today",
    icon: ShoppingCart,
    gradient: "from-orange-500/10 to-orange-500/5",
    iconColor: "#000",
    iconBg: "rgba(136,136,136,0.1)",
  },
  {
    text: "Show my transactions this month",
    icon: BarChart3,
    gradient: "from-blue-500/10 to-blue-500/5",
    iconColor: "#000",
    iconBg: "rgba(136,136,136,0.1)",
  },
];

export default function HomePage() {
  const {
    createThred,
    sendMessage,
    triggerAIResponse,
    navigateToThread,
    streaming,
  } = useChat();
  const dispatch = useAppDispatch();
  const { user } = useUser();
  const [prefill, setPrefill] = useState("");
  const [initiating, setInitiating] = useState(false);

  const handleSend = async (message: string) => {
    if (streaming || initiating) return;

    setInitiating(true);

    const threadId = await createThred();
    if (!threadId) {
      setInitiating(false);
      return;
    }

    dispatch(setTitleLoading(true));
    navigateToThread(threadId);

    const messageId = await sendMessage(threadId, message);
    if (!messageId) {
      dispatch(setTitleLoading(false));
      setInitiating(false);
      return;
    }

    triggerAIResponse(messageId, threadId);
  };

  if (initiating) {
    return <InitiatingChatLoader />;
  }

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  })();

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4 md:px-6 py-6 min-h-0 overflow-auto">
        <div className="w-full max-w-md">
          {/* Icon */}
          <div className="relative w-14 h-14 md:w-16 md:h-16 mx-auto mb-5">
            <div
              className="w-full h-full rounded-2xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #1a1a1a, #333)" }}
            >
              <TrendingUp className="w-7 h-7 md:w-8 md:h-8 text-white" />
            </div>
            <div
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: "#f97316" }}
            >
              <Sparkles className="w-3 h-3 text-white" />
            </div>
          </div>

          {/* Greeting */}
          <p className="text-[13px] font-medium uppercase tracking-wider mb-1" style={{ color: "#f97316" }}>
            {greeting}{user?.firstName ? `, ${user.firstName}` : ""}
          </p>
          <h2 className="text-xl md:text-3xl font-bold text-foreground mb-1.5 font-(family-name:--font-lora) italic">
            How can I help you?
          </h2>
          <p className="text-muted text-sm mb-6 md:mb-8">
            Track expenses, set budgets, and get insights — just ask.
          </p>

          {/* Suggestion Cards */}
          <div className="grid gap-1 w-full">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion.text}
                onClick={() => setPrefill(suggestion.text)}
                disabled={streaming}
                className="group flex items-center gap-2.5 w-full text-left bg-white border border-border/60 rounded-lg px-2.5 py-2 md:px-3 md:py-2.5 cursor-pointer hover:border-border hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)] active:scale-[0.98] transition-all duration-150 disabled:opacity-50"
              >
                <span
                  className="w-7 h-7 md:w-8 md:h-8 rounded-md flex items-center justify-center shrink-0"
                  style={{ background: suggestion.iconBg }}
                >
                  <suggestion.icon className="w-3.5 h-3.5" style={{ color: suggestion.iconColor }} />
                </span>
                <span className="flex-1 text-foreground text-xs md:text-[13px]">{suggestion.text}</span>
                <ArrowRight className="w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
      <ChatInput
        onSend={handleSend}
        disabled={streaming}
        prefill={prefill}
        onPrefillConsumed={() => setPrefill("")}
        upgradeStrip={<UpgradeStrip type={LIMIT_TYPE.HIT_CHAT_LIMIT} />}
        floatingStrip
      />
    </div>
  );
}
