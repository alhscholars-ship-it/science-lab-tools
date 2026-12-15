import { NextResponse } from "next/server";
import { getPlatformEnvStatus } from "@/lib/platform/env";

export async function GET() {
  const envStatus = getPlatformEnvStatus(process.env);

  return NextResponse.json(
    {
      status: "ok",
      service: "sciencecalchub",
      phase: "phase-1-foundation",
      timestamp: new Date().toISOString(),
      environment: envStatus,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}
