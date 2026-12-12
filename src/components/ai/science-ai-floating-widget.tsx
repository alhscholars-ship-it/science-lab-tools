"use client";

import { useEffect, useRef, useState } from "react";

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  content: string;
  imageName?: string;
  imagePreview?: string;
  data?: {
    formula: string | null;
    example: string | null;
    calculation?: {
      name: string;
      result: string;
    } | null;
    calculators: string[];
    guides: string[];
  };
};

type ChatThread = {
  id: string;
  title: string;
  updatedAt: number;
  messages: ChatMessage[];
};

type TutorApiResponse = {
  success?: boolean;
  error?: string;
  data?: {
    introduction?: string;
    explanation?: string;
    formula?: string | null;
    example?: string | null;
    calculation?: {
      name: string;
      result: string;
    } | null;
    calculators?: string[];
    guides?: string[];
  };
};

const THREADS_STORAGE_KEY = "science_ai_widget_threads_v1";

function createThread(): ChatThread {
  return {
    id: `wthread_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: "New Chat",
    updatedAt: Date.now(),
    messages: [],
  };
}

function loadThreads(): ChatThread[] {
  try {
    const raw = window.localStorage.getItem(THREADS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (t): t is ChatThread =>
          typeof t === "object" &&
          t !== null &&
          typeof t.id === "string" &&
          typeof t.title === "string" &&
          Array.isArray(t.messages),
      )
      .slice(0, 25);
  } catch {
    return [];
  }
}

export function ScienceAIFloatingWidget() {
  return null;
  const [isOpen, setIsOpen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [threads, setThreads] = useState<ChatThread[]>(() => {
    if (typeof window === "undefined") return [createThread()];
    const saved = loadThreads();
    return saved.length > 0 ? saved : [createThread()];
  });
  const [activeThreadId, setActiveThreadId] = useState<string>(() => {
    if (typeof window === "undefined") return "wthread_initial";
    const saved = loadThreads();
    return saved[0]?.id ?? "wthread_initial";
  });

  const [question, setQuestion] = useState("");
  const [selectedImage, setSelectedImage] = useState<{
    name: string;
    mimeType: string;
    dataUrl: string;
  } | null>(null);
  const [imageError, setImageError] = useState("");
  const [loading, setLoading] = useState(false);

  const nextId = useRef(100);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  const activeThread =
    threads.find((t) => t.id === activeThreadId) ?? threads[0] ?? createThread();
  const messages = activeThread.messages;

  useEffect(() => {
    try {
      window.localStorage.setItem(THREADS_STORAGE_KEY, JSON.stringify(threads));
    } catch {
      // Ignore storage quota limits
    }
  }, [threads]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    messagesRef.current?.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading, isOpen]);

  function updateActiveThreadMessages(
    updater: (prevMessages: ChatMessage[], currentTitle: string) => {
      messages: ChatMessage[];
      title?: string;
    },
  ) {
    setThreads((prev) =>
      prev.map((t) => {
        if (t.id !== activeThread.id) return t;
        const result = updater(t.messages, t.title);
        return {
          ...t,
          title: result.title ?? t.title,
          updatedAt: Date.now(),
          messages: result.messages,
        };
      }),
    );
  }

  function handleImageSelect(event: React.ChangeEvent<HTMLInputElement>) {
    setImageError("");
    const file = event.target.files?.[0];
    if (!file) {
      setSelectedImage(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setImageError("Please select an image file (PNG, JPG, WEBP, GIF).");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setImageError("Image must be 4 MB or smaller.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setSelectedImage({
          name: file.name,
          mimeType: file.type,
          dataUrl: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
  }

  async function askQuestion() {
    const typed = question.trim();
    const imageToSend = selectedImage;
    if ((!typed && !imageToSend) || loading) return;

    const userDisplayContent =
      typed || `Uploaded photo: ${imageToSend?.name ?? "image"}`;

    const userMessage: ChatMessage = {
      id: nextId.current++,
      role: "user",
      content: userDisplayContent,
      imageName: imageToSend?.name,
      imagePreview: imageToSend?.dataUrl,
    };

    const conversation = messages
      .filter((message) => message.role === "user" || message.role === "assistant")
      .slice(-8)
      .map((message) => ({
        role: message.role,
        content: message.imageName
          ? `${message.content} [Photo: ${message.imageName}]`.slice(0, 1200)
          : message.content.slice(0, 1200),
        imageName: message.imageName,
      }));

    const nextTitle =
      messages.length === 0 ? userDisplayContent.slice(0, 36) : activeThread.title;

    updateActiveThreadMessages((prev) => ({
      title: nextTitle,
      messages: [...prev, userMessage],
    }));

    setQuestion("");
    setSelectedImage(null);
    setImageError("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: typed,
          conversation,
          image: imageToSend
            ? {
                name: imageToSend.name,
                mimeType: imageToSend.mimeType,
                dataUrl: imageToSend.dataUrl,
              }
            : undefined,
        }),
      });

      const result = (await response.json()) as TutorApiResponse;

      if (!response.ok || !result.success || !result.data) {
        throw new Error(result.error || "The science tutor could not answer.");
      }

      const data = result.data;
      const content = [data.introduction, data.explanation]
        .filter(Boolean)
        .join("\n\n");

      const assistantMsg: ChatMessage = {
        id: nextId.current++,
        role: "assistant",
        content: content || "I could not generate an explanation. Please try again.",
        data: {
          formula: data.formula ?? null,
          example: data.example ?? null,
          calculation: data.calculation ?? null,
          calculators: data.calculators ?? [],
          guides: data.guides ?? [],
        },
      };

      updateActiveThreadMessages((prev) => ({
        messages: [...prev, assistantMsg],
      }));
    } catch (error) {
      const errMsg: ChatMessage = {
        id: nextId.current++,
        role: "assistant",
        content:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      };
      updateActiveThreadMessages((prev) => ({
        messages: [...prev, errMsg],
      }));
    } finally {
      setLoading(false);
    }
  }

  function startNewChat() {
    const fresh = createThread();
    setThreads((prev) => [fresh, ...prev].slice(0, 25));
    setActiveThreadId(fresh.id);
    setQuestion("");
    setSelectedImage(null);
    setImageError("");
    setShowHistory(false);
    inputRef.current?.focus();
  }

  function openSavedThread(threadId: string) {
    setActiveThreadId(threadId);
    setShowHistory(false);
    setSelectedImage(null);
    setImageError("");
  }

  function deleteThread(threadId: string) {
    setThreads((prev) => {
      const remaining = prev.filter((t) => t.id !== threadId);
      if (remaining.length === 0) {
        const fresh = createThread();
        setActiveThreadId(fresh.id);
        return [fresh];
      }
      if (threadId === activeThread.id) {
        setActiveThreadId(remaining[0].id);
      }
      return remaining;
    });
  }

  return (
    <div className="science-ai-widget">
      {isOpen && (
        <section
          className="science-ai-panel"
          role="dialog"
          aria-label="AI Science Assistant"
          aria-modal="false"
        >
          <header className="science-ai-header">
            <div className="science-ai-heading">
              <span className="science-ai-avatar" aria-hidden="true">✦</span>
              <div>
                <strong>Science AI Assistant</strong>
                <span>Math · Science · Coding · History · Photo</span>
              </div>
            </div>

            <div className="science-ai-header-actions">
              <button
                type="button"
                onClick={startNewChat}
                aria-label="Start a new chat"
                title="New chat"
              >
                New
              </button>
              <button
                type="button"
                onClick={() => setShowHistory((prev) => !prev)}
                aria-label="Toggle chat history"
                title="Chat history"
              >
                History ({threads.length})
              </button>
              <button
                type="button"
                onClick={() => deleteThread(activeThread.id)}
                aria-label="Delete current chat"
                title="Delete current chat"
              >
                Delete
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI assistant"
                title="Close"
              >
                ×
              </button>
            </div>
          </header>

          {showHistory && (
            <div
              className="science-ai-history"
              style={{
                padding: "0.6rem 0.75rem",
                borderBottom: "1px solid rgba(148, 163, 184, 0.25)",
                maxHeight: "160px",
                overflowY: "auto",
              }}
            >
              <div style={{ fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                Saved Chats
              </div>
              {threads.map((t) => (
                <div
                  key={t.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    marginBottom: "0.25rem",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => openSavedThread(t.id)}
                    style={{
                      flex: 1,
                      textAlign: "left",
                      padding: "0.3rem 0.45rem",
                      borderRadius: "6px",
                      fontSize: "0.82rem",
                      fontWeight: t.id === activeThread.id ? 700 : 400,
                      cursor: "pointer",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {t.title} ({t.messages.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteThread(t.id)}
                    aria-label={`Delete ${t.title}`}
                    title="Delete chat"
                    style={{
                      padding: "0.2rem 0.45rem",
                      fontSize: "0.78rem",
                      cursor: "pointer",
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="science-ai-messages" ref={messagesRef} aria-live="polite">
            {messages.length === 0 && (
              <div className="science-ai-welcome">
                <h2>What would you like to learn?</h2>
                <p>Ask a question, tap + to upload a photo, or switch chats from History.</p>
                <div className="science-ai-suggestions">
                  {[
                    "cramer rule kia hai koi misal do",
                    "Pakistan k baare me kia jante ho",
                    "yaad rakho: capital of Pakistan = Islamabad",
                  ].map((suggestion) => (
                    <button
                      type="button"
                      key={suggestion}
                      onClick={() => setQuestion(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => (
              <article
                className={`science-ai-message science-ai-message--${message.role}`}
                key={message.id}
              >
                <span className="science-ai-message-label">
                  {message.role === "user" ? "You" : "Science AI"}
                </span>
                {message.imagePreview && (
                  <img
                    src={message.imagePreview}
                    alt={message.imageName || "Uploaded photo"}
                    style={{
                      maxHeight: "120px",
                      borderRadius: "6px",
                      marginBottom: "0.35rem",
                      display: "block",
                    }}
                  />
                )}
                <p>{message.content}</p>

                {message.data?.formula && (
                  <div className="science-ai-extra">
                    <strong>Formula</strong>
                    <p>{message.data.formula}</p>
                  </div>
                )}

                {message.data?.calculation && (
                  <div className="science-ai-extra">
                    <strong>{message.data.calculation.name}</strong>
                    <p>{message.data.calculation.result}</p>
                  </div>
                )}

                {message.data?.example && (
                  <div className="science-ai-extra">
                    <strong>Example</strong>
                    <p>{message.data.example}</p>
                  </div>
                )}

                {Boolean(message.data?.calculators.length) && (
                  <div className="science-ai-extra">
                    <strong>Related calculators</strong>
                    <ul>
                      {message.data?.calculators.map((link) => (
                        <li key={link}><a href={link}>{link}</a></li>
                      ))}
                    </ul>
                  </div>
                )}

                {Boolean(message.data?.guides.length) && (
                  <div className="science-ai-extra">
                    <strong>Related guides</strong>
                    <ul>
                      {message.data?.guides.map((link) => (
                        <li key={link}><a href={link}>{link}</a></li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}

            {loading && (
              <p className="science-ai-thinking" role="status">
                Thinking and researching…
              </p>
            )}
          </div>

          {selectedImage && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                padding: "0.35rem 0.65rem",
                fontSize: "0.8rem",
              }}
            >
              <img
                src={selectedImage?.dataUrl ?? ""}
                alt={selectedImage?.name ?? ""}
                style={{
                  width: "34px",
                  height: "34px",
                  objectFit: "cover",
                  borderRadius: "4px",
                }}
              />
              <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis" }}>
                {selectedImage?.name ?? ""}
              </span>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Remove uploaded photo"
              >
                ×
              </button>
            </div>
          )}

          {imageError && (
            <p role="alert" style={{ fontSize: "0.78rem", padding: "0 0.65rem" }}>
              {imageError}
            </p>
          )}

          <form
            className="science-ai-composer"
            onSubmit={(event) => {
              event.preventDefault();
              void askQuestion();
            }}
          >
            <label
              title="Upload photo"
              aria-label="Upload photo"
              style={{
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "34px",
                height: "34px",
                minWidth: "34px",
                borderRadius: "9999px",
                border: "1px solid rgba(99, 102, 241, 0.45)",
                background: "rgba(99, 102, 241, 0.12)",
                color: "inherit",
                fontSize: "1.25rem",
                fontWeight: 700,
                lineHeight: 1,
                userSelect: "none",
              }}
            >
              +
              <input
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                style={{ display: "none" }}
                disabled={loading}
              />
            </label>
            <label className="science-ai-sr-only" htmlFor="science-ai-question">
              Ask a science question
            </label>
            <textarea
              id="science-ai-question"
              ref={inputRef}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void askQuestion();
                }
              }}
              placeholder="Ask anything or tap + to upload a photo…"
              rows={2}
              maxLength={4000}
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || (!question.trim() && !selectedImage)}
              aria-label="Send question"
            >
              {loading ? "…" : "Send"}
            </button>
          </form>

          <p className="science-ai-privacy">
            Chats saved locally in History · Photo analysis enabled.
          </p>
        </section>
      )}

      <button
        type="button"
        className="science-ai-launcher"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close science AI assistant" : "Open science AI assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? "×" : "✦"}
        {!isOpen && <span>Ask Science AI</span>}
      </button>
    </div>
  );
}
