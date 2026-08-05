import type { Metadata } from "next";
import Converter from "@/components/Converter";
import FAQ from "@/components/FAQ";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Video Converter — Convert Video Files Online",
  description: "A general-purpose video converter for supported media sources, with adjustable resolution.",
  alternates: { canonical: "/video-converter" },
};

const faqs = [
  { question: "What's the difference between MP4 and WebM?", answer: "MP4 has the broadest device support, while WebM often produces smaller files for web playback." },
  { question: "Can I preview before converting?", answer: "Yes, once a URL is validated you'll see a thumbnail, title, and duration before starting the conversion." },
];

const breadcrumbData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Video Converter", item: `${SITE_URL}/video-converter` },
  ],
};

export default function VideoConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <section className="mx-auto max-w-5xl px-4 pb-8 pt-14 text-center sm:pt-20">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Video Converter
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300">
          Convert video from supported sources into MP4 or WebM with adjustable resolution.
        </p>
        <div className="mx-auto mt-10 max-w-xl text-left">
          <Converter />
        </div>
      </section>
      <FAQ items={faqs} headingId="video-faq-heading" />
    </>
  );
}
