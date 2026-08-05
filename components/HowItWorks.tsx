import { Link2, SlidersHorizontal, Download } from "lucide-react";

const STEPS = [
  {
    icon: Link2,
    title: "Paste your link",
    description: "Drop in a supported media URL and we'll fetch the details automatically.",
  },
  {
    icon: SlidersHorizontal,
    title: "Choose format & quality",
    description: "Pick from MP3, MP4, or WebM, and the quality level that fits your needs.",
  },
  {
    icon: Download,
    title: "Download your file",
    description: "We process the request and hand you a ready-to-download file in moments.",
  },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works-heading" className="mx-auto max-w-5xl px-4 py-16">
      <h2 id="how-it-works-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
        How it works
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {STEPS.map((step, index) => (
          <div key={step.title} className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
            <step.icon className="h-6 w-6 text-brand-600" aria-hidden="true" />
            <h3 className="mt-3 font-semibold text-slate-800 dark:text-slate-100">
              {index + 1}. {step.title}
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
