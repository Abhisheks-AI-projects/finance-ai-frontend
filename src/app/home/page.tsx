"use client";

import { useState } from "react";
import { TrendingUp, ShoppingCart, Wallet, BarChart3 } from "lucide-react";
import InitiatingChatLoader from "@/components/chat/initiating-chat-loader";
import ChatInput from "@/components/chat/chat-input";
import UpgradeStrip from "@/components/chat/upgrade-strip";
import { LIMIT_TYPE } from "@/lib/constants";
import { useChat } from "@/hooks/useChat";
import { useAppDispatch } from "@/store/hooks";
import { setTitleLoading } from "@/store/slices/threadSlice";

const suggestions = [
  {
    text: "Set this month's budget to ₹15,000",
    icon: Wallet,
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    text: "I spent ₹500 on groceries today",
    icon: ShoppingCart,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    text: "Show my transactions this month",
    icon: BarChart3,
    color: "text-blue-500",
    bg: "bg-blue-50",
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

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 flex flex-col items-center justify-center text-center p-4 md:p-6 min-h-0 overflow-auto">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
          <TrendingUp className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Finance AI Assistant</h2>
        <p className="text-muted text-sm max-w-md mb-6">
          I can help you track income and expenses. Try saying something like:
        </p>
        <div className="grid gap-1.5 w-full max-w-md">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion.text}
              onClick={() => setPrefill(suggestion.text)}
              disabled={streaming}
              className="flex items-center gap-3 w-full text-sm text-left bg-white border border-[#E5E5E5] rounded-xl px-3 py-2.5 cursor-pointer hover:border-primary/20 hover:bg-[#FAFAFA] transition-colors duration-150 disabled:opacity-50"
            >
              <span
                className={`${suggestion.bg} ${suggestion.color} w-8 h-8 rounded-lg flex items-center justify-center shrink-0`}
              >
                <suggestion.icon className="w-4 h-4" />
              </span>
              <span className="text-foreground">{suggestion.text}</span>
            </button>
          ))}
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
