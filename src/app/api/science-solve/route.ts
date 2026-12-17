import { NextResponse } from "next/server";
import {
  getSolverBySlug,
  listSolversByDiscipline,
  type ScienceDiscipline,
} from "@/lib/science-validation/registry";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const disciplineParam = searchParams.get("discipline") as ScienceDiscipline | null;
  const solvers = listSolversByDiscipline(disciplineParam ?? undefined).map(
    ({ slug, title, discipline }) => ({ slug, title, discipline })
  );

  return NextResponse.json({
    ok: true,
    count: solvers.length,
    solvers,
  });
}

const MAX_INPUT_KEYS = 50;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      slug?: string;
      input?: Record<string, unknown>;
    };

    if (!body?.slug || typeof body.slug !== "string") {
      return NextResponse.json(
        { ok: false, error: "Missing or invalid solver slug." },
        { status: 400 }
      );
    }

    const solver = getSolverBySlug(body.slug);
    if (!solver) {
      return NextResponse.json(
        { ok: false, error: `Unknown solver slug: ${body.slug}` },
        { status: 404 }
      );
    }

    const payload =
      body.input && typeof body.input === "object" && !Array.isArray(body.input)
        ? body.input
        : {};

    if (Object.keys(payload).length > MAX_INPUT_KEYS) {
      return NextResponse.json(
        { ok: false, error: `Input payload exceeds maximum of ${MAX_INPUT_KEYS} fields.` },
        { status: 400 }
      );
    }

    const result = solver.execute(payload);
    return NextResponse.json({
      ok: true,
      slug: solver.slug,
      title: solver.title,
      discipline: solver.discipline,
      result,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }
}
