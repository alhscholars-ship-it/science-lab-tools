import { NextResponse } from "next/server";
import { generateWithCloudAI } from "@/lib/ai/providers/cloud";

type ConversationMessage = {
  role: "user" | "assistant";
  content: string;
};

type UploadedImagePayload = {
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

function validateImage(value: unknown): { name: string; mimeType: string } | null {
  if (typeof value !== "object" || value === null) return null;
  const record = value as UploadedImagePayload;
  if (typeof record.dataUrl !== "string" || !record.dataUrl.startsWith("data:image/")) {
    return null;
  }
  const name =
    typeof record.name === "string" && record.name.trim()
      ? record.name.trim().slice(0, 120)
      : "uploaded-image";
  const mimeType =
    typeof record.mimeType === "string" && record.mimeType.startsWith("image/")
      ? record.mimeType
      : "image/jpeg";
  return { name, mimeType };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const conversation = validateConversation(body?.conversation);
    const image = validateImage(body?.image);
    const rawQuestion = typeof body?.question === "string" ? body.question.trim() : "";

    if (!rawQuestion && !image) {
      return NextResponse.json(
        { success: false, data: null, error: "Please enter a question." },
        { status: 400 },
      );
    }

    if (rawQuestion.length > 2000) {
      return NextResponse.json(
        { success: false, data: null, error: "Question is too long." },
        { status: 400 },
      );
    }

    const historyBlock =
      conversation.length > 0
        ? conversation
            .map((m) => `${m.role === "assistant" ? "Assistant" : "User"}: ${m.content}`)
            .join("\n")
        : "";

    const imageNote = image
      ? `\nAttached Image Info: ${image.name} (${image.mimeType})`
      : "";

    const userPrompt = rawQuestion || `Analyze attached image: ${image?.name}`;

    const fullPrompt = [
      "You are ASK AI on sciencecalchub.com. Answer every user question accurately, naturally, and helpfully.",
      "Match the user's language (English or Roman Urdu). Do not use stiff bot templates.",
      historyBlock ? `Recent Conversation:\n${historyBlock}` : "",
      `Current Question:\n${userPrompt}${imageNote}`,
    ]
      .filter(Boolean)
      .join("\n\n");

    const answerText = await generateWithCloudAI(fullPrompt);

    return NextResponse.json({
      success: true,
      data: {
        introduction: "ASK AI",
        explanation: answerText,
        formula: null,
        example: null,
      },
      error: null,
    });
  } catch (err) {
    const message =
      err instanceof Error && err.message
        ? err.message
        : "Unable to process request with AI provider.";
    return NextResponse.json(
      { success: false, data: null, error: message },
      { status: 500 },
    );
  }
}
