import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_NAME} handles data submitted through the converter.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Privacy Policy</h1>
      <div className="prose prose-slate mt-6 max-w-none dark:prose-invert">
        <h2>What we collect</h2>
        <p>
          We process the URL and options you submit only to fetch metadata and perform the requested conversion.
          We do not require an account or collect personal information to use the converter.
        </p>
        <h2>File retention</h2>
        <p>
          Converted files are generated on demand for download and are not stored long-term on our servers.
        </p>
        <h2>Third-party processing</h2>
        <p>
          Conversions are carried out by an underlying media-processing provider. We only send the minimum
          information required to complete your request.
        </p>
        <h2>Contact</h2>
        <p>If you have questions about this policy, please reach out through our contact channels.</p>
      </div>
    </article>
  );
}
