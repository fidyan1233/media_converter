"use client";

import { useConverter } from "@/hooks/useConverter";
import UrlInput from "@/components/UrlInput";
import FormatSelector from "@/components/FormatSelector";
import QualitySelector from "@/components/QualitySelector";
import MetadataPreview from "@/components/MetadataPreview";
import LoadingState from "@/components/LoadingState";
import DownloadButton from "@/components/DownloadButton";
import ErrorMessage from "@/components/ErrorMessage";

export default function Converter() {
  const {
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
  } = useConverter();

  const isBusy = status === "fetching" || status === "converting";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4">
        <UrlInput value={url} onChange={setUrl} onSubmit={fetchMetadata} disabled={isBusy} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormatSelector value={format} onChange={changeFormat} disabled={isBusy} />
          <QualitySelector format={format} value={quality} onChange={setQuality} disabled={isBusy} />
        </div>

        {status === "idle" && (
          <button
            onClick={fetchMetadata}
            disabled={!url.trim()}
            className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Continue
          </button>
        )}

        {status === "fetching" && <LoadingState label="Fetching media details..." />}

        {status === "ready" && metadata && (
          <div className="flex flex-col gap-4">
            <MetadataPreview {...metadata} />
            <button
              onClick={startConversion}
              className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Convert
            </button>
          </div>
        )}

        {status === "converting" && (
          <>
            {metadata && <MetadataPreview {...metadata} />}
            <LoadingState label="Preparing conversion..." progress={progress} />
          </>
        )}

        {status === "completed" && downloadUrl && (
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Conversion completed</p>
            <div className="flex flex-wrap items-center gap-3">
              <DownloadButton href={downloadUrl} fileName={`converted-file.${format}`} />
              <button
                onClick={reset}
                className="text-sm font-medium text-slate-500 hover:text-brand-600 dark:text-slate-400"
              >
                Convert another
              </button>
            </div>
          </div>
        )}

        {status === "error" && error && (
          <div className="flex flex-col gap-3">
            <ErrorMessage message={error} />
            <button
              onClick={reset}
              className="self-start text-sm font-medium text-slate-500 hover:text-brand-600 dark:text-slate-400"
            >
              Try again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
