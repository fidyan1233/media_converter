import { NextRequest, NextResponse } from "next/server";
import { convertRequestSchema } from "@/lib/validation";
import { convertMedia } from "@/lib/media/convert";
import { REQUEST_TIMEOUT_MS } from "@/lib/config";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "INVALID_JSON", message: "Invalid request body." } },
      { status: 400 }
    );
  }

  const parsed = convertRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: { code: "VALIDATION_ERROR", message: "Invalid conversion request." } },
      { status: 400 }
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const result = await convertMedia(parsed.data);
    return NextResponse.json({ success: true, data: result });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "CONVERSION_FAILED", message: "Unable to process this request." } },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
