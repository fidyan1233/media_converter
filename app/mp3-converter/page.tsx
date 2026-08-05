import type { Metadata } from "next";
import Link from "next/link";
import Converter from "@/components/Converter";
import FAQ from "@/components/FAQ";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "MP3 Converter — Convert Media to MP3 Online",
  description: "Convert supported media links to MP3 audio in a few clicks. Choose your bitrate and download instantly.",
  alternates: { canonical: "/mp3-converter" },
};

const faqs = [
  { question: "What bitrates are available for MP3?", answer: "You can choose between 128, 192, 256, and 320 kbps depending on the file size and quality you need." },
  { question: "How long does an MP3 conversion take?", answer: "Most conversions finish within a few seconds to a couple of minutes, depending on the length of the source media." },
];

const breadcrumbData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "MP3 Converter", item: `${SITE_URL}/mp3-converter` },
  ],
};

export default function Mp3ConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <section className="mx-auto max-w-5xl px-4 pb-8 pt-14 text-center sm:pt-20">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          MP3 Converter
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300">
          Convert supported media to high-quality MP3 audio. Pick a bitrate from 128 to 320 kbps and download in
          moments.
        </p>
        <div className="mx-auto mt-10 max-w-xl text-left">
          <Converter />
        </div>
        <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
          Looking for video instead? Try the <Link href="/mp4-converter" className="text-brand-600 hover:underline">MP4 converter</Link>.
        </p>
      </section>
      <FAQ items={faqs} headingId="mp3-faq-heading" />
    </>
  );
}
