import type { Metadata } from "next";
import Converter from "@/components/Converter";
import FAQ from "@/components/FAQ";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Audio Converter — Extract & Convert Audio Online",
  description: "A general-purpose audio converter for supported media sources, with adjustable bitrate.",
  alternates: { canonical: "/audio-converter" },
};

const faqs = [
  { question: "Which audio format is best for me?", answer: "MP3 offers the widest compatibility across devices and apps, which is why it's the default audio format here." },
  { question: "Can I convert long audio files?", answer: "Very long files may take longer to process and could hit source-specific limits depending on the provider." },
];

const breadcrumbData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Audio Converter", item: `${SITE_URL}/audio-converter` },
  ],
};

export default function AudioConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <section className="mx-auto max-w-5xl px-4 pb-8 pt-14 text-center sm:pt-20">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Audio Converter
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300">
          Extract and convert audio from supported sources with adjustable bitrate settings.
        </p>
        <div className="mx-auto mt-10 max-w-xl text-left">
          <Converter />
        </div>
      </section>
      <FAQ items={faqs} headingId="audio-faq-heading" />
    </>
  );
}
