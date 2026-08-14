import { NextResponse } from "next/server";
import { deliverLead } from "@/lib/forms";
import { parseJsonBody } from "@/lib/request";
import {
  validateDigitalCheckupLead,
  type DigitalCheckupLead,
} from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = await parseJsonBody(request);
  if (!parsed.ok) return parsed.response;

  const validated = validateDigitalCheckupLead(parsed.body);
  if (!validated.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields.",
        errors: validated.errors,
      },
      { status: 400 },
    );
  }

  const lead: DigitalCheckupLead = {
    ...validated.data,
    type: "digital-checkup",
    version: 1,
    submittedAt: new Date().toISOString(),
  };

  const delivery = await deliverLead({
    subject: `NAKI Digital Checkup request — ${lead.businessName}`,
    type: "digital-checkup",
    data: { ...lead },
  });

  if (!delivery.delivered) {
    console.error("[digital-checkup]", delivery.reason);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We couldn't send your request right now. Please try WhatsApp or email instead.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({
    ok: true,
    message:
      "Thanks — your Free Digital Checkup request was received. NAKI will follow up shortly.",
  });
}

export function GET() {
  return NextResponse.json(
    { ok: false, message: "Method not allowed." },
    { status: 405 },
  );
}
