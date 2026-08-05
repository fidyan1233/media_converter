import { Loader2 } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";

interface LoadingStateProps {
  label: string;
  progress?: number;
}

export default function LoadingState({ label, progress }: LoadingStateProps) {
  return (
    <div className="flex flex-col gap-3" role="status" aria-live="polite">
      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        <span>{label}</span>
      </div>
      {typeof progress === "number" && <ProgressBar progress={progress} />}
    </div>
  );
}
