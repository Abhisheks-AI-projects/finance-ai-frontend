export const PLANS = {
  FREE: "free",
  PRO: "pro",
} as const;

export type PlanType = (typeof PLANS)[keyof typeof PLANS];

export const MESSAGE_TYPE = {
  USER: "user",
  AI: "ai",
} as const;

export type MessageType = (typeof MESSAGE_TYPE)[keyof typeof MESSAGE_TYPE];

export const LIMIT_TYPE = {
  HIT_CHAT_LIMIT: "hit-chat-limit",
  HIT_MESSAGE_LIMIT: "hit-message-limit",
} as const;

export type LimitType = (typeof LIMIT_TYPE)[keyof typeof LIMIT_TYPE];
