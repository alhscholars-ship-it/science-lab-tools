import { NextResponse } from "next/server";
import { generateGroundedScienceAnswer } from "@/lib/ai/gemini-science-brain";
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

function validateImage(
  value: unknown,
): { name: string; mimeType: string; base64Data: string } | null {
  if (typeof value !== "object" || value === null) return null;
  const record = value as UploadedImagePayload;
  if (typeof record.dataUrl !== "string") return null;

  const match = record.dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) return null;

  const detectedMime = match[1];
  const base64Data = match[2].trim();
  if (!base64Data) return null;

  const name =
    typeof record.name === "string" && record.name.trim()
      ? record.name.trim().slice(0, 120)
      : "uploaded-image";
  const mimeType =
    typeof record.mimeType === "string" && record.mimeType.startsWith("image/")
      ? record.mimeType
      : detectedMime;

  return { name, mimeType, base64Data };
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

    const userPrompt =
      rawQuestion ||
      `Analyze the attached image (${image?.name}) carefully and explain what is visible in clear detail.`;

    let answerText = "";
    let formula: string | null = null;
    let example: string | null = null;

    if (image) {
      const grounded = await generateGroundedScienceAnswer({
        question: userPrompt,
        conversation,
        image,
      });
      if (grounded) {
        const parts = [grounded.introduction, grounded.explanation, grounded.learning]
          .map((p) => (typeof p === "string" ? p.trim() : ""))
          .filter(Boolean);
        answerText = parts.join("\n\n");
        formula = grounded.formula ?? null;
        example = grounded.example ?? null;
      }
    }

    if (!answerText) {
      const historyBlock =
        conversation.length > 0
          ? conversation
              .map((m) => `${m.role === "assistant" ? "Assistant" : "User"}: ${m.content}`)
              .join("\n")
          : "";

      const fullPrompt = [
        "You are ASK AI on sciencecalchub.com. Answer every user question accurately, naturally, and helpfully.",
        "Match the user's language (English or Roman Urdu). Do not use stiff bot templates.",
        historyBlock ? `Recent Conversation:\n${historyBlock}` : "",
        `Current Question:\n${userPrompt}`,
      ]
        .filter(Boolean)
        .join("\n\n");

      answerText = await generateWithCloudAI(fullPrompt);
    }

    return NextResponse.json({
      success: true,
      data: {
        introduction: "ASK AI",
        explanation: answerText,
        formula,
        example,
      },
      error: null,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to process AI request.";
    return NextResponse.json(
      { success: false, data: null, error: message },
      { status: 500 },
    );
  }
}
