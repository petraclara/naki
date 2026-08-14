import { NextResponse } from "next/server";
import { deliverLead } from "@/lib/forms";
import { parseJsonBody } from "@/lib/request";
import { validateContactLead, type ContactLead } from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = await parseJsonBody(request);
  if (!parsed.ok) return parsed.response;

  const validated = validateContactLead(parsed.body);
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

  const lead: ContactLead = {
    ...validated.data,
    type: "contact",
    version: 1,
    submittedAt: new Date().toISOString(),
  };

  const delivery = await deliverLead({
    subject: `NAKI contact enquiry — ${lead.business}`,
    type: "contact",
    data: { ...lead },
  });

  if (!delivery.delivered) {
    console.error("[contact]", delivery.reason);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We couldn't send your message right now. Please try WhatsApp or email instead.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json({
    ok: true,
    message:
      lead.service === "not-sure"
        ? "Thanks — we received your enquiry. If you're unsure where to start, a Free Digital Checkup is often the best next step."
        : "Thanks — your message was received. NAKI will get back to you shortly.",
    redirectHint:
      lead.service === "not-sure" || lead.service === "digital-checkup"
        ? "/digital-checkup"
        : undefined,
  });
}

export function GET() {
  return NextResponse.json(
    { ok: false, message: "Method not allowed." },
    { status: 405 },
  );
}
