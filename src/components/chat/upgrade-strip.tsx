"use client";

import { Zap } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { PLANS, LIMIT_TYPE, MESSAGE_TYPE } from "@/lib/constants";
import type { LimitType } from "@/lib/constants";
import { openUpgrade } from "@/store/slices/modalSlice";

export default function UpgradeStrip({ type }: { type: LimitType }) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const messages = useAppSelector((state) => state.thread.messages);
  const isPro = user?.plan === PLANS.PRO;

  if (isPro || !user) return null;

  const isChatLimit = type === LIMIT_TYPE.HIT_CHAT_LIMIT;

  // Chat limit data
  const chatsUsed = user?.limits?.chats_used ?? 0;
  const maxChats = user?.limits?.max_chats ?? 5;
  const isChatLimitHit = !user?.limits?.can_create_chat;

  // Show chat-limit strip only when 2 or fewer chats remain
  if (isChatLimit && (maxChats - chatsUsed) > 2 && !isChatLimitHit) return null;

  // Message limit data
  const messageLimit = user?.limits?.max_messages_per_chat ?? 5;
  const userMessageCount = messages.filter((m) => m.message_type === MESSAGE_TYPE.USER).length;
  const remaining = messageLimit - userMessageCount;
  const isMessageOut = remaining <= 0;

  // Show message-limit strip only when 2 or fewer messages remain
  if (!isChatLimit && remaining > 2 && !isMessageOut) return null;

  let text: string;
  if (isChatLimit) {
    const chatsLeft = maxChats - chatsUsed;
    text = isChatLimitHit
      ? "You've used all free chats — upgrade for unlimited"
      : `You have ${chatsLeft} chat${chatsLeft === 1 ? "" : "s"} left on Free plan — upgrade for unlimited`;
  } else {
    text = isMessageOut
      ? "You've used all free messages — upgrade for unlimited"
      : `You have ${remaining} message${remaining === 1 ? "" : "s"} left in this chat — upgrade for unlimited`;
  }

  return (
    <div
      className="flex items-center justify-between gap-3 px-4 pt-1.5 pb-6 text-sm rounded-t-2xl md:rounded-t-3xl border"
      style={{
        background: "rgba(249,115,22,0.06)",
        color: "#c2410c",
        borderColor: "rgba(249,115,22,0.25)",
      }}
    >
      <span className="font-medium">{text}</span>
      <button
        onClick={() => dispatch(openUpgrade())}
        className="inline-flex items-center gap-1.5 text-white text-xs font-semibold px-3 py-1.5 rounded-full hover:opacity-90 transition-colors cursor-pointer whitespace-nowrap"
        style={{ background: "#1a1a1a" }}
      >
        <Zap className="w-3 h-3" />
        Upgrade
      </button>
    </div>
  );
}
