import { NextResponse } from "next/server";

import { buildScienceAnswer } from "@/lib/ai/answer-builder";
import { detectScienceTopic } from "@/lib/ai/science-router";
import { researchAndLearnFromWeb } from "@/lib/ai/sections/live-web-researcher";

type ConversationMessage = {
  role: "user" | "assistant";
  content: string;
  imageName?: string;
  imageDataUrl?: string;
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
      (item): item is { role: string; content: string; imageName?: string; imageDataUrl?: string } =>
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
      imageName:
        typeof item.imageName === "string" && item.imageName.trim()
          ? item.imageName.trim().slice(0, 120)
          : undefined,
      imageDataUrl:
        typeof item.imageDataUrl === "string" &&
        item.imageDataUrl.startsWith("data:image/")
          ? item.imageDataUrl
          : undefined,
    }))
    .filter((item) => item.content.length > 0 || Boolean(item.imageDataUrl));
}

function validateImage(value: unknown): {
  name: string;
  mimeType: string;
  base64Data: string;
  approxKb: number;
} | null {
  if (typeof value !== "object" || value === null) return null;
  const record = value as UploadedImagePayload;
  if (typeof record.dataUrl !== "string") return null;

  const match = record.dataUrl.match(
    /^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,([A-Za-z0-9+/=]+)$/,
  );
  if (!match) return null;

  const mimeType =
    typeof record.mimeType === "string" && record.mimeType.startsWith("image/")
      ? record.mimeType
      : match[1];
  const base64Data = match[2];
  if (!base64Data || base64Data.length > 6_500_000) return null;

  const name =
    typeof record.name === "string" && record.name.trim()
      ? record.name.trim().slice(0, 120)
      : "uploaded-image";

  const approxKb = Math.max(1, Math.round((base64Data.length * 3) / 4 / 1024));
  return { name, mimeType, base64Data, approxKb };
}

function findLastPhotoFromConversation(
  conversation: ConversationMessage[],
): { name: string; mimeType: string; base64Data: string; approxKb: number } | null {
  for (const msg of [...conversation].reverse()) {
    if (msg.role !== "user") continue;
    if (msg.imageDataUrl) {
      const parsed = validateImage({
        name: msg.imageName,
        dataUrl: msg.imageDataUrl,
      });
      if (parsed) return parsed;
    }
    const taggedMatch = msg.content.match(/\[Photo:\s*([^\]]+)\]/i);
    if (taggedMatch?.[1]) {
      const cleanName = taggedMatch[1].trim();
      return {
        name: cleanName,
        mimeType: "image/jpeg",
        base64Data: "",
        approxKb: 120,
      };
    }
  }
  return null;
}

function extractSubjectFromFilename(filename: string): string {
  return filename
    .replace(/\.[a-z0-9]{2,5}$/i, "")
    .replace(/[\u{1F300}-\u{1FAFF}]/gu, " ")
    .replace(/[_-]+/g, " ")
    .replace(
      /\b(img|image|photo|pic|screenshot|wallpaper|live|hd|4k|download|final|copy)\b/gi,
      " ",
    )
    .replace(/\b\d{4,}\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function analyzeImageWithGemini(params: {
  question: string;
  image: { name: string; mimeType: string; base64Data: string };
}): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || !params.image.base64Data) return null;

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(12_000),
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `You are an expert AI assistant and image analyst. Analyze the attached image (${params.image.name}) in detail and answer clearly in the user's language (English or Roman Urdu matching the prompt). User prompt: ${params.question}`,
              },
              {
                inlineData: {
                  mimeType: params.image.mimeType,
                  data: params.image.base64Data,
                },
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) return null;
    const json = (await response.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const text = json.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? "")
      .join("")
      .trim();

    return text && text.length > 0 ? text : null;
  } catch {
    return null;
  }
}

function isContextualFollowUp(question: string): boolean {
  const text = question.trim().toLowerCase();

  return (
    /^(why|how|what about|and|explain more|tell me more|give an example|can you explain|what does it mean|is it important|why is it important|how does it work|what happens next)\b/i.test(
      text,
    ) || /^(یہ کیوں|کیسے|اس کی اہمیت|مزید سمجھائیں|اس کے بارے میں)\b/.test(text)
  );
}

function resolveScienceRoute(
  question: string,
  conversation: ConversationMessage[],
) {
  const currentRoute = detectScienceTopic(question);

  if (currentRoute.topic !== "general" || !isContextualFollowUp(question)) {
    return currentRoute;
  }

  for (const message of [...conversation].reverse()) {
    if (message.role !== "user") continue;

    const previousRoute = detectScienceTopic(message.content);

    if (previousRoute.topic !== "general") {
      return previousRoute;
    }
  }

  return currentRoute;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const conversation = validateConversation(body.conversation);
    const directImage = validateImage(body.image);
    const rawQuestion =
      typeof body.question === "string" ? body.question.trim() : "";

    const mentionsPhoto =
      /\b(photo|pic|picture|image|img|wallpaper|screenshot)\b/i.test(rawQuestion);
    const wantsUpgrade =
      /\b(upgrade|upgraide|improve|better|enhance|behtar|or\s+behtar|or\s+upgrade|aur\s+upgrade)\b/i.test(
        rawQuestion,
      );

    const activeImage =
      directImage || (mentionsPhoto ? findLastPhotoFromConversation(conversation) : null);

    if (!rawQuestion && !activeImage) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: "Please enter a science question.",
        },
        {
          status: 400,
        },
      );
    }

    if (rawQuestion.length > 1000) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: "Question is too long.",
        },
        {
          status: 400,
        },
      );
    }

    if (!activeImage) {
      const route = resolveScienceRoute(rawQuestion, conversation);
      const response = await buildScienceAnswer(
        rawQuestion,
        route,
        conversation,
      );

      return NextResponse.json({
        success: true,
        data: response,
        error: null,
      });
    }

    const subjectFromFile = extractSubjectFromFilename(activeImage.name);
    const effectivePrompt =
      rawQuestion ||
      (subjectFromFile
        ? `Analyze this image of ${subjectFromFile}`
        : "Analyze this uploaded image");

    const visionText = await analyzeImageWithGemini({
      question: effectivePrompt,
      image: activeImage,
    });

    const useRomanUrdu =
      /\b(kia|kya|hai|hain|baare|btao|batao|iss|isko|mujhe|samjhao|acha|ker|kar)\b/i.test(
        rawQuestion,
      );

    if (visionText) {
      const route = resolveScienceRoute(effectivePrompt, conversation);
      const baseResponse = await buildScienceAnswer(
        effectivePrompt,
        route,
        conversation,
      );

      return NextResponse.json({
        success: true,
        data: {
          ...baseResponse,
          introduction: `Image Analysis: ${subjectFromFile || activeImage.name}`,
          explanation: visionText,
        },
        error: null,
      });
    }

    const lookupQuery = subjectFromFile || rawQuestion;
    const webContext = lookupQuery
      ? await researchAndLearnFromWeb(lookupQuery, useRomanUrdu)
      : null;

    const formatLabel = activeImage.mimeType.replace("image/", "").toUpperCase();
    const subjectHeading = subjectFromFile || activeImage.name;

    const upgradeSection = wantsUpgrade
      ? useRomanUrdu
        ? `\n\nUpgraded Breakdown & Next Ideas:\n1. Subject Focus: "${subjectHeading}" ke main visual/technical elements (lighting, composition, proportions, aur key details) ko clear highlight karein.\n2. Practical / Educational Angle: Agar yeh lab diagram, circuit, graph, ya formula hai to values/labels verify karein; agar creative/scene image hai to high-contrast lighting aur clean framing use karein.\n3. Next Step: Agar aap is photo ke kisi khaas hissay par sawal poochhein ya koi naya concept/code/calculation chahein to foran likh dein.`
        : `\n\nUpgraded Breakdown & Next Ideas:\n1. Subject Focus: Highlight key visual/technical elements of "${subjectHeading}" (lighting, contrast, structure, and core details).\n2. Practical / Study Angle: For diagrams, equations, or lab photos, verify labels and units; for creative/visual scenes, refine lighting balance and focal clarity.\n3. Next Step: Ask a targeted question about any part of this photo or request a formula, calculation, or code snippet.`
      : useRomanUrdu
        ? `\n\nMujhe is photo (${subjectHeading}) se yeh samajh aati hai ke yeh ${formatLabel} format (~${activeImage.approxKb} KB) ki image hai jo "${subjectHeading}" se mutaliq hai. Agar aap is ko mazeed upgrade karwana ya kisi khaas hissay ki tafseel chahte hain to bata dein.`
        : `\n\nFrom this photo (${subjectHeading}), I see a ${formatLabel} image (~${activeImage.approxKb} KB) related to "${subjectHeading}". Let me know if you want an upgraded breakdown or a specific part explained.`;

    const analysisBody = webContext
      ? `${webContext.explanation}${upgradeSection}`
      : `${useRomanUrdu ? `Photo "${activeImage.name}" (${formatLabel}, ~${activeImage.approxKb} KB) attach hai.` : `Photo "${activeImage.name}" (${formatLabel}, ~${activeImage.approxKb} KB) is attached.`}${upgradeSection}`;

    const route = resolveScienceRoute(lookupQuery || "general", conversation);
    const baseResponse = await buildScienceAnswer(
      lookupQuery || "science",
      route,
      conversation,
    );

    return NextResponse.json({
      success: true,
      data: {
        ...baseResponse,
        introduction: wantsUpgrade
          ? `Upgraded Image Analysis: ${subjectHeading}`
          : `Image Analysis: ${subjectHeading}`,
        explanation: analysisBody,
      },
      error: null,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        data: null,
        error: "Unable to process request.",
      },
      {
        status: 500,
      },
    );
  }
}
