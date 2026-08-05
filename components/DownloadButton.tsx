import { Download } from "lucide-react";

interface DownloadButtonProps {
  href: string;
  fileName: string;
}

export default function DownloadButton({ href, fileName }: DownloadButtonProps) {
  return (
    <a
      href={href}
      download={fileName}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      Download
    </a>
  );
}
