import { createSlice, createAsyncThunk, PayloadAction, ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";
import api from "@/lib/api";
import type { Message } from "@/lib/types";
import { MESSAGE_TYPE } from "@/lib/constants";

interface ThreadListItem {
  thread_id: string;
  title: string | null;
  created_at: string;
  updated_at: string;
}

interface ThreadState {
  threads: ThreadListItem[];
  currentThreadId: string | null;
  messages: Message[];
  loading: boolean;
  threadsLoading: boolean;
  streaming: boolean;
  streamingContent: string;
  titleLoading: boolean;
  error: string | null;
}

const initialState: ThreadState = {
  threads: [],
  currentThreadId: null,
  messages: [],
  loading: false,
  threadsLoading: true,
  streaming: false,
  streamingContent: "",
  titleLoading: false,
  error: null,
};

export const fetchThreads = createAsyncThunk(
  "thread/fetchThreads",
  async () => {
    const response = await api.get("/thread/list-threads");
    return response.data.threads;
  }
);

export const fetchThreadData = createAsyncThunk(
  "thread/fetchThreadData",
  async (threadId: string) => {
    const response = await api.get(`/thread/get-thread-data/${threadId}`);
    return response.data;
  }
);

export const createThread = createAsyncThunk(
  "thread/createThread",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.post("/thread/create-thread");
      return response.data;
    } catch (err) {
      if (err && typeof err === "object" && "response" in err) {
        const axiosErr = err as { response: { status: number; data: { detail?: string } } };
        if (axiosErr.response.status === 403) {
          return rejectWithValue({ status: 403, message: axiosErr.response.data.detail || "Chat limit reached" });
        }
      }
      throw err;
    }
  }
);

export const sendMessage = createAsyncThunk(
  "thread/sendMessage",
  async ({
    threadId,
    message,
  }: {
    threadId: string;
    message: string;
  }) => {
    const response = await api.post("/thread/send-message", {
      thread_id: threadId,
      message,
      message_type: MESSAGE_TYPE.USER,
    });
    return response.data;
  }
);

// SSE helper to parse streamed lines
function parseSSELines(text: string): Array<Record<string, unknown>> {
  const results: Array<Record<string, unknown>> = [];
  for (const line of text.split("\n")) {
    if (!line.startsWith("data: ")) continue;
    try {
      results.push(JSON.parse(line.slice(6)));
    } catch {
      // skip non-JSON lines
    }
  }
  return results;
}

// Trigger AI response (streaming) — call from any component
export function triggerAIResponseThunk(
  messageId: string,
  threadId: string,
  getToken: () => Promise<string | null>,
  onFinally?: () => void,
) {
  return async (dispatch: ThunkDispatch<unknown, unknown, UnknownAction>) => {
    dispatch(setStreaming(true));

    try {
      const token = await getToken();
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

      const response = await fetch(`${apiUrl}/thread/trigger-ai-response`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ message_id: messageId, thread_id: threadId }),
      });

      if (!response.ok) throw new Error("Failed to get AI response");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const text = decoder.decode(value);
          for (const parsed of parseSSELines(text)) {
            if (parsed.content) {
              fullContent += parsed.content as string;
              dispatch(appendStreamContent(parsed.content as string));
            }
          }
        }
      }

      if (fullContent) {
        dispatch(addMessage({
          message_id: Date.now().toString(),
          message_type: MESSAGE_TYPE.AI,
          content: fullContent,
          timestamp: new Date().toISOString(),
        }));
      }
    } catch (error) {
      console.error("Streaming error:", error);
      dispatch(addMessage({
        message_id: Date.now().toString(),
        message_type: MESSAGE_TYPE.AI,
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date().toISOString(),
      }));
    } finally {
      dispatch(setStreaming(false));
      onFinally?.();
    }
  };
}

// Send message via SSE — returns messageId
export function sendMessageSSEThunk(
  threadId: string,
  message: string,
  getToken: () => Promise<string | null>,
) {
  return async (dispatch: ThunkDispatch<unknown, unknown, UnknownAction>): Promise<{ messageId: string; status: number }> => {
    const token = await getToken();
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    const response = await fetch(`${apiUrl}/thread/send-message`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        thread_id: threadId,
        message,
        message_type: MESSAGE_TYPE.USER,
      }),
    });

    if (!response.ok) {
      return { messageId: "", status: response.status };
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let messageId = "";

    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const text = decoder.decode(value);
        for (const parsed of parseSSELines(text)) {
          if (parsed.event_type === "message_added") {
            const msg = parsed.message as Message;
            dispatch(addMessage(msg));
            messageId = msg.message_id;
          }
          if (parsed.event_type === "thread_title_generated") {
            dispatch(updateThreadTitle({
              threadId,
              title: parsed.title as string,
            }));
          }
        }
      }
    }

    return { messageId, status: 200 };
  };
}

const threadSlice = createSlice({
  name: "thread",
  initialState,
  reducers: {
    setCurrentThread: (state, action: PayloadAction<string>) => {
      state.currentThreadId = action.payload;
      state.messages = [];
      state.streamingContent = "";
    },
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
    },
    setStreaming: (state, action: PayloadAction<boolean>) => {
      state.streaming = action.payload;
      if (!action.payload) {
        state.streamingContent = "";
      }
    },
    appendStreamContent: (state, action: PayloadAction<string>) => {
      state.streamingContent += action.payload;
    },
    setTitleLoading: (state, action: PayloadAction<boolean>) => {
      state.titleLoading = action.payload;
    },
    updateThreadTitle: (
      state,
      action: PayloadAction<{ threadId: string; title: string }>
    ) => {
      const thread = state.threads.find(
        (t) => t.thread_id === action.payload.threadId
      );
      if (thread) {
        thread.title = action.payload.title;
      }
      state.titleLoading = false;
    },
    clearThread: (state) => {
      state.currentThreadId = null;
      state.messages = [];
      state.streamingContent = "";
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchThreads
      .addCase(fetchThreads.pending, (state) => {
        state.threadsLoading = true;
      })
      .addCase(fetchThreads.fulfilled, (state, action) => {
        state.threadsLoading = false;
        state.threads = action.payload;
      })
      .addCase(fetchThreads.rejected, (state, action) => {
        state.threadsLoading = false;
        state.error = action.error.message || "Failed to fetch threads";
      })
      // fetchThreadData
      .addCase(fetchThreadData.pending, (state) => {
        state.loading = true;
        state.messages = [];
        state.streamingContent = "";
      })
      .addCase(fetchThreadData.fulfilled, (state, action) => {
        state.loading = false;
        state.currentThreadId = action.payload.thread_id;
        state.messages = action.payload.messages;
      })
      .addCase(fetchThreadData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch thread data";
      })
      // createThread
      .addCase(createThread.pending, (state) => {
        state.loading = true;
      })
      .addCase(createThread.fulfilled, (state, action) => {
        state.loading = false;
        state.currentThreadId = action.payload.thread_id;
        state.messages = [];
        state.threads.unshift({
          thread_id: action.payload.thread_id,
          title: null,
          created_at: action.payload.timestamp,
          updated_at: action.payload.timestamp,
        });
      })
      .addCase(createThread.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to create thread";
      })
      // sendMessage
      .addCase(sendMessage.fulfilled, (state, action) => {
        const msg: Message = {
          message_id: action.payload.message?.message_id || Date.now().toString(),
          message_type: MESSAGE_TYPE.USER,
          content: action.meta.arg.message,
          timestamp: new Date().toISOString(),
        };
        state.messages.push(msg);
      });
  },
});

export const {
  setCurrentThread,
  addMessage,
  setStreaming,
  appendStreamContent,
  setTitleLoading,
  updateThreadTitle,
  clearThread,
} = threadSlice.actions;
export default threadSlice.reducer;
