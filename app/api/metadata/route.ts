import { NextRequest, NextResponse } from "next/server";
import { metadataRequestSchema } from "@/lib/validation";
import { getMediaMetadata } from "@/lib/media/metadata";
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

  const parsed = metadataRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: { code: "VALIDATION_ERROR", message: "Invalid or unsupported URL." } },
      { status: 400 }
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const metadata = await getMediaMetadata(parsed.data.url);
    return NextResponse.json({ success: true, data: metadata });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "METADATA_FAILED", message: "Unable to fetch metadata for this URL." } },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
