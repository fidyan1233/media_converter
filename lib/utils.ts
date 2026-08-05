import { APPROVED_SOURCE_HOSTS } from "@/constants/formats";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Basic SSRF guard: only allow http(s) URLs pointing at explicitly
 * approved hostnames. Reject IPs, localhost, and anything not on the
 * allowlist before the server ever fetches it.
 */
export function isApprovedMediaUrl(rawUrl: string): boolean {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;

  const hostname = parsed.hostname.toLowerCase();

  const isIpLike = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname) || hostname.includes(":");
  if (isIpLike) return false;
  if (hostname === "localhost" || hostname.endsWith(".local")) return false;

  if (APPROVED_SOURCE_HOSTS.length === 0) {
    // No provider configured yet — mock mode accepts any well-formed https URL
    // so the UI can be developed/tested. Tighten this once a real,
    // licensed provider + allowlist is configured.
    return true;
  }

  return APPROVED_SOURCE_HOSTS.some(
    (host) => hostname === host || hostname.endsWith(`.${host}`)
  );
}

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}
