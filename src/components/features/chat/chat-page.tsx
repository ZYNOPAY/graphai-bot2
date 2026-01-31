"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Check, Copy } from "lucide-react";

type ChatMessage = {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
};

const buildMessageId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex items-center gap-1 rounded-2xl bg-slate-100 px-4 py-3 shadow-sm dark:bg-zinc-800"
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-2 w-2 rounded-full bg-slate-400 dark:bg-zinc-500"
            animate={{ y: [0, -4, 0] }}
            transition={{
              repeat: Infinity,
              duration: 0.6,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className="ml-2 rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-600 dark:text-zinc-500 dark:hover:bg-zinc-700 dark:hover:text-zinc-300"
      title="Copy to clipboard"
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
    </button>
  );
}

type ConnectionStatus = "checking" | "online" | "offline";

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: buildMessageId("bot"),
      sender: "bot",
      text: "👋 Hi! I'm GraphAI Assistant. Ask me about Fraud Detection, Compliance, or Supply Chain.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("checking");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch("/api/chat", { method: "GET" });
        if (res.ok) {
          const data = await res.json();
          setConnectionStatus(data.status === "online" ? "online" : "offline");
        } else {
          setConnectionStatus("offline");
        }
      } catch {
        setConnectionStatus("offline");
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = async () => {
    if (isTyping || !input.trim()) return;

    const userMessage: ChatMessage = {
      id: buildMessageId("user"),
      sender: "user",
      text: input.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    const history = messages
      .slice(1)
      .map((m) => ({
        role: m.sender === "user" ? "user" : "assistant",
        content: m.text,
      }));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: userMessage.text,
          history,
        }),
      });
      if (!res.ok) {
        throw new Error("Request failed");
      }

      let data: unknown = null;
      try {
        data = await res.json();
      } catch {
        throw new Error("Invalid response");
      }

      const answer =
        typeof (data as { answer?: string })?.answer === "string"
          ? (data as { answer: string }).answer
          : "Sorry, I could not generate a response.";
      const botMessage: ChatMessage = {
        id: buildMessageId("bot"),
        sender: "bot",
        text: answer,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: buildMessageId("bot"),
          sender: "bot",
          text: "⚠️ Sorry, something went wrong. Please try again.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <div className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_2fr]">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
              GraphAI Assistant
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-gradient-title sm:text-5xl">
              Ask GraphAI anything about connected intelligence
            </h1>
            <p className="text-lg text-slate-600 dark:text-zinc-400">
              Explore fraud detection, compliance, supply chain optimization,
              and AI-driven recommendations powered by graph intelligence.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-3 rounded-2xl border-2 border-blue-100 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/50"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                Suggested prompts
              </p>
              <div className="space-y-2 text-sm text-slate-700 dark:text-zinc-300">
                <p className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  How does GraphAI detect connected fraud rings?
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  What makes GraphRAG more explainable for compliance?
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  Show me a supply chain risk example using GraphAI.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-lg dark:border-zinc-700 dark:bg-zinc-900/80"
            >
              <p className="text-sm text-slate-200">
                GraphAI connects data, analytics, and AI so your team can move
                from raw signals to confident decisions, faster.
              </p>
            </motion.div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-zinc-700 dark:bg-zinc-900/50"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-zinc-700">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-zinc-50">
                  GraphAI Assistant
                </h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  Always-on context for critical workflows
                </p>
              </div>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.4 }}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  connectionStatus === "online"
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400"
                    : connectionStatus === "checking"
                      ? "bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
                      : "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400"
                }`}
              >
                {connectionStatus === "online"
                  ? "Online"
                  : connectionStatus === "checking"
                    ? "Connecting..."
                    : "Offline"}
              </motion.span>
            </div>

            <div
              ref={listRef}
              role="log"
              aria-live="polite"
              className="max-h-[520px] space-y-4 overflow-y-auto px-6 py-6"
            >
              <AnimatePresence initial={false}>
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{
                      opacity: 0,
                      x: m.sender === "user" ? 20 : -20,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={`flex flex-col ${
                      m.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`group relative w-full max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm sm:max-w-xl lg:max-w-2xl ${
                        m.sender === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {m.sender === "bot" ? (
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                          <ReactMarkdown
                            components={{
                              p: ({ children }) => (
                                <p className="mb-2 last:mb-0 break-words">{children}</p>
                              ),
                              strong: ({ children }) => (
                                <strong className="font-semibold">{children}</strong>
                              ),
                              ul: ({ children }) => (
                                <ul className="mb-2 ml-4 list-disc space-y-1 last:mb-0">
                                  {children}
                                </ul>
                              ),
                              ol: ({ children }) => (
                                <ol className="mb-2 ml-4 list-decimal space-y-1 last:mb-0">
                                  {children}
                                </ol>
                              ),
                              li: ({ children }) => <li>{children}</li>,
                              code: ({ children }) => (
                                <code className="rounded bg-slate-200 px-1 py-0.5 text-xs dark:bg-zinc-700">
                                  {children}
                                </code>
                              ),
                            }}
                          >
                            {m.text}
                          </ReactMarkdown>
                          </div>
                          <div className="flex-shrink-0 opacity-0 transition-opacity group-hover:opacity-100">
                            <CopyButton text={m.text} />
                          </div>
                        </div>
                      ) : (
                        m.text
                      )}
                    </div>
                    <span className="mt-1 px-2 text-[10px] text-slate-400 dark:text-zinc-500">
                      {m.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
              <AnimatePresence>{isTyping && <TypingIndicator />}</AnimatePresence>
            </div>

            <div className="border-t border-slate-100 px-6 py-4 dark:border-zinc-700">
              <div className="flex gap-3">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about fraud, compliance, or supply chain..."
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  maxLength={1000}
                  aria-label="Message GraphAI Assistant"
                  className="flex-1 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm transition-shadow focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:focus:border-blue-500 dark:focus:ring-blue-900/20"
                />
                <motion.button
                  onClick={sendMessage}
                  disabled={isTyping || !input.trim()}
                  aria-label="Send message"
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-blue-700 disabled:opacity-50"
                >
                  Send
                </motion.button>
              </div>
              <p className="mt-3 text-xs text-slate-500 dark:text-zinc-400">
                Powered by GraphAI. Responses may include AI-generated insights.
              </p>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
