"use client";

import { useEffect, useState } from "react";

import { AIResponseCard } from "./ai-response-card";

type TutorResponse = {
  introduction: string;
  explanation: string;
  formula: string | null;
  example: string | null;
  calculation: {
    name: string;
    result: string;
  } | null;
  formulas: string[];
  calculators: string[];
  guides: string[];

  topicMatch?: {
    title: string;
    category: string;
    confidence: number;
  };

  confidence?: {
    score: number;
    level: "high" | "medium" | "low";
    canAnswer: boolean;
  };

  learning?: {
    difficulty: "beginner" | "intermediate" | "advanced";
    practiceQuestion: string;
    nextTopic: string | null;
  };
};

type ChatMessageItem = {
  id: string;
  role: "user" | "assistant";
  content: string;
  imageName?: string;
  imagePreview?: string;
  responseData?: TutorResponse;
};

type ChatThread = {
  id: string;
  title: string;
  updatedAt: number;
  messages: ChatMessageItem[];
};

const STORAGE_KEY = "science_tutor_chat_threads_v1";

function createNewThread(): ChatThread {
  return {
    id: `thread_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title: "New Chat",
    updatedAt: Date.now(),
    messages: [],
  };
}

function loadThreadsFromStorage(): ChatThread[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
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
      .slice(0, 30);
  } catch {
    return [];
  }
}

export function ScienceTutorBox() {
  const [threads, setThreads] = useState<ChatThread[]>(() => {
    if (typeof window === "undefined") return [createNewThread()];
    const existing = loadThreadsFromStorage();
    return existing.length > 0 ? existing : [createNewThread()];
  });

  const [activeThreadId, setActiveThreadId] = useState<string>(() => {
    if (typeof window === "undefined") return threads[0]?.id ?? "thread_default";
    const existing = loadThreadsFromStorage();
    return existing[0]?.id ?? threads[0]?.id ?? "thread_default";
  });

  const [showHistory, setShowHistory] = useState(false);
  const [question, setQuestion] = useState("");
  const [selectedImage, setSelectedImage] = useState<{
    name: string;
    mimeType: string;
    dataUrl: string;
  } | null>(null);
  const [imageError, setImageError] = useState("");

  const [response, setResponse] = useState<TutorResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
    } catch {
      // Ignore storage quota errors
    }
  }, [threads]);

  const activeThread =
    threads.find((t) => t.id === activeThreadId) ?? threads[0] ?? createNewThread();

  function handleSelectThread(threadId: string) {
    const target = threads.find((t) => t.id === threadId);
    if (!target) return;
    setActiveThreadId(target.id);
    const lastAssistant = [...target.messages]
      .reverse()
      .find((m) => m.role === "assistant" && m.responseData);
    setResponse(lastAssistant?.responseData ?? null);
    setSelectedImage(null);
    setImageError("");
    setShowHistory(false);
  }

  function handleNewChat() {
    const fresh = createNewThread();
    setThreads((prev) => [fresh, ...prev].slice(0, 30));
    setActiveThreadId(fresh.id);
    setQuestion("");
    setSelectedImage(null);
    setImageError("");
    setResponse(null);
    setShowHistory(false);
  }

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    setImageError("");
    const file = event.target.files?.[0];
    if (!file) {
      setSelectedImage(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image file (PNG, JPG, WEBP, GIF).");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setImageError("Image size must be 4 MB or smaller.");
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

  async function askTutor() {
    const trimmed = question.trim();
    if (!trimmed && !selectedImage) return;

    const outgoingText =
      trimmed ||
      `Analyze the uploaded photo "${selectedImage?.name ?? "image"}" and explain what it shows.`;

    const userMsg: ChatMessageItem = {
      id: `msg_${Date.now()}_u`,
      role: "user",
      content: outgoingText,
      imageName: selectedImage?.name,
      imagePreview: selectedImage?.dataUrl,
    };

    const historyPayload = activeThread.messages.slice(-8).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const nextTitle =
      activeThread.messages.length === 0
        ? outgoingText.slice(0, 42)
        : activeThread.title;

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              title: nextTitle,
              updatedAt: Date.now(),
              messages: [...t.messages, userMsg],
            }
          : t,
      ),
    );

    setQuestion("");
    const imageToSend = selectedImage;
    setSelectedImage(null);

    setLoading(true);
    setResponse(null);
    setLoadingMessage(
      imageToSend
        ? "Analyzing uploaded photo and question..."
        : "Analyzing science question...",
    );

    try {
      setLoadingMessage("Finding the best explanation...");

      const result = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: outgoingText,
          conversation: historyPayload,
          image: imageToSend
            ? {
                name: imageToSend.name,
                mimeType: imageToSend.mimeType,
                dataUrl: imageToSend.dataUrl,
              }
            : undefined,
        }),
      });

      const apiResponse = await result.json();

      if (!apiResponse.success) {
        throw new Error(apiResponse.error || "Request failed");
      }

      const data: TutorResponse = apiResponse.data;
      setResponse(data);

      const assistantMsg: ChatMessageItem = {
        id: `msg_${Date.now()}_a`,
        role: "assistant",
        content: data.explanation,
        responseData: data,
      };

      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThread.id
            ? {
                ...t,
                updatedAt: Date.now(),
                messages: [...t.messages, assistantMsg],
              }
            : t,
        ),
      );
    } catch {
      const fallbackData: TutorResponse = {
        introduction: "Unable to process request.",
        explanation: "Please try again.",
        formula: null,
        example: null,
        calculation: null,
        formulas: [],
        calculators: [],
        guides: [],
      };
      setResponse(fallbackData);

      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThread.id
            ? {
                ...t,
                updatedAt: Date.now(),
                messages: [
                  ...t.messages,
                  {
                    id: `msg_${Date.now()}_err`,
                    role: "assistant",
                    content: fallbackData.explanation,
                    responseData: fallbackData,
                  },
                ],
              }
            : t,
        ),
      );
    } finally {
      setLoading(false);
      setLoadingMessage("");
    }
  }

  return (
    <section className="article-section">
      <div className="article-content">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            marginBottom: "1rem",
          }}
        >
          <h2 style={{ margin: 0 }}>Ask AI Science Tutor</h2>

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              type="button"
              onClick={handleNewChat}
              className="button button--secondary"
            >
              New Chat
            </button>
            <button
              type="button"
              onClick={() => setShowHistory((prev) => !prev)}
              className="button button--secondary"
            >
              History ({threads.length})
            </button>
          </div>
        </div>

        {showHistory && (
          <div
            aria-label="Chat History"
            style={{
              border: "1px solid currentColor",
              borderRadius: "8px",
              padding: "0.75rem",
              marginBottom: "1rem",
              opacity: 0.95,
            }}
          >
            <strong>Saved Chat History</strong>
            <ul style={{ marginTop: "0.5rem", paddingLeft: "1.25rem" }}>
              {threads.map((thread) => (
                <li key={thread.id} style={{ marginBottom: "0.35rem" }}>
                  <button
                    type="button"
                    onClick={() => handleSelectThread(thread.id)}
                    style={{
                      background: "transparent",
                      border: "none",
                      textDecoration:
                        thread.id === activeThread.id ? "underline" : "none",
                      fontWeight: thread.id === activeThread.id ? 700 : 400,
                      cursor: "pointer",
                      padding: 0,
                      color: "inherit",
                    }}
                  >
                    {thread.title} ({thread.messages.length} msgs)
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeThread.messages.length > 0 && (
          <div
            aria-label="Conversation Thread"
            style={{
              border: "1px solid rgba(148, 163, 184, 0.35)",
              borderRadius: "8px",
              padding: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            {activeThread.messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  marginBottom: "0.65rem",
                  paddingBottom: "0.5rem",
                  borderBottom: "1px solid rgba(148, 163, 184, 0.15)",
                }}
              >
                <strong>{msg.role === "user" ? "You" : "Science AI"}:</strong>{" "}
                <span>{msg.content}</span>
                {msg.imageName && (
                  <div style={{ marginTop: "0.35rem", fontSize: "0.9em" }}>
                    Attached photo: {msg.imageName}
                  </div>
                )}
                {msg.imagePreview && (
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={msg.imagePreview}
                    alt={msg.imageName || "Uploaded image"}
                    style={{
                      marginTop: "0.35rem",
                      maxHeight: "140px",
                      borderRadius: "6px",
                      display: "block",
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        <textarea
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask a science question or attach a photo to analyze..."
          rows={5}
        />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.75rem",
            marginTop: "0.75rem",
            marginBottom: "0.75rem",
          }}
        >
          <label className="button button--secondary" style={{ cursor: "pointer" }}>
            Upload Photo
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: "none" }}
            />
          </label>

          {selectedImage && (
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage.dataUrl}
                alt={selectedImage.name}
                style={{
                  height: "44px",
                  width: "44px",
                  objectFit: "cover",
                  borderRadius: "6px",
                }}
              />
              <span>{selectedImage.name}</span>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="button button--secondary"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        {imageError && (
          <p role="alert" style={{ color: "#dc2626" }}>
            {imageError}
          </p>
        )}

        <button
          type="button"
          onClick={askTutor}
          disabled={loading}
          className="button button--primary"
        >
          {loading ? "Thinking..." : "Ask Tutor"}
        </button>

        {loading && loadingMessage && (
          <p role="status">{loadingMessage}</p>
        )}

        {response && (
          <div>
            <h3>Introduction</h3>

            <p>{response.introduction}</p>

            {response.topicMatch && (
              <AIResponseCard title="Topic Understanding">
                <p>{response.topicMatch.title}</p>

                <p>
                  Confidence: {Math.round(response.topicMatch.confidence * 100)}%
                </p>
              </AIResponseCard>
            )}

            {response.confidence && (
              <AIResponseCard title="AI Confidence">
                <p>Level: {response.confidence.level}</p>
              </AIResponseCard>
            )}

            <AIResponseCard title="Explanation">
              <p style={{ whiteSpace: "pre-line" }}>{response.explanation}</p>
            </AIResponseCard>

            {response.learning && (
              <AIResponseCard title="Learning Assistant">
                <p>Level: {response.learning.difficulty}</p>

                <p>Practice Question: {response.learning.practiceQuestion}</p>

                {response.learning.nextTopic && (
                  <p>Next Topic: {response.learning.nextTopic}</p>
                )}
              </AIResponseCard>
            )}

            {response.formula && (
              <AIResponseCard title="Formula">
                <p>{response.formula}</p>
              </AIResponseCard>
            )}

            {response.example && (
              <AIResponseCard title="Example">
                <p>{response.example}</p>
              </AIResponseCard>
            )}

            {response.calculation && (
              <AIResponseCard title="Calculation Result">
                <p>{response.calculation.name}</p>

                <p>{response.calculation.result}</p>
              </AIResponseCard>
            )}

            {response.formulas.length > 0 && (
              <AIResponseCard title="Related Formulas">
                <ul>
                  {response.formulas.map((formula) => (
                    <li key={formula}>{formula}</li>
                  ))}
                </ul>
              </AIResponseCard>
            )}

            {response.calculators.length > 0 && (
              <AIResponseCard title="Related Calculators">
                <ul>
                  {response.calculators.map((calculator) => (
                    <li key={calculator}>
                      <a href={calculator}>{calculator}</a>
                    </li>
                  ))}
                </ul>
              </AIResponseCard>
            )}

            {response.guides.length > 0 && (
              <AIResponseCard title="Related Guides">
                <ul>
                  {response.guides.map((guide) => (
                    <li key={guide}>
                      <a href={guide}>{guide}</a>
                    </li>
                  ))}
                </ul>
              </AIResponseCard>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
