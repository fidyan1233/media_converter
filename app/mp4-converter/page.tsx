import type { Metadata } from "next";
import Link from "next/link";
import Converter from "@/components/Converter";
import FAQ from "@/components/FAQ";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "MP4 Converter — Convert Media to MP4 Online",
  description: "Convert supported media links to MP4 video in a few clicks. Choose your resolution and download instantly.",
  alternates: { canonical: "/mp4-converter" },
};

const faqs = [
  { question: "What resolutions are available for MP4?", answer: "You can choose 360p, 480p, 720p, or 1080p depending on your device and bandwidth." },
  { question: "Will the video and audio stay in sync?", answer: "Yes, conversions preserve the original timing so audio and video remain in sync." },
];

const breadcrumbData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "MP4 Converter", item: `${SITE_URL}/mp4-converter` },
  ],
};

export default function Mp4ConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <section className="mx-auto max-w-5xl px-4 pb-8 pt-14 text-center sm:pt-20">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          MP4 Converter
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300">
          Convert supported media to MP4 video. Pick a resolution from 360p up to 1080p and download in moments.
        </p>
        <div className="mx-auto mt-10 max-w-xl text-left">
          <Converter />
        </div>
        <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
          Just need audio? Try the <Link href="/mp3-converter" className="text-brand-600 hover:underline">MP3 converter</Link>.
        </p>
      </section>
      <FAQ items={faqs} headingId="mp4-faq-heading" />
    </>
  );
}
