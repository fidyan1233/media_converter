import Image from "next/image";
import type { MediaMetadata } from "@/types/converter";

export default function MetadataPreview({ title, thumbnail, duration }: MediaMetadata) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
      <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-md bg-slate-200 dark:bg-slate-800">
        <Image src={thumbnail} alt={`Thumbnail for ${title}`} fill sizes="112px" className="object-cover" />
      </div>
      <div className="min-w-0">
        <p className="truncate font-medium text-slate-800 dark:text-slate-100">{title}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">Duration: {duration}</p>
      </div>
    </div>
  );
}
