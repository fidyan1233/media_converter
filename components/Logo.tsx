import Link from "next/link";
import { AudioWaveform } from "lucide-react";
import { SITE_NAME } from "@/lib/config";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
      <AudioWaveform className="h-6 w-6 text-brand-600" aria-hidden="true" />
      <span>{SITE_NAME}</span>
    </Link>
  );
}
