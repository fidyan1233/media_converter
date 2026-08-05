export type MediaKind = "audio" | "video";

export interface FormatOption {
  id: string;
  label: string;
  kind: MediaKind;
  extension: string;
}

export interface QualityOption {
  id: string;
  label: string;
}

export const FORMATS: FormatOption[] = [
  { id: "mp3", label: "MP3", kind: "audio", extension: "mp3" },
  { id: "mp4", label: "MP4", kind: "video", extension: "mp4" },
  { id: "webm", label: "WebM", kind: "video", extension: "webm" },
];

export const QUALITIES: Record<MediaKind, QualityOption[]> = {
  audio: [
    { id: "128", label: "128 kbps" },
    { id: "192", label: "192 kbps" },
    { id: "256", label: "256 kbps" },
    { id: "320", label: "320 kbps" },
  ],
  video: [
    { id: "360", label: "360p" },
    { id: "480", label: "480p" },
    { id: "720", label: "720p" },
    { id: "1080", label: "1080p" },
  ],
};

export function kindForFormat(formatId: string): MediaKind {
  return FORMATS.find((f) => f.id === formatId)?.kind ?? "audio";
}

export function isSupportedFormat(formatId: string): boolean {
  return FORMATS.some((f) => f.id === formatId);
}

export function isSupportedQuality(formatId: string, qualityId: string): boolean {
  const kind = kindForFormat(formatId);
  return QUALITIES[kind].some((q) => q.id === qualityId);
}

// Hostnames explicitly approved for server-side metadata/convert requests.
// Extend this allowlist only with sources you have the legal right to process.
export const APPROVED_SOURCE_HOSTS: string[] = [
  // "example-licensed-provider.com"
];
