import { NextResponse } from "next/server";
import { buildScienceAnswer } from "@/lib/ai/answer-builder";
import { detectScienceTopic } from "@/lib/ai/science-router";

type ConversationMessage = {
  role: "user" | "assistant";
  content: string;
};

type ImagePayload = {
  name?: string;
  mimeType?: string;
  dataUrl?: string;
};

function validateConversation(value: unknown): ConversationMessage[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (item): item is { role: string; content: string } =>
        typeof item === "object" &&
        item !== null &&
        "role" in item &&
        "content" in item &&
        typeof item.role === "string" &&
        typeof item.content === "string" &&
        (item.role === "user" || item.role === "assistant"),
    )
    .slice(-8)
    .map((item) => ({
      role: item.role as "user" | "assistant",
      content: item.content.trim().slice(0, 1200),
    }))
    .filter((item) => item.content.length > 0);
}

function validateImage(value: unknown): {
  name: string;
  mimeType: string;
  dataUrl: string;
} | null {
  if (typeof value !== "object" || value === null) return null;
  const img = value as ImagePayload;
  if (
    typeof img.dataUrl !== "string" ||
    !/^data:image\/(?:png|jpeg|jpg|webp);base64,/i.test(img.dataUrl) ||
    img.dataUrl.length > 6 * 1024 * 1024
  ) {
    return null;
  }
  return {
    name:
      typeof img.name === "string" && img.name.trim()
        ? img.name.trim().slice(0, 120)
        : "uploaded-image",
    mimeType:
      typeof img.mimeType === "string" && img.mimeType.startsWith("image/")
        ? img.mimeType
        : "image/png",
    dataUrl: img.dataUrl,
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const conversation = validateConversation(body?.conversation);
    const rawQuestion =
      typeof body?.question === "string" ? body.question.trim() : "";
    const image = validateImage(body?.image);

    if (!rawQuestion && !image) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: "Please enter a question or upload an image.",
        },
        { status: 400 },
      );
    }

    if (rawQuestion.length > 1000) {
      return NextResponse.json(
        { success: false, data: null, error: "Question is too long." },
        { status: 400 },
      );
    }

    const effectiveQuestion =
      rawQuestion ||
      `Analyze the uploaded photo "${image?.name ?? "image"}" and explain what it shows.`;

    let routeInfo = detectScienceTopic(effectiveQuestion);
    if (routeInfo.topic === "general" && conversation.length > 0) {
      const historyText = conversation
        .map((m) => m.content)
        .reverse()
        .join("\n");
      const fallbackRoute = detectScienceTopic(historyText);
      if (fallbackRoute.topic !== "general") {
        routeInfo = fallbackRoute;
      }
    }

    const data = await buildScienceAnswer(
      effectiveQuestion,
      routeInfo,
      conversation,
    );

    return NextResponse.json({
      success: true,
      data,
      error: null,
    });
  } catch (err) {
const rawMsg = err instanceof Error ? err.message : "Unable to process request.";
const safeMsg = rawMsg.replace(/AIza[0-9A-Za-z_-]+/g, "[REDACTED]");
console.error("[/api/ai-tutor] error:", err);
return NextResponse.json(
  { success: false, data: null, error: safeMsg || "Unable to process request." },
  { status: 500 },
);
}
}
