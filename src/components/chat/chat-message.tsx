"use client";

import { User } from "lucide-react";
import AiIcon from "./animated-ai-icon";
import DotsLoader from "./dots-loader";
import { clsx } from "clsx";
import { MESSAGE_TYPE } from "@/lib/constants";
import ReactMarkdown, { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { MessageType } from "@/lib/constants";

interface ChatMessageProps {
  type: MessageType;
  content: string;
  isStreaming?: boolean;
}

const markdownComponents: Components = {
  table: ({ children }) => (
    <div className="table-scroll-thin" style={{ overflowX: "auto", margin: "12px 0", WebkitOverflowScrolling: "touch" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "14px",
          border: "1px solid #E5E5E5",
          borderRadius: "8px",
          overflow: "hidden",
          minWidth: "480px",
        }}
      >
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead style={{ background: "#F9F9F9" }}>{children}</thead>
  ),
  th: ({ children }) => (
    <th
      style={{
        padding: "10px 14px",
        border: "1px solid #E5E5E5",
        fontWeight: 600,
        textAlign: "left",
      }}
    >
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td
      style={{
        padding: "10px 14px",
        border: "1px solid #E5E5E5",
      }}
    >
      {children}
    </td>
  ),
  p: ({ children }) => <p className="my-[3px] md:my-[6px]">{children}</p>,
  ul: ({ children }) => (
    <ul style={{ margin: "6px 0", paddingLeft: "20px", listStyleType: "disc" }}>
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol
      style={{ margin: "6px 0", paddingLeft: "20px", listStyleType: "decimal" }}
    >
      {children}
    </ol>
  ),
  li: ({ children }) => <li style={{ margin: "3px 0" }}>{children}</li>,
  strong: ({ children }) => (
    <strong style={{ fontWeight: 700 }}>{children}</strong>
  ),
  a: ({ children, href }) => (
    <a href={href} style={{ color: "#3F65A9", textDecoration: "underline" }}>
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code
      style={{
        background: "#F9F9F9",
        padding: "2px 6px",
        borderRadius: "4px",
        fontSize: "13px",
      }}
    >
      {children}
    </code>
  ),
};

export default function ChatMessage({
  type,
  content,
  isStreaming,
}: ChatMessageProps) {
  return (
    <div
      className={clsx(
        "flex gap-2 md:gap-3 px-2 md:px-4 py-1.5 md:py-3",
        type === MESSAGE_TYPE.USER ? "justify-end" : "justify-start",
      )}
    >
      {type === MESSAGE_TYPE.AI && (
        <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
          <AiIcon size={14} className="md:w-4.5! md:h-4.5!" animated={isStreaming} />
        </div>
      )}

      <div
        className={clsx(
          "rounded-2xl px-4 py-3 text-[15px] leading-[22px] border",
          type === MESSAGE_TYPE.USER
            ? "max-w-[85%] md:max-w-[70%] bg-user-bubble border-border text-foreground rounded-br-md"
            : "min-w-0 w-full bg-transparent border-0 text-foreground !p-0 overflow-hidden",
        )}
      >
        {type === MESSAGE_TYPE.AI ? (
          <>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={markdownComponents}
            >
              {content}
            </ReactMarkdown>
            {isStreaming && <DotsLoader className="ml-1" />}
          </>
        ) : (
          <p className="whitespace-pre-wrap font-medium">{content}</p>
        )}
      </div>
    </div>
  );
}
