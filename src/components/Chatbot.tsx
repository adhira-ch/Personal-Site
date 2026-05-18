"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { chat, hero, site } from "@/lib/content";
import { type ChatMessage, sendChatMessage } from "@/lib/chat-engine";
import { SendIcon } from "@/components/icons/NavIcons";

const WELCOME: ChatMessage = {
  role: "assistant",
  content: chat.welcome,
};

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

type MessageWithId = ChatMessage & { id: string };

export default function Chatbot() {
  const [messages, setMessages] = useState<MessageWithId[]>([
    { ...WELCOME, id: "welcome" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<string | null>(null);
  const [geminiReady, setGeminiReady] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/chat/")
      .then((res) => res.json())
      .then((data: { configured?: boolean }) => {
        if (data.configured) setGeminiReady(true);
      })
      .catch(() => setGeminiReady(false));
  }, []);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, scrollToBottom]);

  const submitText = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMessage: MessageWithId = {
      id: createId(),
      role: "user",
      content: trimmed,
    };

    const history: ChatMessage[] = [
      ...messages.map(({ role, content }) => ({ role, content })),
      { role: "user", content: trimmed },
    ];

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const { reply, mode: responseMode } = await sendChatMessage(history);
      setMode(responseMode);
      setMessages((prev) => [
        ...prev,
        { id: createId(), role: "assistant", content: reply },
      ]);
    } catch {
      setMode("local");
      setMessages((prev) => [
        ...prev,
        {
          id: createId(),
          role: "assistant",
          content:
            "Sorry, I couldn't reach Gemini. Please try again, or check that your API key is valid in .env.local.",
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitText(input);
  };

  const clearChat = () => {
    setMessages([{ ...WELCOME, id: "welcome" }]);
    setMode(null);
    inputRef.current?.focus();
  };

  const isGemini = mode === "gemini" || mode === "api" || geminiReady;
  const statusLabel =
    mode === "gemini" || mode === "api"
      ? chat.poweredBy
      : geminiReady
        ? chat.poweredBy
        : chat.noKeyHint;
  const showSuggestions = messages.length <= 2 && !loading;

  return (
    <div className="chat-panel mx-auto w-full max-w-3xl">
      {/* Header */}
      <header className="chat-panel-header">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative shrink-0">
            <div className="chat-avatar-ring">
              <Image
                src={hero.photo}
                alt={site.name}
                width={44}
                height={44}
                className="rounded-full h-11 w-11 object-cover"
              />
            </div>
            <span
              className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-base-100 ${
                isGemini ? "bg-emerald-500" : "bg-amber-400"
              }`}
              title={statusLabel}
            />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm truncate">{chat.assistantName}</p>
            <p className="text-xs text-base-content/55 truncate">
              Ask about {site.firstName}&apos;s work, projects &amp; background
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`hidden sm:inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
              isGemini
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : "bg-amber-500/15 text-amber-800 dark:text-amber-200"
            }`}
          >
            {statusLabel}
          </span>
          <button
            type="button"
            onClick={clearChat}
            className="btn btn-ghost btn-sm btn-circle"
            disabled={loading || messages.length <= 1}
            aria-label="Clear chat"
            title="Clear chat"
          >
            <svg
              className="w-4 h-4 opacity-60"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="chat-messages"
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
      >
        {messages.map((msg) => (
          <ChatBubble key={msg.id} message={msg} />
        ))}
        {loading && <TypingIndicator />}
      </div>

      {/* Suggestions */}
      {showSuggestions && (
        <div className="chat-suggestions">
          <p className="text-[11px] font-medium uppercase tracking-wider text-base-content/45 mb-2 px-1">
            Try asking
          </p>
          <div className="flex flex-wrap gap-2">
            {chat.suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => submitText(prompt)}
                className="chat-suggestion-chip"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <form onSubmit={handleSubmit} className="chat-input-bar">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={chat.inputPlaceholder}
          className="chat-input"
          disabled={loading}
          aria-label="Chat message"
          autoComplete="off"
        />
        <button
          type="submit"
          className="chat-send-btn"
          disabled={loading || !input.trim()}
          aria-label="Send message"
        >
          {loading ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            <SendIcon className="w-4 h-4" />
          )}
        </button>
      </form>
    </div>
  );
}

function ChatBubble({ message }: { message: MessageWithId }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-2.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {!isUser && (
        <div className="chat-avatar-ring shrink-0 mt-1">
          <div className="bg-gradient-to-br from-violet-500 to-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-[10px] font-bold shadow-sm">
            AC
          </div>
        </div>
      )}
      <div
        className={`flex flex-col max-w-[88%] sm:max-w-[78%] ${isUser ? "items-end" : "items-start"}`}
      >
        <span className="text-[10px] font-medium text-base-content/40 mb-1 px-1">
          {isUser ? "You" : chat.assistantName}
        </span>
        <div
          className={`chat-bubble ${isUser ? "chat-bubble-user" : "chat-bubble-assistant"}`}
        >
          {message.content}
        </div>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-2.5">
      <div className="chat-avatar-ring shrink-0 mt-1">
        <div className="bg-gradient-to-br from-violet-500 to-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-[10px] font-bold">
          AC
        </div>
      </div>
      <div className="chat-bubble chat-bubble-assistant py-3.5 px-4">
        <span className="flex gap-1 items-center h-4">
          <span className="chat-typing-dot" style={{ animationDelay: "0ms" }} />
          <span className="chat-typing-dot" style={{ animationDelay: "150ms" }} />
          <span className="chat-typing-dot" style={{ animationDelay: "300ms" }} />
        </span>
      </div>
    </div>
  );
}
