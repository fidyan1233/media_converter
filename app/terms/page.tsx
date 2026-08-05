import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that govern use of ${SITE_NAME}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Terms of Service</h1>
      <div className="prose prose-slate mt-6 max-w-none dark:prose-invert">
        <h2>Acceptable use</h2>
        <p>
          You may only submit URLs that you have the right to process, and only from sources explicitly supported
          by this service. You are responsible for complying with the terms of service and copyright rules of any
          source you submit.
        </p>
        <h2>No guarantee of availability</h2>
        <p>
          Conversion depends on an underlying processing provider and supported source availability, and may be
          temporarily unavailable or fail for a given request.
        </p>
        <h2>Limitation of liability</h2>
        <p>The service is provided as-is, without warranties of any kind.</p>
      </div>
    </article>
  );
}
