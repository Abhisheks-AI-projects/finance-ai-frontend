"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useParams } from "next/navigation";
import { Menu, Sparkles, RotateCcw } from "lucide-react";
import { useMobileNav } from "@/components/layout/mobile-nav-context";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useAuthReady } from "@/components/auth-sync";
import { fetchThreadData, setTitleLoading } from "@/store/slices/threadSlice";
import {
  fetchDashboard,
  fetchTransactions,
} from "@/store/slices/transactionSlice";
import { useChat } from "@/hooks/useChat";
import DotsLoader from "@/components/chat/dots-loader";
import AiIcon from "@/components/chat/animated-ai-icon";
import InitiatingChatLoader from "@/components/chat/initiating-chat-loader";
import ChatMessage from "@/components/chat/chat-message";
import ChatInput from "@/components/chat/chat-input";
import ChatSkeleton from "@/components/chat/chat-skeleton";
import UpgradeStrip from "@/components/chat/upgrade-strip";
import { PLANS, MESSAGE_TYPE, LIMIT_TYPE } from "@/lib/constants";
import { openUpgrade } from "@/store/slices/modalSlice";

export default function ThreadPage() {
  const params = useParams();
  const threadId = params.threadId as string;
  const dispatch = useAppDispatch();
  const { sendMessage, triggerAIResponse } = useChat();
  const authReady = useAuthReady();
  const {
    currentThreadId,
    threads,
    messages,
    streaming,
    streamingContent,
    loading,
    titleLoading,
  } = useAppSelector((state) => state.thread);
  const user = useAppSelector((state) => state.auth.user);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const retryTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [showRetry, setShowRetry] = useState(false);
  const { open } = useMobileNav();

  const isPro = user?.plan === PLANS.PRO;

  const currentThread = threads.find((t) => t.thread_id === threadId);
  const threadTitle = currentThread?.title || "New Chat";

  const lastMessage = messages[messages.length - 1];
  const canRetry =
    showRetry && !streaming && lastMessage?.message_type === MESSAGE_TYPE.USER;

  // Load thread data when auth is ready (skip if already loaded from /chat page)
  useEffect(() => {
    if (authReady && threadId && currentThreadId !== threadId) {
      dispatch(fetchThreadData(threadId));
    }
  }, [threadId, authReady, dispatch, currentThreadId]);


  useEffect(() => {
    if (streaming && !streamingContent) {
      // when streaming starts (analysing state), scroll to bottom
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [streaming, streamingContent]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // clear retry when streaming starts or component unmounts
  useEffect(() => {
    if (streaming) setShowRetry(false);
    return () => {
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
    };
  }, [streaming]);

  // show retry if last message is user message and older than 5 seconds
  useEffect(() => {
    if (
      streaming ||
      !lastMessage ||
      lastMessage.message_type !== MESSAGE_TYPE.USER
    ) {
      setShowRetry(false);
      return;
    }
    const elapsed = Date.now() - new Date(lastMessage.timestamp).getTime();
    if (elapsed >= 5000) {
      setShowRetry(true);
    } else {
      const timer = setTimeout(() => setShowRetry(true), 5000 - elapsed);
      return () => clearTimeout(timer);
    }
  }, [messages, streaming, lastMessage]);

  const handleTriggerAI = useCallback(
    (messageId: string, tId: string) => {
      triggerAIResponse(messageId, tId, () => {
        dispatch(fetchDashboard());
        dispatch(fetchTransactions());
      });
    },
    [dispatch, triggerAIResponse],
  );

  const startRetryTimer = useCallback(() => {
    if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
    retryTimerRef.current = setTimeout(() => {
      setShowRetry(true);
    }, 5000);
  }, []);

  const handleRetry = useCallback(() => {
    if (!lastMessage || lastMessage.message_type !== MESSAGE_TYPE.USER) return;
    setShowRetry(false);
    handleTriggerAI(lastMessage.message_id, threadId);
  }, [lastMessage, threadId, handleTriggerAI]);

  const handleSend = async (message: string) => {
    if (streaming) return;

    try {
      const isFirstMessage = messages.length === 0;
      if (isFirstMessage) dispatch(setTitleLoading(true));

      const messageId = await sendMessage(threadId, message);

      if (!messageId) {
        dispatch(openUpgrade());
        dispatch(setTitleLoading(false));
        return;
      }

      handleTriggerAI(messageId, threadId);
      startRetryTimer();
    } catch (error) {
      console.error("Send message error:", error);
      dispatch(setTitleLoading(false));
      startRetryTimer();
    }
  };

  if (loading) {
    return <ChatSkeleton />;
  }

  // New thread with no messages yet — show full-page loader matching home page position
  if (titleLoading && messages.length === 0 && !streaming) {
    return <InitiatingChatLoader />;
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Top Nav */}
      <header
        className="h-14 bg-[#fdfbf8] flex items-center px-4 md:px-5 shrink-0 sticky top-0 z-20"
        style={{ boxShadow: "0px 1px 4px rgba(0,0,0,0.03)" }}
      >
        <button onClick={open} className="md:hidden p-1.5 text-foreground mr-2">
          <Menu className="w-5 h-5" strokeWidth={2.5} />
        </button>
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary hidden md:block" />
          <h1 className="text-sm font-semibold truncate max-w-50 md:max-w-md">
            {titleLoading ? <DotsLoader /> : threadTitle}
          </h1>
        </div>
      </header>

      {/* Messages - only this scrolls */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {messages.length === 0 && !streaming ? (
          <div className="flex-1" />
        ) : (
          <div className="max-w-3xl mx-auto py-4 overflow-hidden">
            {messages.map((msg) => (
              <ChatMessage
                key={msg.message_id}
                type={msg.message_type}
                content={msg.content}
              />
            ))}
            {streaming && !streamingContent && (
              <div className="flex items-center gap-2 md:gap-3 px-4 py-2 md:py-3">
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <AiIcon size={14} className="md:w-4.5! md:h-4.5!" animated />
                </div>
                <span className="text-xs md:text-sm text-muted flex items-center gap-1.5">
                  Analysing <DotsLoader />
                </span>
              </div>
            )}
            {streaming && streamingContent && (
              <ChatMessage
                type={MESSAGE_TYPE.AI}
                content={streamingContent}
                isStreaming
              />
            )}
            {canRetry && (
              <div className="flex items-center gap-2 px-4 py-3 text-sm text-muted">
                <span>Something went wrong.</span>
                <button
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1 text-primary hover:underline font-medium cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Retry
                </button>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input - fixed at bottom */}
      <ChatInput
        onSend={handleSend}
        disabled={streaming || loading}
        upgradeStrip={
          !isPro && !loading && currentThreadId === threadId ? (
            <UpgradeStrip type={LIMIT_TYPE.HIT_MESSAGE_LIMIT} />
          ) : undefined
        }
      />
    </div>
  );
}
