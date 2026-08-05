import type { Metadata } from "next";
import Converter from "@/components/Converter";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/config";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Fast Online Media Converter`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

const homeFaqs = [
  {
    question: "Is this tool free to use?",
    answer: "Yes, converting media through the tool is completely free, with no account required.",
  },
  {
    question: "What formats are supported?",
    answer: "You can convert to MP3, MP4, or WebM, with a range of audio and video quality options.",
  },
  {
    question: "Do you store my files?",
    answer: "Converted files are generated on demand and are not kept on our servers long-term.",
  },
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <section className="mx-auto max-w-5xl px-4 pb-8 pt-14 text-center sm:pt-20">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          Fast Online Media Converter
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg dark:text-slate-300">
          Paste a supported link, pick your format and quality, and get a clean, ready-to-download file in seconds.
        </p>
        <div className="mx-auto mt-10 max-w-xl text-left">
          <Converter />
        </div>
      </section>
      <HowItWorks />
      <FAQ items={homeFaqs} />
    </>
  );
}
