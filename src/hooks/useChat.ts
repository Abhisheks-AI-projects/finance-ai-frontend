"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  createThread,
  triggerAIResponseThunk,
  sendMessageSSEThunk,
} from "@/store/slices/threadSlice";
import { fetchUserMetadata } from "@/store/slices/authSlice";

export function useChat() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { getToken } = useAuth();
  const { streaming } = useAppSelector((state) => state.thread);

  const createThred = async () => {
    const result = await dispatch(createThread());
    if (!createThread.fulfilled.match(result)) {
      if (
        result.payload &&
        typeof result.payload === "object" &&
        "status" in result.payload &&
        result.payload.status === 403
      ) {
        dispatch(fetchUserMetadata());
      }
      return null;
    }
    return result.payload.thread_id as string;
  };

  const sendMessage = async (threadId: string, message: string) => {
    const { messageId, status } = await dispatch(
      sendMessageSSEThunk(threadId, message, getToken),
    );

    if (status === 403) {
      dispatch(fetchUserMetadata());
      return null;
    }
    if (status !== 200) {
      return null;
    }
    return messageId;
  };

  const triggerAIResponse = (messageId: string, threadId: string, onFinally?: () => void) => {
    dispatch(triggerAIResponseThunk(messageId, threadId, getToken, onFinally));
  };

  const navigateToThread = (threadId: string) => {
    router.replace(`/chat/${threadId}`);
  };

  return { createThred, sendMessage, triggerAIResponse, navigateToThread, streaming };
}
