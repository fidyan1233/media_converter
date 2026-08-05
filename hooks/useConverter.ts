"use client";

import { useCallback, useState } from "react";
import type { ConverterStatus, MediaMetadata } from "@/types/converter";
import { FORMATS, QUALITIES, kindForFormat } from "@/constants/formats";

export function useConverter() {
  const defaultFormat = FORMATS[0];

  if (!defaultFormat) {
    throw new Error("No formats configured.");
  }

  const defaultQuality = QUALITIES[kindForFormat(defaultFormat.id)]?.[1];

  if (!defaultQuality) {
    throw new Error("No default quality configured.");
  }

  const [url, setUrl] = useState("");
  const [format, setFormat] = useState(defaultFormat.id);
  const [quality, setQuality] = useState(defaultQuality.id);
  const [status, setStatus] = useState<ConverterStatus>("idle");
  const [metadata, setMetadata] = useState<MediaMetadata | null>(null);
  const [progress, setProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const changeFormat = useCallback((next: string) => {
    setFormat(next);

    const nextQuality = QUALITIES[kindForFormat(next)]?.[1];

    if (nextQuality) {
      setQuality(nextQuality.id);
    }
  }, []);

  const fetchMetadata = useCallback(async () => {
    if (!url.trim()) return;

    setStatus("fetching");
    setError(null);
    setMetadata(null);
    setDownloadUrl(null);

    try {
      const res = await fetch("/api/metadata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const json = await res.json();

      if (!json.success) {
        setStatus("error");
        setError(json.error?.message ?? "Unable to fetch metadata.");
        return;
      }

      setMetadata(json.data);
      setStatus("ready");
    } catch {
      setStatus("error");
      setError("Request failed. Please try again.");
    }
  }, [url]);

  const startConversion = useCallback(async () => {
    setStatus("converting");
    setError(null);
    setProgress(10);

    const progressTimer = setInterval(() => {
      setProgress((p) => (p < 90 ? p + 10 : p));
    }, 300);

    try {
      const res = await fetch("/api/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, format, quality }),
      });

      const json = await res.json();

      clearInterval(progressTimer);

      if (!json.success) {
        setStatus("error");
        setError(json.error?.message ?? "Conversion failed.");
        return;
      }

      setProgress(100);
      setDownloadUrl(json.data.downloadUrl);
      setStatus("completed");
    } catch {
      clearInterval(progressTimer);
      setStatus("error");
      setError("Request failed. Please try again.");
    }
  }, [url, format, quality]);

  const reset = useCallback(() => {
    setUrl("");
    setStatus("idle");
    setMetadata(null);
    setProgress(0);
    setDownloadUrl(null);
    setError(null);
  }, []);

  return {
    url,
    setUrl,
    format,
    changeFormat,
    quality,
    setQuality,
    status,
    metadata,
    progress,
    downloadUrl,
    error,
    fetchMetadata,
    startConversion,
    reset,
  };
}