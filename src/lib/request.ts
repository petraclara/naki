import { NextResponse } from "next/server";

const MAX_BODY_BYTES = 32_000;

/**
 * Parse JSON POST bodies with basic size/content-type guards.
 * Secrets never leave the server — this only validates inbound request shape.
 */
export async function parseJsonBody(
  request: Request,
): Promise<
  | { ok: true; body: Record<string, unknown> }
  | { ok: false; response: NextResponse }
> {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, message: "Invalid content type." },
        { status: 415 },
      ),
    };
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, message: "Request too large." },
        { status: 413 },
      ),
    };
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {
        ok: false,
        response: NextResponse.json(
          { ok: false, message: "Invalid request." },
          { status: 400 },
        ),
      };
    }

    return { ok: true, body: parsed as Record<string, unknown> };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, message: "Invalid request." },
        { status: 400 },
      ),
    };
  }
}
