import type { Metadata } from "next";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about using the media converter, supported formats, and quality options.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  { question: "Is this service free?", answer: "Yes. Converting media through the site does not require an account or payment." },
  { question: "What sources are supported?", answer: "Only explicitly approved, supported sources can be processed. Unsupported links will be rejected during validation." },
  { question: "What formats can I convert to?", answer: "MP3 for audio, and MP4 or WebM for video, each with several quality levels to choose from." },
  { question: "Why did I get an error?", answer: "Common causes include an invalid or unsupported URL, a temporary issue with the processing service, or a request timeout. Try again in a moment." },
  { question: "Do you keep a copy of my converted files?", answer: "No. Files are generated on demand for download and are not retained long-term." },
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <div className="mx-auto max-w-5xl px-4 pt-14">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Frequently Asked Questions</h1>
      </div>
      <FAQ items={faqs} />
    </>
  );
}
